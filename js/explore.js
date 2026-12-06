/* =====================================================================
   EXPLORE — five small things a day, chosen by the user's interests:
   an article, a news page, a video, a song and a poem.
   Limited on purpose: no endless feed.
   ===================================================================== */

(function () {
  var A = window.ABR, C = A.C, el = A.el, TODAY = A.TODAY, ICON = A.ICON, Modal = A.Modal;

  var KIND = {
    article: { label: "Article", done: "Read" },
    news: { label: "News", done: "Read" },
    video: { label: "Video", done: "Watched" },
    song: { label: "Song", done: "Listened" },
    poem: { label: "Poem", done: "Read" }
  };

  function host(url) { try { return new URL(url).hostname.replace(/^www\./, ""); } catch (e) { return url; } }
  function tedLink(slug) { return "https://www.ted.com/talks/" + slug; }
  function videoSource(d) { return d.ted ? d.by + " · TED" : d.by; }
  function ytThumb(id) {
    var img = el("img", { src: "https://i.ytimg.com/vi/" + encodeURIComponent(id) + "/hqdefault.jpg", alt: "", loading: "lazy", referrerpolicy: "no-referrer" });
    img.addEventListener("error", function () { img.remove(); });
    return img;
  }

  /* ---------------- Visual previews (also used on Today) ----------------
     Made from type and simple shapes, so nothing is copied from other sites.
     Songs use the official YouTube thumbnail, shown in black and white. */
  /** Short label: "Article · Philosophy · 6 min". Songs and poems need no topic. */
  function kicker(x, short) {
    var d = x.data, k = KIND[x.kind].label;
    if (x.kind === "song" || x.kind === "poem") return k;
    return k + " · " + A.topicLabel(d.topic) + (!short && d.minutes ? " · " + d.minutes + " min" : "");
  }

  function photo(src) {
    var img = el("img", { src: src, alt: "", loading: "lazy", referrerpolicy: "no-referrer" });
    img.addEventListener("error", function () { var p = img.parentNode; img.remove(); if (p) p.classList.remove("has-photo"); });
    return img;
  }

  function visual(x, wide) {
    var d = x.data, v;
    var cls = "ig-visual v-" + x.kind + (wide ? " wide" : "");
    if ((x.kind === "article" || x.kind === "news") && d.image) {
      v = el("span", { class: cls + " has-photo" }, [photo(d.image), el("span", { class: "v-shade" }), el("span", { class: "v-src on-photo", text: d.source })]);
    } else if (x.kind === "article") {
      v = el("span", { class: cls }, [el("span", { class: "v-quote", text: "“" }), el("span", { class: "v-title", text: d.title }), el("span", { class: "v-src", text: d.source })]);
    } else if (x.kind === "news") {
      v = el("span", { class: cls }, [
        el("span", { class: "v-mast", text: d.source }),
        el("span", { class: "v-head", text: d.title }),
        el("span", { class: "v-cols" }, [el("i"), el("i"), el("i"), el("i"), el("i"), el("i")])
      ]);
    } else if (x.kind === "video") {
      v = el("span", { class: cls }, [d.youtubeId ? ytThumb(d.youtubeId) : null, d.youtubeId ? el("span", { class: "v-shade" }) : null,
        el("span", { class: "v-play", html: ICON.play }), el("span", { class: "v-title", text: d.title }), el("span", { class: "v-src", text: videoSource(d) })]);
    } else if (x.kind === "song") {
      var img = el("img", { src: "https://i.ytimg.com/vi/" + encodeURIComponent(d.youtubeId) + "/hqdefault.jpg", alt: "", loading: "lazy", referrerpolicy: "no-referrer" });
      img.addEventListener("error", function () { img.remove(); });
      v = el("span", { class: cls }, [img, el("span", { class: "v-shade" }), el("span", { class: "v-play", html: ICON.play }), el("span", { class: "v-title", text: d.title }), el("span", { class: "v-src", text: d.artist })]);
    } else {
      var lines = d.text.split("\n").filter(function (l) { return l.trim(); }).slice(0, 3).join("\n");
      v = el("span", { class: cls }, [el("span", { class: "v-lines", text: lines }), el("span", { class: "v-src", text: d.poet })]);
    }
    return v;
  }

  function open(x) {
    if (x.kind === "article" || x.kind === "news") window.open(x.data.link, "_blank", "noopener");
    else if (x.kind === "video") openVideo(x);
    else if (x.kind === "song") openSong(x);
    else openPoem(x);
  }

  /* ---------------- Interests ---------------- */
  function interestPicker(onSave, onCancel) {
    var selected = (Store.settings().interests || []).slice();
    var err = el("p", { class: "form-error", "aria-live": "polite" });
    var chips = el("div", { class: "interest-chips" });
    function draw() {
      chips.innerHTML = "";
      Object.keys(C.topics).forEach(function (t) {
        var on = selected.indexOf(t) >= 0;
        chips.appendChild(el("button", {
          type: "button", class: "interest" + (on ? " on" : ""), "aria-pressed": on ? "true" : "false", text: (on ? "✓ " : "") + A.topicLabel(t),
          onclick: function () {
            if (on) selected = selected.filter(function (x) { return x !== t; }); else selected.push(t);
            err.textContent = "";
            draw();
          }
        }));
      });
    }
    draw();
    return el("div", { class: "interest-box" }, [
      el("h3", { class: "card-title", text: "What are you curious about?" }),
      el("p", { class: "muted", text: "Pick at least two. Connecting different fields keeps the mind fresh." }),
      chips, err,
      el("div", { class: "actions" }, [
        el("button", { type: "button", class: "btn", text: "Save interests", onclick: function () {
          if (selected.length < 2) {
            err.textContent = selected.length === 1
              ? "Just one topic? We don't recommend it. Your brain stays sharp when it connects different fields. Please pick at least one more."
              : "Please pick at least two topics.";
            return;
          }
          Store.setSetting("interests", selected);
          onSave();
        } }),
        onCancel ? el("button", { type: "button", class: "btn-link", text: "Cancel", onclick: onCancel }) : null
      ])
    ]);
  }

  /* ---------------- Page ---------------- */
  function render() {
    var root = document.getElementById("view-explore");
    root.innerHTML = "";
    var interests = Store.settings().interests || [];
    root.appendChild(el("header", { class: "view-head" }, [
      el("h2", { class: "view-title", text: "Explore" })
    ]));

    if (interests.length < 2) {
      root.appendChild(interestPicker(render));
      return;
    }

    root.appendChild(el("div", { class: "interest-row" }, [
      interests.map(function (t) { return el("span", { class: "chip", text: A.topicLabel(t) }); }),
      el("button", { type: "button", class: "btn-link small", text: "Change", onclick: function () {
        Modal.open(function (body) {
          body.appendChild(A.popHeader("Explore", "Your interests", null));
          body.appendChild(interestPicker(function () { Modal.close(); render(); }, function () { Modal.close(); }));
        }, { label: "Your interests" });
      } })
    ]));

    var feed = A.exploreFor(TODAY);
    root.appendChild(el("div", { class: "feed" }, feed.map(cardFor)));
    var n = feed.filter(function (x) { return Store.isDone(TODAY, x.item.id); }).length;
    root.appendChild(el("p", { class: "feed-end", text: n === 5 ? "That's all for today. Nothing more to scroll." : "That's all for today: five is enough. " + n + " of 5 explored." }));
  }

  function shell(x, children, onOpen) {
    var d = x.data, k = KIND[x.kind];
    var c = el("article", { class: "ex-card post ex-" + x.kind, tabindex: "0", role: "button" }, [
      visual(x, true),
      el("div", { class: "post-body" }, [
        el("p", { class: "kicker", text: kicker(x) }),
        children,
        el("div", { class: "card-foot" }, [
          el("span", { class: "more", html: (x.kind === "article" || x.kind === "news" ? host(d.link) : "Open") + " " + ICON.arrow }),
          A.doneButton(TODAY, x.item, k.done)
        ])
      ])
    ]);
    c.addEventListener("click", onOpen);
    c.addEventListener("keydown", function (e) { if (e.target === c && e.key === "Enter") onOpen(); });
    return c;
  }

  function cardFor(x) {
    var d = x.data;
    if (x.kind === "article" || x.kind === "news") {
      return shell(x, [
        el("h3", { class: "card-title", text: d.title }),
        el("p", { class: "open-text clamp2", text: d.summary })
      ], function () { window.open(d.link, "_blank", "noopener"); });
    }
    if (x.kind === "video") {
      return shell(x, [
        el("h3", { class: "card-title", text: d.title }),
        el("p", { class: "source", text: videoSource(d) }),
        el("p", { class: "open-text clamp2", text: d.summary })
      ], function () { openVideo(x); });
    }
    if (x.kind === "song") {
      return shell(x, [el("h3", { class: "card-title", text: d.title }), el("p", { class: "card-sub", text: d.artist + " · " + d.year })], function () { openSong(x); });
    }
    return shell(x, [
      el("h3", { class: "card-title", text: d.title }),
      el("p", { class: "card-sub", text: d.poet + ", " + d.year }),
    ], function () { openPoem(x); });
  }

  /* ---------------- Pop-ups ---------------- */
  function openVideo(x) {
    var d = x.data;
    Modal.open(function (body) {
      body.appendChild(A.popHeader("Video · " + A.topicLabel(d.topic) + " · " + d.minutes + " min", d.title, videoSource(d)));
      body.appendChild(el("div", { class: "video" }, el("iframe", {
        src: d.youtubeId ? "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(d.youtubeId) + "?rel=0" : "https://embed.ted.com/talks/" + encodeURIComponent(d.ted), title: d.title, loading: "lazy", allowfullscreen: true,
        allow: "autoplay; fullscreen; encrypted-media", referrerpolicy: "strict-origin-when-cross-origin"
      })));
      body.appendChild(el("p", { class: "lead", text: d.summary }));
      body.appendChild(el("div", { class: "actions" }, [
        A.doneButton(TODAY, x.item, "Watched"),
        d.youtubeId
          ? el("a", { class: "btn-link", href: "https://www.youtube.com/watch?v=" + encodeURIComponent(d.youtubeId), target: "_blank", rel: "noopener", text: "Watch on YouTube" })
          : el("a", { class: "btn-link", href: tedLink(d.ted), target: "_blank", rel: "noopener", text: "Watch on ted.com" })
      ]));
      body.appendChild(A.notesArea(TODAY, x.item.id, "Video: " + d.title));
    }, { label: d.title });
  }

  function openSong(x) {
    var s = x.data;
    Modal.open(function (body) {
      body.appendChild(A.popHeader("Song", s.title, s.artist + " · " + s.year));
      body.appendChild(el("div", { class: "video" }, el("iframe", {
        src: "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(s.youtubeId) + "?rel=0",
        title: s.title + " by " + s.artist, loading: "lazy", allowfullscreen: true,
        allow: "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
        referrerpolicy: "strict-origin-when-cross-origin"
      })));
      body.appendChild(el("p", { class: "lead", text: s.note }));
      body.appendChild(el("div", { class: "actions" }, [
        A.doneButton(TODAY, x.item, "Listened"),
        el("a", { class: "btn-link", href: "https://www.youtube.com/watch?v=" + encodeURIComponent(s.youtubeId), target: "_blank", rel: "noopener", text: "Video not loading? Open it on YouTube" })
      ]));
      body.appendChild(A.notesArea(TODAY, "song", "Song: " + s.title));
    }, { label: s.title });
  }

  function openPoem(x) {
    var p = x.data;
    Modal.open(function (body) {
      body.appendChild(A.popHeader("Poem", p.title, p.poet + ", " + p.year));
      body.appendChild(el("div", { class: "poem-full", text: p.text }));
      body.appendChild(el("div", { class: "about" }, [el("strong", { text: "About " + p.poet }), el("p", { text: p.aboutPoet })]));
      body.appendChild(el("div", { class: "actions" }, [A.doneButton(TODAY, x.item, "Read")]));
      body.appendChild(A.notesArea(TODAY, "poem", "Poem: " + p.title));
    }, { label: p.title });
  }

  A.views.explore = { render: render, visual: visual, open: open, kicker: kicker };
})();
