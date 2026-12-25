package cz.sperlich.karaoke;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.graphics.Bitmap;
import android.net.Uri;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.LinkedHashMap;
import java.util.Locale;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Okno s YouTube nad appkou. Umí tři věci: oficiální vložený přehrávač, hledání na webu YouTube a stránku videa,
 * které se vkládat nesmí. Cizí stránka nemá přístup k mostu appky. Volá se jen z hlavního vlákna.
 */
final class Okno {
    interface Out { void ev(String kind, String data); }
    /** YouTube chce vědět, která appka video vkládá: podle jeho pravidel je to https://<id appky>. */
    private static final String ME = "https://cz.sperlich.karaoke/";
    private static final Pattern VID = Pattern.compile("[?&]v=([A-Za-z0-9_-]{11})(?:&|$)|/shorts/([A-Za-z0-9_-]{11})");
    private final Activity act;
    private final FrameLayout root;
    private final Out out;
    private WebView v;
    private boolean ready, search;
    private final Map<String, String> wait = new LinkedHashMap<>();

    Okno(Activity a, FrameLayout r, Out o) { act = a; root = r; out = o; }

    static boolean okId(String id) { return id != null && id.matches("[A-Za-z0-9_-]{11}"); }
    /** Weby, kam smí okno samo přejít: YouTube a jeho souhlas s cookies. */
    private static boolean okHost(Uri u) {
        String h = u.getHost(); return "https".equals(u.getScheme()) && h != null && (h.equals("youtube.com") || h.endsWith(".youtube.com") || h.equals("consent.google.com"));
    }
    static String idOf(String url) { Matcher m = VID.matcher(url == null ? "" : url); return m.find() ? (m.group(1) != null ? m.group(1) : m.group(2)) : ""; }

    @SuppressLint("SetJavaScriptEnabled")
    private WebView make(FrameLayout.LayoutParams p) {
        close();
        WebView n = new WebView(act); v = n; ready = false; wait.clear();
        n.setBackgroundColor(0xFF000000);
        n.getSettings().setJavaScriptEnabled(true); n.getSettings().setDomStorageEnabled(true); n.getSettings().setMediaPlaybackRequiresUserGesture(false);
        n.getSettings().setAllowFileAccess(false); n.getSettings().setAllowContentAccess(false);
        root.addView(n, p); return n;
    }

    @SuppressLint("AddJavascriptInterface")
    void player(String id, FrameLayout.LayoutParams p) {
        if (!okId(id)) return;
        String html; try (InputStream in = act.getAssets().open("yt.html")) { ByteArrayOutputStream b = new ByteArrayOutputStream(); byte[] k = new byte[8192]; int c; while ((c = in.read(k)) > 0) b.write(k, 0, c); html = new String(b.toByteArray(), StandardCharsets.UTF_8); } catch (IOException e) { return; }
        final WebView n = make(p); search = false;
        n.addJavascriptInterface(new Object() {
            @JavascriptInterface public void ready() { root.post(new Runnable() { @Override public void run() { flush(n); } }); }
            @JavascriptInterface public void ev(final String j) { if (j != null && j.length() < 2000) root.post(new Runnable() { @Override public void run() { if (v == n) out.ev("yt", j); } }); }
        }, "Y");
        n.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView w, WebResourceRequest q) { return q.isForMainFrame(); }
            @Override public void onPageFinished(WebView w, String u) { flush(n); }
            @Override public boolean onRenderProcessGone(WebView w, RenderProcessGoneDetail d) { if (v == n) { close(); out.ev("yt", "{\"e\":\"5\"}"); } return true; }
        });
        n.loadDataWithBaseURL(ME, html.replace("@ID@", id), "text/html", "utf-8", null);
    }

    /** Stránka YouTube: hledání (vybrané video ohlásí a zavře se), nebo přímo video, které nejde vložit. */
    void page(String url, final boolean find, FrameLayout.LayoutParams p) {
        final WebView n = make(p); search = find;
        n.setWebViewClient(new WebViewClient() {
            private boolean done;
            private boolean pick(String u) {
                if (!find || done || v != n) return false; String id = okHost(Uri.parse(u == null ? "" : u)) ? idOf(u) : ""; if (id.isEmpty() || Uri.parse(u).getHost().startsWith("consent")) return false;
                done = true; root.post(new Runnable() { @Override public void run() { if (v == n) { close(); out.ev("pick", id); } } }); return true;
            }
            @Override public boolean shouldOverrideUrlLoading(WebView w, WebResourceRequest q) { if (!q.isForMainFrame()) return false; return pick(q.getUrl().toString()) || !okHost(q.getUrl()); }
            // YouTube mezi stránkami přechází bez načtení, proto se hlídá i změna adresy
            @Override public void doUpdateVisitedHistory(WebView w, String u, boolean r) { pick(u); }
            @Override public void onPageStarted(WebView w, String u, Bitmap b) { pick(u); }
            @Override public void onReceivedError(WebView w, WebResourceRequest q, android.webkit.WebResourceError e) { if (v == n && q.isForMainFrame() && !done) out.ev("net", ""); }
            @Override public boolean onRenderProcessGone(WebView w, RenderProcessGoneDetail d) { if (v == n) { close(); out.ev("net", ""); } return true; }
        });
        n.loadUrl(url);
    }
    void move(FrameLayout.LayoutParams p) { if (v != null) v.setLayoutParams(p); }
    /** Zpět v rámci hledání. false = není kam. */
    boolean back() { if (v == null || !search || !v.canGoBack()) return false; v.goBack(); return true; }
    private void flush(WebView n) { if (v != n || ready) return; ready = true; for (String j : wait.values()) n.evaluateJavascript(j, null); wait.clear(); }
    void go(String c, double x) {
        if (v == null || !c.matches("play|pause|seek|rate|vol")) return;
        String j = String.format(Locale.ROOT, "window.go&&go('%s',%.3f)", c, x);
        if (ready) v.evaluateJavascript(j, null); else { String k = c.equals("pause") ? "play" : c; wait.remove(k); wait.put(k, j); }
    }
    void pause() { if (v != null) { go("pause", 0); v.onPause(); } }
    void resume() { if (v != null) v.onResume(); }
    void close() { if (v == null) return; WebView o = v; v = null; root.removeView(o); o.destroy(); }
}
