/* =====================================================================
   MUSIC — a small button in the corner that plays background music:
   - a radio stream (for example Radyo Voyage), or
   - a YouTube playlist (for example from the Dünyadan Sesler channel).
   The links are pasted in the music panel and saved on this device.

   Browsers never allow sound before the visitor touches the page, so
   music starts on the first tap or click anywhere (if it was on last time).
   YouTube's rules say its player must stay visible (at least 200×200 px),
   so in playlist mode a small video window shows while music plays.
   Music pauses by itself while you record your voice in Articulation.
   ===================================================================== */

(function () {
  var A = window.ABR, el = A.el;
  var defaults = (window.APP_CONFIG && window.APP_CONFIG.music) || {};
  var audio = null, yt = null, ytReady = false, ytLoading = false, playing = false, pausedForMic = false, radioError = false;
  var root, btn, panel, ytBox;

  function cfg() {
    var m = Store.settings().music || {};
    return {
      source: m.source || defaults.source || (defaults.playlist ? "youtube" : "radio"),
      // An empty saved link means "use the link from config.js".
      radioUrl: m.radioUrl || defaults.radioUrl || "",
      radioName: (m.radioName && m.radioName !== "Radio" ? m.radioName : defaults.radioName) || "Radio",
      playlist: m.playlist || defaults.playlist || "",
      volume: m.volume != null ? m.volume : 0.5,
      on: !!m.on
    };
  }
  // Saves only what changed, so later links in config.js are never hidden by old empty ones.
  function save(patch) { Store.setSetting("music", Object.assign({}, Store.settings().music || {}, patch)); }

  /** Reads a YouTube link and returns { list, video } ids. */
  function parseYouTube(link) {
    var out = { list: "", video: "" };
    if (!link) return out;
    var m = String(link).match(/[?&]list=([\w-]+)/); if (m) out.list = m[1];
    m = String(link).match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/); if (m) out.video = m[1];
    if (!out.list && !out.video && /^[\w-]{12,}$/.test(link.trim())) out.list = link.trim(); // a bare playlist id
    return out;
  }

  /* ---------------- Radio ---------------- */
  function playRadio(c) {
    if (!c.radioUrl) { openPanel(); return; }
    if (/^http:\/\//i.test(c.radioUrl) && location.protocol === "https:") {
      A.toast("This radio link starts with http://. Browsers only play https:// links here.");
      openPanel(); return;
    }
    if (!audio || audio.getAttribute("data-src") !== c.radioUrl) {
      if (audio) audio.pause();
      audio = new Audio(c.radioUrl);
      audio.setAttribute("data-src", c.radioUrl);
      audio.preload = "none";
      audio.addEventListener("error", function () {
        radioError = true; setPlaying(false); openPanel();
        A.toast("This link didn't play here. You can open the radio in a new tab instead.");
      });
    }
    audio.volume = c.volume;
    radioError = false;
    audio.play().then(function () { setPlaying(true); }, function () { setPlaying(false); });
  }

  /* ---------------- YouTube ---------------- */
  function loadYouTubeApi(cb) {
    if (ytReady) return cb();
    var prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () { ytReady = true; if (prev) prev(); cb(); };
    if (!ytLoading) {
      ytLoading = true;
      var s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      s.onerror = function () { ytLoading = false; A.toast("YouTube could not be loaded. Check your internet."); };
      document.head.appendChild(s);
    }
  }
  function playYouTube(c) {
    var id = parseYouTube(c.playlist);
    if (!id.list && !id.video) { openPanel(); return; }
    ytBox.hidden = false;
    loadYouTubeApi(function () {
      var key = id.list + "|" + id.video;
      if (yt && yt.__key === key) { yt.setVolume(Math.round(c.volume * 100)); yt.playVideo(); return; }
      if (yt) { yt.destroy(); }
      var holder = el("div");
      ytBox.querySelector(".yt-frame").innerHTML = "";
      ytBox.querySelector(".yt-frame").appendChild(holder);
      var vars = { autoplay: 1, playsinline: 1, rel: 0, modestbranding: 1 };
      if (id.list) { vars.listType = "playlist"; vars.list = id.list; vars.loop = 1; }
      yt = new YT.Player(holder, {
        width: 200, height: 200, host: "https://www.youtube-nocookie.com",
        videoId: id.list ? undefined : id.video, playerVars: vars,
        events: {
          onReady: function (e) { e.target.setVolume(Math.round(cfg().volume * 100)); e.target.playVideo(); },
          onStateChange: function (e) { if (e.data === 1) setPlaying(true); if (e.data === 2 || e.data === 0) setPlaying(false); },
          onError: function () { A.toast("This YouTube video or playlist can't be played here."); }
        }
      });
      yt.__key = key;
    });
  }

  /* ---------------- Controls ---------------- */
  function play() {
    var c = cfg();
    stopOther(c.source);
    if (c.source === "youtube") playYouTube(c); else playRadio(c);
    save({ on: true });
  }
  function pause(remember) {
    if (audio) audio.pause();
    if (yt && yt.pauseVideo) yt.pauseVideo();
    setPlaying(false);
    if (remember !== false) save({ on: false });
  }
  function stopOther(source) {
    if (source === "youtube" && audio) audio.pause();
    if (source !== "youtube" && yt) { if (yt.pauseVideo) yt.pauseVideo(); ytBox.hidden = true; }
  }
  function setVolume(v) {
    save({ volume: v });
    if (audio) audio.volume = v;
    if (yt && yt.setVolume) yt.setVolume(Math.round(v * 100));
    drawPanel();
  }
  function setPlaying(p) {
    playing = p;
    if (btn) { btn.classList.toggle("playing", p); btn.setAttribute("aria-label", p ? "Music is playing. Open music controls" : "Music"); }
    drawPanel();
  }

  /* ---------------- The button and the panel ---------------- */
  var NOTE = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 18V5l11-2v13" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="6.5" cy="18" r="2.5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.5" cy="16" r="2.5" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>';

  function openPanel() { panel.hidden = false; drawPanel(); }
  function closePanel() { panel.hidden = true; }

  function drawPanel() {
    if (!panel || panel.hidden) return;
    var c = cfg();
    panel.innerHTML = "";
    function srcBtn(v, label) {
      return el("button", { type: "button", class: "seg-btn" + (c.source === v ? " on" : ""), text: label, onclick: function () { pause(false); save({ source: v }); drawPanel(); } });
    }
    var vol = el("input", { type: "range", min: "0", max: "1", step: "0.05", value: String(c.volume), "aria-label": "Volume", class: "vol" });
    vol.addEventListener("input", function () { var v = parseFloat(vol.value); if (audio) audio.volume = v; if (yt && yt.setVolume) yt.setVolume(Math.round(v * 100)); });
    vol.addEventListener("change", function () { setVolume(parseFloat(vol.value)); });
    var linkInput = el("input", { type: "url", class: "field small", value: c.source === "youtube" ? c.playlist : c.radioUrl,
      placeholder: c.source === "youtube" ? "Paste a YouTube playlist link" : "Paste the radio's stream link (https://…)" });
    var nameInput = c.source === "radio" ? el("input", { type: "text", class: "field small", value: c.radioName, placeholder: "Radio name, e.g. Radyo Voyage" }) : null;
    panel.appendChild(el("div", { class: "mp-head" }, [
      el("strong", { text: "Music" }),
      el("button", { type: "button", class: "btn-icon", "aria-label": "Close", text: "×", onclick: closePanel })
    ]));
    panel.appendChild(el("div", { class: "seg light mp-seg", role: "group", "aria-label": "Music source" }, [srcBtn("radio", "Radio"), srcBtn("youtube", "YouTube playlist")]));
    panel.appendChild(el("p", { class: "mp-now", text: (playing ? "▶ Playing: " : "Ready: ") + (c.source === "youtube" ? (c.playlist ? "YouTube playlist" : "no playlist yet") : (c.radioUrl ? c.radioName : "no radio link yet")) }));
    panel.appendChild(el("div", { class: "mp-controls" }, [
      el("button", { type: "button", class: "btn", text: playing ? "Pause" : "Play", onclick: function () { if (playing) pause(); else play(); } }),
      el("span", { class: "mp-vol" }, [el("span", { text: "🔈" }), vol, el("span", { text: "🔊" })])
    ]));
    if (c.source === "radio" && radioError && c.radioUrl) {
      panel.appendChild(el("a", { class: "btn-done small mp-open", href: c.radioUrl, target: "_blank", rel: "noopener", text: "Open " + c.radioName + " in a new tab ↗" }));
    }
    panel.appendChild(el("details", { class: "mp-links" }, [
      el("summary", { text: "Change the link" }),
      nameInput, linkInput,
      el("button", { type: "button", class: "btn-done small", text: "Save link", onclick: function () {
        var v = linkInput.value.trim();
        if (c.source === "youtube") {
          var id = parseYouTube(v);
          if (v && !id.list && !id.video) { A.toast("That doesn't look like a YouTube link."); return; }
          save({ playlist: v });
        } else {
          if (v && !/^https?:\/\//i.test(v)) { A.toast("A radio link starts with https://"); return; }
          save({ radioUrl: v, radioName: (nameInput && nameInput.value.trim()) || "Radio" });
        }
        pause(false); A.toast("Saved"); drawPanel();
      } }),
      el("p", { class: "muted small-print", text: c.source === "youtube"
        ? "On YouTube, open the playlist, tap Share → Copy link, and paste it here."
        : "Use the station's own https:// stream address (from its website's “listen live” player)." })
    ]));
    panel.appendChild(el("p", { class: "muted small-print", text: "Music starts by itself when you open the app, after your first tap (browsers don't allow sound before that)." }));
  }

  function init() {
    btn = el("button", { type: "button", class: "music-btn", "aria-label": "Music", html: NOTE + '<span class="eq"><i></i><i></i><i></i></span>' });
    panel = el("div", { class: "music-panel", hidden: true, role: "dialog", "aria-label": "Music" });
    ytBox = el("div", { class: "yt-mini", hidden: true }, [el("div", { class: "yt-frame" })]);
    root = el("div", { class: "music" }, [ytBox, panel, btn]);
    document.body.appendChild(root);
    btn.addEventListener("click", function (e) { e.stopPropagation(); if (panel.hidden) openPanel(); else closePanel(); });
    root.addEventListener("click", A.stop);
    document.addEventListener("click", function () { closePanel(); });

    // "Plays as soon as you open it": start on the first touch, if music was on last time.
    var first = function () {
      document.removeEventListener("pointerdown", first, true);
      document.removeEventListener("keydown", first, true);
      var c = cfg();
      if (c.on && (c.source === "youtube" ? c.playlist : c.radioUrl)) play();
    };
    document.addEventListener("pointerdown", first, true);
    document.addEventListener("keydown", first, true);
  }

  A.music = {
    init: init,
    /** Called while the microphone records, so the music doesn't get recorded. */
    holdForMic: function () { if (playing) { pausedForMic = true; pause(false); } },
    releaseMic: function () { if (pausedForMic) { pausedForMic = false; play(); } }
  };
})();
