/* =====================================================================
   CORE — small shared tools used by every page of the app:
   dates, building HTML, the pop-up, notes, "Done" buttons, speech,
   and talking to the AI coach server.
   ===================================================================== */

(function () {
  var C = window.CONTENT;

  /* ---------------- Dates ---------------- */
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function keyOf(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function dateOf(k) { var p = k.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function dayNumber(k) { var p = k.split("-"); return Math.floor(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000); }
  function addDays(k, n) { var d = dateOf(k); d.setDate(d.getDate() + n); return keyOf(d); }
  function pretty(k, withYear) {
    return dateOf(k).toLocaleDateString("en-GB", withYear === false
      ? { weekday: "long", day: "numeric", month: "long" }
      : { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  }
  function editionNo(k) { return dayNumber(k) - dayNumber("2026-01-01") + 1; }

  // Preview another day by adding ?date=2026-12-01 to the address.
  function todayKey() {
    var q = new URLSearchParams(location.search).get("date");
    if (q && /^\d{4}-\d{2}-\d{2}$/.test(q)) return q;
    return keyOf(new Date());
  }
  var TODAY = todayKey();

  function pick(list, k, offset) {
    if (!list || !list.length) return null;
    var n = dayNumber(k) + (offset || 0);
    return list[((n % list.length) + list.length) % list.length];
  }

  /* ---------------- Building HTML ---------------- */
  function el(tag, attrs, children) {
    var e = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === "class") e.className = v;
      else if (k === "text") e.textContent = v;
      else if (k === "html") e.innerHTML = v;
      else if (k.indexOf("on") === 0) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? "" : v);
    });
    (function add(c) {
      if (c == null || c === false) return;
      if (Array.isArray(c)) { c.forEach(add); return; }
      e.appendChild(typeof c === "string" || typeof c === "number" ? document.createTextNode(String(c)) : c);
    })(children);
    return e;
  }
  function topicLabel(t) { return (C.topics[t] || {}).label || t; }
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ""; }
  function stop(e) { e.stopPropagation(); }
  function wordCount(t) { return (String(t || "").match(/[A-Za-zÀ-ÿ'’-]+/g) || []).length; }

  var ICON = {
    muted: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    speaker: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    mic: '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    stop: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor"/></svg>',
    camera: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 8h3l1.5-2h7L17 8h3v11H4z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="12" cy="13" r="3.5" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M8 5.5v13l10-6.5z" fill="currentColor"/></svg>',
    book: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 5.5C6.5 4.5 9.5 4.5 12 6c2.5-1.5 5.5-1.5 8-.5v13c-2.5-1-5.5-1-8 .5-2.5-1.5-5.5-1.5-8-.5z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 6v13" stroke="currentColor" stroke-width="1.6"/></svg>',
    pen: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M4 20l4-1 10-10-3-3L5 16zM14 7l3 3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>'
  };

  /* ---------------- Text to speech (built into the browser) ---------------- */
  function speak(text, lang) {
    if (!("speechSynthesis" in window)) { toast("Your browser can't speak text. Try Chrome, Safari or Edge."); return; }
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = lang; u.rate = 0.85;
    var voice = window.speechSynthesis.getVoices().find(function (v) { return v.lang && v.lang.replace("_", "-").indexOf(lang.slice(0, 2)) === 0; });
    if (voice) u.voice = voice;
    window.speechSynthesis.speak(u);
  }
  function speakButton(text, lang, label) {
    return el("button", {
      class: "btn-icon", type: "button", "aria-label": label || ("Pronounce " + text), title: "Listen",
      html: ICON.speaker, onclick: function (e) { e.stopPropagation(); speak(text, lang); }
    });
  }

  var toastTimer;
  function toast(msg) {
    var t = document.getElementById("toast");
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 3200);
  }

  /* ---------------- "Done" / "Read" buttons: each one adds a star ---------------- */
  function setDoneState(b, done) {
    var label = b.getAttribute("data-label");
    b.classList.toggle("is-done", done);
    b.setAttribute("aria-pressed", done ? "true" : "false");
    b.textContent = done ? "✓ " + label : label;
    b.title = done ? "A star was added to your sky. Click again to undo." : "Mark as " + label.toLowerCase() + " and add a star to your sky";
  }
  function doneButton(date, item, label) {
    var b = el("button", { class: "btn-done", type: "button", "data-done": date + "|" + item.id, "data-label": label || "Done" });
    setDoneState(b, Store.isDone(date, item.id));
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      var on = Store.toggleDone(date, item);
      if (on) { toast("✦ A new star in your sky"); b.classList.add("pop"); setTimeout(function () { b.classList.remove("pop"); }, 500); }
    });
    return b;
  }
  function refreshDoneButtons() {
    document.querySelectorAll("[data-done]").forEach(function (b) {
      var p = b.getAttribute("data-done").split("|");
      setDoneState(b, Store.isDone(p[0], p[1]));
    });
  }

  /* ---------------- Notes: save by themselves, can be edited and deleted ---------------- */
  function autosize(ta) { ta.style.height = "auto"; ta.style.height = ta.scrollHeight + 2 + "px"; }

  function notesArea(date, ctx, label, opts) {
    opts = opts || {};
    var wrap = el("section", { class: "notes" });
    var statusEl, statusTimer;
    function saved() {
      statusEl.textContent = "Saved";
      statusEl.classList.add("show");
      clearTimeout(statusTimer);
      statusTimer = setTimeout(function () { statusEl.classList.remove("show"); }, 1200);
    }
    function render() {
      wrap.innerHTML = "";
      statusEl = el("span", { class: "notes-status", "aria-live": "polite" });
      wrap.appendChild(el("div", { class: "notes-head" }, [el("h3", { text: opts.title || "Notes" }), statusEl]));
      Store.notes(date, ctx).forEach(function (n) { wrap.appendChild(noteRow(n)); });
      wrap.appendChild(composer());
      requestAnimationFrame(function () { wrap.querySelectorAll("textarea").forEach(autosize); });
    }
    function noteRow(n) {
      var ta = el("textarea", { class: "note-text", rows: 1, "aria-label": "Note" });
      ta.value = n.text;
      ta.addEventListener("input", function () { autosize(ta); Store.saveNote(date, ctx, n.id, ta.value, label); saved(); });
      ta.addEventListener("blur", function () { if (!ta.value.trim()) { Store.deleteNote(date, ctx, n.id); render(); } });
      var when = new Date(n.updated || n.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      return el("div", { class: "note" }, [
        ta,
        el("div", { class: "note-meta" }, [
          el("span", { text: "Edited " + when }),
          el("button", {
            class: "btn-link", type: "button", text: "Delete",
            onmousedown: function (e) { e.preventDefault(); },
            onclick: function () { Store.deleteNote(date, ctx, n.id); render(); }
          })
        ])
      ]);
    }
    function composer() {
      var id = null;
      var ta = el("textarea", { class: "note-text composer", rows: 2, placeholder: opts.placeholder || "Write a note… it saves by itself.", "aria-label": "New note" });
      ta.addEventListener("input", function () {
        autosize(ta);
        if (!id && !ta.value.trim()) return;
        id = Store.saveNote(date, ctx, id, ta.value, label);
        saved();
      });
      ta.addEventListener("blur", function () {
        if (!id) return;
        if (!ta.value.trim()) Store.deleteNote(date, ctx, id);
        render();
      });
      return ta;
    }
    render();
    return wrap;
  }

  /* ---------------- Pop-up (modal) ---------------- */
  var Modal = (function () {
    var root, panel, body, closers = [], isOpen = false, lastFocus = null, onFinish = [];

    function init() {
      root = document.getElementById("modal");
      panel = root.querySelector(".modal-panel");
      body = root.querySelector(".modal-body");
      root.addEventListener("click", function (e) {
        // The dark area around a pop-up closes it (for the newspaper: anywhere outside the page).
        var paperBg = root.classList.contains("paper-mode") && (e.target === panel || e.target === body);
        if (e.target === root || paperBg) close();
      });
      root.querySelector(".modal-close").addEventListener("click", close);
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && isOpen) close(); });
      window.addEventListener("popstate", function () { if (isOpen) finish(); });
    }
    function open(build, opts) {
      opts = opts || {};
      runClosers();
      body.innerHTML = "";
      panel.classList.toggle("dark", !!opts.dark);
      root.classList.toggle("paper-mode", !!opts.paper);
      panel.setAttribute("aria-label", opts.label || "Details");
      panel.setAttribute("data-kind", opts.kind || "");
      panel.removeAttribute("style");
      if (!isOpen) {
        isOpen = true;
        lastFocus = document.activeElement;
        history.pushState({ abrModal: true }, "");
        root.hidden = false;
        document.body.classList.add("modal-open");
      }
      panel.scrollTop = 0;
      build(body, { onClose: function (fn) { closers.push(fn); } });
      panel.focus({ preventScroll: true });
    }
    function runClosers() { closers.forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } }); closers = []; }
    function close() {
      if (!isOpen) return;
      if (history.state && history.state.abrModal) history.back();
      else finish();
    }
    function finish() {
      if (!isOpen) return;
      isOpen = false;
      runClosers();
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      body.innerHTML = "";
      root.hidden = true;
      root.classList.remove("paper-mode");
      document.body.classList.remove("modal-open");
      onFinish.forEach(function (fn) { fn(); });
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }
    return {
      init: init, open: open, close: close,
      isOpen: function () { return isOpen; },
      afterClose: function (fn) { onFinish.push(fn); }
    };
  })();

  function popHeader(kicker, title, sub) {
    return el("header", { class: "pop-head" }, [
      kicker ? el("p", { class: "kicker", text: kicker }) : null,
      el("h2", { class: "pop-title", text: title }),
      sub ? el("p", { class: "pop-sub", text: sub }) : null
    ]);
  }

  /* ---------------- A gentle countdown timer ---------------- */
  function countdown(seconds, onTick, onEnd) {
    var left = seconds, id = null;
    function fmt(s) { return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
    return {
      start: function () {
        if (id) return;
        id = setInterval(function () {
          left = Math.max(0, left - 1);
          onTick(fmt(left), left);
          if (!left) { clearInterval(id); id = null; if (onEnd) onEnd(); }
        }, 1000);
      },
      stop: function () { if (id) clearInterval(id); id = null; },
      running: function () { return !!id; },
      elapsed: function () { return seconds - left; },
      label: function () { return fmt(left); }
    };
  }

  /* ---------------- The AI coach ----------------
     Two ways to connect:
     1. Personal: your own Claude API key, saved only on this device (direct mode).
     2. Shared: a server address in config.js (the optional Cloudflare server). */
  var VERSION = (function () { var m = (document.currentScript && document.currentScript.src || "").match(/v=(\d+)/); return m ? m[1] : "1"; })();
  var KEY_STORE = "abr:coach-key";
  function serverUrl() { return ((window.APP_CONFIG && window.APP_CONFIG.feedbackServer) || "").replace(/\/+$/, ""); }
  function coachKey() { try { return localStorage.getItem(KEY_STORE) || ""; } catch (e) { return ""; } }
  function setCoachKey(k) { try { if (k) localStorage.setItem(KEY_STORE, k); else localStorage.removeItem(KEY_STORE); } catch (e) { /* storage blocked */ } }
  function coachReady() { return !!(coachKey() || serverUrl()); }
  // The path is relative to this file (js/), not to the page.
  function direct() { return import("./coach-direct.mjs?v=" + VERSION); }

  /** Sends a task to the coach. Resolves with the coach's answer, rejects with a friendly message. */
  function askCoach(payload) {
    var key = coachKey(), url = serverUrl();
    if (key) {
      return direct().catch(function () { throw new Error("The coach could not be loaded. Check your internet and reload the page."); })
        .then(function (m) { return m.ask(key, payload); });
    }
    if (!url) return Promise.reject(new Error("The AI coach is not connected yet. Open “Coach settings” to connect it."));
    return fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) })
      .catch(function () { throw new Error("No connection to the coach. Check your internet and try again."); })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (data) {
          if (!res.ok || !data.result) throw new Error(data.error || "The coach could not answer. Please try again.");
          return data.result;
        });
      });
  }

  /** Pop-up where you paste (or remove) your own Claude API key. */
  function openCoachSettings(onDone) {
    Modal.open(function (body) {
      var has = !!coachKey();
      body.appendChild(popHeader("Coach settings", has ? "Your coach is connected" : "Connect your AI coach",
        "The coach uses Claude. Paste your own Claude API key: it is saved only in this browser, on this device."));
      var input = el("input", { type: "password", class: "field", placeholder: has ? "•••••••• (saved)" : "sk-ant-…", autocomplete: "off", spellcheck: "false", "aria-label": "Claude API key" });
      var msg = el("p", { class: "form-error", "aria-live": "polite" });
      var save = el("button", { type: "button", class: "btn", text: "Save and check", onclick: function () {
        var k = input.value.trim();
        if (!k) { msg.textContent = "Paste your key first."; return; }
        save.disabled = true; save.textContent = "Checking…"; msg.textContent = "";
        direct().then(function (m) { return m.verify(k); }, function () { return { ok: false, message: "The coach could not be loaded. Check your internet." }; })
          .then(function (r) {
            save.disabled = false; save.textContent = "Save and check";
            if (!r.ok) { msg.textContent = r.message; return; }
            setCoachKey(k);
            toast("✓ Your coach is connected");
            Modal.close();
            if (onDone) onDone();
          });
      } });
      body.appendChild(el("label", { class: "field-label" }, ["Claude API key", input]));
      body.appendChild(msg);
      body.appendChild(el("div", { class: "actions" }, [
        save,
        has ? el("button", { type: "button", class: "btn-link", text: "Remove the key from this device", onclick: function () {
          setCoachKey(""); toast("The key was removed"); Modal.close(); if (onDone) onDone();
        } }) : null
      ]));
      body.appendChild(el("div", { class: "think" }, [
        el("strong", { text: "Where do I get a key?" }),
        el("p", { text: "At console.anthropic.com: create an account, add a little credit under Billing, set a monthly limit under Limits, then API Keys → Create Key. Each piece of feedback costs about one US cent." })
      ]));
      body.appendChild(el("p", { class: "muted", text: "Only use your key on your own device. Anyone who uses this browser could use the coach with your key." }));
    }, { label: "Coach settings" });
  }

  /* ---------------- What a given day contains ---------------- */
  function languageFor(k, levelOverride) {
    var s = Store.settings();
    var lang = C.language[s.language];
    var langName = (C.languageOptions.find(function (o) { return o.code === s.language; }) || {}).name || s.language;
    if (!lang) return { available: false, notice: langName + " is coming soon. Choose French to practise today.", langName: langName };
    var want = levelOverride || s.level;
    var level = C.levelOptions.indexOf(want) >= 0 ? want : C.levelOptions[0], notice = "";
    var days = lang.levels[level];
    if (!days) {
      var first = Object.keys(lang.levels)[0];
      days = lang.levels[first];
      notice = "The " + level + " level is coming soon. Showing " + first + " for now.";
      level = first;
    }
    var n = ((dayNumber(k) % days.length) + days.length) % days.length;
    var day = buildLangDay(days, n, k, level);
    return { available: true, code: s.language, langName: lang.name, speechLang: lang.speechLang, level: level, day: day, notice: notice,
      swapsLeftFor: function (slot) { return MAX_SWAPS - swapsOf(k, level).filter(function (x) { return x.slot === slot; }).length; } };
  }

  /* ---- Words of a day. A word you already know can be swapped: 3 times for each word, each day. ---- */
  var MAX_SWAPS = 3;
  function wordsPool(days, level) {
    var out = [], pre = (level || "b").charAt(0);
    days.forEach(function (d, i) { d.words.forEach(function (w, j) { if (!w.id) w.id = (pre === "b" ? "d" : pre) + i + "w" + j; w.theme = w.theme || d.theme; w.tag = w.tag || d.tag; out.push(w); }); });
    return out;
  }
  function swapsOf(k, level) {
    var all; try { all = JSON.parse(Store.answer(k, "lang:swaps") || "[]"); } catch (e) { all = []; }
    return level ? all.filter(function (x) { return (x.level || "beginner") === level; }) : all;
  }
  /** What the three words share. Swapped words can come from other themes: then both are named. */
  var KIND_PLURAL = { adverb: "adverbs", verb: "verbs", noun: "nouns", adjective: "adjectives", expression: "expressions", connector: "connectors", preposition: "prepositions" };
  function themeOf(words, base) {
    var themes = [], tags = [], kinds = [];
    words.forEach(function (w) {
      var t = w.theme || base.theme, tag = w.tag || (t || "").split(":")[0].toLowerCase();
      if (t && themes.indexOf(t) < 0) themes.push(t);
      if (tag && tags.indexOf(tag) < 0) tags.push(tag);
      var kd = (w.kind || "").split(/[ ,(]/)[0];
      if (kinds.indexOf(kd) < 0) kinds.push(kd);
    });
    if (themes.length <= 1) return themes[0] || "3 new words";
    var list = tags.length > 1 ? tags.slice(0, -1).join(", ") + " & " + tags[tags.length - 1] : tags[0];
    return kinds.length === 1 && KIND_PLURAL[kinds[0]] ? "Useful " + KIND_PLURAL[kinds[0]] + ": " + list : "A mix: " + list;
  }
  /** One short word for what today's words are about (e.g. "Time"): the tag most of them share. */
  function keywordOf(words, base) {
    var count = {}, best = base.tag || "", top = 0;
    words.forEach(function (w) { var t = w.tag || base.tag; if (t) count[t] = (count[t] || 0) + 1; });
    Object.keys(count).forEach(function (t) { if (count[t] > top || (count[t] === top && t === base.tag)) { top = count[t]; best = t; } });
    return best ? best.charAt(0).toUpperCase() + best.slice(1) : "";
  }
  function buildLangDay(days, n, k, level) {
    var pool = wordsPool(days, level), base = days[n];
    var words = base.words.slice();
    swapsOf(k, level).forEach(function (sw) {
      var w = pool.find(function (x) { return x.id === sw.to; });
      if (w && words[sw.slot]) words[sw.slot] = w;
    });
    var exercises;
    if (words.every(function (w) { return w.practice; })) {
      exercises = words.map(function (w) { return Object.assign({ type: "blank", word: w.word }, w.practice.blank); })
        .concat(words.map(function (w) { return Object.assign({ type: "rewrite", word: w.word }, w.practice.rewrite); }));
    } else exercises = base.exercises || [];
    return { words: words, exercises: exercises, index: n, theme: themeOf(words, base), keyword: keywordOf(words, base) };
  }
  /** Replace the word in `slot` with a new one the user has not met yet. */
  function swapWord(k, slot) {
    var L = languageFor(k);
    if (!L.available || L.swapsLeftFor(slot) <= 0) return false;
    var days = C.language[L.code].levels[L.level], pool = wordsPool(days, L.level);
    var seen = {};
    learnedWords().forEach(function (w) { seen[w.id] = 1; });
    L.day.words.forEach(function (w) { seen[w.id] = 1; });
    swapsOf(k).forEach(function (sw) { seen[sw.from] = 1; seen[sw.to] = 1; });
    // prefer a word with the same kind (an adverb for an adverb…), so the day keeps its shape
    var cur = L.day.words[slot], start = ((L.day.index + 1) * 3 + slot * 7) % pool.length, next = null, fallback = null;
    for (var i = 0; i < pool.length && !next; i++) {
      var c = pool[(start + i) % pool.length];
      if (seen[c.id]) continue;
      if (c.kind === cur.kind) next = c; else if (!fallback) fallback = c;
    }
    next = next || fallback;
    if (!next) return false;
    var list = swapsOf(k);
    list.push({ level: L.level, slot: slot, from: cur.id, to: next.id });
    // answers of the swapped word's exercises start empty again
    Store.setAnswer(k, "lang:" + slot, ""); Store.setAnswer(k, "lang:" + (slot + 3), "");
    Store.setAnswer(k, "lang:swaps", JSON.stringify(list));
    return true;
  }
  /** Every word from days the user marked as done (at any level): the personal vocabulary. */
  function learnedWords() {
    var out = [], seen = {}, code = Store.settings().language;
    if (!C.language[code]) return out;
    Store.allDates().slice().sort().forEach(function (k) {
      C.levelOptions.forEach(function (level) {
        if (!Store.isDone(k, "lang-" + code + "-" + level)) return;
        var L = languageFor(k, level);
        if (!L.available) return;
        L.day.words.forEach(function (w) { if (!seen[w.id]) { seen[w.id] = 1; out.push(w); } });
      });
    });
    return out;
  }

  /** Picks today's item from a pool, following the user's interests.
      Each kind of content takes a different interest, so the day mixes fields. */
  function pickByInterest(list, k, offset) {
    var interests = Store.settings().interests || [];
    if (interests.length) {
      var topic = interests[(((dayNumber(k) + offset) % interests.length) + interests.length) % interests.length];
      var exact = list.filter(function (x) { return x.topic === topic; });
      if (exact.length) return pick(exact, k, offset);
    }
    var pool = list.filter(function (x) { return interests.indexOf(x.topic) >= 0; });
    return pick(pool.length ? pool : list, k, offset);
  }

  /** News with a date is shown only while it is fresh (45 days); undated news never expires. */
  function freshNews(k) {
    var today = dayNumber(k);
    return C.news.filter(function (n) { return !n.date || (today - dayNumber(n.date) <= 45 && today - dayNumber(n.date) >= 0); });
  }

  function exploreFor(k) {
    var poem = pickByInterest(C.poems, k, 3), song = pickByInterest(C.songs, k, 5);
    return [
      { kind: "article", data: pickByInterest(C.articles, k, 0) },
      { kind: "news", data: pickByInterest(freshNews(k), k, 1) },
      { kind: "video", data: pickByInterest(C.videos, k, 2) },
      { kind: "song", data: song },
      { kind: "poem", data: poem }
    ].map(function (x) {
      var d = x.data, title = d.title;
      if (x.kind === "song") title = d.title + " — " + d.artist;
      if (x.kind === "poem") title = d.title + " — " + d.poet;
      if (x.kind === "news") title = d.title + " · " + d.source;
      x.item = { id: d.id, title: title, type: x.kind, topic: d.topic };
      return x;
    });
  }

  /** The "finishable" items of a day (each one lights a star). */
  function dayItems(k) {
    var book = Store.currentBook();
    var a = Store.artic(k);
    var bookTitle = (a.read && a.read.title) || (book && book.title) || "your book";
    var topic = (a.read && a.read.topic) || (book && book.topic) || "language";
    var creative = pick(C.creative, k), moment = pick(C.moments, k), lang = languageFor(k);
    var items = {
      read: { id: "artic-read", title: "Read " + (a.read ? "p. " + a.read.from + (a.read.to > a.read.from ? "–" + a.read.to : "") + " of " : "") + bookTitle, type: "reading", topic: topic },
      speak: { id: "artic-speak", title: "Spoke about " + bookTitle, type: "speaking", topic: topic },
      write: { id: "artic-write", title: "Wrote about " + bookTitle, type: "writing", topic: "language" },
      creative: { id: creative.id, title: creative.title, type: "creative", topic: creative.topic },
      moment: { id: moment.id, title: moment.title, type: "moment", topic: moment.topic }
    };
    if (lang.available) {
      items.lang = { id: "lang-" + lang.code + "-" + lang.level, type: "language", topic: "language",
        title: lang.langName + " words: " + lang.day.words.map(function (w) { return w.word; }).join(", ") };
    }
    return { items: items, list: Object.keys(items).map(function (x) { return items[x]; }), creative: creative, moment: moment, lang: lang };
  }

  function doneCount(k) {
    var d = Store.dayData(k);
    return d ? Object.keys(d.done || {}).length : 0;
  }

  /** Honest totals for the progress and finish screens. */
  function totals() {
    var t = { pages: 0, books: 0, learned: 0, spokenSeconds: 0, wordsWritten: 0, practiceDays: 0, starCount: Store.stars().length };
    var bookIds = {}, terms = {};
    Store.allDates().forEach(function (k) {
      var a = Store.artic(k);
      if (a.read) { t.pages += Math.max(1, a.read.to - a.read.from + 1); bookIds[a.read.bookId] = true; }
      if (a.speak) t.spokenSeconds += a.speak.seconds || 0;
      if (a.write && a.write.text) t.wordsWritten += wordCount(a.write.text);
      if (a.finished) t.practiceDays++;
      learnedOn(k).forEach(function (x) { terms[x.term.toLowerCase()] = true; });
    });
    t.books = Object.keys(bookIds).length;
    t.learned = Object.keys(terms).length;
    return t;
  }

  /** Words, phrases, idioms and sentence patterns the coach gave on a day. */
  function learnedOn(k) {
    var a = Store.artic(k), out = [];
    var c = a.coach && !a.coach.skipped ? a.coach : null;
    if (c) {
      (c.words || []).forEach(function (w) { out.push({ term: w.word, kind: "word", meaning: w.meaning, example: w.example }); });
      if (c.phrase && c.phrase.text) out.push({ term: c.phrase.text, kind: c.phrase.kind || "phrase", meaning: c.phrase.meaning, example: c.phrase.example });
    }
    var f = a.write && a.write.feedback;
    if (f) {
      if (f.pattern && f.pattern.pattern) out.push({ term: f.pattern.pattern, kind: "pattern", meaning: f.pattern.meaning, example: f.pattern.example });
      (f.idioms || []).forEach(function (i) { out.push({ term: i.idiom, kind: "idiom", meaning: i.meaning, example: i.example }); });
    }
    return out;
  }

  window.ABR = {
    C: C, TODAY: TODAY, pad: pad, keyOf: keyOf, dateOf: dateOf, dayNumber: dayNumber, addDays: addDays, pretty: pretty,
    editionNo: editionNo, pick: pick, el: el, topicLabel: topicLabel, cap: cap, stop: stop, wordCount: wordCount, ICON: ICON,
    speak: speak, speakButton: speakButton, toast: toast, doneButton: doneButton, refreshDoneButtons: refreshDoneButtons,
    autosize: autosize, notesArea: notesArea, Modal: Modal, popHeader: popHeader, countdown: countdown,
    serverUrl: serverUrl, askCoach: askCoach, coachReady: coachReady, openCoachSettings: openCoachSettings, languageFor: languageFor, exploreFor: exploreFor, dayItems: dayItems,
    doneCount: doneCount, totals: totals, learnedOn: learnedOn, swapWord: swapWord, learnedWords: learnedWords, views: {}
  };
})();
