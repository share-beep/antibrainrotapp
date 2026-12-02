/* =====================================================================
   ARCHIVE — every day is saved as a newspaper page.
   Notes appear in the margins in blue "ballpoint" handwriting and can
   be edited or added. Turn pages with the arrows, the keyboard (← →)
   or a swipe. Click outside the page to go back to the list.
   ===================================================================== */

(function () {
  var A = window.ABR, C = A.C, el = A.el, TODAY = A.TODAY, ICON = A.ICON, Modal = A.Modal;
  var EXPLORE_TYPES = { article: 1, news: 1, video: 1, song: 1, poem: 1 };

  function archiveDates(extra) {
    var list = Store.allDates().filter(function (k) { return Store.hasActivity(k) && k <= TODAY; });
    if (extra && list.indexOf(extra) < 0) list.push(extra);
    return list.sort(); // oldest first
  }

  function headline(k) {
    var a = Store.artic(k);
    if (a.read) return "Page " + a.read.from + (a.read.to > a.read.from ? "–" + a.read.to : "") + " of “" + a.read.title + "”";
    return "A day of small discoveries";
  }

  /* ---------------- The list ---------------- */
  function render() {
    var root = document.getElementById("view-archive");
    root.innerHTML = "";
    root.appendChild(el("header", { class: "view-head" }, [
      el("p", { class: "kicker", text: "Archive" }),
      el("h2", { class: "view-title", text: "Your days, printed." }),
      el("p", { class: "pop-sub", text: "Every day becomes one newspaper page. Open one, turn the pages, and write in the margins." })
    ]));
    var dates = archiveDates().reverse();
    if (!dates.length) {
      root.appendChild(el("p", { class: "placeholder", text: "Nothing printed yet. When you finish something or write a note, the day appears here." }));
      return;
    }
    root.appendChild(el("div", { class: "paper-list" }, dates.map(function (k) {
      var d = Store.dayData(k) || {}, st = Store.stars().filter(function (s) { return s.date === k; });
      var nNotes = Object.keys(d.notes || {}).reduce(function (n, c) { return n + d.notes[c].length; }, 0);
      return el("button", { type: "button", class: "paper-thumb", onclick: function () { openDay(k); } }, [
        el("span", { class: "pt-mast", text: "The Daily Anti-Brain Rot" }),
        el("span", { class: "pt-date", text: "No. " + A.editionNo(k) + " · " + A.pretty(k) + (k === TODAY ? " · Today" : "") }),
        el("strong", { class: "pt-head", text: headline(k) }),
        el("span", { class: "pt-meta", text: Object.keys(d.done || {}).length + " done · " + st.length + " ✦ · " + nNotes + (nNotes === 1 ? " note" : " notes") })
      ]);
    })));
  }

  /* ---------------- One newspaper page ---------------- */
  function section(title, children, cls) {
    return el("section", { class: "np-sec" + (cls ? " " + cls : "") }, [el("h4", { class: "np-label", text: title }), children]);
  }
  function fmtSec(s) { s = s || 0; return s >= 60 ? Math.round(s / 6) / 10 + " min" : s + " sec"; }

  function paper(k) {
    var d = Store.dayData(k) || { done: {}, notes: {}, answers: {} };
    var a = Store.artic(k), day = A.dayItems(k);
    var done = d.done || {};
    var stars = Store.stars().filter(function (s) { return s.date === k; });

    var sheet = el("article", { class: "paper" });
    sheet.appendChild(el("header", { class: "masthead" }, [
      el("div", { class: "mast-top" }, [
        el("span", { text: "No. " + A.editionNo(k) }),
        el("span", { text: A.pretty(k) }),
        el("span", { text: "One edition · No feeds" })
      ]),
      el("h1", { class: "mast-title", text: "The Daily Anti-Brain Rot" }),
      el("div", { class: "mast-rule" })
    ]));

    // Lead story: the articulation practice
    var lead = el("section", { class: "np-lead" }, [
      el("p", { class: "np-label", text: "Articulation" }),
      el("h2", { class: "np-headline", text: headline(k) })
    ]);
    if (a.read) {
      var bits = [a.read.author, (a.read.to - a.read.from + 1) + (a.read.to > a.read.from ? " pages" : " page")];
      if (a.speak) bits.push("spoke " + fmtSec(a.speak.seconds));
      if (a.write && a.write.text) bits.push("wrote " + A.wordCount(a.write.text) + " words");
      lead.appendChild(el("p", { class: "np-deck", text: bits.filter(Boolean).join(" · ") }));
      var cols = el("div", { class: "np-cols" });
      if (a.speak) cols.appendChild(el("div", { class: "np-col" }, [el("h4", { class: "np-sub", text: "What I said" }), el("p", { class: "np-text dropcap", text: A.cap(a.speak.transcript) })]));
      if (a.write && a.write.text) cols.appendChild(el("div", { class: "np-col" }, [el("h4", { class: "np-sub", text: "What I wrote" }), el("p", { class: "np-text", text: a.write.text })]));
      if (cols.children.length) lead.appendChild(cols);
    } else {
      lead.appendChild(el("p", { class: "np-deck", text: "No reading this day. Small steps count too." }));
    }
    sheet.appendChild(lead);

    // Row 1: words, coach, explored
    var row1 = el("div", { class: "np-row" });
    var learned = A.learnedOn(k);
    if (learned.length) {
      row1.appendChild(section("Words of the day", el("ul", { class: "np-list" }, learned.map(function (x) {
        return el("li", {}, [el("strong", { text: x.term }), el("span", { text: " — " + (x.meaning || "") })]);
      })), "boxed"));
    }
    var coach = a.coach && !a.coach.skipped ? a.coach : null, fb = a.write && a.write.feedback;
    if (coach || fb) {
      var cc = [];
      if (coach) cc.push(el("p", { class: "np-text", text: coach.reaction }));
      var corr = [].concat((coach && coach.corrections) || [], (fb && fb.corrections) || []).slice(0, 3);
      corr.forEach(function (c) { cc.push(el("p", { class: "np-corr" }, [el("s", { text: c.said || c.wrote }), " → ", el("strong", { text: c.better })])); });
      row1.appendChild(section("The coach's note", cc));
    }
    var explored = Object.keys(done).filter(function (id) { return EXPLORE_TYPES[done[id].type]; });
    if (explored.length) {
      row1.appendChild(section("Explored", el("ul", { class: "np-list" }, explored.map(function (id) {
        return el("li", {}, [el("span", { class: "np-kind", text: done[id].type }), " " + done[id].title]);
      }))));
    }
    if (row1.children.length) sheet.appendChild(row1);

    // Row 2: creative, moment, stars, language, other
    var row2 = el("div", { class: "np-row" });
    row2.appendChild(section("Made by hand", [
      el("p", { class: "np-title", text: (Store.isDone(k, day.creative.id) ? "✓ " : "") + day.creative.title }),
      el("p", { class: "np-text small", text: day.creative.task })
    ]));
    row2.appendChild(section("Be in the moment", el("p", { class: "np-text italic", text: (Store.isDone(k, day.moment.id) ? "✓ " : "") + day.moment.text })));
    if (stars.length) {
      row2.appendChild(section("Stars", el("ul", { class: "np-list" }, stars.map(function (s) {
        return el("li", { text: (s.bright ? "★ " : "✦ ") + s.title });
      }))));
    }
    var langAnswers = Object.keys(d.answers || {}).filter(function (x) { return x.indexOf("lang:") === 0; });
    if (day.lang.available && (Store.isDone(k, day.items.lang.id) || langAnswers.length)) {
      row2.appendChild(section("Language corner", el("ul", { class: "np-list" }, day.lang.day.words.map(function (w) {
        return el("li", {}, [el("strong", { text: w.word }), " — " + w.meaning]);
      }))));
    }
    var known = {};
    day.list.forEach(function (i) { known[i.id] = 1; });
    var other = Object.keys(done).filter(function (id) { return !known[id] && !EXPLORE_TYPES[done[id].type]; });
    if (other.length) {
      row2.appendChild(section("Also that day", el("ul", { class: "np-list" }, other.map(function (id) { return el("li", { text: done[id].title }); }))));
    }
    var chat = (d.chats && d.chats.express) || [];
    if (chat.length) {
      row2.appendChild(section("A conversation", el("ul", { class: "np-list" }, chat.map(function (m) {
        return el("li", {}, [el("strong", { text: m.role === "user" ? "Me: " : "Coach: " }), m.text]);
      }))));
    }
    sheet.appendChild(row2);
    sheet.appendChild(el("div", { class: "scribbles" }));
    sheet.appendChild(el("footer", { class: "np-foot", text: "Printed on this device · " + stars.length + (stars.length === 1 ? " star" : " stars") + " that day" }));
    return sheet;
  }

  /* ---------------- Handwritten margin notes ---------------- */
  function seeded(id) { var h = 0; for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0; return (Math.abs(h) % 100) / 100; }

  function handNote(k, ctx, n, onEmpty) {
    var tilt = (seeded(n.id || String(n.at)) * 5 - 2.5).toFixed(2);
    var style = "transform: rotate(" + tilt + "deg)";
    if (n.pos) {
      // A note written at a spot on the page: placed there, growing left if near the right edge.
      var shift = n.pos.x > 72 ? "translate(-100%, -55%)" : "translate(-6px, -55%)";
      style = "left:" + n.pos.x + "%; top:" + n.pos.y + "%; transform: " + shift + " rotate(" + tilt + "deg)";
    }
    var node = el("div", {
      class: "hand-note" + (n.pos ? " on-page" : ""), contenteditable: "true", spellcheck: "false", role: "textbox", "aria-label": "Handwritten note",
      "data-placeholder": "write here…", style: style
    });
    node.textContent = n.text || "";
    node.addEventListener("click", A.stop);
    node.addEventListener("paste", function (e) {
      e.preventDefault();
      var t = (e.clipboardData || window.clipboardData).getData("text");
      document.execCommand("insertText", false, t);
    });
    var id = n.id;
    node.addEventListener("input", function () { id = Store.saveNote(k, ctx, id, node.innerText.replace(/\n$/, ""), n.label || "Margin", n.pos ? { pos: n.pos } : null); });
    node.addEventListener("blur", function () {
      if (!node.innerText.trim()) { if (id) Store.deleteNote(k, ctx, id); onEmpty(); }
    });
    return node;
  }

  function placeNotes(stage, sheet, k, rerender) {
    var d = Store.dayData(k) || {};
    var notes = [];
    Object.keys(d.notes || {}).forEach(function (ctx) { (d.notes[ctx] || []).forEach(function (n) { notes.push({ ctx: ctx, n: n }); }); });
    notes.sort(function (x, y) { return x.n.at - y.n.at; });
    var wide = window.innerWidth >= 760;
    var left = stage.querySelector(".margin.left"), right = stage.querySelector(".margin.right"), foot = sheet.querySelector(".scribbles");
    [left, right, foot].forEach(function (z) { z.innerHTML = ""; });
    var wrap = stage.querySelector(".sheet-wrap");
    wrap.querySelectorAll(".hand-note.on-page").forEach(function (x) { x.remove(); });
    var loose = notes.filter(function (x) { return !x.n.pos; });
    notes.filter(function (x) { return x.n.pos; }).forEach(function (x) { wrap.appendChild(handNote(k, x.ctx, x.n, rerender)); });
    loose.forEach(function (x, i) {
      var zone = wide ? (i % 2 ? right : left) : foot;
      zone.appendChild(handNote(k, x.ctx, x.n, rerender));
    });
    foot.hidden = wide || !loose.length;
    return { addAt: function (pos) {
      var node = handNote(k, "margin", { id: null, text: "", at: Date.now(), label: "Margin", pos: pos }, rerender);
      wrap.appendChild(node);
      node.focus();
    }, add: function () {
      var zone = wide ? (notes.length % 2 ? right : left) : foot;
      foot.hidden = wide;
      var node = handNote(k, "margin", { id: null, text: "", at: Date.now(), label: "Margin" }, rerender);
      zone.appendChild(node);
      node.focus();
      node.scrollIntoView({ behavior: "smooth", block: "center" });
    } };
  }

  /* ---------------- The page viewer ---------------- */
  function openDay(k) {
    var dates = archiveDates(k), idx = dates.indexOf(k);
    Modal.open(function (body, m) {
      var stage = el("div", { class: "paper-stage" });
      var leftM = el("aside", { class: "margin left" }), rightM = el("aside", { class: "margin right" });
      var holder = el("div", { class: "sheet-holder" });
      var wrap = el("div", { class: "sheet-wrap" }, [leftM, holder, rightM]);
      stage.appendChild(wrap);
      var notesCtl;

      var olderBtn = el("button", { type: "button", class: "turn-btn", html: "← <span>Older</span>", "aria-label": "Older day", onclick: function (e) { e.stopPropagation(); turn(-1); } });
      var newerBtn = el("button", { type: "button", class: "turn-btn", html: "<span>Newer</span> →", "aria-label": "Newer day", onclick: function (e) { e.stopPropagation(); turn(1); } });
      var penBtn = el("button", { type: "button", class: "pen-btn", html: ICON.pen + " Write in the margin", onclick: function (e) { e.stopPropagation(); notesCtl.add(); } });
      stage.appendChild(el("nav", { class: "paper-nav", onclick: A.stop }, [olderBtn, penBtn, newerBtn]));
      body.appendChild(stage);

      function draw() {
        holder.innerHTML = "";
        var sheet = paper(k);
        holder.appendChild(sheet);
        notesCtl = placeNotes(stage, sheet, k, draw);
        olderBtn.disabled = idx <= 0;
        newerBtn.disabled = idx >= dates.length - 1;
      }
      var busy = false;
      function turn(dir) {
        var ni = idx + dir;
        if (busy || ni < 0 || ni >= dates.length) return;
        busy = true;
        if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
        wrap.className = "sheet-wrap turn-out-" + (dir > 0 ? "next" : "prev");
        setTimeout(function () {
          idx = ni; k = dates[idx];
          draw();
          wrap.className = "sheet-wrap turn-in-" + (dir > 0 ? "next" : "prev");
          stage.parentNode && (stage.closest(".modal-panel").scrollTop = 0);
          setTimeout(function () { wrap.className = "sheet-wrap"; busy = false; }, 320);
        }, 260);
      }

      // Tap anywhere on the page → a handwritten note at that spot
      wrap.addEventListener("click", function (e) {
        if (e.target.closest(".hand-note, button, a") || busy) return;
        if (window.getSelection && String(window.getSelection()).length) return; // selecting text, not writing
        var r = wrap.getBoundingClientRect();
        var pos = { x: Math.round((e.clientX - r.left) / r.width * 1000) / 10, y: Math.round((e.clientY - r.top) / r.height * 1000) / 10 };
        notesCtl.addAt(pos);
      });
      if (!openDay.hinted) { openDay.hinted = true; A.toast("Tip: tap anywhere on the page to write there."); }

      // Click outside the page → back to the list
      stage.addEventListener("click", function (e) {
        if (e.target.closest(".sheet-wrap, .paper-nav")) return;
        Modal.close();
      });
      // Keyboard and swipe
      function onKey(e) {
        if (e.target.isContentEditable) return;
        if (e.key === "ArrowLeft") turn(-1);
        if (e.key === "ArrowRight") turn(1);
      }
      document.addEventListener("keydown", onKey);
      var sx = null, sy = null;
      holder.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
      holder.addEventListener("touchend", function (e) {
        if (sx === null) return;
        var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) turn(dx < 0 ? 1 : -1);
        sx = null;
      });
      m.onClose(function () { document.removeEventListener("keydown", onKey); if (document.body.getAttribute("data-view") === "archive") render(); });
      draw();
    }, { paper: true, label: "Newspaper page" });
  }

  A.views.archive = { render: render, openDay: openDay };
})();
