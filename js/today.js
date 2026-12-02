/* =====================================================================
   TODAY — the home page: Curiosity Map, Articulation, Creative Prompt,
   Be in the Moment, Explore, Language Corner and My Progress.
   ===================================================================== */

(function () {
  var A = window.ABR, C = A.C, el = A.el, TODAY = A.TODAY, ICON = A.ICON, Modal = A.Modal;

  /* ---------------- Header ---------------- */
  var headerSky;
  function renderHeader() {
    document.getElementById("edition-date").textContent = A.pretty(TODAY) + " · Edition No. " + A.editionNo(TODAY);
    updateHeaderStats();
    var hero = document.getElementById("sky-hero");
    if (!headerSky) {
      headerSky = new SkyView(hero.querySelector(".sky-wrap"), {
        interactive: false,
        pauseWhen: function () { return Modal.isOpen() || document.body.getAttribute("data-view") !== "today"; }
      });
      hero.addEventListener("click", openMap);
      hero.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openMap(); } });
    }
  }
  function updateHeaderStats() {
    var all = Store.stars(), mine = all.filter(function (s) { return s.bright; }).length;
    document.getElementById("sky-stats").textContent = all.length
      ? all.length + (all.length === 1 ? " star" : " stars") + " · " + mine + " yours"
      : "No stars yet";
    var day = A.dayItems(TODAY);
    var done = day.list.filter(function (i) { return Store.isDone(TODAY, i.id); }).length;
    var meter = document.getElementById("today-meter");
    meter.innerHTML = "";
    meter.appendChild(el("span", { class: "meter-bar" }, el("span", { style: "width:" + Math.round(done / day.list.length * 100) + "%" })));
    meter.appendChild(el("span", { class: "meter-text", text: done >= day.list.length ? "Today is complete. See you tomorrow." : "Today: " + done + " of " + day.list.length + " done" }));
  }

  /* ---------------- Full Curiosity Map ---------------- */
  function openMap() {
    Modal.open(function (body, m) {
      function seg(value, text) {
        var on = Store.settings().skyFilter === value;
        return el("button", {
          type: "button", class: "seg-btn" + (on ? " on" : ""), text: text, "aria-pressed": on ? "true" : "false",
          onclick: function () {
            Store.setSetting("skyFilter", value);
            var me = this;
            toggle.querySelectorAll(".seg-btn").forEach(function (b) { b.classList.toggle("on", b === me); b.setAttribute("aria-pressed", b === me ? "true" : "false"); });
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
      body.appendChild(A.notesArea(TODAY, "map", "Curiosity Map"));
      requestAnimationFrame(function () {
        var view = new SkyView(wrap, { interactive: true });
        m.onClose(function () { view.destroy(); });
      });
    }, { dark: true, label: "Curiosity Map" });
  }

  /* ---------------- Grid ---------------- */
  function card(area, kicker, children, onOpen) {
    var c = el("article", { class: "card card-" + area, tabindex: onOpen ? "0" : null, role: onOpen ? "button" : null },
      [el("p", { class: "kicker", text: kicker }), children]);
    if (onOpen) {
      c.addEventListener("click", onOpen);
      c.addEventListener("keydown", function (e) { if (e.target === c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); onOpen(); } });
    }
    return c;
  }

  function render() {
    renderHeader();
    var grid = document.getElementById("grid");
    var day = A.dayItems(TODAY);
    grid.innerHTML = "";
    grid.appendChild(articCard());
    grid.appendChild(progressCard());
    grid.appendChild(creativeCard(day));
    grid.appendChild(momentCard(day));
    grid.appendChild(exploreCard());
    grid.appendChild(languageCard(day));
  }

  /* ---- Articulation call to action ---- */
  function articCard() {
    var a = Store.artic(TODAY), book = Store.currentBook();
    var steps = [["Read", !!a.read], ["Speak", !!a.speak], ["Coach", !!a.coach], ["Write", !!(a.write && a.write.feedback)]];
    var started = steps.some(function (s) { return s[1]; });
    var line = book
      ? (a.read ? "Today you read p. " + a.read.from + (a.read.to > a.read.from ? "–" + a.read.to : "") + " of " + book.title
                : "Today: page " + book.nextPage + " of " + book.title)
      : "Choose a book you have at home to begin.";
    return card("artic", "Articulation · your daily practice", [
      el("h3", { class: "card-title big", text: a.finished ? "Done for today. Well spoken." : "Read one page. Then say what you think." }),
      el("p", { class: "book-line" }, [el("span", { class: "book-ico", html: ICON.book }), line]),
      el("ol", { class: "mini-steps" }, steps.map(function (s, i) {
        return el("li", { class: s[1] ? "on" : "" }, [el("span", { text: s[1] ? "✓" : String(i + 1) }), s[0]]);
      })),
      el("div", { class: "card-foot" }, [
        el("span", { class: "muted", text: "About 20 minutes · 10 min reading, 2 min speaking, 5 min writing" }),
        el("span", { class: "btn", html: (a.finished ? "See today's result" : started ? "Continue" : "Start") + " " + ICON.arrow })
      ])
    ], function () { location.hash = "#articulate"; });
  }

  /* ---- My Progress ---- */
  function weekKeys(k) {
    var d = A.dateOf(k), wd = (d.getDay() + 6) % 7, monday = A.addDays(k, -wd), out = [];
    for (var i = 0; i < 7; i++) out.push(A.addDays(monday, i));
    return out;
  }
  function streak() {
    var k = A.doneCount(TODAY) ? TODAY : A.addDays(TODAY, -1), n = 0;
    while (A.doneCount(k) > 0) { n++; k = A.addDays(k, -1); }
    return n;
  }
  function weekChart(big) {
    var keys = weekKeys(TODAY), letters = ["M", "T", "W", "T", "F", "S", "S"];
    var svg = '<svg class="chart" viewBox="0 0 154 64" role="img" aria-label="Days practised this week">';
    keys.forEach(function (k, i) {
      var n = A.doneCount(k), x = i * 22 + 4, h = n ? 8 + Math.min(n, 8) / 8 * 38 : 3, isToday = k === TODAY;
      svg += '<rect x="' + x + '" y="' + (50 - h) + '" width="14" height="' + h + '" rx="4" fill="' + (n ? "currentColor" : "#d6d6d6") + '"><title>' + A.pretty(k, false) + ": " + n + " done</title></rect>";
      svg += '<text x="' + (x + 7) + '" y="62" text-anchor="middle" font-size="8" font-weight="' + (isToday ? 700 : 400) + '" fill="currentColor" opacity="' + (isToday ? 1 : 0.55) + '">' + letters[i] + "</text>";
      if (isToday) svg += '<circle cx="' + (x + 7) + '" cy="' + (50 - h - 5) + '" r="1.6" fill="currentColor"/>';
    });
    return el("div", { class: "chart-wrap" + (big ? " big" : ""), html: svg + "</svg>" });
  }
  function progressCard() {
    var days = weekKeys(TODAY).filter(function (k) { return A.doneCount(k) > 0; }).length, st = streak();
    return card("progress", "My Progress", [
      el("h3", { class: "card-title", text: days + " of 7 days" }),
      el("p", { class: "card-sub", text: "practised this week" + (st > 1 ? " · " + st + "-day streak" : "") }),
      weekChart(false),
      el("span", { class: "more", html: "Details " + ICON.arrow })
    ], openProgress);
  }
  function stat(n, label) { return el("div", { class: "stat" }, [el("strong", { text: String(n) }), el("span", { text: label })]); }
  function openProgress() {
    Modal.open(function (body) {
      var t = A.totals(), all = Store.stars();
      body.appendChild(A.popHeader("My Progress", "How your practice is growing", "A quiet, honest record. Every number here is something you really did."));
      body.appendChild(el("div", { class: "stat-row" }, [
        stat(t.pages, "pages read"), stat(t.books, t.books === 1 ? "book" : "books"), stat(t.learned, "words & phrases learned"),
        stat(Math.round(t.spokenSeconds / 60), "minutes spoken"), stat(t.wordsWritten, "words written"), stat(streak(), "day streak")
      ]));
      body.appendChild(el("h3", { class: "sec-title", text: "This week" }));
      body.appendChild(weekChart(true));
      body.appendChild(el("h3", { class: "sec-title", text: "Your curiosity by topic" }));
      var counts = {};
      all.forEach(function (s) { counts[s.topic] = (counts[s.topic] || 0) + 1; });
      var max = Math.max.apply(null, [1].concat(Object.keys(counts).map(function (k) { return counts[k]; })));
      body.appendChild(el("div", { class: "topic-bars" }, Object.keys(C.topics).map(function (tp) {
        var n = counts[tp] || 0;
        return el("div", { class: "topic-bar" }, [
          el("span", { class: "tb-label", text: A.topicLabel(tp) }),
          el("span", { class: "tb-track" }, el("span", { class: "tb-fill", style: "width:" + (n / max * 100) + "%" })),
          el("span", { class: "tb-n", text: String(n) })
        ]);
      })));
      body.appendChild(el("h3", { class: "sec-title", text: "Last 4 weeks" }));
      var cells = [];
      for (var i = 27; i >= 0; i--) {
        var k = A.addDays(TODAY, -i), n = A.doneCount(k);
        cells.push(el("span", { class: "day-cell" + (n ? " on" : "") + (k === TODAY ? " today" : ""), title: A.pretty(k) + ": " + n + " done" }));
      }
      body.appendChild(el("div", { class: "day-cells" }, cells));
      body.appendChild(A.notesArea(TODAY, "progress", "My Progress"));
    }, { label: "My Progress" });
  }

  /* ---- Daily Creative Prompt (always open) ---- */
  function creativeCard(day) {
    var c = day.creative;
    return card("creative", "Daily Creative Prompt", [
      el("h3", { class: "card-title", text: c.title }),
      el("p", { class: "open-text", text: c.task }),
      el("p", { class: "meta-line", text: c.minutes + " min · " + c.materials }),
      el("div", { class: "card-foot" }, [el("span", { class: "more", html: "Notes " + ICON.arrow }), A.doneButton(TODAY, day.items.creative, "Done")])
    ], function () { openCreative(); });
  }
  function openCreative() {
    var day = A.dayItems(TODAY), c = day.creative;
    Modal.open(function (body) {
      body.appendChild(A.popHeader("Daily Creative Prompt", c.title, c.minutes + " min · " + c.materials));
      body.appendChild(el("p", { class: "lead", text: c.task }));
      body.appendChild(el("div", { class: "actions" }, A.doneButton(TODAY, day.items.creative, "Done")));
      body.appendChild(A.notesArea(TODAY, "creative", "Creative: " + c.title));
    }, { label: c.title });
  }

  /* ---- Be in the Moment (always open) ---- */
  function momentCard(day) {
    var m = day.moment;
    return card("moment", "Be in the Moment", [
      el("p", { class: "moment-text", text: m.text }),
      el("p", { class: "open-text muted-text", text: m.longer }),
      el("div", { class: "card-foot" }, [el("span", { class: "more", html: "Notes " + ICON.arrow }), A.doneButton(TODAY, day.items.moment, "Done")])
    ], function () { openMoment(); });
  }
  function openMoment() {
    var day = A.dayItems(TODAY), m = day.moment;
    Modal.open(function (body) {
      body.appendChild(A.popHeader("Be in the Moment", m.title, null));
      body.appendChild(el("p", { class: "moment-big", text: m.text }));
      body.appendChild(el("p", { class: "lead", text: m.longer }));
      body.appendChild(el("div", { class: "actions" }, A.doneButton(TODAY, day.items.moment, "Done")));
      body.appendChild(A.notesArea(TODAY, "moment", "Moment: " + m.title));
    }, { label: m.title });
  }

  /* ---- Explore teaser ---- */
  function exploreCard() {
    var feed = A.exploreFor(TODAY);
    var n = feed.filter(function (x) { return Store.isDone(TODAY, x.item.id); }).length;
    return card("explore", "Explore", [
      el("h3", { class: "card-title", text: "Five small things for you" }),
      el("ul", { class: "teaser-list" }, feed.map(function (x) {
        var done = Store.isDone(TODAY, x.item.id);
        return el("li", { class: done ? "on" : "" }, [el("span", { class: "tag", text: x.kind }), " " + x.data.title]);
      })),
      el("div", { class: "card-foot" }, [el("span", { class: "muted", text: n + " of 5 explored" }), el("span", { class: "more", html: "Explore " + ICON.arrow })])
    ], function () { location.hash = "#explore"; });
  }

  /* ---- Language Corner ---- */
  function languageSettings(onChange) {
    var s = Store.settings();
    var langSel = el("select", { "aria-label": "Language", onclick: A.stop }, C.languageOptions.map(function (o) {
      return el("option", { value: o.code, selected: o.code === s.language }, o.name + (C.language[o.code] ? "" : " (soon)"));
    }));
    var levelSel = el("select", { "aria-label": "Level", onclick: A.stop }, C.levelOptions.map(function (l) {
      return el("option", { value: l, selected: l === s.level }, A.cap(l));
    }));
    langSel.addEventListener("change", function () { Store.setSetting("language", langSel.value); onChange(); });
    levelSel.addEventListener("change", function () { Store.setSetting("level", levelSel.value); onChange(); });
    return el("div", { class: "lang-settings", onclick: A.stop }, [langSel, levelSel]);
  }
  function languageCard(day) {
    var L = day.lang;
    var children = [el("div", { class: "lang-top" }, [el("h3", { class: "card-title", text: L.available ? L.langName + " · 3 new words" : "Language Corner" }), languageSettings(render)])];
    if (!L.available) {
      children.push(el("p", { class: "placeholder", text: L.notice }));
      return card("language", "Language Corner", children, null);
    }
    if (L.notice) children.push(el("p", { class: "notice", text: L.notice }));
    children.push(el("div", { class: "words" }, L.day.words.map(function (w) {
      return el("div", { class: "word" }, [
        el("div", { class: "word-line" }, [el("strong", { text: w.word }), A.speakButton(w.word, L.speechLang)]),
        el("span", { class: "word-kind", text: w.kind }),
        el("span", { class: "word-meaning", text: w.meaning })
      ]);
    })));
    var answered = L.day.exercises.filter(function (x, i) { return Store.answer(TODAY, "lang:" + i); }).length;
    children.push(el("div", { class: "card-foot" }, [
      el("span", { class: "more", html: "3 exercises · " + answered + " answered " + ICON.arrow }),
      A.doneButton(TODAY, day.items.lang, "Done")
    ]));
    return card("language", "Language Corner", children, openLanguage);
  }
  function openLanguage() {
    var day = A.dayItems(TODAY), L = day.lang;
    Modal.open(function (body) {
      body.appendChild(el("div", { class: "lang-pop-top" }, [
        A.popHeader("Language Corner", L.available ? L.langName + " · " + A.cap(L.level) : "Language Corner", "Three words for today, with their stories."),
        languageSettings(openLanguage)
      ]));
      if (!L.available) { body.appendChild(el("p", { class: "placeholder", text: L.notice })); body.appendChild(A.notesArea(TODAY, "language", "Language Corner")); return; }
      if (L.notice) body.appendChild(el("p", { class: "notice", text: L.notice }));
      body.appendChild(el("div", { class: "word-cards" }, L.day.words.map(function (w) {
        return el("div", { class: "word-card" }, [
          el("div", { class: "word-line" }, [el("strong", { class: "w-big", text: w.word }), A.speakButton(w.word, L.speechLang)]),
          el("span", { class: "word-kind", text: w.kind }),
          el("p", { class: "word-meaning", text: w.meaning }),
          el("p", { class: "ety" }, [el("em", { text: "Origin · " }), w.etymology]),
          el("div", { class: "example" }, [el("span", { text: "« " + w.example + " »" }), A.speakButton(w.example, L.speechLang, "Listen to the example")])
        ]);
      })));
      body.appendChild(el("h3", { class: "sec-title", text: "Practice · your answers save by themselves" }));
      body.appendChild(el("ol", { class: "exercises" }, L.day.exercises.map(function (x, i) {
        var key = "lang:" + i, input;
        if (x.type === "blank") input = el("input", { type: "text", class: "ex-input", "aria-label": "Your answer", autocomplete: "off", autocapitalize: "off", spellcheck: "false" });
        else input = el("textarea", { class: "ex-input", rows: 2, "aria-label": "Your sentence" });
        input.value = Store.answer(TODAY, key);
        input.addEventListener("input", function () { Store.setAnswer(TODAY, key, input.value); if (input.tagName === "TEXTAREA") A.autosize(input); });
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
      body.appendChild(el("div", { class: "actions" }, A.doneButton(TODAY, day.items.lang, "Done")));
      body.appendChild(A.notesArea(TODAY, "language", "Language Corner"));
    }, { label: "Language Corner" });
  }

  A.views.today = { render: render, updateHeaderStats: updateHeaderStats, openMap: openMap };
})();
