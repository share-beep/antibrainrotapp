/* =====================================================================
   TODAY — the home page: Curiosity Map, Articulation, Creative Prompt,
   Be in the Moment, Explore, Language Corner and My Progress.
   ===================================================================== */

(function () {
  var A = window.ABR, C = A.C, el = A.el, TODAY = A.TODAY, ICON = A.ICON, Modal = A.Modal;

  /* ---------------- Header ---------------- */
  var headerSky;
  function renderHeader() {
    document.getElementById("edition-date").textContent = A.pretty(TODAY);
    var h = new Date().getHours();
    var greet = h < 5 ? "A quiet night." : h < 12 ? "Good morning." : h < 18 ? "Good afternoon." : "Good evening.";
    var g = document.getElementById("greeting");
    if (g.textContent !== greet) g.textContent = greet;
    updateHeaderStats();
    if (!headerSky) {
      var notToday = function () { return Modal.isOpen() || document.body.getAttribute("data-view") !== "today"; };
      var isLight = function () { return document.body.getAttribute("data-theme") === "light"; };
      // Dark mode: the sky fills the page behind the cards.
      headerSky = new SkyView(document.getElementById("sky-bg"), {
        interactive: false, background: true,
        pauseWhen: function () { return notToday() || isLight(); }
      });
      // Light mode: the sky is a large header.
      var hero = document.getElementById("sky-hero");
      new SkyView(hero.querySelector(".sky-wrap"), { interactive: false, pauseWhen: function () { return notToday() || !isLight(); } });
      hero.addEventListener("click", openMap);
      hero.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openMap(); } });
      document.getElementById("sky-strip").addEventListener("click", openMap);
      // Clicking the sky between the cards also opens the map.
      document.getElementById("app").addEventListener("click", function (e) {
        if (document.body.getAttribute("data-view") !== "today" || document.body.getAttribute("data-theme") === "light") return;
        var t = e.target;
        if (t.id === "app" || t.id === "view-today" || t.id === "grid" || t.classList.contains("top") || t.classList.contains("bottom")) openMap();
      });
    }
  }
  function updateHeaderStats() {
    var all = Store.stars(), mine = all.filter(function (s) { return s.bright; }).length;
    var starText = all.length ? all.length + (all.length === 1 ? " star" : " stars") + " · " + mine + " yours" : "No stars yet";
    document.getElementById("sky-stats").textContent = starText;
    document.getElementById("sky-stats-hero").textContent = starText;
    var day = A.dayItems(TODAY);
    var done = day.list.filter(function (i) { return Store.isDone(TODAY, i.id); }).length;
    var meter = document.getElementById("today-meter");
    var total = day.list.length, C2 = 2 * Math.PI * 22, frac = total ? done / total : 0;
    var ring = meter.querySelector(".ring-fg");
    if (!ring) {
      meter.innerHTML = '<svg class="ring" viewBox="0 0 52 52" aria-hidden="true"><circle class="ring-bg" cx="26" cy="26" r="22"/>' +
        '<circle class="ring-fg" cx="26" cy="26" r="22" stroke-dasharray="' + C2.toFixed(1) + '" stroke-dashoffset="' + C2.toFixed(1) + '"/></svg>' +
        '<span class="ring-num"></span><span class="meter-text"></span>';
      ring = meter.querySelector(".ring-fg");
      ring.getBoundingClientRect();
    }
    requestAnimationFrame(function () { ring.style.strokeDashoffset = (C2 * (1 - frac)).toFixed(1); });
    meter.querySelector(".ring-num").textContent = done + "/" + total;
    meter.querySelector(".meter-text").innerHTML = done >= total ? "Today is complete.<br>See you tomorrow." : "done today";
    meter.classList.toggle("complete", done >= total);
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
      body.appendChild(el("p", { class: "map-hint", text: "Stars are what you discovered: tap to see one, double-tap to make it yours. Each topic slowly fills its own constellation. Words are stardust, songs sparkle, poems are little rings, and every book is a planet that clears as you read." }));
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
    grid.appendChild(progressCard());
    grid.appendChild(articCard());
    grid.appendChild(exploreCard());
    grid.appendChild(creativeCard(day));
    grid.appendChild(momentCard(day));
    grid.appendChild(languageCard(day));
  }

  /* ---- Articulation call to action ---- */
  function articCard() {
    var a = Store.artic(TODAY), book = Store.currentBook();
    var steps = [
      { name: "Read", time: "10 min", done: !!a.read },
      { name: "Speak", time: "2 min", done: !!a.speak },
      { name: "Coach", time: "1 min", done: !!a.coach },
      { name: "Write", time: "5 min", done: !!(a.write && (a.write.feedback || a.write.noCoach)) }
    ];
    var next = steps.findIndex(function (x) { return !x.done; });
    var action = a.finished || next < 0 ? "See today's result"
      : next === 0 ? (book ? "Start reading" : "Choose your book")
      : next === 2 ? "See your coach" : "Continue: " + steps[next].name;
    var sub = !book ? "Pick a book you have at home. One page a day is enough."
      : a.finished ? "Done for today. Well spoken."
      : a.read ? "Read today: p. " + a.read.from + (a.read.to > a.read.from ? "–" + a.read.to : "") + (book.author ? " · " + book.author : "")
      : "Today: page " + book.nextPage + (book.author ? " · " + book.author : "");

    return card("artic", "Articulation · today's practice", [
      el("div", { class: "artic-main" }, [
        el("div", { class: "artic-text" }, [
          el("h3", { class: "artic-book", text: book ? book.title : "Read. Speak. Write." }),
          el("p", { class: "artic-sub", text: sub })
        ]),
        el("span", { class: "btn btn-lg", html: action + " " + ICON.arrow })
      ]),
      el("ol", { class: "artic-steps" }, steps.map(function (x, i) {
        var cls = x.done ? "done" : i === next ? "current" : "";
        return el("li", { class: cls }, [
          el("span", { class: "as-bar" }),
          el("span", { class: "as-name", text: (x.done ? "✓ " : "") + x.name }),
          el("span", { class: "as-time", text: x.time })
        ]);
      }))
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
    var days = weekKeys(TODAY).filter(function (k) { return A.doneCount(k) > 0; }).length, st = streak(), t = A.totals();
    function mini(n, label) { return el("div", { class: "mini-stat" }, [el("strong", { text: String(n) }), el("span", { text: label })]); }
    return card("progress", "My Progress", [
      el("div", { class: "progress-strip" }, [
        el("div", { class: "ps-week" }, [
          el("div", { class: "ps-big", style: "--glow:" + (days / 7).toFixed(3) + ";--days:" + days }, [
            el("span", { class: "ps-star", "aria-hidden": "true" }),
            el("strong", { class: "ps-num", text: String(days) }),
            el("span", { class: "ps-unit", text: days === 1 ? "day" : "days" })
          ]),
          el("div", { class: "ps-side" }, [
            el("p", { class: "card-sub", text: "practised this week" + (st > 1 ? " · " + st + "-day streak" : "") }),
            weekChart(false)
          ])
        ]),
        el("div", { class: "ps-stats" }, [
          mini(t.pages, t.pages === 1 ? "page read" : "pages read"),
          mini(t.learned, "words learned"),
          mini(Math.round(t.spokenSeconds / 60), "min spoken"),
          mini(t.starCount, t.starCount === 1 ? "star" : "stars")
        ]),
        el("span", { class: "more", html: "Details " + ICON.arrow })
      ])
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

  /* ---- Flip cards: a hand-drawn back; tap to turn and read ---- */
  var flipped = {}; // which cards are turned over (this visit only)

  function flipCard(area, kicker, drawing, hint, front) {
    var c = el("article", { class: "card card-" + area + " flip" + (flipped[area] ? " flipped" : ""), tabindex: "0", role: "button", "aria-pressed": flipped[area] ? "true" : "false" });
    var inner = el("div", { class: "flip-inner" }, [
      el("div", { class: "face face-back", "aria-hidden": flipped[area] ? "true" : "false" }, [
        el("p", { class: "kicker", text: kicker }),
        el("div", { class: "drawing", html: drawing }),
        el("p", { class: "flip-hint", text: hint })
      ]),
      el("div", { class: "face face-front", "aria-hidden": flipped[area] ? "false" : "true" }, [el("p", { class: "kicker", text: kicker }), front])
    ]);
    c.appendChild(inner);
    function toggle() {
      flipped[area] = !flipped[area];
      c.classList.toggle("flipped", flipped[area]);
      c.setAttribute("aria-pressed", flipped[area] ? "true" : "false");
    }
    c.addEventListener("click", function (e) { if (!e.target.closest("button, a, .more")) toggle(); });
    c.addEventListener("keydown", function (e) { if (e.target === c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); toggle(); } });
    return c;
  }

  // Simple drawings with a slightly wobbly, hand-drawn line.
  function rough(id) {
    return '<defs><filter id="' + id + '" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter></defs>';
  }
  var DAISY = (function () {
    var petals = "";
    for (var i = 0; i < 11; i++) {
      var ang = i * (360 / 11) + (i % 2 ? 4 : -3), len = 21 + (i % 3) * 2;
      petals += '<ellipse cx="100" cy="' + (60 - len) + '" rx="6.5" ry="' + len / 1.55 + '" transform="rotate(' + ang + ' 100 60)"/>';
    }
    return '<svg viewBox="0 0 200 170" aria-hidden="true">' + rough("rough-daisy") +
      '<g filter="url(#rough-daisy)" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M100 160 C97 135 104 112 100 84"/>' +
      '<path d="M100 132 C112 120 126 120 134 111 C121 108 107 115 100 130"/>' +
      '<path d="M99 146 C88 138 76 139 68 132 C80 128 93 133 99 143"/>' + petals +
      '<circle cx="100" cy="60" r="11" style="fill: var(--disk, #fff)"/><path d="M95 57h.1M101 55h.1M104 61h.1M98 63h.1"/>' +
      '<path d="M30 161 Q100 155 170 162M46 161 l-3 -8 M52 161 l1 -9 M150 162 l-2 -7 M157 162 l2 -8"/></g></svg>';
  })();
  var CHILD = '<svg viewBox="0 0 200 170" aria-hidden="true">' + rough("rough-child") +
    '<g filter="url(#rough-child)" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M150 22 a16 16 0 1 0 14 24 a12 12 0 1 1 -14 -24 z"/>' +
    '<path d="M40 30 v8 M36 34 h8 M80 18 v6 M77 21 h6 M118 44 v5 M115.5 46.5 h5"/>' +
    '<path d="M8 162 Q100 112 192 162"/>' +
    '<circle cx="100" cy="86" r="14"/>' +
    '<path d="M88 80 C92 71 108 71 112 80 M90 84 c4 -3 8 -4 12 -2"/>' +
    '<path d="M90 100 C80 106 76 122 79 136 C92 141 108 141 121 136 C124 122 120 106 110 100"/>' +
    '<path d="M79 134 C70 137 66 140 64 143 M121 134 C130 137 134 140 136 143"/>' +
    '<path d="M100 104 v28"/></g></svg>';

  function creativeCard(day) {
    var c = day.creative;
    return flipCard("creative", "Daily Creative Prompt", DAISY, "Tap to turn over", [
      el("h3", { class: "card-title", text: c.title }),
      el("p", { class: "open-text", text: c.task }),
      el("p", { class: "meta-line", text: c.minutes + " min · " + c.materials }),
      el("div", { class: "card-foot" }, [
        el("span", { class: "foot-links" }, [
          el("button", { type: "button", class: "btn-link", text: "How did it go?", onclick: function (e) { e.stopPropagation(); openCreative(); } }),
          el("button", { type: "button", class: "btn-link", text: "Archive", onclick: function (e) { e.stopPropagation(); openJournal("creative"); } })
        ]),
        A.doneButton(TODAY, day.items.creative, "Done")
      ])
    ]);
  }
  function openCreative() {
    var day = A.dayItems(TODAY), c = day.creative;
    Modal.open(function (body) {
      body.appendChild(A.popHeader("Daily Creative Prompt", c.title, c.minutes + " min · " + c.materials));
      body.appendChild(el("p", { class: "lead", text: c.task }));
      body.appendChild(el("div", { class: "actions" }, [A.doneButton(TODAY, day.items.creative, "Done"), el("button", { type: "button", class: "btn-link", text: "See all your creative days", onclick: function () { openJournal("creative"); } })]));
      body.appendChild(A.notesArea(TODAY, "creative", "Creative: " + c.title, { title: "How did it go?", placeholder: "Tell me about your experience. What did you make? How did it feel?" }));
    }, { label: c.title });
  }

  /* ---- Be in the Moment ---- */
  function momentCard(day) {
    var m = day.moment;
    return flipCard("moment", "Be in the Moment", CHILD, "Tap to turn over", [
      el("p", { class: "moment-text", text: m.text }),
      el("p", { class: "open-text muted-text", text: m.longer }),
      el("div", { class: "card-foot" }, [
        el("span", { class: "foot-links" }, [
          el("button", { type: "button", class: "btn-link", text: "How was it?", onclick: function (e) { e.stopPropagation(); openMoment(); } }),
          el("button", { type: "button", class: "btn-link", text: "Archive", onclick: function (e) { e.stopPropagation(); openJournal("moment"); } })
        ]),
        A.doneButton(TODAY, day.items.moment, "Done")
      ])
    ]);
  }
  function openMoment() {
    var day = A.dayItems(TODAY), m = day.moment;
    Modal.open(function (body) {
      body.appendChild(A.popHeader("Be in the Moment", m.title, null));
      body.appendChild(el("p", { class: "moment-big", text: m.text }));
      body.appendChild(el("p", { class: "lead", text: m.longer }));
      body.appendChild(el("div", { class: "actions" }, [A.doneButton(TODAY, day.items.moment, "Done"), el("button", { type: "button", class: "btn-link", text: "See all your moments", onclick: function () { openJournal("moment"); } })]));
      body.appendChild(A.notesArea(TODAY, "moment", "Moment: " + m.title, { title: "How was it?", placeholder: "Tell me how it was. What did you notice?" }));
    }, { label: m.title });
  }

  /* ---- A journal for each: only the creative prompts (or moments) you did, with what you wrote ---- */
  function openJournal(kind) {
    var isC = kind === "creative";
    var days = Store.allDates().filter(function (k) {
      var it = A.dayItems(k).items[kind];
      return Store.isDone(k, it.id) || Store.notes(k, kind).length;
    });
    Modal.open(function (body) {
      body.appendChild(A.popHeader(isC ? "Daily Creative Prompt" : "Be in the Moment", isC ? "Your creative archive" : "Your moments",
        days.length ? days.length + (days.length === 1 ? " day" : " days") + ", with what you wrote about them." : "Nothing here yet."));
      if (!days.length) { body.appendChild(el("p", { class: "placeholder", text: isC ? "When you do a creative prompt or write how it went, it is kept here." : "When you take a moment or write how it was, it is kept here." })); return; }
      body.appendChild(el("div", { class: "journal" }, days.map(function (k) {
        var day = A.dayItems(k), x = isC ? day.creative : day.moment, done = Store.isDone(k, day.items[kind].id), notes = Store.notes(k, kind);
        return el("article", { class: "j-entry" }, [
          el("p", { class: "kicker", text: A.pretty(k) + (done ? " · ✓ done" : "") }),
          el("h3", { class: "card-title", text: x.title }),
          el("p", { class: "j-task", text: isC ? x.task : x.text }),
          notes.length ? el("div", { class: "j-notes" }, notes.map(function (n) { return el("p", { class: "j-note", text: n.text }); })) : el("p", { class: "j-empty", text: "No words written." })
        ]);
      })));
    }, { label: isC ? "Creative archive" : "Moments archive" });
  }

  /* ---- Explore: a small feed of five tiles ---- */
  /** Words under a picture: songs and poems say who made them. */
  function exploreCaption(x) {
    var d = x.data;
    if (x.kind === "song") return [el("strong", { class: "ig-title", text: d.title }), el("span", { class: "ig-by", text: d.artist })];
    if (x.kind === "poem") return [el("strong", { class: "ig-title", text: d.title }), el("span", { class: "ig-by", text: d.poet })];
    return [el("span", { class: "ig-kind", text: A.views.explore.kicker(x, true) }), el("strong", { class: "ig-title", text: d.title })];
  }
  function exploreCard() {
    var feed = A.exploreFor(TODAY);
    var n = feed.filter(function (x) { return Store.isDone(TODAY, x.item.id); }).length;
    var c = el("article", { class: "card card-explore", tabindex: "0", role: "button" }, [
      el("div", { class: "ex-grid" }, [
        el("div", { class: "ex-intro" }, [
          el("h3", { class: "ex-word", text: "Explore" }),
          el("p", { class: "card-sub", text: n === 5 ? "All five explored." : n + " of 5 explored today" }),
          el("span", { class: "more", html: "Open Explore " + ICON.arrow })
        ])
      ].concat(["poem", "article", "news", "video", "song"].map(function (kind) { return feed.find(function (x) { return x.kind === kind; }); }).map(function (x) {
        var done = Store.isDone(TODAY, x.item.id);
        return el("button", { type: "button", class: "ig-tile" + (done ? " done" : ""), "aria-label": x.kind + ": " + x.data.title, onclick: function (e) { e.stopPropagation(); A.views.explore.open(x); } }, [
          A.views.explore.visual(x),
          el("span", { class: "ig-cap" }, exploreCaption(x)),
          done ? el("span", { class: "ig-done", text: "✓" }) : null
        ]);
      })))
    ]);
    c.addEventListener("click", function () { location.hash = "#explore"; });
    c.addEventListener("keydown", function (e) { if (e.target === c && e.key === "Enter") location.hash = "#explore"; });
    return c;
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
  function swapButton(slot, L, after) {
    var left = L.swapsLeftFor(slot);
    return el("button", {
      type: "button", class: "swap-btn", disabled: left <= 0,
      title: left > 0 ? "Already know it? Get another word (" + left + " left for this word today)" : "No more swaps for this word today",
      "aria-label": "Swap this word for a new one", html: "↻",
      onclick: function (e) {
        e.stopPropagation();
        if (A.swapWord(TODAY, slot)) { A.toast("A new word. You can swap this one " + (left - 1) + " more " + (left - 1 === 1 ? "time" : "times") + " today."); after(); }
      }
    });
  }
  function languageCard(day) {
    var L = day.lang;
    var children = [el("div", { class: "lang-top" }, [el("h3", { class: "card-title", text: L.available ? L.langName + " · " + L.day.theme : "Language Corner" }), languageSettings(render)])];
    if (!L.available) {
      children.push(el("p", { class: "placeholder", text: L.notice }));
      return card("language", "Language Corner", children, null);
    }
    if (L.notice) children.push(el("p", { class: "notice", text: L.notice }));
    children.push(el("div", { class: "words" }, L.day.words.map(function (w, i) {
      return el("div", { class: "word" }, [
        el("div", { class: "word-line" }, [el("strong", { text: w.word }), A.speakButton(w.word, L.speechLang), swapButton(i, L, render)]),
        el("span", { class: "word-kind", text: w.kind }),
        el("span", { class: "word-meaning", text: w.meaning })
      ]);
    })));
    var n = L.day.exercises.length;
    var answered = L.day.exercises.filter(function (x, i) { return Store.answer(TODAY, "lang:" + i); }).length;
    children.push(el("div", { class: "card-foot" }, [
      el("span", { class: "more", html: n + " exercises · " + answered + " answered " + ICON.arrow }),
      el("span", { class: "lang-games" }, [
        el("button", { type: "button", class: "btn-link", text: "Dictionary", onclick: function (e) { e.stopPropagation(); openDictionary(); } }),
        el("button", { type: "button", class: "btn-link", text: "Flashcards", onclick: function (e) { e.stopPropagation(); openFlashcards(); } })
      ]),
      A.doneButton(TODAY, day.items.lang, "Done")
    ]));
    return card("language", "Language Corner", children, openLanguage);
  }
  function glossOf(str) {
    return (str || "").split("|").map(function (part) {
      var i = part.indexOf(" = ");
      return i < 0 ? null : { fr: part.slice(0, i).trim(), en: part.slice(i + 3).trim() };
    }).filter(Boolean);
  }
  function glossRow(str) {
    return el("div", { class: "gloss" }, glossOf(str).map(function (p) {
      return el("span", { class: "g-chunk" + (p.fr === "___" ? " g-gap" : "") }, [el("span", { class: "g-fr", text: p.fr === "___" ? "_____" : p.fr }), el("span", { class: "g-en", text: p.en })]);
    }));
  }
  /** The example sentence, word by word: French on top, English right under each piece. */
  function exampleBlock(w, lang) {
    var pieces = glossOf(w.gloss);
    return el("div", { class: "example" }, [
      el("div", { class: "ex-top" }, [el("span", { class: "ex-label", text: "Example" }), A.speakButton(w.example, lang, "Listen to the example")]),
      pieces.length ? glossRow(w.gloss) : el("p", { class: "g-plain", text: w.example }),
      w.translation ? el("p", { class: "g-tr", text: w.translation }) : null
    ]);
  }

  /** How dark the practice page is: it fills up with every word learned, then starts again (90 words ≈ one month). */
  var FILL_CYCLE = 90;
  function inkFill(panel) {
    var n = A.learnedWords().length, cycle = n % FILL_CYCLE, f = cycle / FILL_CYCLE;
    // a soft, wide fade: the solid ink sits low, and a long gentle blend climbs above it
    var level = f * 100, band = 60 + f * 60;
    panel.style.setProperty("--ink", Math.min(1, 0.3 + f * 1.6).toFixed(2));
    panel.style.setProperty("--fill", Math.max(0, level - band * 0.55).toFixed(1) + "%");
    panel.style.setProperty("--fade", Math.max(level + band * 0.45, 35).toFixed(1) + "%");
    return { n: n, cycle: cycle };
  }

  function exerciseItem(x, i, L) {
    var key = "lang:" + i, input, blank = x.type === "blank";
    if (blank) input = el("input", { type: "text", class: "ex-input", "aria-label": "Your answer", autocomplete: "off", autocapitalize: "off", spellcheck: "false" });
    else input = el("textarea", { class: "ex-input", rows: 2, "aria-label": "Your sentence" });
    input.value = Store.answer(TODAY, key);
    input.addEventListener("input", function () { Store.setAnswer(TODAY, key, input.value); if (input.tagName === "TEXTAREA") A.autosize(input); });
    var full = blank && x.prompt ? x.prompt.replace("___", x.answer) : x.answer;
    var ans = el("div", { class: "ex-answer", hidden: true }, [
      el("div", { class: "ex-top" }, [el("strong", { text: (blank ? "Answer: " : "One possible answer: ") + x.answer }), A.speakButton(blank ? full : x.answer, L.speechLang, "Listen to the answer")]),
      !blank && x.answerTranslation ? el("p", { class: "g-tr", text: x.answerTranslation }) : null
    ]);
    // The sentence is written once: each French piece with its English right under it,
    // then a thin line and the meaning of the whole sentence.
    var promptEl, help = [];
    if (blank) {
      promptEl = x.gloss ? el("div", { class: "ex-sentence" }, glossRow(x.gloss))
        : el("p", { class: "ex-prompt" }, x.prompt.split("___").reduce(function (acc, part, idx, arr) { acc.push(part); if (idx < arr.length - 1) acc.push(el("span", { class: "gap", text: "_____" })); return acc; }, []));
      if (x.translation) help.push(el("p", { class: "ex-meaning", text: x.translation }));
    } else if (x.sentence) {
      promptEl = el("div", {}, [el("p", { class: "ex-task", text: x.task }), x.gloss ? el("div", { class: "ex-sentence" }, glossRow(x.gloss)) : el("p", { class: "ex-prompt", text: x.sentence })]);
      if (x.translation) help.push(el("p", { class: "ex-meaning", text: x.translation }));
    } else promptEl = el("p", { class: "ex-prompt", text: x.prompt });
    return el("li", { class: "exercise" }, [
      el("div", { class: "ex-top" }, [
        el("span", { class: "ex-type", text: (blank ? "Fill in the blank" : "Rewrite") + (x.word ? " · " + x.word : "") }),
        A.speakButton(blank ? full : (x.sentence || x.prompt), L.speechLang, "Listen to the sentence")
      ]),
      promptEl,
      help.length ? el("div", { class: "ex-help" }, help) : null,
      input,
      el("button", { class: "btn-link", type: "button", text: "Show answer", onclick: function () { ans.hidden = !ans.hidden; this.textContent = ans.hidden ? "Show answer" : "Hide answer"; } }),
      ans
    ]);
  }

  function openLanguage() {
    var day = A.dayItems(TODAY), L = day.lang;
    Modal.open(function (body) {
      var panel = body.closest(".modal-panel");
      body.appendChild(el("div", { class: "lang-pop-top" }, [
        A.popHeader("Language Corner", L.available ? L.langName + " · " + A.cap(L.level) : "Language Corner", L.available ? "Today: " + L.day.theme.toLowerCase() + "." : null),
        languageSettings(openLanguage)
      ]));
      if (!L.available) { body.appendChild(el("p", { class: "placeholder", text: L.notice })); body.appendChild(A.notesArea(TODAY, "language", "Language Corner")); return; }
      var ink = inkFill(panel);
      body.appendChild(el("div", { class: "lang-tools" }, [
        el("button", { type: "button", class: "tool-btn", html: "<span>📖</span> Pocket dictionary", onclick: openDictionary }),
        el("button", { type: "button", class: "tool-btn", html: "<span>🃏</span> Flashcards", onclick: openFlashcards }),
        el("span", { class: "ink-meter", text: ink.cycle + " / " + FILL_CYCLE + " words · this page darkens as you learn" })
      ]));
      if (L.notice) body.appendChild(el("p", { class: "notice", text: L.notice }));
      body.appendChild(el("div", { class: "word-cards" }, L.day.words.map(function (w, i) {
        return el("div", { class: "word-card" }, [
          el("div", { class: "word-line" }, [el("strong", { class: "w-big", text: w.word }), A.speakButton(w.word, L.speechLang), swapButton(i, L, openLanguage)]),
          el("span", { class: "word-kind", text: w.kind }),
          el("p", { class: "word-meaning", text: w.meaning }),
          exampleBlock(w, L.speechLang)
        ]);
      })));
      body.appendChild(el("h3", { class: "sec-title", text: "Practice · your answers save by themselves" }));
      body.appendChild(el("ol", { class: "exercises" }, L.day.exercises.map(function (x, i) { return exerciseItem(x, i, L); })));
      body.appendChild(el("div", { class: "actions" }, A.doneButton(TODAY, day.items.lang, "Done")));
      body.appendChild(el("div", { class: "lang-notes" }, A.notesArea(TODAY, "language", "Language Corner")));
    }, { label: "Language Corner", kind: "language" });
  }

  /* ---- Pocket dictionary: every word you learned ---- */
  function openDictionary() {
    var L = A.languageFor(TODAY), words = A.learnedWords().slice().sort(function (a, b) { return a.word.localeCompare(b.word, "fr"); });
    Modal.open(function (body) {
      body.appendChild(A.popHeader("Language Corner", "Pocket dictionary", words.length ? words.length + (words.length === 1 ? " word" : " words") + " you have learned." : "Empty for now."));
      body.appendChild(el("div", { class: "lang-tools" }, [
        el("button", { type: "button", class: "tool-btn", html: "← Today's words", onclick: openLanguage }),
        el("button", { type: "button", class: "tool-btn", html: "<span>🃏</span> Flashcards", onclick: openFlashcards })
      ]));
      if (!words.length) { body.appendChild(el("p", { class: "placeholder", text: "When you mark a day's words as done, they come here: your own little dictionary." })); return; }
      body.appendChild(el("dl", { class: "dict" }, words.map(function (w) {
        return el("div", { class: "dict-row" }, [
          el("dt", {}, [el("strong", { text: w.word }), A.speakButton(w.word, L.speechLang), el("span", { class: "word-kind", text: w.kind })]),
          el("dd", {}, [el("span", { class: "dict-mean", text: w.meaning }), w.example ? el("span", { class: "dict-ex", text: w.example + (w.translation ? " · " + w.translation : "") }) : null])
        ]);
      })));
    }, { label: "Pocket dictionary" });
  }

  /* ---- Flashcards: a tiny game with your own words ---- */
  function openFlashcards() {
    var L = A.languageFor(TODAY), words = A.learnedWords().slice();
    var mode = "fr", i = 0, flipped = false;
    function shuffle() { for (var j = words.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var t = words[j]; words[j] = words[r]; words[r] = t; } }
    shuffle();
    Modal.open(function (body) {
      body.appendChild(A.popHeader("Language Corner · mini game", "Flashcards", "Guess the meaning, then turn the card."));
      var tools = el("div", { class: "lang-tools" }, [
        el("button", { type: "button", class: "tool-btn", html: "← Today's words", onclick: openLanguage }),
        el("button", { type: "button", class: "tool-btn", html: "<span>📖</span> Dictionary", onclick: openDictionary })
      ]);
      body.appendChild(tools);
      if (!words.length) { body.appendChild(el("p", { class: "placeholder", text: "Your deck is empty. Mark a day's words as done and they become cards here." })); return; }
      var seg = el("div", { class: "seg", role: "group", "aria-label": "Direction" });
      function segBtn(v, t) { return el("button", { type: "button", class: "seg-btn" + (mode === v ? " on" : ""), text: t, onclick: function () { mode = v; flipped = false; seg.querySelectorAll(".seg-btn").forEach(function (b) { b.classList.toggle("on", b === this); }, this); draw(); } }); }
      seg.appendChild(segBtn("fr", L.langName + " → English")); seg.appendChild(segBtn("en", "English → " + L.langName));
      body.appendChild(el("div", { class: "fc-mode" }, seg));
      var stage = el("div", { class: "fc-stage" });
      var count = el("p", { class: "fc-count" });
      body.appendChild(stage);
      body.appendChild(el("div", { class: "fc-nav" }, [
        el("button", { type: "button", class: "btn-done", text: "← Previous", onclick: function () { i = (i - 1 + words.length) % words.length; flipped = false; draw(); } }),
        count,
        el("button", { type: "button", class: "btn", text: "Next →", onclick: function () { i = (i + 1) % words.length; if (!i) shuffle(); flipped = false; draw(); } })
      ]));
      function face(side) {
        var w = words[i], french = (mode === "fr") === (side === "front");
        return el("div", { class: "fc-face fc-" + side }, [
          el("span", { class: "fc-lang", text: french ? L.langName : "English" }),
          el("strong", { class: "fc-word", text: french ? w.word : w.meaning }),
          french ? el("span", { class: "word-kind", text: w.kind }) : null,
          el("span", { class: "fc-speak" }, A.speakButton(w.word, L.speechLang)),
          el("button", { type: "button", class: "fc-turn", "aria-label": "Turn the card", html: side === "front" ? "Turn ↻" : "↺ Back", onclick: function (e) { e.stopPropagation(); flip(); } })
        ]);
      }
      var cardEl;
      function flip() { flipped = !flipped; cardEl.classList.toggle("flipped", flipped); }
      function draw() {
        stage.innerHTML = "";
        cardEl = el("div", { class: "fc-card" + (flipped ? " flipped" : ""), tabindex: "0", role: "button", "aria-label": "Flashcard, tap to turn" }, [el("div", { class: "fc-inner" }, [face("front"), face("back")])]);
        cardEl.addEventListener("click", function (e) { if (!e.target.closest(".btn-icon")) flip(); });
        cardEl.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
        stage.appendChild(cardEl);
        count.textContent = (i + 1) + " / " + words.length;
      }
      draw();
    }, { label: "Flashcards" });
  }

  A.views.today = { render: render, updateHeaderStats: updateHeaderStats, openMap: openMap };
})();
