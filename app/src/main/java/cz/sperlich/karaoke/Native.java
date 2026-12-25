package cz.sperlich.karaoke;

/** Zvukové jádro, viz app/src/main/cpp. */
final class Native {
    static { System.loadLibrary("karaoke"); }
    private Native() { }
    static native String start(int in, int out, boolean two);
    static native void stop();
    static native String status();
    static native void mic(int i, int param, float v);
    static native void glob(int param, float v);
}
