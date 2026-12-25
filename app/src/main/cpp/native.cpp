#include <jni.h>
#include <cstring>
#include <memory>
#include <mutex>
#include <sstream>
#include <string>
#include <oboe/Oboe.h>
#include "hlas.h"
using namespace oboe;
#if defined(__aarch64__)
static inline void flushDenormals() { uint64_t v; asm volatile("mrs %0, fpcr" : "=r"(v)); v |= (1ull << 24); asm volatile("msr fpcr, %0" : : "r"(v)); }
#else
static inline void flushDenormals() {}
#endif
// Mikrofony ze zvukové karty → hlas.h → výstup. Výstup je sdílený, aby vedle něj hrálo i video.
class Audio : public AudioStreamDataCallback, public AudioStreamErrorCallback {
public:
    kar::Engine eng; std::atomic<bool> lost{false}; std::atomic<int> drops{0};
    std::string start(int inId, int outId, bool two) {
        std::lock_guard<std::mutex> g(mx); closeAll(); lost = false; drops = 0; primed = false; AudioStreamBuilder o, b;
        o.setDirection(Direction::Output)->setPerformanceMode(PerformanceMode::LowLatency)->setSharingMode(SharingMode::Shared)->setFormat(AudioFormat::Float)->setChannelCount(2)->setSampleRate(48000)->setFormatConversionAllowed(true)->setChannelConversionAllowed(true)
            ->setSampleRateConversionQuality(SampleRateConversionQuality::Medium)->setUsage(Usage::Media)->setDataCallback(this)->setErrorCallback(this);
        if (outId > 0) o.setDeviceId(outId);
        Result r = o.openStream(out); if (r != Result::OK) return std::string("Výstup nejde otevřít: ") + convertToText(r);
        out->setBufferSizeInFrames(out->getFramesPerBurst() * 2);
        b.setDirection(Direction::Input)->setPerformanceMode(PerformanceMode::LowLatency)->setSharingMode(SharingMode::Exclusive)->setFormat(AudioFormat::Float)->setChannelCount(two ? 2 : 1)->setSampleRate(48000)->setFormatConversionAllowed(true)->setChannelConversionAllowed(true)
            ->setSampleRateConversionQuality(SampleRateConversionQuality::Medium)->setInputPreset(InputPreset::VoicePerformance)->setErrorCallback(this);
        if (inId > 0) b.setDeviceId(inId);
        r = b.openStream(in); if (r != Result::OK) { closeAll(); return std::string("Mikrofon nejde otevřít: ") + convertToText(r); }
        nIn = in->getChannelCount(); buf.assign((size_t) 8192 * nIn, 0.f); r = in->requestStart(); if (r != Result::OK) { closeAll(); return std::string("Mikrofon se nespustil: ") + convertToText(r); }
        tuner.reset(new LatencyTuner(*out)); r = out->requestStart(); if (r != Result::OK) { closeAll(); return std::string("Výstup se nespustil: ") + convertToText(r); } return "";
    }
    void stop() { std::lock_guard<std::mutex> g(mx); closeAll(); }
    DataCallbackResult onAudioReady(AudioStream *s, void *data, int32_t n) override {
        flushDenormals(); auto *o = (float *) data; const int ch = s->getChannelCount(); AudioStream *is = in.get();
        for (int off = 0; off < n; off += 512) {
            int m = std::min(512, (int) n - off); std::memset(a, 0, sizeof a); std::memset(b, 0, sizeof b); if (is) read(is, m); eng.process(a, b, L, R, m);
            for (int i = 0; i < m; i++) { if (ch == 1) o[off + i] = .5f * (L[i] + R[i]); else { o[(off + i) * ch] = L[i]; o[(off + i) * ch + 1] = R[i]; } }
        }
        if (tuner) tuner->tune();
        return DataCallbackResult::Continue;
    }
    void onErrorAfterClose(AudioStream *, Result) override { lost = true; }
    std::string status() {
        std::unique_lock<std::mutex> g(mx, std::try_to_lock); if (!g.owns_lock()) return "{\"busy\":1}"; bool on = out && in && !lost && out->getState() == StreamState::Started; double lat = -1;
        if (on) { auto x = out->calculateLatencyMillis(), y = in->calculateLatencyMillis(); if (x && y) lat = x.value() + y.value(); } if (!std::isfinite(lat)) lat = -1;
        std::ostringstream j; j << "{\"on\":" << on << ",\"lost\":" << lost.load() << ",\"ch\":" << (on ? nIn : 0) << ",\"lat\":" << lat << ",\"drops\":" << drops.load() << ",\"out\":" << eng.outPeak.load() << ",\"m\":[";
        for (int i = 0; i < 2; i++) { auto &q = eng.mic[i]; float p = q.max.exchange(0); j << (i ? "," : "") << "[" << (std::isfinite(p) ? p : 0) << "," << (on ? q.pitch() : 0) << "]"; } j << "]}"; return j.str();
    }
private:
    std::mutex mx; std::shared_ptr<AudioStream> in, out; std::unique_ptr<LatencyTuner> tuner; std::vector<float> buf; int nIn = 1; bool primed = false; float a[512], b[512], L[512], R[512];
    void closeAll() { if (out) { out->stop(); out->close(); } if (in) { in->stop(); in->close(); } tuner.reset(); out.reset(); in.reset(); }
    void read(AudioStream *is, int m) {
        float *x = buf.data(); if (!primed) { while (true) { auto r = is->read(x, 4096, 0); if (!r || r.value() < 4096) break; } primed = true; return; }
        auto r = is->read(x, m, 0); int got = r ? r.value() : 0; if (got < m) drops++;
        for (int i = 0; i < got; i++) { a[m - got + i] = x[i * nIn]; b[m - got + i] = nIn > 1 ? x[i * nIn + 1] : 0; }
        auto av = is->getAvailableFrames(); int bu = is->getFramesPerBurst(), lim = std::max(2 * bu, m) + 2 * bu; if (av && av.value() > lim) { is->read(x, std::min(av.value() - lim / 2, 8192), 0); drops++; }   // různé hodiny vstupu a výstupu: zpoždění nesmí růst
    }
};
static Audio *A() { static auto *a = new Audio(); return a; }
#define J(ret, name) extern "C" JNIEXPORT ret JNICALL Java_cz_sperlich_karaoke_Native_##name
J(jstring, start)(JNIEnv *e, jclass, jint i, jint o, jboolean two) { return e->NewStringUTF(A()->start(i, o, two).c_str()); }
J(void, stop)(JNIEnv *, jclass) { A()->stop(); }
J(jstring, status)(JNIEnv *e, jclass) { return e->NewStringUTF(A()->status().c_str()); }
J(void, mic)(JNIEnv *, jclass, jint i, jint p, jfloat v) {
    if (i < 0 || i > 1 || !std::isfinite(v)) return; auto &m = A()->eng.mic[i];
    switch (p) { case 0: m.vol = v; break; case 1: m.bass = v; break; case 2: m.treble = v; break; case 3: m.comp = v; break; case 4: m.gate = v; break; case 5: m.fx = (int) v; break; case 6: m.mute = v > 0; break; default: break; }
}
J(void, glob)(JNIEnv *, jclass, jint p, jfloat v) {
    if (!std::isfinite(v)) return; auto &g = A()->eng;
    switch (p) { case 0: g.master = v; break; case 1: g.echo = v; break; case 2: g.echoMs = std::min(900.f, std::max(60.f, v)); break; case 3: g.rev = v; break; case 4: g.size = std::min(1.f, std::max(0.f, v)); break; case 5: g.wetOnly = v > 0; break; default: break; }
}
