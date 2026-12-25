// Test zvuku: g++ -std=c++17 -O2 test/unit.cpp -o /tmp/unit && /tmp/unit
#include "../app/src/main/cpp/hlas.h"
#include <chrono>
#include <cstdio>
#include <memory>
#include <functional>
using namespace kar; static int bad = 0; static void ok(bool v, const char *n, double x) { printf("%-46s %10.4f %s\n", n, x, v ? "ok" : "CHYBA"); if (!v) bad++; }
using Src = std::function<float(int)>;
static std::vector<float> go(Engine &e, const Src &f, const Src &g, float sec) { int n = (int) (sec * SR); std::vector<float> o(2 * (size_t) n); float a[96], b[96], l[96], r[96]; for (int i = 0; i + 96 <= n; i += 96) { for (int k = 0; k < 96; k++) { a[k] = f(i + k); b[k] = g(i + k); } e.process(a, b, l, r, 96); for (int k = 0; k < 96; k++) { o[2 * (size_t) (i + k)] = l[k]; o[2 * (size_t) (i + k) + 1] = r[k]; } } return o; }
static double rms(const std::vector<float> &o, float a, float b) { double s = 0; size_t n = 0; for (size_t i = (size_t) (a * SR) * 2; i < (size_t) (b * SR) * 2 && i < o.size(); i++, n++) s += o[i] * o[i]; return std::sqrt(s / n); }
static float voice(int i, float hz, float amp) { float s = 0; for (int h = 1; h < 9; h++) s += std::sin(2 * PI * std::fmod(hz * h * i / SR, 1.f)) / h; return s * amp; }
static double hz(const std::vector<float> &o) { Mic m; for (size_t i = o.size() / 2; i < o.size(); i += 2) m.run(o[i]); return m.pitch(); }
int main() {
    Src zero = [](int) { return 0.f; };
    { auto e = std::make_unique<Engine>(); auto o = go(*e, zero, zero, 1); ok(rms(o, 0, 1) == 0, "ticho zustane ticho", rms(o, 0, 1)); }
    for (float f : {82.4f, 110.f, 196.f, 330.f, 523.f, 880.f}) { auto e = std::make_unique<Engine>(); go(*e, [f](int i) { return voice(i, f, .1f); }, zero, .5f); float p = e->mic[0].pitch(); ok(std::fabs(1200 * std::log2(p / f)) < 12, "vyska tonu", p); ok(e->mic[1].pitch() == 0, "druhy mikrofon mlci", e->mic[1].pitch()); }
    { auto e = std::make_unique<Engine>(); go(*e, [](int i) { static uint32_t s = 1; s = s * 1664525 + 1013904223; (void) i; return (float) (int32_t) s / 2147483648.f * .1f; }, zero, .5f); ok(e->mic[0].pitch() == 0, "sum neni ton", e->mic[0].pitch()); }
    { auto e = std::make_unique<Engine>(); e->echo = 0; e->rev = 0; go(*e, zero, zero, .3f); auto o = go(*e, zero, [](int i) { return voice(i, 220, .1f); }, 1); double a = rms(o, .5, 1); ok(a > .02 && a < .3, "mikrofon 2 je slyset", a); e->mic[1].mute = true; o = go(*e, zero, [](int i) { return voice(i, 220, .1f); }, 1); ok(rms(o, .5, 1) < 1e-4, "ztlumeni", rms(o, .5, 1)); }
    { auto e = std::make_unique<Engine>(); e->echo = 0; e->rev = 0; e->wetOnly = true; go(*e, zero, zero, .5f); auto o = go(*e, [](int i) { return voice(i, 220, .1f); }, zero, 1); ok(rms(o, .5, 1) < 1e-3, "primy odposlech: suchy hlas mlci", rms(o, .5, 1)); e->rev = .4f; o = go(*e, [](int i) { return voice(i, 220, .1f); }, zero, 1); ok(rms(o, .5, 1) > .005, "primy odposlech: dozvuk zni", rms(o, .5, 1)); }
    { auto e = std::make_unique<Engine>(); e->rev = 0; e->echo = .5f; e->echoMs = 300; go(*e, zero, zero, .3f); auto o = go(*e, [](int i) { return i < 2400 ? voice(i, 440, .2f) : 0.f; }, zero, 6); double a = rms(o, .3, .36), b = rms(o, .15, .25), c = rms(o, 5, 6); ok(a > .01 && a > 20 * b, "ozvena prijde za 300 ms", a); ok(c < 1e-3, "ozvena dozni", c); }
    for (int fx = 0; fx < NFX; fx++) { auto e = std::make_unique<Engine>(); e->echo = .8f; e->rev = 1; e->size = 1; e->mic[0].fx = e->mic[1].fx = fx; e->mic[0].vol = e->mic[1].vol = 3; auto o = go(*e, [](int i) { return voice(i, 200, .6f); }, [](int i) { return voice(i, 251, .6f); }, 6); float m = 0; bool fin = true; for (float x : o) { m = std::max(m, std::fabs(x)); fin &= std::isfinite(x); } ok(fin && m <= .9001f, "naplno nepreteze", m); double p; { auto q = std::make_unique<Engine>(); q->echo = q->rev = 0; q->mic[0].fx = fx; p = hz(go(*q, [](int i) { return voice(i, 220, .1f); }, zero, 1)); } double w = fx == VEVERKA ? 352 : fx == OBR ? 149.6 : fx == CISTY ? 220 : 0; if (w > 0) ok(std::fabs(p / w - 1) < .03, "vyska po efektu", p); }
    { auto e = std::make_unique<Engine>(); e->echo = e->rev = 0; e->mic[0].comp = 0; auto g = [&](float a) { auto o = go(*e, [a](int i) { return a * std::sin(2 * PI * 300 * i / SR); }, zero, 1); return rms(o, .6, 1); }; e->mic[0].treble = 0; double r = g(.1f) / (.1 * .7071); ok(std::fabs(r - 1) < .05, "bez uprav projde hlas beze zmeny", r); e->mic[0].comp = 1; double q = g(.4f), t = g(.05f); ok(q / t < 4, "komprese srovna ticho a hlas", q / t); }
    { auto e = std::make_unique<Engine>(); e->mic[0].fx = SBOR; e->mic[1].fx = ROBOT; auto t = std::chrono::steady_clock::now(); go(*e, [](int i) { return voice(i, 200, .1f); }, [](int i) { return voice(i, 251, .1f); }, 10); double s = std::chrono::duration<double>(std::chrono::steady_clock::now() - t).count(); ok(s < 3, "10 s zvuku spocita za s (i s testovacim hlasem)", s); }
    printf("chyb %d\n", bad); return bad ? 1 : 0;
}
