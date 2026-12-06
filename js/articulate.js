/* =====================================================================
   ARTICULATION — the main daily practice, in four steps:
   1 Read   one page of your own book (about 10 minutes)
   2 Speak  2 minutes about the page (speech becomes text)
   3 Coach  vocabulary analysis, 1–2 corrections, 2 words + 1 expression
   4 Write  5 minutes, using the new words (typed or photo of paper)
   Then a finish screen with honest totals.
   ===================================================================== */

(function () {
  var A = window.ABR, C = A.C, el = A.el, TODAY = A.TODAY, ICON = A.ICON;
  var SPEAK_SECONDS = 120, WRITE_SECONDS = 300, READ_SECONDS = 600;

  var viewStep = null;      // which step the user is looking at (null = the next one to do)
  var editingBook = false;  // book form open
  var cleanups = [];        // timers/microphone to stop when leaving the page
  var coachPending = false, writePending = false;
  var photo = null;         // { media_type, data, preview } — kept only in memory

  function cleanup() { cleanups.forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } }); cleanups = []; }

  function nextStep(a) {
    if (!a.read) return 1;
    if (!a.speak) return 2;
    if (!a.coach) return 3;
    if (!(a.write && (a.write.feedback || a.write.noCoach))) return 4;
    return a.finished ? 5 : 4;
  }

  function render() {
    cleanup();
    var root = document.getElementById("view-articulate");
    root.innerHTML = "";
    var a = Store.artic(TODAY);
    var auto = nextStep(a);
    var step = viewStep && viewStep <= auto ? viewStep : auto;
    if (step === 5 && !a.finished) step = 4;

    var names = ["Read", "Speak", "Coach", "Write"];
    root.appendChild(el("header", { class: "view-head" }, [
      el("p", { class: "kicker", text: "Articulation · " + A.pretty(TODAY, false) }),
      el("h2", { class: "view-title", text: "Read one page. Say it. Write it." }),
      el("ol", { class: "stepper" }, names.map(function (n, i) {
        var num = i + 1, done = num < auto || (num === 4 && a.finished), reachable = num <= auto;
        return el("li", { class: (num === step ? "current " : "") + (done ? "done" : "") }, el("button", {
          type: "button", disabled: !reachable, "aria-current": num === step ? "step" : null,
          onclick: function () { viewStep = num; editingBook = false; render(); }
        }, [el("span", { class: "step-dot", text: done ? "✓" : String(num) }), el("span", { text: n })]));
      }))
    ]));

    var panel = el("section", { class: "step-panel" });
    root.appendChild(panel);
    root.appendChild(el("p", { class: "coach-settings-link" }, el("button", { type: "button", class: "btn-link", text: A.coachReady() ? "Coach settings · connected ✓" : "Coach settings · not connected", onclick: function () { A.openCoachSettings(render); } })));
    [null, stepRead, stepSpeak, stepCoach, stepWrite, stepFinish][step](panel, a);
  }

  function goTo(n) { viewStep = n; render(); window.scrollTo({ top: 0, behavior: "smooth" }); }

  /* ================= STEP 1 · READ ================= */
  function stepRead(panel, a) {
    var book = Store.currentBook();
    if (!book || editingBook) return bookForm(panel, book);

    if (a.read) {
      panel.appendChild(el("div", { class: "done-banner" }, [
        el("strong", { text: "✓ Read today" }),
        el("span", { text: "Pages " + a.read.from + (a.read.to > a.read.from ? "–" + a.read.to : "") + " of " + a.read.title })
      ]));
      panel.appendChild(pageConfirm(a.read.from, a.read.to, "Change the last page you read", function (to) {
        saveRead(book, a.read.from, to);
      }, true));
      panel.appendChild(el("div", { class: "actions big-actions" }, el("button", { class: "btn", type: "button", html: "Next: Speak " + ICON.arrow, onclick: function () { goTo(2); } })));
      return;
    }

    panel.appendChild(el("div", { class: "book-card" }, [
      el("div", { class: "page-big" }, [el("span", { text: "page" }), el("strong", { text: String(book.nextPage) })]),
      el("div", {}, [
        el("p", { class: "kicker", text: "Today's page · " + A.topicLabel(book.topic) }),
        el("h3", { class: "book-title", text: book.title }),
        book.author ? el("p", { class: "card-sub", text: book.author }) : null,
        el("p", { class: "lead small", text: "Take about 10 minutes. Read one page slowly, that is enough. If you enjoy it, keep going." })
      ])
    ]));
    if (!book.totalPages) panel.appendChild(totalPagesAsk(book));

    // Optional, gentle 10-minute timer
    var tLabel = el("span", { class: "timer", text: "10:00" });
    var timer = A.countdown(READ_SECONDS, function (txt) { tLabel.textContent = txt; }, function () { A.toast("10 minutes. Finish your sentence, then tick it."); });
    cleanups.push(timer.stop);
    var tBtn = el("button", { type: "button", class: "btn-done", text: "Start a 10-minute timer", onclick: function () { timer.start(); tBtn.disabled = true; tBtn.textContent = "Timer running"; } });

    var confirmBox = pageConfirm(book.nextPage, book.nextPage, "Which page did you finish on?", function (to) {
      saveRead(book, book.nextPage, to);
      A.toast("✦ A new star: today's reading");
      goTo(2);
    });
    confirmBox.hidden = true;

    panel.appendChild(el("div", { class: "actions big-actions" }, [
      el("button", { class: "btn btn-lg", type: "button", text: "✓ I read it", onclick: function () { confirmBox.hidden = false; this.hidden = true; confirmBox.querySelector("input").focus(); } }),
      tBtn, tLabel
    ]));
    panel.appendChild(confirmBox);
    panel.appendChild(el("p", { class: "small-links" }, [
      el("button", { type: "button", class: "btn-link", text: "Choose a different book", onclick: function () { editingBook = true; render(); } }),
      " · ",
      el("button", { type: "button", class: "btn-link", text: "I'm on a different page", onclick: function () {
        var v = prompt("Which page will you read today?", String(book.nextPage));
        var n = parseInt(v, 10);
        if (n > 0) { book.nextPage = n; Store.saveBook(book); render(); }
      } })
    ]));
  }

  /** A small "which page?" box with − and + buttons. */
  function pageConfirm(minPage, value, label, onSave, compact) {
    var input = el("input", { type: "number", class: "page-input", min: String(minPage), value: String(value), inputmode: "numeric", "aria-label": label });
    function bump(d) { var n = (parseInt(input.value, 10) || minPage) + d; input.value = String(Math.max(minPage, n)); }
    return el("div", { class: "page-confirm" + (compact ? " compact" : "") }, [
      el("label", { text: label }),
      el("div", { class: "stepper-input" }, [
        el("button", { type: "button", class: "btn-icon", text: "−", "aria-label": "One page less", onclick: function () { bump(-1); } }),
        input,
        el("button", { type: "button", class: "btn-icon", text: "+", "aria-label": "One page more", onclick: function () { bump(1); } }),
        el("button", { type: "button", class: "btn", text: compact ? "Save" : "Confirm", onclick: function () {
          var to = Math.max(minPage, parseInt(input.value, 10) || minPage);
          onSave(to);
        } })
      ]),
      compact ? null : el("p", { class: "muted", text: "Read more than one page? Great, add them. Tomorrow you continue from the next page." })
    ]);
  }

  /** Small inline question: how many pages has the book? (Its planet in the sky uses it.) */
  function totalPagesAsk(book) {
    var input = el("input", { type: "number", class: "page-input", min: "1", inputmode: "numeric", placeholder: "e.g. 240", "aria-label": "How many pages has the book?" });
    return el("div", { class: "page-confirm compact total-ask" }, [
      el("label", { text: "How many pages has this book? Your Curiosity Map turns it into a planet that clears as you read." }),
      el("div", { class: "stepper-input" }, [input, el("button", { type: "button", class: "btn", text: "Save", onclick: function () {
        var n = parseInt(input.value, 10);
        if (n > 0) { book.totalPages = n; Store.saveBook(book); render(); }
      } })])
    ]);
  }

  function saveRead(book, from, to) {
    Store.setArtic(TODAY, "read", { bookId: book.id, title: book.title, author: book.author || "", topic: book.topic, from: from, to: to, at: Date.now() });
    book.nextPage = to + 1;
    var justFinished = book.totalPages > 0 && to >= book.totalPages && !book.finished;
    if (justFinished) { book.finished = true; book.finishedAt = Date.now(); }
    Store.saveBook(book);
    if (justFinished) {
      setTimeout(function () { A.toast("🪐 You finished " + book.title + ". It is a full planet in your sky now."); }, 400);
      editingBook = true;
    }
    var it = A.dayItems(TODAY).items.read;
    if (Store.isDone(TODAY, it.id)) Store.toggleDone(TODAY, it); // refresh the star's title
    Store.markDone(TODAY, it);
    render();
  }

  function bookForm(panel, current) {
    var title = el("input", { type: "text", class: "field", placeholder: "e.g. The Little Prince", value: "", autocomplete: "off" });
    var author = el("input", { type: "text", class: "field", placeholder: "e.g. Antoine de Saint-Exupéry", autocomplete: "off" });
    var topic = el("select", { class: "field" }, Object.keys(C.topics).map(function (t) { return el("option", { value: t }, A.topicLabel(t)); }));
    var page = el("input", { type: "number", class: "field", min: "1", value: "1", inputmode: "numeric" });
    var total = el("input", { type: "number", class: "field", min: "1", placeholder: "e.g. 240", inputmode: "numeric" });
    var err = el("p", { class: "form-error", "aria-live": "polite" });
    panel.appendChild(el("div", { class: "form-card" }, [
      el("h3", { class: "card-title big", text: current && current.finished ? "You finished " + current.title + ". Which book is next?" : "Which book is in your hands this week?" }),
      el("p", { class: "lead small", text: "Choose a book you have at home and that interests you. Every day you read just one page of it." }),
      el("label", { class: "field-label" }, ["Book title", title]),
      el("label", { class: "field-label" }, ["Author (optional)", author]),
      el("label", { class: "field-label" }, ["What is it mostly about?", topic]),
      el("div", { class: "field-pair" }, [
        el("label", { class: "field-label" }, ["Which page are you on?", page]),
        el("label", { class: "field-label" }, ["How many pages in total?", total])
      ]),
      err,
      el("div", { class: "actions" }, [
        el("button", { type: "button", class: "btn", text: "Start with this book", onclick: function () {
          if (!title.value.trim()) { err.textContent = "Please write the book's title."; title.focus(); return; }
          var p = Math.max(1, parseInt(page.value, 10) || 1);
          var tp = parseInt(total.value, 10) || 0;
          Store.saveBook({ title: title.value.trim(), author: author.value.trim(), topic: topic.value, startPage: p, nextPage: p, totalPages: tp > 0 ? tp : null });
          editingBook = false;
          render();
        } }),
        current && editingBook ? el("button", { type: "button", class: "btn-link", text: "Cancel", onclick: function () { editingBook = false; render(); } }) : null
      ])
    ]));
    setTimeout(function () { title.focus(); }, 50);
  }

  /* ================= STEP 2 · SPEAK ================= */
  function speakPrompt(a) {
    return (A.pick(C.speakPrompts, TODAY) || "").replace(/\{book\}/g, a.read ? a.read.title : "your book");
  }

  function stepSpeak(panel, a) {
    var promptText = speakPrompt(a);
    panel.appendChild(el("div", { class: "think" }, [el("strong", { text: "Speak for 2 minutes" }), el("p", { text: promptText })]));

    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    var transcriptBox = el("div", { class: "transcript live", "aria-live": "polite" });
    var timeLabel = el("span", { class: "rec-time", text: "2:00" });
    var status = el("p", { class: "rec-status" });

    if (a.speak && a.speak.transcript) {
      // Already recorded: show the text, allow fixing misheard words.
      var ta = el("textarea", { class: "ex-input transcript-edit", rows: 6, "aria-label": "What you said" });
      ta.value = a.speak.transcript;
      ta.addEventListener("input", function () {
        A.autosize(ta);
        var sp = Store.artic(TODAY).speak; sp.transcript = ta.value; Store.setArtic(TODAY, "speak", sp);
      });
      panel.appendChild(el("h3", { class: "sec-title", text: "What you said · " + fmtSec(a.speak.seconds) }));
      panel.appendChild(ta);
      panel.appendChild(el("p", { class: "muted", text: "Fix only words the microphone misheard, so the coach sees what you really said." }));
      panel.appendChild(el("div", { class: "actions big-actions" }, [
        el("button", { class: "btn btn-lg", type: "button", html: (a.coach ? "See your coach " : "Send to your coach ") + ICON.arrow, onclick: function () { goTo(3); } }),
        el("button", { class: "btn-link", type: "button", text: "Record again", onclick: function () {
          if (a.coach && !confirm("Recording again will replace your coach's feedback. Continue?")) return;
          Store.setArtic(TODAY, "speak", null); Store.setArtic(TODAY, "coach", null); render();
        } })
      ]));
      requestAnimationFrame(function () { A.autosize(ta); });
      return;
    }

    if (!SR) {
      // No speech-to-text in this browser: type what you would say.
      panel.appendChild(el("p", { class: "placeholder", text: "This browser can't turn speech into text. Chrome, Edge or Safari can. You can also type what you would say, in 2 minutes." }));
      var typed = el("textarea", { class: "ex-input", rows: 6, placeholder: "Type what you would say…" });
      var t = A.countdown(SPEAK_SECONDS, function (txt) { timeLabel.textContent = txt; });
      cleanups.push(t.stop);
      typed.addEventListener("input", function () { A.autosize(typed); t.start(); });
      panel.appendChild(el("div", { class: "rec-row" }, [timeLabel]));
      panel.appendChild(typed);
      panel.appendChild(el("div", { class: "actions" }, el("button", { class: "btn", type: "button", text: "Save", onclick: function () {
        if (!typed.value.trim()) return;
        t.stop();
        saveSpeak(promptText, typed.value.trim(), t.elapsed() || SPEAK_SECONDS);
      } })));
      return;
    }

    var recording = false, finalText = "", interim = "", rec = null, timer = null, saved = false;
    var btn = el("button", { type: "button", class: "rec-btn", "aria-label": "Start speaking", html: ICON.mic });

    function show() {
      transcriptBox.textContent = "";
      transcriptBox.appendChild(document.createTextNode(finalText));
      if (interim) transcriptBox.appendChild(el("span", { class: "interim", text: interim }));
      if (!finalText && !interim) transcriptBox.appendChild(el("span", { class: "interim", text: recording ? "Listening… start speaking." : "Your words will appear here." }));
    }
    function start() {
      finalText = ""; interim = ""; saved = false;
      rec = new SR();
      rec.lang = "en-US"; rec.continuous = true; rec.interimResults = true;
      rec.onresult = function (e) {
        interim = "";
        for (var i = e.resultIndex; i < e.results.length; i++) {
          var r = e.results[i];
          if (r.isFinal) finalText += r[0].transcript.trim() + " ";
          else interim += r[0].transcript;
        }
        show();
      };
      rec.onerror = function (e) {
        if (e.error === "not-allowed" || e.error === "service-not-allowed") {
          status.textContent = "The microphone is blocked. Allow microphone access for this site in your browser, then try again.";
          recording = false; timer.stop(); setIdle();
        }
      };
      rec.onend = function () {
        if (recording) { try { rec.start(); } catch (err) { /* already started */ } return; } // Chrome stops after silence: keep going
        finish();
      };
      timer = A.countdown(SPEAK_SECONDS, function (txt) { timeLabel.textContent = txt; }, stopRec);
      try { rec.start(); } catch (err) { status.textContent = "Could not start the microphone."; return; }
      recording = true; timer.start();
      btn.classList.add("recording"); btn.innerHTML = ICON.stop; btn.setAttribute("aria-label", "Stop");
      status.textContent = "Recording. It stops by itself after 2 minutes.";
      show();
    }
    function stopRec() {
      if (!recording) return;
      recording = false; timer.stop();
      try { rec.stop(); } catch (err) { /* ignore */ }
      status.textContent = "Finishing…";
      setTimeout(finish, 1500); // in case the browser never sends "end"
    }
    function finish() {
      if (saved || recording) return;
      saved = true;
      setIdle();
      var text = (finalText + " " + interim).replace(/\s+/g, " ").trim();
      if (!text) { status.textContent = "We didn't hear anything. Check your microphone and try again."; saved = false; return; }
      saveSpeak(promptText, text, timer ? Math.max(1, timer.elapsed()) : SPEAK_SECONDS);
    }
    function setIdle() { btn.classList.remove("recording"); btn.innerHTML = ICON.mic; btn.setAttribute("aria-label", "Start speaking"); }
    btn.addEventListener("click", function () { if (recording) stopRec(); else start(); });
    cleanups.push(function () { if (recording) { recording = false; saved = true; try { rec.abort(); } catch (e) { /* */ } } if (timer) timer.stop(); });

    show();
    panel.appendChild(el("div", { class: "rec-row" }, [btn, el("div", {}, [timeLabel, el("p", { class: "muted", text: "Tap the microphone and talk. Don't worry about mistakes." })])]));
    panel.appendChild(status);
    panel.appendChild(transcriptBox);
    panel.appendChild(el("p", { class: "muted small-print", text: "Speech is turned into text by your browser's built-in speech service (in Chrome this uses Google's servers). Only the text is saved, on this device." }));
  }

  function fmtSec(s) { s = s || 0; return s >= 60 ? Math.floor(s / 60) + " min " + (s % 60 ? (s % 60) + " sec" : "") : s + " sec"; }

  function saveSpeak(promptText, text, seconds) {
    Store.setArtic(TODAY, "speak", { prompt: promptText, transcript: text, seconds: seconds, at: Date.now() });
    Store.markDone(TODAY, A.dayItems(TODAY).items.speak);
    A.toast("✦ A new star: you spoke for " + fmtSec(seconds).trim());
    render();
  }

  /* ================= STEP 3 · COACH ================= */
  function stepCoach(panel, a) {
    if (a.coach) return showCoach(panel, a.coach);

    if (!A.coachReady()) {
      panel.appendChild(el("p", { class: "placeholder", text: "Your AI coach is not connected yet. Connect it once with your own Claude key, or continue to the writing step without it." }));
      panel.appendChild(el("div", { class: "actions" }, [
        el("button", { class: "btn", type: "button", text: "Connect your coach", onclick: function () { A.openCoachSettings(render); } }),
        el("button", { class: "btn-link", type: "button", text: "Continue without the coach", onclick: function () {
          Store.setArtic(TODAY, "coach", { skipped: true }); goTo(4);
        } })
      ]));
      return;
    }

    var pending = el("div", { class: "coach-pending" }, [el("span", { class: "dots", text: "● ● ●" }), el("p", { text: "Your coach is listening to what you said…" })]);
    panel.appendChild(pending);
    if (coachPending) return;
    coachPending = true;
    A.askCoach({
      task: "speech",
      book: { title: a.read.title, author: a.read.author },
      pages: { from: a.read.from, to: a.read.to },
      prompt: a.speak.prompt,
      transcript: a.speak.transcript,
      seconds: a.speak.seconds
    }).then(function (result) {
      coachPending = false;
      Store.setArtic(TODAY, "coach", result);
      if (document.body.getAttribute("data-view") === "articulate") render();
    }).catch(function (err) {
      coachPending = false;
      pending.innerHTML = "";
      pending.appendChild(el("p", { class: "form-error", text: err.message }));
      pending.appendChild(el("button", { class: "btn", type: "button", text: "Try again", onclick: render }));
    });
  }

  function termCard(term, kind, meaning, example) {
    return el("div", { class: "term-card" }, [
      el("span", { class: "word-kind", text: kind }),
      el("div", { class: "word-line" }, [el("strong", { class: "w-big", text: term }), A.speakButton(term, "en-US")]),
      el("p", { class: "word-meaning", text: meaning }),
      example ? el("p", { class: "term-example", text: "“" + example + "”" }) : null
    ]);
  }
  function corrections(list, saidLabel) {
    if (!list || !list.length) return el("p", { class: "muted", text: "No corrections needed. Nicely said." });
    return el("ul", { class: "corrections" }, list.map(function (c) {
      return el("li", {}, [
        el("p", { class: "c-said" }, [el("span", { text: saidLabel + " " }), el("s", { text: c.said || c.wrote })]),
        el("p", { class: "c-better" }, [el("span", { text: "Better " }), el("strong", { text: c.better })]),
        el("p", { class: "c-why", text: c.why })
      ]);
    }));
  }

  function showCoach(panel, c) {
    if (c.skipped) {
      panel.appendChild(el("p", { class: "placeholder", text: "You continued without the coach today." }));
      panel.appendChild(el("div", { class: "actions" }, el("button", { class: "btn", type: "button", html: "Write " + ICON.arrow, onclick: function () { goTo(4); } })));
      return;
    }
    panel.appendChild(el("p", { class: "lead", text: c.reaction }));
    panel.appendChild(el("div", { class: "think" }, [el("strong", { text: "Your vocabulary" }), el("p", { text: c.vocabulary_note })]));
    panel.appendChild(el("h3", { class: "sec-title", text: "Small corrections" }));
    panel.appendChild(corrections(c.corrections, "You said"));
    panel.appendChild(el("h3", { class: "sec-title", text: "New for you · use them in your writing" }));
    var cards = (c.words || []).map(function (w) { return termCard(w.word, "word", w.meaning, w.example); });
    if (c.phrase) cards.push(termCard(c.phrase.text, c.phrase.kind || "expression", c.phrase.meaning, c.phrase.example));
    panel.appendChild(el("div", { class: "term-cards" }, cards));
    panel.appendChild(el("div", { class: "actions big-actions" }, el("button", { class: "btn btn-lg", type: "button", html: "Next: Write with them " + ICON.arrow, onclick: function () { goTo(4); } })));
  }

  /* ================= STEP 4 · WRITE ================= */
  function targetsOf(a) {
    var c = a.coach && !a.coach.skipped ? a.coach : null;
    if (!c) return [];
    var t = (c.words || []).map(function (w) { return w.word; });
    if (c.phrase && c.phrase.text) t.push(c.phrase.text);
    return t;
  }
  function used(term, text) {
    var low = String(text || "").toLowerCase();
    var parts = term.toLowerCase().replace(/[^a-zà-ÿ' ]/g, " ").split(/\s+/).filter(function (w) { return w.length > 3; });
    if (!parts.length) parts = [term.toLowerCase()];
    return parts.every(function (w) { return low.indexOf(w.length > 6 ? w.slice(0, w.length - 2) : w) >= 0; });
  }

  function stepWrite(panel, a) {
    var w = a.write || {};
    var targets = targetsOf(a);

    if (w.feedback || w.noCoach) return showWriteFeedback(panel, a);

    panel.appendChild(el("div", { class: "think" }, [
      el("strong", { text: "Write for 5 minutes" }),
      el("p", { text: "Write about today's page: what it says and what you think. " + (targets.length ? "Use the words and the expression below." : "") })
    ]));
    var chips = el("div", { class: "target-chips" });
    function updateChips(text) {
      chips.innerHTML = "";
      targets.forEach(function (t) { var u = used(t, text); chips.appendChild(el("span", { class: "chip" + (u ? " on" : ""), text: (u ? "✓ " : "") + t })); });
    }
    if (targets.length) { updateChips(w.text); panel.appendChild(chips); }

    var timeLabel = el("span", { class: "timer", text: "5:00" });
    var timer = A.countdown(WRITE_SECONDS, function (txt) { timeLabel.textContent = txt; }, function () { timeLabel.textContent = "Time's up. Finish your sentence."; });
    cleanups.push(timer.stop);

    var box = el("textarea", { class: "ex-input chat-input", rows: 8, placeholder: "Start writing… (it saves by itself)", "aria-label": "Your writing" });
    box.value = w.text || "";
    box.addEventListener("input", function () {
      A.autosize(box); timer.start(); updateChips(box.value);
      var cur = Store.artic(TODAY).write || {}; cur.text = box.value; Store.setArtic(TODAY, "write", cur);
    });

    // Photo of handwritten paper
    var fileIn = el("input", { type: "file", accept: "image/*", hidden: true });
    var preview = el("div", { class: "photo-preview" });
    function showPhoto() {
      preview.innerHTML = "";
      if (!photo) return;
      preview.appendChild(el("img", { src: photo.preview, alt: "Photo of your writing" }));
      preview.appendChild(el("button", { type: "button", class: "btn-link", text: "Remove photo", onclick: function () { photo = null; showPhoto(); } }));
    }
    fileIn.addEventListener("change", function () {
      var f = fileIn.files && fileIn.files[0];
      if (!f) return;
      compressImage(f).then(function (p) { photo = p; showPhoto(); timer.stop(); }).catch(function (e) { err.textContent = e.message; });
      fileIn.value = "";
    });
    showPhoto();

    var err = el("p", { class: "form-error", "aria-live": "polite" });
    var sendBtn = el("button", { class: "btn btn-lg", type: "button", text: "Get feedback", onclick: send });

    panel.appendChild(el("div", { class: "rec-row" }, [timeLabel, el("span", { class: "muted", text: "The timer starts when you begin. It never stops you." })]));
    panel.appendChild(box);
    panel.appendChild(el("div", { class: "photo-row" }, [
      el("span", { class: "muted", text: "Wrote on paper?" }),
      el("button", { type: "button", class: "btn-done", html: ICON.camera + " Upload a photo of your page", onclick: function () { fileIn.click(); } }),
      fileIn
    ]));
    panel.appendChild(preview);
    panel.appendChild(err);
    panel.appendChild(el("div", { class: "actions big-actions" }, sendBtn));
    requestAnimationFrame(function () { A.autosize(box); });

    function send() {
      err.textContent = "";
      var text = box.value.trim();
      if (!text && !photo) { err.textContent = "Write something first, or upload a photo of your page."; return; }
      timer.stop();
      if (!A.coachReady()) {
        Store.setArtic(TODAY, "write", { text: text, noCoach: true, at: Date.now() });
        Store.markDone(TODAY, A.dayItems(TODAY).items.write);
        render();
        return;
      }
      if (writePending) return;
      writePending = true; sendBtn.disabled = true; sendBtn.textContent = photo ? "Reading your handwriting…" : "Your coach is reading…";
      A.askCoach({
        task: "writing",
        book: { title: a.read.title, author: a.read.author },
        targets: targets,
        text: photo ? "" : text,
        image: photo ? { media_type: photo.media_type, data: photo.data } : null
      }).then(function (result) {
        writePending = false;
        var finalText = photo ? (result.transcription || text) : text;
        Store.setArtic(TODAY, "write", { text: finalText, fromPhoto: !!photo, feedback: result, at: Date.now() });
        photo = null;
        Store.markDone(TODAY, A.dayItems(TODAY).items.write);
        A.toast("✦ A new star: today's writing");
        if (document.body.getAttribute("data-view") === "articulate") render();
      }).catch(function (e) {
        writePending = false; sendBtn.disabled = false; sendBtn.textContent = "Get feedback";
        err.textContent = e.message;
      });
    }
  }

  function showWriteFeedback(panel, a) {
    var w = a.write, f = w.feedback;
    panel.appendChild(el("h3", { class: "sec-title", text: w.fromPhoto ? "Your writing (read from your photo)" : "Your writing" }));
    panel.appendChild(el("div", { class: "written" }, el("p", { text: w.text })));
    if (f) {
      panel.appendChild(el("p", { class: "lead", text: f.reaction }));
      if (f.targets_used && f.targets_used.length) {
        panel.appendChild(el("h3", { class: "sec-title", text: "Your new words" }));
        panel.appendChild(el("ul", { class: "plain-list" }, f.targets_used.map(function (t) {
          return el("li", {}, [el("strong", { text: (t.used ? "✓ " : "○ ") + t.term }), el("span", { class: "muted", text: " · " + t.comment })]);
        })));
      }
      panel.appendChild(el("h3", { class: "sec-title", text: "Gentle corrections" }));
      panel.appendChild(corrections(f.corrections, "You wrote"));
      if (f.suggestions && f.suggestions.length) {
        panel.appendChild(el("h3", { class: "sec-title", text: "To make it even better" }));
        panel.appendChild(el("ul", { class: "suggestions" }, f.suggestions.map(function (s) { return el("li", { text: s }); })));
      }
      panel.appendChild(el("h3", { class: "sec-title", text: "Take these with you" }));
      var cards = [];
      if (f.pattern && f.pattern.pattern) cards.push(termCard(f.pattern.pattern, "sentence pattern", f.pattern.meaning, f.pattern.example));
      (f.idioms || []).forEach(function (i) { cards.push(termCard(i.idiom, "idiom", i.meaning, i.example)); });
      panel.appendChild(el("div", { class: "term-cards" }, cards));
    } else {
      panel.appendChild(el("p", { class: "placeholder", text: "Saved. The AI coach is not connected yet, so there is no feedback today." }));
    }
    panel.appendChild(el("div", { class: "actions big-actions" }, [
      el("button", { class: "btn btn-lg", type: "button", text: a.finished ? "See your results" : "Finish today's practice ✓", onclick: function () {
        Store.setArtic(TODAY, "finished", true); goTo(5);
      } }),
      el("button", { class: "btn-link", type: "button", text: "Write again", onclick: function () {
        if (!confirm("Start the writing again? Your coach's feedback for it will be replaced.")) return;
        Store.setArtic(TODAY, "write", { text: w.text }); render();
      } })
    ]));
  }

  /** Makes a phone photo small enough to send (max 1600 px, JPEG). */
  function compressImage(file) {
    return new Promise(function (resolve, reject) {
      var img = new Image(), url = URL.createObjectURL(file);
      img.onload = function () {
        var max = 1600, w = img.naturalWidth, h = img.naturalHeight, sc = Math.min(1, max / Math.max(w, h));
        var c = document.createElement("canvas");
        c.width = Math.round(w * sc); c.height = Math.round(h * sc);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        var data = c.toDataURL("image/jpeg", 0.85);
        resolve({ media_type: "image/jpeg", data: data.split(",")[1], preview: data });
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error("This photo could not be opened. Try a JPG or PNG photo.")); };
      img.src = url;
    });
  }

  /* ================= FINISH ================= */
  function stepFinish(panel, a) {
    var t = A.totals(), book = Store.currentBook();
    var learnedToday = A.learnedOn(TODAY);
    panel.classList.add("finish");
    panel.appendChild(el("div", { class: "finish-hero" }, [
      el("p", { class: "kicker", text: "Today's practice is complete" }),
      el("h3", { class: "finish-title", text: "Bravo. You read, you spoke, you wrote." }),
      book ? el("p", { class: "lead small", text: "Tomorrow, page " + book.nextPage + " of " + book.title + " is waiting for you." }) : null
    ]));
    var stats = [
      [t.pages, t.pages === 1 ? "page read" : "pages read"],
      [t.books, t.books === 1 ? "book" : "books"],
      [t.learned, "words & expressions learned"],
      t.spokenSeconds < 60 ? [t.spokenSeconds, "seconds spoken"] : [Math.round(t.spokenSeconds / 6) / 10, "minutes spoken"],
      [t.wordsWritten, "words written"],
      [t.practiceDays, t.practiceDays === 1 ? "day of practice" : "days of practice"]
    ];
    var grid = el("div", { class: "finish-stats" }, stats.map(function (s) {
      return el("div", { class: "fstat" }, [el("strong", { "data-to": String(s[0]), text: "0" }), el("span", { text: s[1] })]);
    }));
    panel.appendChild(grid);
    countUp(grid);
    if (learnedToday.length) {
      panel.appendChild(el("h3", { class: "sec-title", text: "New today" }));
      panel.appendChild(el("div", { class: "target-chips" }, learnedToday.map(function (x) { return el("span", { class: "chip on", text: x.term }); })));
    }
    panel.appendChild(el("p", { class: "muted", text: "Every number here is real: counted from what you did in this app." }));
    panel.appendChild(el("div", { class: "actions big-actions" }, [
      el("button", { class: "btn", type: "button", text: "Back to Today", onclick: function () { location.hash = "#today"; } }),
      el("button", { class: "btn-done", type: "button", text: "See today's newspaper page", onclick: function () { A.views.archive.openDay(TODAY); } }),
      el("button", { class: "btn-link", type: "button", text: "Look at the steps again", onclick: function () { goTo(4); } })
    ]));
    panel.appendChild(A.notesArea(TODAY, "articulation", "Articulation"));
  }

  function countUp(grid) {
    var nodes = grid.querySelectorAll("[data-to]"), t0 = performance.now(), dur = 1100;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function frame(t) {
      var p = reduce ? 1 : Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      nodes.forEach(function (n) {
        var to = parseFloat(n.getAttribute("data-to")), v = to * e;
        n.textContent = to % 1 ? v.toFixed(1) : String(Math.round(v));
      });
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  A.views.articulate = {
    render: function () { viewStep = null; editingBook = false; render(); },
    leave: cleanup
  };
})();
