package cz.sperlich.karaoke;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.media.AudioDeviceCallback;
import android.media.AudioDeviceInfo;
import android.media.AudioManager;
import android.net.Uri;
import android.os.Bundle;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class MainActivity extends Activity {
    private static final int REQ_MIC = 1;
    private FrameLayout root;
    private WebView web;
    private Okno okno;
    private AudioManager am;
    private volatile String shared = "";
    /** Jedno vlákno: spuštění a zastavení zvuku nesmí změnit pořadí. */
    private final ExecutorService sound = Executors.newSingleThreadExecutor();
    private final AudioDeviceCallback devCb = new AudioDeviceCallback() {
        @Override public void onAudioDevicesAdded(AudioDeviceInfo[] d) { say("dev", ""); }
        @Override public void onAudioDevicesRemoved(AudioDeviceInfo[] d) { say("dev", ""); }
    };

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        setVolumeControlStream(AudioManager.STREAM_MUSIC);
        am = (AudioManager) getSystemService(Context.AUDIO_SERVICE);
        root = new FrameLayout(this); root.setBackgroundColor(0xFF0E1768); setContentView(root);
        if (b == null) shared = sharedText(getIntent());
        web = new WebView(this); web.setBackgroundColor(0xFF0E1768);
        web.getSettings().setJavaScriptEnabled(true); web.getSettings().setDomStorageEnabled(true); web.getSettings().setTextZoom(100);
        web.addJavascriptInterface(new Most(), "N");
        web.setWebViewClient(new WebViewClient() { @Override public boolean shouldOverrideUrlLoading(WebView w, WebResourceRequest q) { return true; } });
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));
        okno = new Okno(this, root, new Okno.Out() { @Override public void ev(String k, String d) { say(k, d); } });
        web.loadUrl("file:///android_asset/index.html");
        am.registerAudioDeviceCallback(devCb, null);
    }
    private static String sharedText(Intent i) { String t = i != null && Intent.ACTION_SEND.equals(i.getAction()) ? i.getStringExtra(Intent.EXTRA_TEXT) : null; return t == null ? "" : t.length() > 2000 ? t.substring(0, 2000) : t; }
    @Override protected void onNewIntent(Intent i) { super.onNewIntent(i); String t = sharedText(i); if (!t.isEmpty()) say("share", t); }
    @Override protected void onPause() { okno.pause(); sound.execute(new Runnable() { @Override public void run() { Native.stop(); } }); super.onPause(); }
    @Override protected void onResume() { super.onResume(); okno.resume(); say("resume", ""); }
    @Override protected void onDestroy() { okno.close(); am.unregisterAudioDeviceCallback(devCb); web.destroy(); sound.execute(new Runnable() { @Override public void run() { Native.stop(); } }); sound.shutdown(); super.onDestroy(); }
    @SuppressWarnings("deprecation")
    @Override public void onBackPressed() { if (!okno.back()) say("back", ""); }
    @Override public void onRequestPermissionsResult(int q, String[] p, int[] g) { if (q == REQ_MIC) say("mic", g.length > 0 && g[0] == PackageManager.PERMISSION_GRANTED ? "1" : "0"); }

    private void say(final String kind, final String data) {
        runOnUiThread(new Runnable() { @Override public void run() { if (!isDestroyed()) web.evaluateJavascript("window.onN&&onN(" + JSONObject.quote(kind) + "," + JSONObject.quote(data) + ")", null); } });
    }
    /** Místo na stránce (v jednotkách stránky, vw = její šířka) přepočtené na body displeje. */
    private FrameLayout.LayoutParams at(double x, double y, double w, double h, double vw) {
        double k = vw > 0 ? root.getWidth() / vw : 1; FrameLayout.LayoutParams p = new FrameLayout.LayoutParams((int) Math.round(w * k), (int) Math.round(h * k)); p.leftMargin = (int) Math.round(x * k); p.topMargin = (int) Math.round(y * k); return p;
    }
    private static String kind(int t) {
        switch (t) {
            case AudioDeviceInfo.TYPE_USB_DEVICE: case AudioDeviceInfo.TYPE_USB_HEADSET: case AudioDeviceInfo.TYPE_USB_ACCESSORY: return "usb";
            case AudioDeviceInfo.TYPE_BUILTIN_MIC: return "mic";
            case AudioDeviceInfo.TYPE_WIRED_HEADPHONES: case AudioDeviceInfo.TYPE_WIRED_HEADSET: return "jack";
            default: return null;
        }
    }

    /** Most pro stránku appky. Metody běží mimo hlavní vlákno. */
    private final class Most {
        @JavascriptInterface public String devices() {
            JSONArray a = new JSONArray();
            for (AudioDeviceInfo d : am.getDevices(AudioManager.GET_DEVICES_ALL)) { String k = kind(d.getType()); if (k == null) continue; int ch = 1; for (int c : d.getChannelCounts()) ch = Math.max(ch, c); try { a.put(new JSONObject().put("id", d.getId()).put("in", d.isSource()).put("kind", k).put("ch", ch).put("name", String.valueOf(d.getProductName()))); } catch (JSONException ignored) { } }
            return a.toString();
        }
        @JavascriptInterface public boolean hasMic() { return checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED; }
        @JavascriptInterface public void askMic() { runOnUiThread(new Runnable() { @Override public void run() { requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, REQ_MIC); } }); }
        @JavascriptInterface public void start(final int in, final int out, final boolean two) { sound.execute(new Runnable() { @Override public void run() { say("started", Native.start(in, out, two)); } }); }
        @JavascriptInterface public void stop() { sound.execute(new Runnable() { @Override public void run() { Native.stop(); } }); }
        @JavascriptInterface public String status() { return Native.status(); }
        @JavascriptInterface public void mic(int i, int p, float v) { Native.mic(i, p, v); }
        @JavascriptInterface public void glob(int p, float v) { Native.glob(p, v); }
        @JavascriptInterface public String shared() { String t = shared; shared = ""; return t; }
        @JavascriptInterface public void player(final String id, final double x, final double y, final double w, final double h, final double vw) { runOnUiThread(new Runnable() { @Override public void run() { okno.player(id, at(x, y, w, h, vw)); } }); }
        @JavascriptInterface public void find(final String q, final double x, final double y, final double w, final double h, final double vw) { runOnUiThread(new Runnable() { @Override public void run() { okno.page("https://m.youtube.com/results?search_query=" + Uri.encode(q), true, at(x, y, w, h, vw)); } }); }
        @JavascriptInterface public void watch(final String id, final double x, final double y, final double w, final double h, final double vw) { if (Okno.okId(id)) runOnUiThread(new Runnable() { @Override public void run() { okno.page("https://m.youtube.com/watch?v=" + id, false, at(x, y, w, h, vw)); } }); }
        @JavascriptInterface public void move(final double x, final double y, final double w, final double h, final double vw) { runOnUiThread(new Runnable() { @Override public void run() { okno.move(at(x, y, w, h, vw)); } }); }
        @JavascriptInterface public void close() { runOnUiThread(new Runnable() { @Override public void run() { okno.close(); } }); }
        @JavascriptInterface public void go(final String c, final double x) { runOnUiThread(new Runnable() { @Override public void run() { okno.go(c, x); } }); }
        @JavascriptInterface public void leave() { runOnUiThread(new Runnable() { @Override public void run() { moveTaskToBack(true); } }); }
    }
}
