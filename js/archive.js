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

  /** One short, memorable word or phrase for the day: what made it different. */
  function cut(t, n) { t = String(t || "").trim(); return t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : t; }
  function headline(k) {
    var learned = A.learnedOn(k);
    if (learned.length && learned[0].term) return "“" + A.cap(cut(learned[0].term, 40)) + "”";
    var day = A.dayItems(k), it = day.items;
    if (it.lang && Store.isDone(k, it.lang.id) && day.lang.day && day.lang.day.words.length) return "“" + day.lang.day.words[0].word + "”";
    if (Store.isDone(k, it.moment.id)) return it.moment.title;
    if (Store.isDone(k, it.creative.id)) return it.creative.title;
    var explored = Store.stars().filter(function (s) { return s.date === k && ["article", "news", "video", "song", "poem"].indexOf(s.type) >= 0; });
    if (explored.length) return cut(explored[0].title, 48);
    return it.moment.title;
  }
  function deck(k) {
    var a = Store.artic(k), out = [];
    if (a.read) out.push(a.read.title + " · " + (a.read.to - a.read.from + 1) + (a.read.to > a.read.from ? " pages" : " page"));
    if (a.speak) out.push("spoke " + fmtSec(a.speak.seconds));
    if (a.write && a.write.text) out.push("wrote " + A.wordCount(a.write.text) + " words");
    return out.join(" · ");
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
        el("span", { class: "pt-top" }, [el("span", { class: "pt-mast", text: "The Daily" }), el("span", { class: "pt-date", text: k === TODAY ? "Today" : A.dateOf(k).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }) })]),
        el("strong", { class: "pt-head", text: headline(k) }),
        deck(k) ? el("span", { class: "pt-deck", text: deck(k) }) : null,
        el("span", { class: "pt-meta", text: Object.keys(d.done || {}).length + " done · " + st.length + " ✦ · " + nNotes + (nNotes === 1 ? " note" : " notes") })
      ]);
    })));
  }

  /* ---------------- One newspaper page ---------------- */
  function section(title, children, cls) {
    return el("section", { class: "np-sec" + (cls ? " " + cls : "") }, [el("h4", { class: "np-label", text: title }), children]);
  }
  function fmtSec(s) { s = s || 0; return s >= 60 ? Math.round(s / 6) / 10 + " min" : s + " sec"; }
  /** A list that shows at most `max` items, then "and N more". */
  function shortList(items, max, render) {
    var shown = items.slice(0, max).map(render);
    if (items.length > max) shown.push(el("li", { class: "np-more", text: "and " + (items.length - max) + " more" }));
    return el("ul", { class: "np-list" }, shown);
  }

  /* The page is built in a fixed order, so every day reads the same way:
     1. masthead  2. the reading (headline + what I said / wrote)
     3. a tidy grid of small sections, most important first.         */
  function paper(k) {
    var d = Store.dayData(k) || { done: {}, notes: {}, answers: {} };
    var a = Store.artic(k), day = A.dayItems(k);
    var done = d.done || {};
    var stars = Store.stars().filter(function (s) { return s.date === k; });

    var sheet = el("article", { class: "paper" });
    sheet.appendChild(el("header", { class: "masthead" }, [
      el("div", { class: "mast-top" }, [
        el("span", { text: A.pretty(k) })
      ]),
      el("h1", { class: "mast-title", text: "The Daily Anti-Brain Rot" }),
      el("div", { class: "mast-rule" })
    ]));

    // 1. The reading
    var lead = el("section", { class: "np-lead" }, [
      el("p", { class: "np-label", text: "The day in a word" }),
      el("h2", { class: "np-headline", text: headline(k) })
    ]);
    if (a.read) {
      var facts = [a.read.title + (a.read.author ? " by " + a.read.author : ""), (a.read.to - a.read.from + 1) + (a.read.to > a.read.from ? " pages" : " page")];
      if (a.speak) facts.push("spoke " + fmtSec(a.speak.seconds));
      if (a.write && a.write.text) facts.push("wrote " + A.wordCount(a.write.text) + " words");
      lead.appendChild(el("p", { class: "np-deck", text: facts.filter(Boolean).join("  ·  ") }));
      var cols = el("div", { class: "np-two" });
      if (a.speak) cols.appendChild(el("div", { class: "np-col" }, [el("h4", { class: "np-sub", text: "What I said" }), el("p", { class: "np-text dropcap", text: A.cap(a.speak.transcript) })]));
      if (a.write && a.write.text) cols.appendChild(el("div", { class: "np-col" }, [el("h4", { class: "np-sub", text: "What I wrote" }), el("p", { class: "np-text", text: a.write.text })]));
      if (cols.children.length) lead.appendChild(cols);
    } else {
      lead.appendChild(el("p", { class: "np-deck", text: "No reading this day. Small steps count too." }));
    }
    sheet.appendChild(lead);

    // 2. Small sections, always in the same order
    var grid = el("div", { class: "np-grid" });
    var learned = A.learnedOn(k);
    if (learned.length) {
      grid.appendChild(section("Words of the day", el("ul", { class: "np-list np-words" }, learned.map(function (x) {
        return el("li", {}, [el("strong", { text: x.term }), el("span", { text: x.meaning || "" })]);
      })), "boxed"));
    }
    var coach = a.coach && !a.coach.skipped ? a.coach : null, fb = a.write && a.write.feedback;
    if (coach || fb) {
      var cc = [];
      var said = (coach && coach.reaction) || (fb && fb.reaction);
      if (said) cc.push(el("p", { class: "np-text", text: said }));
      var corr = [].concat((coach && coach.corrections) || [], (fb && fb.corrections) || []).slice(0, 3);
      if (corr.length) cc.push(el("ul", { class: "np-list" }, corr.map(function (c) {
        return el("li", { class: "np-corr" }, [el("s", { text: c.said || c.wrote }), el("span", { text: " → " }), el("strong", { text: c.better })]);
      })));
      grid.appendChild(section("The coach's note", cc));
    }
    var explored = Object.keys(done).filter(function (id) { return EXPLORE_TYPES[done[id].type]; });
    if (explored.length) {
      grid.appendChild(section("Explored", shortList(explored, 5, function (id) {
        return el("li", {}, [el("span", { class: "np-kind", text: done[id].type }), el("span", { text: done[id].title })]);
      })));
    }
    grid.appendChild(section("Made by hand", [
      el("p", { class: "np-title", text: (Store.isDone(k, day.creative.id) ? "✓ " : "") + day.creative.title }),
      el("p", { class: "np-text", text: day.creative.task })
    ]));
    grid.appendChild(section("Be in the moment", el("p", { class: "np-text italic", text: (Store.isDone(k, day.moment.id) ? "✓ " : "") + day.moment.text })));
    var langAnswers = Object.keys(d.answers || {}).filter(function (x) { return x.indexOf("lang:") === 0; });
    if (day.lang.available && (Store.isDone(k, day.items.lang.id) || langAnswers.length)) {
      grid.appendChild(section("Language corner", el("ul", { class: "np-list np-words" }, day.lang.day.words.map(function (w) {
        return el("li", {}, [el("strong", { text: w.word }), el("span", { text: w.meaning })]);
      }))));
    }
    if (stars.length) {
      grid.appendChild(section("Stars", shortList(stars, 6, function (s) { return el("li", { text: (s.bright ? "★ " : "✦ ") + s.title }); })));
    }
    var known = {};
    day.list.forEach(function (i) { known[i.id] = 1; });
    var other = Object.keys(done).filter(function (id) { return !known[id] && !EXPLORE_TYPES[done[id].type]; });
    if (other.length) grid.appendChild(section("Also that day", shortList(other, 5, function (id) { return el("li", { text: done[id].title }); })));
    var chat = (d.chats && d.chats.express) || [];
    if (chat.length) {
      grid.appendChild(section("A conversation", shortList(chat, 4, function (m) {
        return el("li", {}, [el("strong", { text: m.role === "user" ? "Me: " : "Coach: " }), m.text]);
      })));
    }
    sheet.appendChild(grid);
    sheet.appendChild(el("div", { class: "scribbles" }));
    sheet.appendChild(el("footer", { class: "np-foot", text: "Printed on this device · " + stars.length + (stars.length === 1 ? " star" : " stars") + " that day" }));
    return sheet;
  }

  /* ---------------- Handwritten notes ----------------
     - drag a note to move it (move cursor on hover)
     - double-click / double-tap a note to edit it
     - Enter finishes writing (Shift+Enter = new line)          */
  function seeded(id) { var h = 0; for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0; return (Math.abs(h) % 100) / 100; }
  function clampPos(p) { return { x: Math.round(Math.min(94, Math.max(0, p.x)) * 10) / 10, y: Math.round(Math.min(98, Math.max(0, p.y)) * 10) / 10 }; }

  function handNote(k, ctx, n, ctl) {
    var tilt = (seeded(n.id || String(n.at)) * 5 - 2.5).toFixed(2);
    var node = el("div", { class: "hand-note", spellcheck: "false", role: "textbox", "aria-label": "Handwritten note", "data-placeholder": "write here…" });
    node.style.transform = "rotate(" + tilt + "deg)";
    if (n.pos) { node.classList.add("on-page"); node.style.left = n.pos.x + "%"; node.style.top = n.pos.y + "%"; }
    node.textContent = n.text || "";
    var id = n.id;

    function save(extra) { id = Store.saveNote(k, ctx, id, node.innerText.replace(/\n$/, ""), n.label || "Margin", extra || (n.pos ? { pos: n.pos } : null)); }

    function startEdit() {
      node.setAttribute("contenteditable", "true");
      node.classList.add("editing");
      node.focus();
      var r = document.createRange(); r.selectNodeContents(node); r.collapse(false);
      var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
    }
    function endEdit() {
      node.removeAttribute("contenteditable");
      node.classList.remove("editing");
      if (!node.innerText.trim()) { if (id) Store.deleteNote(k, ctx, id); node.remove(); }
      ctl.onNoteDone();
    }
    node.addEventListener("input", function () { save(); });
    node.addEventListener("blur", endEdit);
    node.addEventListener("keydown", function (e) {
      if ((e.key === "Enter" && !e.shiftKey) || e.key === "Escape") { e.preventDefault(); e.stopPropagation(); node.blur(); }
    });
    node.addEventListener("paste", function (e) {
      e.preventDefault();
      document.execCommand("insertText", false, (e.clipboardData || window.clipboardData).getData("text"));
    });
    node.addEventListener("click", A.stop);

    // Drag to move; double-tap to edit.
    var drag = null, lastTap = 0;
    node.addEventListener("pointerdown", function (e) {
      if (node.isContentEditable || e.button > 0) return;
      e.preventDefault(); e.stopPropagation();
      drag = { x: e.clientX, y: e.clientY, moved: false };
      node.setPointerCapture(e.pointerId);
    });
    node.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) < 5) return;
      var wrap = ctl.wrap, wr = wrap.getBoundingClientRect();
      if (!drag.moved) {
        // A margin note becomes a note on the page when it is first moved.
        var nr = node.getBoundingClientRect();
        if (!n.pos) { n.pos = { x: (nr.left - wr.left) / wr.width * 100, y: (nr.top - wr.top) / wr.height * 100 }; node.classList.add("on-page"); wrap.appendChild(node); }
        drag.start = { x: n.pos.x, y: n.pos.y };
        drag.moved = true;
        node.classList.add("dragging");
      }
      n.pos = clampPos({ x: drag.start.x + dx / wr.width * 100, y: drag.start.y + dy / wr.height * 100 });
      node.style.left = n.pos.x + "%"; node.style.top = n.pos.y + "%";
    });
    node.addEventListener("pointerup", function () {
      if (!drag) return;
      var moved = drag.moved; drag = null;
      node.classList.remove("dragging");
      if (moved) { save({ pos: n.pos }); return; }
      var now = Date.now();
      if (now - lastTap < 400) startEdit();
      lastTap = now;
    });
    node.startEdit = startEdit;
    return node;
  }

  function placeNotes(stage, sheet, k, ctl) {
    var d = Store.dayData(k) || {};
    var notes = [];
    Object.keys(d.notes || {}).forEach(function (ctx) { (d.notes[ctx] || []).forEach(function (n) { notes.push({ ctx: ctx, n: n }); }); });
    notes.sort(function (x, y) { return x.n.at - y.n.at; });
    var wide = window.innerWidth >= 760;
    var left = stage.querySelector(".margin.left"), right = stage.querySelector(".margin.right"), foot = sheet.querySelector(".scribbles");
    [left, right, foot].forEach(function (z) { z.innerHTML = ""; });
    ctl.wrap.querySelectorAll(".hand-note.on-page").forEach(function (x) { x.remove(); });
    var loose = notes.filter(function (x) { return !x.n.pos; });
    notes.filter(function (x) { return x.n.pos; }).forEach(function (x) { ctl.wrap.appendChild(handNote(k, x.ctx, x.n, ctl)); });
    loose.forEach(function (x, i) { (wide ? (i % 2 ? right : left) : foot).appendChild(handNote(k, x.ctx, x.n, ctl)); });
    foot.hidden = wide || !loose.length;
  }

  /* ---------------- Highlighter ----------------
     Select printed text → "Highlight". Tap a highlight to remove it. */
  var HL_SELECTOR = ".np-headline, .np-deck, .np-text, .np-list li, .np-title, .np-corr";

  function textOffset(container, node, offset) {
    var r = document.createRange();
    r.selectNodeContents(container);
    r.setEnd(node, offset);
    return r.toString().length;
  }
  function wrapText(container, start, end, id) {
    var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT), pos = 0, parts = [], t;
    while ((t = walker.nextNode())) {
      var len = t.nodeValue.length, a = Math.max(start, pos), b = Math.min(end, pos + len);
      if (a < b) parts.push({ node: t, from: a - pos, to: b - pos });
      pos += len;
    }
    parts.forEach(function (p) {
      var node = p.node;
      if (p.to < node.nodeValue.length) node.splitText(p.to);
      if (p.from > 0) node = node.splitText(p.from);
      var mark = el("mark", { class: "hl", "data-hl-id": id, title: "Tap to remove the highlight" });
      node.parentNode.insertBefore(mark, node);
      mark.appendChild(node);
    });
  }
  function applyHighlights(sheet, k) {
    var blocks = sheet.querySelectorAll(HL_SELECTOR);
    blocks.forEach(function (b, i) { b.setAttribute("data-hl", String(i)); });
    Store.highlights(k).forEach(function (h) {
      var b = sheet.querySelector('[data-hl="' + h.key + '"]');
      if (b) wrapText(b, h.start, h.end, h.id);
    });
  }
  /** Turns the current text selection inside the page into saved highlights. */
  function highlightSelection(sheet, k) {
    var sel = window.getSelection();
    if (!sel.rangeCount || sel.isCollapsed) return false;
    var range = sel.getRangeAt(0), made = false;
    sheet.querySelectorAll("[data-hl]").forEach(function (b) {
      if (!range.intersectsNode(b)) return;
      var start = b.contains(range.startContainer) ? textOffset(b, range.startContainer, range.startOffset) : 0;
      var end = b.contains(range.endContainer) ? textOffset(b, range.endContainer, range.endOffset) : b.textContent.length;
      if (end > start) { Store.addHighlight(k, { key: b.getAttribute("data-hl"), start: start, end: end }); made = true; }
    });
    sel.removeAllRanges();
    return made;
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
      var sheet, noteMode = false;
      var ctl = { wrap: wrap, onNoteDone: function () { setNoteMode(false); } };

      var olderBtn = el("button", { type: "button", class: "turn-btn", html: "← <span>Older</span>", "aria-label": "Older day", onclick: function (e) { e.stopPropagation(); turn(-1); } });
      var newerBtn = el("button", { type: "button", class: "turn-btn", html: "<span>Newer</span> →", "aria-label": "Newer day", onclick: function (e) { e.stopPropagation(); turn(1); } });
      var noteBtn = el("button", { type: "button", class: "pen-btn", "aria-pressed": "false", onmousedown: function (e) { e.preventDefault(); }, onclick: function (e) { e.stopPropagation(); setNoteMode(!noteMode); } });
      stage.appendChild(el("nav", { class: "paper-nav", onclick: A.stop }, [olderBtn, noteBtn, newerBtn]));
      // Big arrows at the sides of the screen: easy to hit on a tablet.
      var sideOlder = el("button", { type: "button", class: "side-turn left", "aria-label": "Older day", html: "‹", onclick: function (e) { e.stopPropagation(); turn(-1); } });
      var sideNewer = el("button", { type: "button", class: "side-turn right", "aria-label": "Newer day", html: "›", onclick: function (e) { e.stopPropagation(); turn(1); } });
      stage.appendChild(sideOlder); stage.appendChild(sideNewer);
      var hlBtn = el("button", { type: "button", class: "hl-btn", hidden: true, html: "🖍 Highlight", onmousedown: function (e) { e.preventDefault(); } });
      stage.appendChild(hlBtn);
      body.appendChild(stage);

      function setNoteMode(on) {
        noteMode = on;
        wrap.classList.toggle("note-mode", on);
        noteBtn.classList.toggle("on", on);
        noteBtn.setAttribute("aria-pressed", on ? "true" : "false");
        noteBtn.innerHTML = on ? ICON.pen + " Tap where to write · Enter to finish" : ICON.pen + " Add note";
      }
      setNoteMode(false);

      function draw() {
        holder.innerHTML = "";
        sheet = paper(k);
        holder.appendChild(sheet);
        applyHighlights(sheet, k);
        placeNotes(stage, sheet, k, ctl);
        olderBtn.disabled = idx <= 0;
        newerBtn.disabled = idx >= dates.length - 1;
        sideOlder.disabled = olderBtn.disabled; sideNewer.disabled = newerBtn.disabled;
      }
      var busy = false;
      function turn(dir) {
        var ni = idx + dir;
        if (busy || ni < 0 || ni >= dates.length) return;
        busy = true;
        if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
        setNoteMode(false);
        wrap.className = "sheet-wrap turn-out-" + (dir > 0 ? "next" : "prev");
        setTimeout(function () {
          idx = ni; k = dates[idx];
          draw();
          wrap.className = "sheet-wrap turn-in-" + (dir > 0 ? "next" : "prev");
          stage.closest(".modal-panel").scrollTop = 0;
          setTimeout(function () { wrap.className = "sheet-wrap"; busy = false; }, 320);
        }, 260);
      }

      // Note mode: tap the page where the note should go.
      wrap.addEventListener("click", function (e) {
        if (busy || e.target.closest(".hand-note, button, a")) return;
        var mark = e.target.closest("mark.hl");
        if (!noteMode) {
          if (mark && window.getSelection().isCollapsed) { Store.removeHighlight(k, mark.getAttribute("data-hl-id")); draw(); }
          return;
        }
        var r = wrap.getBoundingClientRect();
        var pos = clampPos({ x: (e.clientX - r.left) / r.width * 100, y: (e.clientY - r.top) / r.height * 100 - 1.2 });
        var node = handNote(k, "margin", { id: null, text: "", at: Date.now(), label: "Margin", pos: pos }, ctl);
        wrap.appendChild(node);
        node.startEdit();
      });

      // Highlighter: a small button appears under selected text.
      function onSelection() {
        var sel = window.getSelection();
        if (noteMode || !sel.rangeCount || sel.isCollapsed || !sheet || !sheet.contains(sel.anchorNode) || (document.activeElement && document.activeElement.isContentEditable)) { hlBtn.hidden = true; return; }
        var rects = sel.getRangeAt(0).getClientRects();
        var last = rects[rects.length - 1];
        if (!last) { hlBtn.hidden = true; return; }
        hlBtn.hidden = false;
        hlBtn.style.left = Math.min(window.innerWidth - 130, Math.max(10, last.right - 60)) + "px";
        hlBtn.style.top = Math.min(window.innerHeight - 60, last.bottom + 10) + "px";
      }
      document.addEventListener("selectionchange", onSelection);
      hlBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        hlBtn.hidden = true;
        if (highlightSelection(sheet, k)) draw();
      });

      // Click outside the page → back to the list
      stage.addEventListener("click", function (e) {
        if (e.target.closest(".sheet-wrap, .paper-nav, .hl-btn")) return;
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
      stage.addEventListener("touchstart", function (e) { if (e.touches.length !== 1) { sx = null; return; } sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
      stage.addEventListener("touchend", function (e) {
        if (sx === null || noteMode) return;
        var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
        sx = null;
        var sel = window.getSelection();
        if (sel && !sel.isCollapsed && String(sel).trim()) return; // selecting text, not turning
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) turn(dx < 0 ? 1 : -1);
      });
      m.onClose(function () {
        document.removeEventListener("keydown", onKey);
        document.removeEventListener("selectionchange", onSelection);
        if (document.body.getAttribute("data-view") === "archive") render();
      });
      draw();
      if (!openDay.hinted) { openDay.hinted = true; A.toast("Swipe or use the arrows to turn the page. Select text to highlight it."); }
    }, { paper: true, label: "Newspaper page" });
  }

  A.views.archive = { render: render, openDay: openDay };
})();
