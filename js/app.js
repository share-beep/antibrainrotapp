/* =====================================================================
   APP — builds the dashboard, the cards and the pop-ups.
   Content comes from content.js, saving goes through storage.js,
   the night sky is drawn by sky.js.
   ===================================================================== */

(function () {
  var C = window.CONTENT;

  /* ------------------------------------------------------------------
     Dates
     ------------------------------------------------------------------ */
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

  // You can preview another day by adding ?date=2026-12-01 to the address.
  function todayKey() {
    var q = new URLSearchParams(location.search).get("date");
    if (q && /^\d{4}-\d{2}-\d{2}$/.test(q)) return q;
    return keyOf(new Date());
  }
  var TODAY = todayKey();

  function pick(list, k) {
    var n = dayNumber(k);
    return list[((n % list.length) + list.length) % list.length];
  }

  /* ------------------------------------------------------------------
     What is in the edition of a given day
     ------------------------------------------------------------------ */
  function languageFor(k) {
    var s = Store.settings();
    var lang = C.language[s.language];
    var langName = (C.languageOptions.find(function (o) { return o.code === s.language; }) || {}).name || s.language;
    if (!lang) return { available: false, notice: langName + " is coming soon. Choose French to practise today.", langName: langName };
    var level = s.level, notice = "";
    var days = lang.levels[level];
    if (!days) {
      var first = Object.keys(lang.levels)[0];
      days = lang.levels[first];
      notice = "The " + level + " level is coming soon. Showing " + first + " for now.";
      level = first;
    }
    var index = ((dayNumber(k) % days.length) + days.length) % days.length;
    return { available: true, code: s.language, langName: lang.name, speechLang: lang.speechLang, level: level, day: days[index], notice: notice };
  }

  function editionFor(k) {
    var lang = languageFor(k);
    var e = {
      recs: pick(C.editions, k).recs,
      poem: pick(C.poems, k),
      song: pick(C.songs, k),
      creative: pick(C.creative, k),
      moment: pick(C.moments, k),
      lang: lang
    };
    // "items" = everything that can be finished today (each one = a star)
    e.items = {};
    e.recs.forEach(function (r) { e.items[r.id] = { id: r.id, title: r.title, type: r.type, topic: r.topic }; });
    e.items.poem = { id: e.poem.id, title: e.poem.title + " — " + e.poem.poet, type: "poem", topic: e.poem.topic };
    e.items.song = { id: e.song.id, title: e.song.title + " — " + e.song.artist, type: "song", topic: e.song.topic };
    e.items.creative = { id: e.creative.id, title: e.creative.title, type: "creative", topic: e.creative.topic };
    e.items.moment = { id: e.moment.id, title: e.moment.title, type: "moment", topic: e.moment.topic };
    if (lang.available) {
      e.items.lang = {
        id: "lang-" + lang.code + "-" + lang.level, type: "language", topic: "language",
        title: lang.langName + " words: " + lang.day.words.map(function (w) { return w.word; }).join(", ")
      };
    }
    e.items.express = { id: "express", title: "Express: your thoughts on today's edition", type: "practice", topic: "language" };
    e.list = Object.keys(e.items).map(function (key) { return e.items[key]; });
    return e;
  }

  function doneCount(k) {
    var d = Store.dayData(k);
    return d ? Object.keys(d.done || {}).length : 0;
  }

  /* ------------------------------------------------------------------
     Small helpers
     ------------------------------------------------------------------ */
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
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function stop(e) { e.stopPropagation(); }

  var ICON = {
    muted: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    speaker: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    box: '<svg class="box-svg" viewBox="0 0 120 100" aria-hidden="true">' +
      '<g class="box-lid"><rect x="14" y="22" width="92" height="18" rx="4" fill="#fff" stroke="currentColor" stroke-width="2.2"/><path d="M60 22v18" stroke="currentColor" stroke-width="2.2"/>' +
      '<path d="M60 22c-10-14-26-12-22-3 3 6 22 3 22 3zM60 22c10-14 26-12 22-3-3 6-22 3-22 3z" fill="#fff" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></g>' +
      '<rect x="20" y="40" width="80" height="52" rx="4" fill="#fff" stroke="currentColor" stroke-width="2.2"/><path d="M60 40v52" stroke="currentColor" stroke-width="2.2"/></svg>'
  };

  /* ------------------------------------------------------------------
     Text to speech (built into the browser, free)
     ------------------------------------------------------------------ */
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

  /* ------------------------------------------------------------------
     "Done" / "Read" buttons → each one adds a star
     ------------------------------------------------------------------ */
  function setDoneState(b, done) {
    var label = b.getAttribute("data-label");
    b.classList.toggle("is-done", done);
    b.setAttribute("aria-pressed", done ? "true" : "false");
    b.textContent = done ? "✓ " + (label === "Read" ? "Read" : "Done") : label;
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

  /* ------------------------------------------------------------------
     Notes area — saves by itself, notes can be edited and deleted
     ------------------------------------------------------------------ */
  function autosize(ta) { ta.style.height = "auto"; ta.style.height = ta.scrollHeight + 2 + "px"; }

  function notesArea(date, ctx, label) {
    var wrap = el("section", { class: "notes" });
    var statusEl;
    var statusTimer;
    function saved() {
      statusEl.textContent = "Saved";
      statusEl.classList.add("show");
      clearTimeout(statusTimer);
      statusTimer = setTimeout(function () { statusEl.classList.remove("show"); }, 1200);
    }
    function render() {
      wrap.innerHTML = "";
      statusEl = el("span", { class: "notes-status", "aria-live": "polite" });
      wrap.appendChild(el("div", { class: "notes-head" }, [el("h3", { text: "Notes" }), statusEl]));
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
      var ta = el("textarea", { class: "note-text composer", rows: 2, placeholder: "Write a note… it saves by itself.", "aria-label": "New note" });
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

  /* ------------------------------------------------------------------
     Pop-up (modal)
     ------------------------------------------------------------------ */
  var Modal = (function () {
    var root, panel, body, closers = [], isOpen = false;

    function init() {
      root = document.getElementById("modal");
      panel = root.querySelector(".modal-panel");
      body = root.querySelector(".modal-body");
      root.addEventListener("click", function (e) { if (e.target === root) close(); });
      root.querySelector(".modal-close").addEventListener("click", close);
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && isOpen) close(); });
      window.addEventListener("popstate", function () { if (isOpen) finish(); });
    }

    function open(build, opts) {
      opts = opts || {};
      runClosers();
      body.innerHTML = "";
      panel.classList.toggle("dark", !!opts.dark);
      panel.setAttribute("aria-label", opts.label || "Details");
      if (!isOpen) {
        isOpen = true;
        lastFocus = document.activeElement;
        history.pushState({ abrModal: true }, "");
        root.hidden = false;
        document.body.classList.add("modal-open");
      }
      body.scrollTop = 0;
      panel.scrollTop = 0;
      build(body, { onClose: function (fn) { closers.push(fn); } });
      panel.focus({ preventScroll: true });
    }
    var lastFocus = null;
    function runClosers() { closers.forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } }); closers = []; }

    function close() {
      if (!isOpen) return;
      if (history.state && history.state.abrModal) history.back(); // triggers popstate → finish()
      else finish();
    }
    function finish() {
      if (!isOpen) return;
      isOpen = false;
      runClosers();
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      body.innerHTML = ""; // also stops any video
      root.hidden = true;
      document.body.classList.remove("modal-open");
      renderGrid();
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }
    return { init: init, open: open, close: close, isOpen: function () { return isOpen; } };
  })();

  function popHeader(kicker, title, sub) {
    return el("header", { class: "pop-head" }, [
      el("p", { class: "kicker", text: kicker }),
      el("h2", { class: "pop-title", text: title }),
      sub ? el("p", { class: "pop-sub", text: sub }) : null
    ]);
  }

  /* ------------------------------------------------------------------
     Header: title + Curiosity Map preview
     ------------------------------------------------------------------ */
  var headerSky;
  function renderHeader() {
    var ed = editionFor(TODAY);
    var no = dayNumber(TODAY) - dayNumber("2026-01-01") + 1;
    document.getElementById("edition-date").textContent = pretty(TODAY) + " · Edition No. " + no;
    updateHeaderStats(ed);

    var hero = document.getElementById("sky-hero");
    if (!headerSky) {
      headerSky = new SkyView(hero.querySelector(".sky-wrap"), { interactive: false, pauseWhen: Modal.isOpen });
      hero.addEventListener("click", openMap);
      hero.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openMap(); } });
    }
  }
  function updateHeaderStats(ed) {
    ed = ed || editionFor(TODAY);
    var all = Store.stars(), mine = all.filter(function (s) { return s.bright; }).length;
    document.getElementById("sky-stats").textContent = all.length
      ? all.length + (all.length === 1 ? " star" : " stars") + " · " + mine + " yours"
      : "No stars yet";
    var done = ed.list.filter(function (i) { return Store.isDone(TODAY, i.id); }).length;
    var meter = document.getElementById("today-meter");
    meter.innerHTML = "";
    meter.appendChild(el("span", { class: "meter-bar" }, el("span", { style: "width:" + Math.round(done / ed.list.length * 100) + "%" })));
    meter.appendChild(el("span", { class: "meter-text", text: done >= ed.list.length ? "Today's edition is complete. See you tomorrow." : "Today: " + done + " of " + ed.list.length + " done" }));
  }

  /* ------------------------------------------------------------------
     Full Curiosity Map pop-up
     ------------------------------------------------------------------ */
  function openMap() {
    Modal.open(function (body, m) {
      function seg(value, text) {
        return el("button", {
          type: "button", class: "seg-btn" + (Store.settings().skyFilter === value ? " on" : ""), text: text,
          "aria-pressed": Store.settings().skyFilter === value ? "true" : "false",
          onclick: function () {
            Store.setSetting("skyFilter", value);
            toggle.querySelectorAll(".seg-btn").forEach(function (b) { b.classList.toggle("on", b === this); b.setAttribute("aria-pressed", b === this ? "true" : "false"); }, this);
          }
        });
      }
      var toggle = el("div", { class: "seg", role: "group", "aria-label": "Which stars to show" }, [seg("all", "Everything"), seg("mine", "Only my stars")]);
      var all = Store.stars();
      body.appendChild(el("header", { class: "map-head" }, [
        el("div", {}, [
          el("p", { class: "kicker", text: "Curiosity Map" }),
          el("h2", { class: "pop-title", text: "Your night sky" }),
          el("p", { class: "pop-sub", id: "map-count", text: all.length + (all.length === 1 ? " star" : " stars") + " · " + all.filter(function (x) { return x.bright; }).length + " yours" })
        ]),
        toggle
      ]));
      var wrap = el("div", { class: "sky-wrap sky-full" });
      body.appendChild(wrap);
      body.appendChild(el("p", { class: "map-hint", text: "Tap a star to see what it was. Double-tap it to make it bright: “this is MY star”. Each topic has its own region; as stars gather, they form constellations." }));
      body.appendChild(notesArea(TODAY, "map", "Curiosity Map"));
      requestAnimationFrame(function () {
        var view = new SkyView(wrap, { interactive: true });
        m.onClose(function () { view.destroy(); });
      });
    }, { dark: true, label: "Curiosity Map" });
  }

  /* ------------------------------------------------------------------
     Dashboard grid
     ------------------------------------------------------------------ */
  function card(area, kicker, children, onOpen, extraClass) {
    var c = el("article", {
      class: "card card-" + area + (extraClass ? " " + extraClass : ""),
      tabindex: onOpen ? "0" : null, role: onOpen ? "button" : null
    }, [el("p", { class: "kicker", text: kicker }), children]);
    if (onOpen) {
      c.addEventListener("click", onOpen);
      c.addEventListener("keydown", function (e) { if (e.target === c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); onOpen(); } });
    }
    return c;
  }

  function renderGrid() {
    var grid = document.getElementById("grid");
    var ed = editionFor(TODAY);
    grid.innerHTML = "";
    grid.appendChild(progressCard());
    grid.appendChild(practiceCard(ed));
    grid.appendChild(poemCard(ed));
    grid.appendChild(songCard(ed));
    grid.appendChild(creativeCard(ed));
    grid.appendChild(momentCard(ed));
    grid.appendChild(languageCard(ed));
    updateHeaderStats(ed);
  }

  /* ---- 1. My Progress ---- */
  function weekKeys(k) {
    var d = dateOf(k), wd = (d.getDay() + 6) % 7; // Monday = 0
    var monday = addDays(k, -wd), out = [];
    for (var i = 0; i < 7; i++) out.push(addDays(monday, i));
    return out;
  }
  function streak() {
    var k = doneCount(TODAY) ? TODAY : addDays(TODAY, -1), n = 0;
    while (doneCount(k) > 0) { n++; k = addDays(k, -1); }
    return n;
  }
  function weekChart(big) {
    var keys = weekKeys(TODAY), letters = ["M", "T", "W", "T", "F", "S", "S"];
    var svg = '<svg class="chart" viewBox="0 0 154 64" role="img" aria-label="Days practised this week">';
    keys.forEach(function (k, i) {
      var n = doneCount(k), x = i * 22 + 4, h = n ? 8 + Math.min(n, 8) / 8 * 38 : 3;
      var isToday = k === TODAY;
      svg += '<rect x="' + x + '" y="' + (50 - h) + '" width="14" height="' + h + '" rx="4" fill="' + (n ? "currentColor" : "#d6d6d6") + '"><title>' + pretty(k, false) + ": " + n + " done</title></rect>";
      svg += '<text x="' + (x + 7) + '" y="62" text-anchor="middle" font-size="8" font-weight="' + (isToday ? 700 : 400) + '" fill="currentColor" opacity="' + (isToday ? 1 : 0.55) + '">' + letters[i] + "</text>";
      if (isToday) svg += '<circle cx="' + (x + 7) + '" cy="' + (50 - h - 5) + '" r="1.6" fill="currentColor"/>';
    });
    svg += "</svg>";
    return el("div", { class: "chart-wrap" + (big ? " big" : ""), html: svg });
  }
  function progressCard() {
    var days = weekKeys(TODAY).filter(function (k) { return doneCount(k) > 0; }).length;
    var st = streak();
    return card("progress", "My Progress", [
      el("h3", { class: "card-title", text: days + " of 7 days" }),
      el("p", { class: "card-sub", text: "practised this week" + (st > 1 ? " · " + st + "-day streak" : "") }),
      weekChart(false),
      el("span", { class: "more", html: "Details " + ICON.arrow })
    ], openProgress);
  }
  function openProgress() {
    Modal.open(function (body) {
      var all = Store.stars();
      var practiced = Store.allDates().filter(function (k) { return doneCount(k) > 0; }).length;
      body.appendChild(popHeader("My Progress", "How your practice is growing", "A quiet record. No pressure, no points."));
      body.appendChild(el("div", { class: "stat-row" }, [
        stat(practiced, "days practised"), stat(streak(), "day streak"), stat(all.length, "stars"), stat(all.filter(function (s) { return s.bright; }).length, "your stars")
      ]));
      body.appendChild(el("h3", { class: "sec-title", text: "This week" }));
      body.appendChild(weekChart(true));

      body.appendChild(el("h3", { class: "sec-title", text: "Your curiosity by topic" }));
      var counts = {};
      all.forEach(function (s) { counts[s.topic] = (counts[s.topic] || 0) + 1; });
      var max = Math.max.apply(null, [1].concat(Object.keys(counts).map(function (k) { return counts[k]; })));
      body.appendChild(el("div", { class: "topic-bars" }, Object.keys(C.topics).map(function (t) {
        var n = counts[t] || 0;
        return el("div", { class: "topic-bar" }, [
          el("span", { class: "tb-label", text: topicLabel(t) }),
          el("span", { class: "tb-track" }, el("span", { class: "tb-fill", style: "width:" + (n / max * 100) + "%" })),
          el("span", { class: "tb-n", text: String(n) })
        ]);
      })));

      body.appendChild(el("h3", { class: "sec-title", text: "Last 4 weeks" }));
      var cells = [];
      for (var i = 27; i >= 0; i--) {
        var k = addDays(TODAY, -i), n = doneCount(k);
        cells.push(el("span", { class: "day-cell" + (n ? " on" : "") + (k === TODAY ? " today" : ""), title: pretty(k) + ": " + n + " done" }));
      }
      body.appendChild(el("div", { class: "day-cells" }, cells));
      body.appendChild(el("p", { class: "placeholder", text: "More detailed insights (speaking, writing, vocabulary growth) are coming soon." }));
      body.appendChild(notesArea(TODAY, "progress", "My Progress"));
    }, { label: "My Progress" });
  }
  function stat(n, label) { return el("div", { class: "stat" }, [el("strong", { text: String(n) }), el("span", { text: label })]); }

  /* ---- 2. Daily Practice ---- */
  function practiceCard(ed) {
    var recs = ed.recs.map(function (r) {
      return el("div", {
        class: "rec", tabindex: "0", role: "button", "aria-label": "Open " + r.title,
        onclick: function (e) { e.stopPropagation(); openRec(r); },
        onkeydown: function (e) { if (e.target === this && e.key === "Enter") { e.stopPropagation(); openRec(r); } }
      }, [
        el("span", { class: "rec-type", text: cap(r.type) + " · " + topicLabel(r.topic) }),
        el("strong", { class: "rec-title", text: r.title }),
        el("span", { class: "rec-by", text: r.by }),
        el("div", { class: "rec-foot" }, [el("span", { class: "rec-min", text: r.minutes + " min" }), doneButton(TODAY, ed.items[r.id], "Read")])
      ]);
    });
    return card("practice", "Daily Practice", [
      el("h3", { class: "card-title big", text: "Two steps. Then you're done." }),
      el("div", { class: "step" }, [
        el("div", { class: "step-head" }, [el("span", { class: "step-no", text: "1" }), el("div", {}, [el("strong", { text: "Explore" }), el("span", { text: "Today's Edition · 3 picks for you" })])]),
        el("div", { class: "recs" }, recs)
      ]),
      el("div", { class: "step" }, [
        el("div", { class: "step-head" }, [el("span", { class: "step-no", text: "2" }), el("div", {}, [el("strong", { text: "Express" }), el("span", { text: "Say or write what you think" })])]),
        el("div", {
          class: "express-tile", tabindex: "0", role: "button",
          onclick: function (e) { e.stopPropagation(); openExpress(); },
          onkeydown: function (e) { if (e.key === "Enter") { e.stopPropagation(); openExpress(); } }
        }, [
          el("span", { class: "chip", text: "Short · 2 min" }), el("span", { class: "chip", text: "Deep · 5 min" }),
          el("span", { class: "soon", html: (Store.chat(TODAY, "express").length ? "Continue" : "Talk to your coach") + " " + ICON.arrow })
        ])
      ])
    ], function () { openPractice(ed); });
  }
  function openPractice(ed) {
    Modal.open(function (body) {
      body.appendChild(popHeader("Daily Practice", "Today's Edition", pretty(TODAY) + " · three things chosen for you. That's all. The day is finishable."));
      body.appendChild(el("div", { class: "rec-list" }, ed.recs.map(function (r) {
        return el("div", { class: "rec-row", onclick: function () { openRec(r); } }, [
          el("div", {}, [
            el("span", { class: "rec-type", text: cap(r.type) + " · " + topicLabel(r.topic) + " · " + r.minutes + " min" }),
            el("strong", { class: "rec-title", text: r.title }),
            el("p", { class: "rec-sum", text: r.summary })
          ]),
          doneButton(TODAY, ed.items[r.id], "Read")
        ]);
      })));
      body.appendChild(el("div", { class: "express-tile wide", onclick: openExpress }, [
        el("strong", { text: "Step 2 · Express" }), el("span", { class: "soon", html: "Talk to your coach " + ICON.arrow })
      ]));
      body.appendChild(notesArea(TODAY, "practice", "Daily Practice"));
    }, { label: "Daily Practice" });
  }
  function openRec(r) {
    var ed = editionFor(TODAY);
    Modal.open(function (body) {
      body.appendChild(popHeader(cap(r.type) + " · " + topicLabel(r.topic) + " · " + r.minutes + " min", r.title, r.by));
      body.appendChild(el("p", { class: "lead", text: r.summary }));
      body.appendChild(el("div", { class: "think" }, [el("strong", { text: "Think about it" }), el("p", { text: r.why })]));
      body.appendChild(el("div", { class: "actions" }, [
        el("a", { class: "btn", href: r.link, target: "_blank", rel: "noopener", html: r.linkLabel + " " + ICON.arrow }),
        doneButton(TODAY, ed.items[r.id], "Read")
      ]));
      body.appendChild(notesArea(TODAY, r.id, cap(r.type) + ": " + r.title));
    }, { label: r.title });
  }
  function openExpress() {
    var ed = editionFor(TODAY);
    var server = (window.APP_CONFIG && window.APP_CONFIG.feedbackServer || "").replace(/\/+$/, "");
    Modal.open(function (body, m) {
      var mode = Store.settings().expressMode === "deep" ? "deep" : "short";
      body.appendChild(popHeader("Daily Practice · Step 2", "Express", "Write what you think. Your AI coach answers with feedback on your ideas and your English."));

      // Mode switch: Short (2 min) / Deep (5 min)
      function modeBtn(value, text) {
        return el("button", {
          type: "button", class: "seg-btn" + (mode === value ? " on" : ""), text: text, "aria-pressed": mode === value ? "true" : "false",
          onclick: function () { Store.setSetting("expressMode", value); openExpress(); }
        });
      }
      body.appendChild(el("div", { class: "express-top" }, [
        el("div", { class: "seg light", role: "group", "aria-label": "Mode" }, [modeBtn("short", "Short · 2 min"), modeBtn("deep", "Deep · 5 min")]),
        el("span", { class: "timer", id: "express-timer", text: mode === "deep" ? "5:00" : "2:00" })
      ]));
      var question = (C.express && C.express[mode]) || "";
      body.appendChild(el("div", { class: "think" }, [el("strong", { text: "Today's question" }), el("p", { text: question })]));
      body.appendChild(el("p", { class: "meta-line", text: "Today's edition: " + ed.recs.map(function (r) { return r.title; }).join(" · ") }));

      // Conversation
      var thread = el("div", { class: "chat", "aria-live": "polite" });
      body.appendChild(thread);
      function bubble(role, text, extra) {
        return el("div", { class: "msg " + (role === "user" ? "me" : "coach") + (extra ? " " + extra : "") }, [
          el("span", { class: "msg-who", text: role === "user" ? "You" : "Coach" }),
          el("p", { text: text })
        ]);
      }
      function renderThread() {
        thread.innerHTML = "";
        Store.chat(TODAY, "express").forEach(function (msg) { thread.appendChild(bubble(msg.role, msg.text)); });
      }
      renderThread();

      // Writing box (the draft saves by itself)
      var box = el("textarea", { class: "ex-input chat-input", rows: 5, placeholder: "Start writing… (your draft saves by itself)", "aria-label": "Your answer" });
      box.value = Store.answer(TODAY, "express:draft");
      var sendBtn = el("button", { type: "button", class: "btn", text: "Send for feedback" });
      var status = el("p", { class: "chat-status", "aria-live": "polite" });

      // Gentle timer: starts when you begin writing. It never stops you.
      var seconds = mode === "deep" ? 300 : 120, timerId = null;
      function tick() {
        seconds = Math.max(0, seconds - 1);
        var t = document.getElementById("express-timer");
        if (t) t.textContent = seconds ? Math.floor(seconds / 60) + ":" + ("0" + seconds % 60).slice(-2) : "Time's up. Finish your thought.";
        if (!seconds) { clearInterval(timerId); timerId = null; }
      }
      m.onClose(function () { if (timerId) clearInterval(timerId); });

      box.addEventListener("input", function () {
        autosize(box);
        Store.setAnswer(TODAY, "express:draft", box.value);
        if (!timerId && seconds > 0) timerId = setInterval(tick, 1000);
      });
      box.addEventListener("keydown", function (e) { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); send(); } });

      var busy = false;
      function send() {
        var text = box.value.trim();
        if (!text || busy) return;
        if (!server) { status.textContent = "The AI coach is not connected yet. Your text is saved."; return; }
        busy = true; sendBtn.disabled = true; status.textContent = "";
        Store.addChatMessage(TODAY, "express", "user", text);
        box.value = ""; Store.setAnswer(TODAY, "express:draft", ""); autosize(box);
        renderThread();
        var thinking = bubble("assistant", "Reading what you wrote…", "pending");
        thread.appendChild(thinking);
        thinking.scrollIntoView({ behavior: "smooth", block: "nearest" });

        var failed = false;
        var history = Store.chat(TODAY, "express").map(function (msg) { return { role: msg.role, content: msg.text }; });
        fetch(server, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: mode, question: question,
            edition: ed.recs.map(function (r) { return { type: r.type, title: r.title, summary: r.summary }; }),
            messages: history
          })
        }).then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (data) { return { ok: res.ok, data: data }; });
        }).then(function (r) {
          if (r.ok && r.data.reply) {
            Store.addChatMessage(TODAY, "express", "assistant", r.data.reply);
          } else {
            failed = true;
            status.textContent = (r.data && r.data.error) || "The coach could not answer. Please try again.";
          }
        }).catch(function () {
          failed = true;
          status.textContent = "No connection to the coach. Check your internet and try again.";
        }).then(function () {
          // If sending failed, give the text back so nothing is lost.
          if (failed) {
            var d = Store.dayData(TODAY);
            var lastMsg = d.chats.express.pop();
            if (!d.chats.express.length) Store.clearChat(TODAY, "express");
            box.value = lastMsg.text;
            Store.setAnswer(TODAY, "express:draft", box.value);
            autosize(box);
          }
          busy = false; sendBtn.disabled = false;
          renderThread();
          var last = thread.lastElementChild;
          if (last) last.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
      }
      sendBtn.addEventListener("click", send);

      body.appendChild(el("div", { class: "chat-compose" }, [
        box,
        el("div", { class: "actions" }, [
          sendBtn,
          el("span", { class: "muted", text: Store.chat(TODAY, "express").length ? "Reply to your coach, or ask a question." : "Ctrl + Enter also sends." })
        ]),
        status
      ]));
      if (!server) body.appendChild(el("p", { class: "placeholder", text: "The AI coach is not connected yet. You can already write; everything is saved." }));
      body.appendChild(el("div", { class: "actions" }, doneButton(TODAY, ed.items.express, "Done")));
      body.appendChild(notesArea(TODAY, "express", "Express"));
      requestAnimationFrame(function () { autosize(box); });
    }, { label: "Express" });
  }

  /* ---- 3. Poem of the Day ---- */
  function poemCard(ed) {
    var p = ed.poem;
    var first = p.text.split("\n").filter(function (l) { return l.trim(); }).slice(0, 4).join("\n");
    return card("poem", "Poem of the Day", [
      el("h3", { class: "card-title", text: p.title }),
      el("p", { class: "card-sub", text: p.poet + ", " + p.year }),
      el("p", { class: "poem-lines fade", text: first }),
      el("div", { class: "card-foot" }, [el("span", { class: "more", html: "Full poem " + ICON.arrow }), doneButton(TODAY, ed.items.poem, "Read")])
    ], function () { openPoem(ed); });
  }
  function openPoem(ed) {
    var p = ed.poem;
    Modal.open(function (body) {
      body.appendChild(popHeader("Poem of the Day · " + topicLabel(p.topic), p.title, p.poet + ", " + p.year));
      body.appendChild(el("div", { class: "poem-full", text: p.text }));
      body.appendChild(el("div", { class: "about" }, [el("strong", { text: "About " + p.poet }), el("p", { text: p.aboutPoet })]));
      body.appendChild(el("div", { class: "actions" }, [doneButton(TODAY, ed.items.poem, "Read")]));
      body.appendChild(notesArea(TODAY, "poem", "Poem: " + p.title));
    }, { label: p.title });
  }

  /* ---- 4. Song of the Day ---- */
  function songCard(ed) {
    var s = ed.song;
    return card("song", "Song of the Day", [
      el("div", { class: "song-row" }, [
        el("span", { class: "song-icon", html: ICON.muted, title: "Nothing plays until you press play" }),
        el("div", {}, [el("h3", { class: "card-title", text: s.title }), el("p", { class: "card-sub", text: s.artist + " · " + s.year })])
      ]),
      el("div", { class: "card-foot" }, [el("span", { class: "more", html: "Listen " + ICON.arrow }), doneButton(TODAY, ed.items.song, "Done")])
    ], function () { openSong(ed); });
  }
  function openSong(ed) {
    var s = ed.song;
    Modal.open(function (body) {
      body.appendChild(popHeader("Song of the Day · " + topicLabel(s.topic), s.title, s.artist + " · " + s.year));
      body.appendChild(el("div", { class: "video" }, el("iframe", {
        src: "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(s.youtubeId) + "?rel=0",
        title: s.title + " by " + s.artist, loading: "lazy", allowfullscreen: true,
        allow: "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
        referrerpolicy: "strict-origin-when-cross-origin"
      })));
      body.appendChild(el("p", { class: "lead", text: s.note }));
      body.appendChild(el("div", { class: "actions" }, [
        doneButton(TODAY, ed.items.song, "Done"),
        el("a", { class: "btn-link", href: "https://www.youtube.com/watch?v=" + encodeURIComponent(s.youtubeId), target: "_blank", rel: "noopener", text: "Video not loading? Open it on YouTube" })
      ]));
      body.appendChild(notesArea(TODAY, "song", "Song: " + s.title));
    }, { label: s.title });
  }

  /* ---- 5. Daily Creative Prompt ---- */
  function creativeCard(ed) {
    var opened = Store.flag(TODAY, "creative");
    return card("creative", "Daily Creative Prompt", [
      el("div", { class: "box-wrap" + (opened ? " opened" : ""), html: ICON.box }),
      el("p", { class: "card-sub center", text: opened ? "Opened: " + ed.creative.title : "A small task is waiting inside. Tap to open." }),
      opened ? el("div", { class: "card-foot center" }, doneButton(TODAY, ed.items.creative, "Done")) : null
    ], function () { openCreative(ed); });
  }
  function openCreative(ed) {
    var c = ed.creative;
    var already = Store.flag(TODAY, "creative");
    Modal.open(function (body) {
      body.appendChild(popHeader("Daily Creative Prompt", already ? c.title : "Your box for today", null));
      var box = el("div", { class: "box-stage" + (already ? " open" : ""), html: ICON.box });
      var reveal = el("div", { class: "reveal" + (already ? " show" : "") }, [
        el("h3", { class: "reveal-title", text: c.title }),
        el("p", { class: "lead", text: c.task }),
        el("p", { class: "meta-line", text: c.minutes + " min · " + c.materials }),
        el("div", { class: "actions" }, doneButton(TODAY, ed.items.creative, "Done"))
      ]);
      body.appendChild(box);
      body.appendChild(reveal);
      if (!already) {
        setTimeout(function () { box.classList.add("open"); }, 350);
        setTimeout(function () { reveal.classList.add("show"); body.querySelector(".pop-title").textContent = c.title; }, 900);
        Store.setFlag(TODAY, "creative");
      }
      body.appendChild(notesArea(TODAY, "creative", "Creative: " + c.title));
    }, { label: "Daily Creative Prompt" });
  }

  /* ---- 6. Be in the Moment ---- */
  function momentCard(ed) {
    var m = ed.moment;
    return card("moment", "Be in the Moment", [
      el("p", { class: "moment-text", text: m.text }),
      el("div", { class: "card-foot" }, [el("span", { class: "more", html: "Slowly " + ICON.arrow }), doneButton(TODAY, ed.items.moment, "Done")])
    ], function () { openMoment(ed); });
  }
  function openMoment(ed) {
    var m = ed.moment;
    Modal.open(function (body) {
      body.appendChild(popHeader("Be in the Moment", m.title, null));
      body.appendChild(el("p", { class: "moment-big", text: m.text }));
      body.appendChild(el("p", { class: "lead", text: m.longer }));
      body.appendChild(el("div", { class: "actions" }, doneButton(TODAY, ed.items.moment, "Done")));
      body.appendChild(notesArea(TODAY, "moment", "Moment: " + m.title));
    }, { label: m.title });
  }

  /* ---- 7. Language Corner ---- */
  function languageSettings(onChange) {
    var s = Store.settings();
    var langSel = el("select", { "aria-label": "Language", onclick: stop }, C.languageOptions.map(function (o) {
      return el("option", { value: o.code, selected: o.code === s.language }, o.name + (C.language[o.code] ? "" : " (soon)"));
    }));
    var levelSel = el("select", { "aria-label": "Level", onclick: stop }, C.levelOptions.map(function (l) {
      return el("option", { value: l, selected: l === s.level }, cap(l));
    }));
    langSel.addEventListener("change", function () { Store.setSetting("language", langSel.value); onChange(); });
    levelSel.addEventListener("change", function () { Store.setSetting("level", levelSel.value); onChange(); });
    return el("div", { class: "lang-settings", onclick: stop }, [langSel, levelSel]);
  }
  function languageCard(ed) {
    var L = ed.lang;
    var children = [
      el("div", { class: "lang-top" }, [el("h3", { class: "card-title", text: L.available ? L.langName + " · 3 new words" : "Language Corner" }), languageSettings(renderGrid)])
    ];
    if (!L.available) {
      children.push(el("p", { class: "placeholder", text: L.notice }));
      return card("language", "Language Corner", children, null);
    }
    if (L.notice) children.push(el("p", { class: "notice", text: L.notice }));
    children.push(el("div", { class: "words" }, L.day.words.map(function (w) {
      return el("div", { class: "word" }, [
        el("div", { class: "word-line" }, [el("strong", { text: w.word }), speakButton(w.word, L.speechLang)]),
        el("span", { class: "word-kind", text: w.kind }),
        el("span", { class: "word-meaning", text: w.meaning })
      ]);
    })));
    var answered = L.day.exercises.filter(function (x, i) { return Store.answer(TODAY, "lang:" + i); }).length;
    children.push(el("div", { class: "card-foot" }, [
      el("span", { class: "more", html: "3 exercises · " + answered + " answered " + ICON.arrow }),
      doneButton(TODAY, ed.items.lang, "Done")
    ]));
    return card("language", "Language Corner", children, function () { openLanguage(); });
  }
  function openLanguage() {
    var ed = editionFor(TODAY), L = ed.lang;
    Modal.open(function (body) {
      body.appendChild(el("div", { class: "lang-pop-top" }, [
        popHeader("Language Corner", L.available ? L.langName + " · " + cap(L.level) : "Language Corner", "Three words for today, with their stories."),
        languageSettings(function () { openLanguage(); })
      ]));
      if (!L.available) { body.appendChild(el("p", { class: "placeholder", text: L.notice })); body.appendChild(notesArea(TODAY, "language", "Language Corner")); return; }
      if (L.notice) body.appendChild(el("p", { class: "notice", text: L.notice }));
      body.appendChild(el("div", { class: "word-cards" }, L.day.words.map(function (w) {
        return el("div", { class: "word-card" }, [
          el("div", { class: "word-line" }, [el("strong", { class: "w-big", text: w.word }), speakButton(w.word, L.speechLang)]),
          el("span", { class: "word-kind", text: w.kind }),
          el("p", { class: "word-meaning", text: w.meaning }),
          el("p", { class: "ety" }, [el("em", { text: "Origin · " }), w.etymology]),
          el("div", { class: "example" }, [el("span", { text: "« " + w.example + " »" }), speakButton(w.example, L.speechLang, "Listen to the example")])
        ]);
      })));
      body.appendChild(el("h3", { class: "sec-title", text: "Practice · your answers save by themselves" }));
      body.appendChild(el("ol", { class: "exercises" }, L.day.exercises.map(function (x, i) {
        var key = "lang:" + i;
        var input;
        if (x.type === "blank") {
          input = el("input", { type: "text", class: "ex-input", "aria-label": "Your answer", autocomplete: "off", autocapitalize: "off", spellcheck: "false" });
        } else {
          input = el("textarea", { class: "ex-input", rows: 2, "aria-label": "Your sentence" });
        }
        input.value = Store.answer(TODAY, key);
        input.addEventListener("input", function () { Store.setAnswer(TODAY, key, input.value); if (input.tagName === "TEXTAREA") autosize(input); });
        var ans = el("p", { class: "ex-answer", hidden: true, text: (x.type === "blank" ? "Answer: " : "One possible answer: ") + x.answer });
        var promptEl = x.type === "blank"
          ? el("p", { class: "ex-prompt" }, x.prompt.split("___").reduce(function (acc, part, idx, arr) { acc.push(part); if (idx < arr.length - 1) acc.push(el("span", { class: "gap", text: "_____" })); return acc; }, []))
          : el("p", { class: "ex-prompt", text: x.prompt });
        return el("li", { class: "exercise" }, [
          el("span", { class: "ex-type", text: x.type === "blank" ? "Fill in the blank" : "Rewrite" }),
          promptEl, input,
          el("button", { class: "btn-link", type: "button", text: "Show answer", onclick: function () { ans.hidden = !ans.hidden; this.textContent = ans.hidden ? "Show answer" : "Hide answer"; } }),
          ans
        ]);
      })));
      body.appendChild(el("div", { class: "actions" }, doneButton(TODAY, ed.items.lang, "Done")));
      body.appendChild(notesArea(TODAY, "language", "Language Corner"));
    }, { label: "Language Corner" });
  }

  /* ------------------------------------------------------------------
     Archive
     ------------------------------------------------------------------ */
  function openArchive() {
    Modal.open(function (body) {
      body.appendChild(popHeader("Archive", "Past days", "Everything you saved, day by day."));
      var dates = Store.allDates().filter(function (k) { return Store.hasActivity(k) && k <= TODAY; });
      if (!dates.length) {
        body.appendChild(el("p", { class: "placeholder", text: "Nothing here yet. When you finish something or write a note, the day appears here." }));
        return;
      }
      body.appendChild(el("div", { class: "archive-list" }, dates.map(function (k) {
        var d = Store.dayData(k);
        var nNotes = Object.keys(d.notes || {}).reduce(function (a, c) { return a + d.notes[c].length; }, 0);
        var st = Store.stars().filter(function (s) { return s.date === k; });
        var mine = st.filter(function (s) { return s.bright; }).length;
        return el("button", { type: "button", class: "archive-row", onclick: function () { openDay(k); } }, [
          el("strong", { text: pretty(k) + (k === TODAY ? " · Today" : "") }),
          el("span", { text: Object.keys(d.done || {}).length + " done · " + nNotes + (nNotes === 1 ? " note" : " notes") + " · " + st.length + " ✦" + (mine ? " · " + mine + " ★" : "") }),
          el("span", { class: "chev", html: ICON.arrow })
        ]);
      })));
    }, { label: "Archive" });
  }

  function openDay(k) {
    Modal.open(function (body) {
      var d = Store.dayData(k) || { done: {}, notes: {}, answers: {} };
      var ed = editionFor(k);
      body.appendChild(el("button", { type: "button", class: "btn-link back", text: "← All days", onclick: openArchive }));
      body.appendChild(popHeader("Archive", pretty(k), null));

      body.appendChild(el("h3", { class: "sec-title", text: "Completed" }));
      var done = Object.keys(d.done || {});
      body.appendChild(done.length
        ? el("ul", { class: "plain-list" }, done.map(function (id) {
            var it = d.done[id];
            return el("li", {}, [el("span", { class: "tag", text: SkyView.TYPE_LABEL[it.type] || it.type }), " " + it.title]);
          }))
        : el("p", { class: "muted", text: "Nothing marked as done." }));

      body.appendChild(el("h3", { class: "sec-title", text: "Stars" }));
      var st = Store.stars().filter(function (s) { return s.date === k; });
      body.appendChild(st.length
        ? el("ul", { class: "plain-list" }, st.map(function (s) {
            return el("li", {}, [s.bright ? "★ " : "✦ ", s.title, el("span", { class: "muted", text: " · " + topicLabel(s.topic) + (s.bright ? " · your star" : "") })]);
          }))
        : el("p", { class: "muted", text: "No stars this day." }));

      var answerKeys = Object.keys(d.answers || {}).filter(function (key) { return key.indexOf("lang:") === 0; });
      if (answerKeys.length) {
        body.appendChild(el("h3", { class: "sec-title", text: "Language answers" }));
        body.appendChild(el("ul", { class: "plain-list" }, answerKeys.map(function (key) {
          var i = +key.split(":")[1];
          var x = ed.lang.available && ed.lang.day.exercises[i];
          return el("li", {}, [x ? el("span", { class: "muted", text: x.prompt }) : null, el("div", { text: "→ " + d.answers[key] })]);
        })));
      }

      var chat = (d.chats && d.chats.express) || [];
      if (chat.length) {
        body.appendChild(el("h3", { class: "sec-title", text: "Express · conversation with your coach" }));
        body.appendChild(el("div", { class: "chat" }, chat.map(function (msg) {
          return el("div", { class: "msg " + (msg.role === "user" ? "me" : "coach") }, [
            el("span", { class: "msg-who", text: msg.role === "user" ? "You" : "Coach" }), el("p", { text: msg.text })
          ]);
        })));
      }

      body.appendChild(el("h3", { class: "sec-title", text: "Notes" }));
      var ctxs = Object.keys(d.notes || {});
      if (!ctxs.length) body.appendChild(el("p", { class: "muted", text: "No notes this day." }));
      ctxs.forEach(function (ctx) {
        var label = (d.notes[ctx][0] && d.notes[ctx][0].label) || ctx;
        body.appendChild(el("p", { class: "note-ctx", text: label }));
        body.appendChild(notesArea(k, ctx, label));
      });
    }, { label: "Archive: " + pretty(k) });
  }

  /* ------------------------------------------------------------------
     Start
     ------------------------------------------------------------------ */
  function start() {
    Modal.init();
    renderHeader();
    renderGrid();
    document.getElementById("archive-btn").addEventListener("click", openArchive);
    Store.onChange(function () {
      refreshDoneButtons();
      updateHeaderStats();
      var mc = document.getElementById("map-count");
      if (mc) { var st = Store.stars(); mc.textContent = st.length + (st.length === 1 ? " star" : " stars") + " · " + st.filter(function (x) { return x.bright; }).length + " yours"; }
      if (!Modal.isOpen()) {
        var old = document.querySelector(".card-progress");
        if (old) old.replaceWith(progressCard());
        var oldC = document.querySelector(".card-creative");
        if (oldC) oldC.replaceWith(creativeCard(editionFor(TODAY)));
      }
    });
    // Voices load late in some browsers.
    if ("speechSynthesis" in window) window.speechSynthesis.getVoices();
  }

  document.addEventListener("DOMContentLoaded", start);
})();
