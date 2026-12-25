#pragma once
// Zvuk karaoke: dva mikrofony, u každého úpravy hlasu a efekt, společná ozvěna, dozvuk a pojistka proti přebuzení.
#include <algorithm>
#include <atomic>
#include <cmath>
#include <cstdint>
#include <vector>
namespace kar {
constexpr float SR = 48000.f, PI = 3.14159265f;
inline float db(float d) { return std::pow(10.f, d / 20.f); }
struct Biquad {
    float b0 = 1, b1 = 0, b2 = 0, a1 = 0, a2 = 0, z1 = 0, z2 = 0;
    inline float run(float x) { float y = b0 * x + z1; z1 = b1 * x - a1 * y + z2; z2 = b2 * x - a2 * y; return y; }
    void set(float B0, float B1, float B2, float A0, float A1, float A2) { b0 = B0 / A0; b1 = B1 / A0; b2 = B2 / A0; a1 = A1 / A0; a2 = A2 / A0; }
    void hp(float f) { float w = 2 * PI * f / SR, c = std::cos(w), al = std::sin(w) / (2 * .707f); set((1 + c) / 2, -(1 + c), (1 + c) / 2, 1 + al, -2 * c, 1 - al); }
    void lp(float f) { float w = 2 * PI * f / SR, c = std::cos(w), al = std::sin(w) / (2 * .707f); set((1 - c) / 2, 1 - c, (1 - c) / 2, 1 + al, -2 * c, 1 - al); }
    void shelf(float f, float g, bool high) {
        float A = std::pow(10.f, g / 40), w = 2 * PI * f / SR, c = std::cos(w), s = 2 * std::sqrt(A) * std::sin(w) / 2 * 1.41421356f, k = high ? -1.f : 1.f;
        set(A * ((A + 1) - k * (A - 1) * c + s), k * 2 * A * ((A - 1) - k * (A + 1) * c), A * ((A + 1) - k * (A - 1) * c - s), (A + 1) + k * (A - 1) * c + s, -k * 2 * ((A - 1) + k * (A + 1) * c), (A + 1) + k * (A - 1) * c - s);
    }
};
struct Line {
    std::vector<float> b; uint32_t w = 0, m;
    explicit Line(int pow2) : b((size_t) pow2, 0.f), m((uint32_t) pow2 - 1) {}
    inline void push(float x) { b[++w & m] = x; }
    inline float at(float d) const { auto i = (uint32_t) d; float f = d - (float) i; return b[(w - i) & m] * (1 - f) + b[(w - i - 1) & m] * f; }
};
// Posun výšky hlasu: dvě čtecí hlavy se střídají a prolínají
struct Shift {
    static constexpr float W = 1920; Line l{4096}; float p = 0;
    inline float run(float x, float ratio) {
        l.push(x); p += (1 - ratio) / W; p -= std::floor(p); float q = p + .5f; if (q >= 1) q -= 1;
        float a = std::sin(PI * p), b = std::sin(PI * q); return l.at(1 + p * W) * a * a + l.at(1 + q * W) * b * b;
    }
};
enum Fx { CISTY, SBOR, VEVERKA, OBR, ROBOT, RADIO, NFX };
struct Mic {
    // co nastavuje ovládání
    std::atomic<float> vol{1}, bass{0}, treble{2}, comp{.5f}, gate{.2f}; std::atomic<int> fx{0}; std::atomic<bool> mute{false};
    // co ovládání čte
    std::atomic<float> peak{0}, max{0};
    static constexpr int PN = 2048; std::atomic<float> ring[PN]; std::atomic<uint32_t> rw{0};
    Biquad hp, lo, hi, r1, r2, dec; Shift sh, sh2; Line ch{4096}; float env = 0, gg = 1, cg = 1, lb = 99, lt = 99, sv = 0, ph = 0, cp = 0; int dn = 0;
    Mic() { for (auto &x : ring) x = 0; hp.hp(90); r1.hp(500); r2.lp(2800); dec.lp(2500); }
    inline void prep() { float b = bass, t = treble; if (b != lb) { lo.shelf(180, lb = b, false); } if (t != lt) { hi.shelf(5000, lt = t, true); } }
    inline float run(float x) {
        x = hp.run(x); float a = std::fabs(x); if (a > max.load(std::memory_order_relaxed)) max = a;
        env = a > env ? env + .02f * (a - env) : env * .9997f; float d = dec.run(x); if (++dn == 4) { dn = 0; uint32_t w = rw; ring[w % PN].store(d, std::memory_order_relaxed); rw = w + 1; }
        float g = gate, thr = g > 0 ? db(-66 + 34 * g) : 0, to = env >= thr ? 1.f : env >= thr * .6f ? gg : .05f; gg += (to > gg ? .01f : .0004f) * (to - gg);
        float c = comp, over = env / .12f, want = c > 0 && over > 1 ? std::pow(over, -.7f * c) : 1.f; cg += (want < cg ? .008f : .0006f) * (want - cg);
        x = hi.run(lo.run(x * gg * cg * (1 + 1.2f * c)));
        switch (fx.load(std::memory_order_relaxed)) {
            case SBOR: { ch.push(x); cp += 2 * PI * .7f / SR; if (cp > 2 * PI) cp -= 2 * PI; x = .7f * x + .45f * ch.at(900 + 160 * std::sin(cp)) + .45f * ch.at(1300 + 190 * std::sin(cp + 2)); break; }
            case VEVERKA: x = 1.2f * sh.run(x, 1.6f); break;
            case OBR: x = 1.4f * sh.run(x, .68f); break;
            case ROBOT: { ph += 2 * PI * 95 / SR; if (ph > 2 * PI) ph -= 2 * PI; x = .9f * x * (std::sin(ph) > 0 ? 1.f : -1.f) + .5f * sh.run(x, .75f); break; }
            case RADIO: { x = r2.run(r1.run(x)) * 5; x = .5f * x / (1 + std::fabs(x)); break; }
            default: break;
        }
        float v = mute ? 0.f : vol.load(std::memory_order_relaxed); sv += .002f * (v - sv); return x * sv;
    }
    // Výška tónu v Hz, 0 = nezpívá. Volá ovládání, ne zvukové vlákno.
    float pitch() const {
        constexpr float R = SR / 4; constexpr int N = 1024, W = 512; float x[N], e = 0; uint32_t w = rw; if (w < N) return 0;
        for (int i = 0; i < N; i++) { x[i] = ring[(w - N + i) % PN].load(std::memory_order_relaxed); e += x[i] * x[i]; }
        if (std::sqrt(e / N) < .004f) return 0;
        float d[W], sum = 0; d[0] = 1; const int lo = (int) (R / 1000), hi = (int) (R / 75);
        for (int t = 1; t <= hi + 1; t++) { float s = 0; for (int i = 0; i < W; i++) { float q = x[i] - x[i + t]; s += q * q; } sum += s; d[t] = sum > 0 ? s * (float) t / sum : 1; }
        for (int t = lo; t <= hi; t++) if (d[t] < .16f) { while (t < hi && d[t + 1] < d[t]) t++; float a = d[t - 1], b = d[t], c = d[t + 1], q = a + c - 2 * b; return R / ((float) t + (q != 0 ? .5f * (a - c) / q : 0)); }
        return 0;
    }
};
// Dozvuk: osm hřebenů a čtyři fázovací články na každé straně
struct Reverb {
    struct Comb { std::vector<float> b; size_t i = 0; float z = 0; inline float run(float x, float fb, float dm) { float y = b[i]; z = y * (1 - dm) + z * dm; b[i] = x + z * fb; if (++i == b.size()) i = 0; return y; } };
    struct Ap { std::vector<float> b; size_t i = 0; inline float run(float x) { float y = b[i]; b[i] = x + y * .5f; if (++i == b.size()) i = 0; return y - x; } };
    Comb c[2][8]; Ap a[2][4]; Line pre{4096};
    Reverb() { const int C[8] = {1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617}, A[4] = {556, 441, 341, 225}; for (int s = 0; s < 2; s++) { for (int k = 0; k < 8; k++) c[s][k].b.assign((size_t) ((C[k] + s * 23) * SR / 44100), 0.f); for (int k = 0; k < 4; k++) a[s][k].b.assign((size_t) ((A[k] + s * 23) * SR / 44100), 0.f); } }
    inline void run(float x, float size, float &l, float &r) { pre.push(x); x = pre.at(960) * .03f; float fb = .7f + .26f * size, o[2]; for (int s = 0; s < 2; s++) { float y = 0; for (auto &q : c[s]) y += q.run(x, fb, .3f); for (auto &q : a[s]) y = q.run(y); o[s] = y; } l = o[0]; r = o[1]; }
};
struct Engine {
    Mic mic[2]; std::atomic<float> master{1}, echo{.25f}, echoMs{280}, rev{.3f}, size{.5f}; std::atomic<bool> wetOnly{false}; std::atomic<float> outPeak{0};
    Reverb rv; Line el{65536}, er{65536}; Biquad elp; float se = 0, sr = 0, sd = 280 * 48, lim = 1, sdry = 1; Engine() { elp.lp(4200); }
    /** a, b: mikrofony 1 a 2 */
    void process(const float *a, const float *b, float *L, float *R, int n) {
        mic[0].prep(); mic[1].prep(); float top = 0; const float e = echo, rr = rev, sz = size, ms = echoMs * 48, ma = master; const bool wo = wetOnly;
        for (int i = 0; i < n; i++) {
            float v = mic[0].run(a[i]) + mic[1].run(b[i]); se += .001f * (e - se); sr += .001f * (rr - sr); sd += .0002f * (ms - sd); sdry += .001f * ((wo ? 0.f : 1.f) - sdry);
            // ozvěna skáče zleva doprava a s každým opakováním tmavne
            float p = el.at(sd), q = er.at(sd); el.push(elp.run(v + q * .42f)); er.push(p); float wl, wr; rv.run(v + .5f * se * (p + q), sz, wl, wr);
            float l = v * sdry + se * (.8f * p + .3f * q) + 1.6f * sr * wl, r = v * sdry + se * (.3f * p + .8f * q) + 1.6f * sr * wr; l *= ma; r *= ma;
            float m = std::max(std::fabs(l), std::fabs(r)); lim = std::min(1.f, lim + .00004f); if (m * lim > .9f) lim = .9f / m; l *= lim; r *= lim; top = std::max(top, std::max(std::fabs(l), std::fabs(r))); L[i] = l; R[i] = r;
        }
        outPeak = std::max(top, outPeak.load() * .92f);
    }
};
}
