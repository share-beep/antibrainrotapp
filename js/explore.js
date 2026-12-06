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
    // the sharper 480px picture (its black bars cut off by the proxy) so a close crop still looks clean
    var hq = "https://i.ytimg.com/vi/" + encodeURIComponent(id) + "/hqdefault.jpg";
    return smartImg("https://i.ytimg.com/vi/" + encodeURIComponent(id) + "/mqdefault.jpg",
      "https://images.weserv.nl/?output=jpg&cx=0&cy=45&cw=480&ch=270&url=" + encodeURIComponent(hq));
  }

  /* ---------------- Picture only, no words: a smart crop ----------------
     Many thumbnails have a title written on them. Writing makes many small, sharp,
     high-contrast edges packed together; a person or an object makes fewer, softer ones.
     We look at the picture on a tiny canvas, find where the writing is, and slide the
     crop to the part with the most picture and the least writing.
     THE RULE (subject crop):
       1. No writing on the picture  -> leave it exactly as it is.
       2. Writing on the picture     -> the box shows only the drawing/photo: zoom in on the
          main figure (a person, an object) as far as needed so that no letter is visible,
          with the figure filling the box (faces kept, top part preferred).
       3. Never zoom more than needed: the smallest zoom that hides the writing wins.
     To read the pixels the picture is fetched through a public image service that allows
     it (images.weserv.nl). If that fails, the picture is shown with a normal centre crop. */
  var PROXY = "https://images.weserv.nl/?w=480&output=jpg&url=";
  function smartImg(src, proxied) {
    var img = el("img", { alt: "", loading: "lazy", referrerpolicy: "no-referrer", crossorigin: "anonymous", class: "v-photo" });
    var tried = false;
    img.addEventListener("load", function () { if (!tried) try { cropAwayText(img); } catch (e) { /* tainted or unsupported: keep centre */ } });
    img.addEventListener("error", function () {
      if (tried) { img.remove(); return; }
      tried = true; img.removeAttribute("crossorigin"); img.src = src;
    });
    img.src = proxied || PROXY + encodeURIComponent(src);
    return img;
  }
  function cropAwayText(img) {
    var iw = img.naturalWidth, ih = img.naturalHeight;
    if (!iw || !ih) return;
    var box = img.parentNode && img.parentNode.getBoundingClientRect();
    var boxAspect = box && box.height ? box.width / box.height : 1;
    // a small grid over the picture: in each cell, how much writing and how much picture.
    // Writing = along a line, the light/dark contrast flips back and forth many times (strokes);
    // the outline of a person or object flips once.
    var W = 192, H = Math.max(16, Math.round(W * ih / iw)), CS = 6, cw = Math.floor(W / CS), ch = Math.floor(H / CS);
    var c = document.createElement("canvas"); c.width = W; c.height = H;
    var g = c.getContext("2d", { willReadFrequently: true });
    g.drawImage(img, 0, 0, W, H);
    var px = g.getImageData(0, 0, W, H).data, L = new Float32Array(W * H), i, x, y;
    for (i = 0; i < W * H; i++) L[i] = 0.3 * px[i * 4] + 0.59 * px[i * 4 + 1] + 0.11 * px[i * 4 + 2];
    // the background: the most common colour along the border
    var hist = new Float32Array(32);
    for (x = 0; x < W; x++) { hist[L[x] >> 3]++; hist[L[(H - 1) * W + x] >> 3]++; }
    for (y = 0; y < H; y++) { hist[L[y * W] >> 3]++; hist[L[y * W + W - 1] >> 3]++; }
    var bgBin = 0; for (i = 1; i < 32; i++) if (hist[i] > hist[bgBin]) bgBin = i;
    var bgL = bgBin * 8 + 4;
    var flips = new Float32Array(cw * ch), pic = new Float32Array(cw * ch);
    for (y = 0; y < ch * CS; y++) {
      var lastSign = 0, lastX = -99;
      for (x = 1; x < cw * CS - 1; x++) {
        var cell = Math.floor(y / CS) * cw + Math.floor(x / CS);
        // picture = anything that is not the plain background
        if (Math.abs(L[y * W + x] - bgL) > 24) pic[cell] += 1;
        var gx = L[y * W + x + 1] - L[y * W + x - 1];
        if (Math.abs(gx) > 50) {
          var sg = gx > 0 ? 1 : -1;
          if (lastSign && sg !== lastSign && x - lastX <= 6) flips[cell] += 1;  // a stroke: dark then light again, close together
          lastSign = sg; lastX = x;
        }
      }
    }
    // writing comes in lines: a cell counts as writing only inside a horizontal run of >= 4 busy cells
    var busy = new Uint8Array(cw * ch), t2 = new Float32Array(cw * ch);
    for (i = 0; i < cw * ch; i++) busy[i] = flips[i] >= 3 ? 1 : 0;
    for (y = 0; y < ch; y++) {
      x = 0;
      while (x < cw) {
        if (!busy[y * cw + x]) { x++; continue; }
        var x1 = x, gap = 0;
        while (x1 + 1 < cw && (busy[y * cw + x1 + 1] || (x1 + 2 < cw && busy[y * cw + x1 + 2] && !gap++))) x1++;
        if (x1 - x + 1 >= 4) for (var k = x; k <= x1; k++) t2[y * cw + k] = Math.max(1, flips[y * cw + k]);
        x = x1 + 1;
      }
    }
    for (i = 0; i < cw * ch; i++) if (t2[i]) pic[i] = 0;   // writing is not picture
    function sumIn(arr, x0, y0, w, h) { var s2 = 0; for (var yy = y0; yy < y0 + h; yy++) for (var xx = x0; xx < x0 + w; xx++) s2 += arr[yy * cw + xx]; return s2; }
    // the crop "cover" would show: baseW × baseH cells
    var baseW = Math.min(cw, ch * boxAspect), baseH = Math.min(ch, cw / boxAspect);
    // Rule: only move the picture when it really has writing on it. A plain photo stays as it is.
    var totalText = 0, textCells = 0;
    for (i = 0; i < t2.length; i++) if (t2[i] > 0) { textCells++; totalText += t2[i]; }
    if (textCells < Math.max(8, t2.length * 0.07)) { img.setAttribute("data-crop", "none"); return; }
    // grow the writing area by one cell, so the first and last letters count too
    var tm = new Float32Array(cw * ch);
    for (y = 0; y < ch; y++) for (x = 0; x < cw; x++) if (t2[y * cw + x] > 0)
      for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
        var yy2 = y + dy, xx2 = x + dx;
        if (yy2 >= 0 && yy2 < ch && xx2 >= 0 && xx2 < cw) tm[yy2 * cw + xx2] = 1;
      }
    var totalMask = 0; for (i = 0; i < tm.length; i++) totalMask += tm[i];
    // Then: the gentlest crop that leaves the writing out (little or no zoom, so the image stays recognisable).
    var best = null;
    // how much picture an average non-writing cell has: an empty corner is not a "picture"
    var picSum = 0, picN = 0; for (i = 0; i < pic.length; i++) if (!tm[i]) { picSum += pic[i]; picN++; }
    var picAvg = picN ? picSum / picN : 0;
    [1, 1.15, 1.3, 1.5, 1.75, 2, 2.4, 2.8, 3.3, 4, 4.6].some(function (z) {
      var w = Math.max(2, Math.round(baseW / z)), h = Math.max(2, Math.round(baseH / z));
      for (var y0 = 0; y0 + h <= ch; y0++) for (var x0 = 0; x0 + w <= cw; x0++) {
        var tx = sumIn(tm, x0, y0, w, h);
        if (tx > totalMask * 0.05) continue;
        if (sumIn(pic, x0, y0, w, h) / (w * h) < picAvg * 0.8) continue;
        // the window that holds the most drawing (the figure), slightly preferring its upper part (faces)
        var score = sumIn(pic, x0, y0, w, h) / (w * h) / (picAvg || 1) * 0.5 - tx / totalMask * 2
          - (y0 + h / 2) / ch * 1.6;
        if (!best || score > best.score) best = { score: score, z: z, x: x0, y: y0, w: w, h: h };
      }
      return !!best;    // the smallest zoom that hides the writing wins
    });
    if (!best) { img.setAttribute("data-crop", "kept"); return; }  // writing everywhere: keep the normal view
    if (!best) return;
    // show exactly that window: object-position picks the cover crop, a scale zooms into it
    function axis(start, size, base, total) {
      var s0 = Math.min(Math.max(start + size / 2 - base / 2, 0), Math.max(0, total - base));
      var posPct = total - base > 0 ? s0 / (total - base) * 100 : 50;
      var a2 = (start - s0) / base, z = base / size;
      var origin = z > 1.01 ? Math.min(1, Math.max(0, a2 / (1 - 1 / z))) * 100 : 50;
      return { pos: posPct, origin: origin };
    }
    var ax = axis(best.x, best.w, baseW, cw), ay = axis(best.y, best.h, baseH, ch);
    img.style.objectPosition = ax.pos.toFixed(1) + "% " + ay.pos.toFixed(1) + "%";
    if (best.z > 1) { img.style.transformOrigin = ax.origin.toFixed(1) + "% " + ay.origin.toFixed(1) + "%"; img.style.transform = "scale(" + best.z + ")"; }
    img.setAttribute("data-crop", best.x + "," + best.y + " z" + best.z);
  }

  /* ---------------- Visual previews (also used on Today) ----------------
     1. Videos and songs: their own thumbnail, in black and white.
     2. Articles and news: the main picture of the article itself (the one the
        site shares, e.g. the spider on an Aeon essay), found once and remembered.
     3. No picture? A designed cover: a pattern made for each kind, with the title on it. */
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rnd(seed) { return function () { seed = (seed + 0x6D2B79F5) | 0; var t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function svgUrl(svg) { return "url(\"data:image/svg+xml," + encodeURIComponent(svg) + "\")"; }

  /** A different pattern for each kind; the same title always gets the same cover. */
  function pattern(kind, title) {
    var r = rnd(hash(title || kind)), W = 400, H = 300, out = [], i, j;
    if (kind === "article") {           // contour lines, like a map of an idea
      var cx = 80 + r() * 240, cy = 60 + r() * 180;
      for (i = 1; i < 26; i++) {
        var rx = i * 16 + r() * 6, ry = i * 11 + r() * 6;
        out.push('<ellipse cx="' + cx.toFixed(0) + '" cy="' + cy.toFixed(0) + '" rx="' + rx.toFixed(0) + '" ry="' + ry.toFixed(0) + '" transform="rotate(' + (r() * 30 - 15).toFixed(0) + " " + cx.toFixed(0) + " " + cy.toFixed(0) + ')" fill="none" stroke="#fff" stroke-opacity="' + (0.07 + 0.2 * (1 - i / 26)).toFixed(2) + '" stroke-width="1"/>');
      }
    } else if (kind === "news") {       // halftone dots, like a printed photo
      var fx = r() * W, fy = r() * H;
      for (j = 0; j < 20; j++) for (i = 0; i < 27; i++) {
        var x = i * 15 + (j % 2) * 7.5, y = j * 15, d = Math.hypot(x - fx, y - fy) / 420;
        var rad = Math.max(0.4, 5.4 * (1 - d));
        out.push('<circle cx="' + x.toFixed(1) + '" cy="' + y + '" r="' + rad.toFixed(1) + '" fill="#111"/>');
      }
    } else if (kind === "poem") {       // soft waves, like breath
      var amp = 8 + r() * 10, freq = 0.012 + r() * 0.01, ph = r() * 6;
      for (j = 0; j < 22; j++) {
        var d2 = "M0 " + (j * 14);
        for (i = 0; i <= W; i += 10) d2 += " L" + i + " " + (j * 14 + Math.sin(i * freq + ph + j * 0.35) * amp).toFixed(1);
        out.push('<path d="' + d2 + '" fill="none" stroke="#111" stroke-opacity="' + (0.05 + (j % 4 === 0 ? 0.1 : 0.03)).toFixed(2) + '" stroke-width="1"/>');
      }
    } else {                            // video without a picture: a spotlight of rays
      var ox = W / 2, oy = H * 0.42;
      for (i = 0; i < 48; i++) { var ang = i / 48 * Math.PI * 2; out.push('<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox + Math.cos(ang) * 500).toFixed(0) + '" y2="' + (oy + Math.sin(ang) * 500).toFixed(0) + '" stroke="#fff" stroke-opacity="' + (i % 2 ? 0.05 : 0.11) + '"/>'); }
    }
    return svgUrl('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="xMidYMid slice">' + out.join("") + "</svg>");
  }

  /* Finding the article's own picture: a small public service reads the page's
     share image (og:image). Asked once per article, then remembered on this device. */
  var IMG_KEY = "abr:img:";
  function cachedImage(link) { try { return localStorage.getItem(IMG_KEY + link); } catch (e) { return null; } }
  function rememberImage(link, url) { try { localStorage.setItem(IMG_KEY + link, url || ""); } catch (e) { /* ignore */ } }
  var pending = {};
  function findImage(link, done) {
    var c = cachedImage(link);
    if (c !== null) { if (c) done(c); return; }
    if (!window.fetch) return;
    if (pending[link]) { pending[link].push(done); return; }
    pending[link] = [done];
    fetch("https://api.microlink.io/?url=" + encodeURIComponent(link), { referrerPolicy: "no-referrer" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (j) {
        var url = j && j.data && j.data.image && j.data.image.url;
        if (url && !/^https:/.test(url)) url = "";
        rememberImage(link, url || "");
        (pending[link] || []).forEach(function (fn) { if (url) fn(url); });
      })
      .catch(function () { /* offline or limit reached: keep the designed cover, try again another day */ })
      .then(function () { delete pending[link]; });
  }

  function addPhoto(v, src) {
    var img = el("img", { alt: "", loading: "lazy", referrerpolicy: "no-referrer", class: "v-photo", src: src });
    img.addEventListener("error", function () { img.remove(); });
    img.addEventListener("load", function () { v.classList.add("has-photo"); });
    v.insertBefore(img, v.firstChild);
  }

  /** The picture only: no words on it (the words go under it). */
  function visual(x, wide) {
    var d = x.data, v;
    var cls = "ig-visual v-" + x.kind + (wide ? " wide" : "");
    if (x.kind === "article" || x.kind === "news") {
      v = el("span", { class: cls + " designed", style: "background-image:" + pattern(x.kind, d.title) });
      if (d.image) addPhoto(v, d.image);
      else if (d.link) findImage(d.link, function (url) { addPhoto(v, url); });
    } else if (x.kind === "video") {
      v = el("span", { class: cls + (d.youtubeId ? "" : " designed"), style: d.youtubeId ? null : "background-image:" + pattern("video", d.title) }, [
        d.youtubeId ? ytThumb(d.youtubeId) : null, el("span", { class: "v-play", html: ICON.play })]);
    } else if (x.kind === "song") {
      v = el("span", { class: cls }, [ytThumb(d.youtubeId), el("span", { class: "v-play", html: ICON.play })]);
    } else {
      v = el("span", { class: cls + " designed", style: "background-image:" + pattern("poem", d.title) }, [el("span", { class: "v-orn", text: "❦" })]);
    }
    return v;
  }

  /** Short label: "Article · Philosophy · 6 min". Songs and poems need no topic. */
  function kicker(x, short) {
    var d = x.data, k = KIND[x.kind].label;
    if (x.kind === "song" || x.kind === "poem") return k;
    return k + " · " + A.topicLabel(d.topic) + (!short && d.minutes ? " · " + d.minutes + " min" : "");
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
          el("span", { class: "foot-right" }, [
            x.kind === "song" || x.kind === "poem" ? favButton(x.kind, d.id) : null,
            A.doneButton(TODAY, x.item, k.done)
          ])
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

  /* ---------------- Favourite songs and poems ---------------- */
  var FAV_KEY = { song: "favSongs", poem: "favPoems" };
  function favs(kind) { return (Store.settings()[FAV_KEY[kind]] || []).slice(); }
  function isFav(kind, id) { return favs(kind).indexOf(id) >= 0; }
  function toggleFav(kind, id) {
    var list = favs(kind), i = list.indexOf(id);
    if (i >= 0) list.splice(i, 1); else list.unshift(id);
    Store.setSetting(FAV_KEY[kind], list);
    return i < 0;
  }
  var HEART = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  function favButton(kind, id) {
    var b = el("button", { type: "button", class: "fav-btn", "data-fav": kind + ":" + id });
    function paint() {
      var on = isFav(kind, id);
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.innerHTML = HEART + "<span>" + (on ? "Favourite" : "Add to favourites") + "</span>";
    }
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      var on = toggleFav(kind, id);
      document.querySelectorAll('[data-fav="' + kind + ":" + id + '"]').forEach(function (x) { if (x.repaint) x.repaint(); });
      b.classList.remove("pop"); void b.offsetWidth; if (on) b.classList.add("pop");
      A.toast(on ? "♥ Added to your favourite " + kind + "s" : "Removed from favourites");
    });
    b.repaint = paint;
    paint();
    return b;
  }
  function asItem(kind, d) {
    return { kind: kind, data: d, item: { id: d.id, title: d.title + " — " + (kind === "song" ? d.artist : d.poet), type: kind, topic: d.topic } };
  }
  /** "♥ Favourite songs (3)" — opens the list. Sits at the right of the pop-up's title. */
  function favListButton(kind) {
    var n = favs(kind).length;
    return el("button", { type: "button", class: "tool-btn fav-list-btn", html: HEART + " Favourite " + kind + "s" + (n ? " · " + n : ""), onclick: function () { openFavs(kind); } });
  }
  function openFavs(kind) {
    var pool = kind === "song" ? C.songs : C.poems;
    var list = favs(kind).map(function (id) { return pool.find(function (x) { return x.id === id; }); }).filter(Boolean);
    Modal.open(function (body) {
      body.appendChild(A.popHeader(kind === "song" ? "Song" : "Poem", kind === "song" ? "Favourite songs" : "Favourite poems",
        list.length ? list.length + (list.length === 1 ? " " + kind : " " + kind + "s") + " you loved." : "Nothing here yet. Tap ♥ under a " + kind + " to keep it."));
      body.appendChild(el("div", { class: "fav-list" }, list.map(function (d) {
        var x = asItem(kind, d);
        var row = el("div", { class: "fav-row", role: "button", tabindex: "0" }, [
          kind === "song" ? el("span", { class: "fav-thumb" }, el("img", { src: "https://i.ytimg.com/vi/" + encodeURIComponent(d.youtubeId) + "/default.jpg", alt: "", loading: "lazy", referrerpolicy: "no-referrer" }))
                          : el("span", { class: "fav-thumb poem", text: "❦" }),
          el("span", { class: "fav-text" }, [
            el("strong", { text: d.title }), el("span", { text: (kind === "song" ? d.artist : d.poet) + " · " + d.year })
          ]),
          notesAbout(kind, d.title).length ? el("em", { class: "fav-note", text: notesAbout(kind, d.title).join("  ·  ") }) : null,
          favButton(kind, d.id)
        ]);
        row.addEventListener("click", function () { kind === "song" ? openSong(x) : openPoem(x); });
        row.addEventListener("keydown", function (e) { if (e.key === "Enter") row.click(); });
        return row;
      })));
    }, { label: kind === "song" ? "Favourite songs" : "Favourite poems" });
  }
  /** What you wrote about this song or poem, on any day. */
  function notesAbout(kind, title) {
    var label = (kind === "song" ? "Song: " : "Poem: ") + title, out = [];
    Store.allDates().forEach(function (k) {
      Store.notes(k, kind).forEach(function (n) { if (n.label === label && n.text.trim()) out.push(n.text.trim()); });
    });
    return out;
  }
  function headWithFavs(kind, header) {
    return el("div", { class: "lang-pop-top fav-head" }, [header, favListButton(kind)]);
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
      body.appendChild(headWithFavs("song", A.popHeader("Song", s.title, s.artist + " · " + s.year)));
      body.appendChild(el("div", { class: "video" }, el("iframe", {
        src: "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(s.youtubeId) + "?rel=0",
        title: s.title + " by " + s.artist, loading: "lazy", allowfullscreen: true,
        allow: "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
        referrerpolicy: "strict-origin-when-cross-origin"
      })));
      body.appendChild(el("p", { class: "lead", text: s.note }));
      body.appendChild(el("div", { class: "actions" }, [
        A.doneButton(TODAY, x.item, "Listened"),
        favButton("song", s.id),
        el("a", { class: "btn-link", href: "https://www.youtube.com/watch?v=" + encodeURIComponent(s.youtubeId), target: "_blank", rel: "noopener", text: "Video not loading? Open it on YouTube" })
      ]));
      body.appendChild(A.notesArea(TODAY, "song", "Song: " + s.title));
    }, { label: s.title });
  }

  function openPoem(x) {
    var p = x.data;
    Modal.open(function (body) {
      body.appendChild(headWithFavs("poem", A.popHeader("Poem", p.title, p.poet + ", " + p.year)));
      body.appendChild(el("div", { class: "poem-full", text: p.text }));
      body.appendChild(el("div", { class: "about" }, [el("strong", { text: "About " + p.poet }), el("p", { text: p.aboutPoet })]));
      body.appendChild(el("div", { class: "actions" }, [A.doneButton(TODAY, x.item, "Read"), favButton("poem", p.id)]));
      body.appendChild(A.notesArea(TODAY, "poem", "Poem: " + p.title));
    }, { label: p.title });
  }

  A.views.explore = { render: render, visual: visual, open: open, kicker: kicker, openFavs: openFavs };
})();
