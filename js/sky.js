/* =====================================================================
   CURIOSITY MAP — the night sky.
   Draws stars on a <canvas>. Each topic has its own region of the sky.
   Faint star  = something you finished.
   Bright star = double-clicked: "this really interested me".
   ===================================================================== */

(function () {
  // Order of topic regions around the galaxy (a ring around the centre).
  var TOPIC_ORDER = ["philosophy", "psychology", "sociology", "history", "language", "art", "creativity", "nature", "science", "astronomy", "astrology", "mindfulness"];
  var TYPE_LABEL = {
    book: "Book", article: "Article", video: "Video", course: "Course", poem: "Poem", song: "Song",
    creative: "Creative prompt", moment: "Moment", language: "Language", practice: "Practice",
    news: "News", reading: "Reading", speaking: "Speaking", writing: "Writing"
  };

  var PARALLAX = 0.6; // background sky moves at 60% of the page's scroll speed
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) { // small deterministic random generator (mulberry32)
    return function () {
      seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Regions are laid out like seeds in a sunflower / arms of a galaxy, each a little
  // off its ideal place, so the sky looks natural rather than a neat circle.
  // After placing them, regions gently push each other away so none overlap.
  var CENTERS = null;
  function topicCenter(topic) {
    if (!CENTERS) {
      CENTERS = {};
      var list = TOPIC_ORDER.map(function (t) { var c = rawCenter(t); c.t = t; return c; });
      for (var it = 0; it < 120; it++) {
        for (var a = 0; a < list.length; a++) for (var b = a + 1; b < list.length; b++) {
          var A1 = list[a], B1 = list[b], dx = B1.x - A1.x, dy = B1.y - A1.y, d = Math.hypot(dx, dy) || 0.001, min = 0.24;
          if (d < min) { var push = (min - d) / 2, ux = dx / d, uy = dy / d; A1.x -= ux * push; A1.y -= uy * push; B1.x += ux * push; B1.y += uy * push; }
        }
        list.forEach(function (c) { c.x = Math.min(0.89, Math.max(0.11, c.x)); c.y = Math.min(0.87, Math.max(0.12, c.y)); });
      }
      list.forEach(function (c) { CENTERS[c.t] = c; });
    }
    return CENTERS[topic] || CENTERS[TOPIC_ORDER[0]];
  }
  function rawCenter(topic) {
    var i = TOPIC_ORDER.indexOf(topic);
    if (i < 0) i = 0;
    var n = TOPIC_ORDER.length, r = rng(hash("region-" + topic));
    var a = i * 2.39996 + 0.6 + (r() - 0.5) * 0.5;                 // golden angle + a little wobble
    var d = 0.1 + 0.33 * Math.sqrt((i + 0.6) / n) + (r() - 0.5) * 0.03;
    var x = 0.5 + d * 1.1 * Math.cos(a), y = 0.5 + d * Math.sin(a);
    return { x: Math.min(0.9, Math.max(0.1, x)), y: Math.min(0.9, Math.max(0.1, y)), axis: r() * Math.PI, stretch: 1.3 + r() * 0.9 };
  }

  /* What becomes a star (a discovery you can make "yours"), and what becomes a small sky form.
     Small forms can't be double-tapped: they are progress, not interests. */
  var FORM_TYPES = { language: "word", reading: "page", song: "song", poem: "poem", speaking: "skip", writing: "skip" };

  // Constellation shapes each topic slowly fills in (points in a -1..1 box, then the lines between them).
  var SHAPES = {
    philosophy:  { name: "Orion", p: [[-0.5,-0.9],[0.5,-0.85],[-0.18,-0.05],[0,0],[0.18,0.05],[-0.55,0.9],[0.6,0.85]], e: [[0,1],[0,2],[1,4],[2,3],[3,4],[2,5],[4,6]] },
    psychology:  { name: "Cassiopeia", p: [[-1,-0.2],[-0.5,0.4],[0,-0.1],[0.5,0.4],[1,-0.3]], e: [[0,1],[1,2],[2,3],[3,4]] },
    sociology:   { name: "Pleiades", p: [[0,0],[0.35,-0.2],[0.6,0.15],[0.3,0.4],[-0.3,0.3],[-0.45,-0.15],[0.1,-0.5]], e: [[0,1],[1,2],[2,3],[3,0],[0,4],[4,5],[5,6],[6,1]] },
    history:     { name: "Big Dipper", p: [[-1,-0.3],[-0.62,-0.38],[-0.27,-0.28],[0.05,-0.12],[0.12,0.3],[0.72,0.36],[0.78,-0.08]], e: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]] },
    language:    { name: "Lyra", p: [[0,-0.9],[-0.2,-0.3],[0.25,-0.25],[0.35,0.5],[-0.1,0.45]], e: [[0,1],[0,2],[1,2],[2,3],[3,4],[4,1]] },
    art:         { name: "Cygnus", p: [[0,-1],[0,-0.3],[0,0.3],[0,0.9],[-0.8,-0.1],[-0.4,-0.2],[0.4,-0.4],[0.8,-0.5]], e: [[0,1],[1,2],[2,3],[4,5],[5,1],[1,6],[6,7]] },
    creativity:  { name: "Leo", p: [[-0.9,-0.8],[-0.6,-0.95],[-0.4,-0.6],[-0.55,-0.25],[-0.45,0.2],[0.4,0],[0.9,0.3],[0.4,0.45]], e: [[0,1],[1,2],[2,3],[3,4],[4,7],[7,6],[6,5],[5,3]] },
    nature:      { name: "Scorpius", p: [[-1,-0.6],[-0.7,-0.5],[-0.4,-0.3],[-0.2,0],[-0.1,0.35],[0.15,0.65],[0.5,0.8],[0.8,0.6],[0.75,0.3]], e: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8]] },
    science:     { name: "Aquila", p: [[0,-0.15],[-0.25,-0.4],[0.25,0.1],[-0.9,0.2],[0.9,-0.45],[-0.45,-0.85],[0.45,0.7]], e: [[3,0],[0,4],[5,1],[1,0],[0,2],[2,6]] },
    astronomy:   { name: "Crux", p: [[0,-0.9],[0,0.9],[-0.6,0.05],[0.55,-0.1],[0.25,0.3]], e: [[0,1],[2,3]] },
    astrology:   { name: "Gemini", p: [[-0.4,-0.9],[0.3,-0.95],[-0.45,-0.2],[0.25,-0.25],[-0.5,0.5],[0.2,0.45],[-0.55,0.95],[0.15,0.9]], e: [[0,1],[0,2],[2,4],[4,6],[1,3],[3,5],[5,7]] },
    mindfulness: { name: "Corona Borealis", p: [[-0.9,0],[-0.6,0.35],[-0.2,0.5],[0.2,0.5],[0.6,0.35],[0.9,0]], e: [[0,1],[1,2],[2,3],[3,4],[4,5]] }
  };

  function gauss(r) { var u = Math.max(1e-6, r()), v = r(); return [Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2832 * v), Math.sqrt(-2 * Math.log(u)) * Math.sin(6.2832 * v)]; }

  /** Everything in the sky, laid out once per change (cheap to redraw every frame). */
  function buildModel(W, VH, S) {
    var all = Store.stars();
    var stars = [], forms = [], planets = [], shapes = [];
    var byTopic = {};
    all.forEach(function (s) {
      var f = FORM_TYPES[s.type];
      if (!f) (byTopic[s.topic] = byTopic[s.topic] || []).push(s);
      else if (f === "word") for (var i = 0; i < 3; i++) forms.push({ kind: "word", src: s, idx: i, topic: "language" });
      else if (f === "song" || f === "poem") forms.push({ kind: f, src: s, idx: 0, topic: s.topic });
    });

    function place(topic) { var c = topicCenter(topic); return { c: c, cx: c.x * W, cy: c.y * VH }; }
    function clampIn(p) { var m = 16; p.x = Math.min(W - m, Math.max(m, p.x)); p.y = Math.min(VH - m, Math.max(m, p.y)); return p; }

    // Stars: fill the topic's constellation shape first, then gather around it.
    Object.keys(byTopic).forEach(function (topic) {
      var list = byTopic[topic].sort(function (a, b) { return a.at - b.at; });
      var P = place(topic), shape = SHAPES[topic] || SHAPES.philosophy;
      var Rt = S * 0.068, rot = (P.c.axis - Math.PI / 2) * 0.45, cr = Math.cos(rot), sr = Math.sin(rot);
      var tpl = shape.p.map(function (q) { return { x: P.cx + (q[0] * cr - q[1] * sr) * Rt * 1.15, y: P.cy + (q[0] * sr + q[1] * cr) * Rt }; });
      var filled = [];
      list.forEach(function (s, i) {
        var r = rng(hash(s.id)), pt;
        if (i < tpl.length) { pt = { x: tpl[i].x + (r() - 0.5) * Rt * 0.12, y: tpl[i].y + (r() - 0.5) * Rt * 0.12 }; filled[i] = pt; }
        else { var g = gauss(r); pt = { x: P.cx + g[0] * Rt * 1.3, y: P.cy + g[1] * Rt * 0.9 }; }
        clampIn(pt);
        stars.push({ kind: "star", star: s, x: pt.x, y: pt.y, ph: r() * 6.28, sp: 0.6 + r() * 1.2, topic: topic });
      });
      shapes.push({ topic: topic, tpl: tpl, filled: filled, edges: shape.e, cx: P.cx, cy: P.cy, R: Rt, count: list.length, name: shape.name });
    });

    // Words, songs and poems: small forms drifting in their topic's region.
    forms.forEach(function (f) {
      var P = place(f.topic), r = rng(hash(f.src.id + ":" + f.idx)), g = gauss(r), spread = f.kind === "word" ? 2.4 : 1.8;
      var pt = clampIn({ x: P.cx + g[0] * S * 0.05 * spread, y: P.cy + g[1] * S * 0.04 * spread });
      f.x = pt.x; f.y = pt.y; f.ph = r() * 6.28;
    });

    // Books: a planet each, with a cloud of read pages around it.
    var pages = {};
    Store.allDates().forEach(function (k) {
      var a = Store.artic(k);
      if (a.read && a.read.bookId) pages[a.read.bookId] = (pages[a.read.bookId] || 0) + Math.max(1, a.read.to - a.read.from + 1);
    });
    var Rp = Math.max(13, Math.min(22, S * 0.028)); // a finished book is about 5–6 times a star
    Store.books().forEach(function (b) {
      var read = pages[b.id] || 0;
      var pos = Math.max(0, (b.nextPage || 1) - 1);
      var finished = !!b.finished || (b.totalPages > 0 && pos >= b.totalPages);
      var progress = finished ? 1 : b.totalPages > 0 ? Math.min(0.99, pos / b.totalPages) : Math.min(0.85, read / 300);
      var P = place(b.topic || "language"), r = rng(hash("book-" + b.id));
      // find a quiet spot near its topic: as far as possible from every constellation and planet
      var others = [];
      shapes.forEach(function (sh) { sh.tpl.forEach(function (q) { others.push(q); }); others.push({ x: sh.cx, y: sh.cy + sh.R * 1.45 + 6 }); });
      planets.forEach(function (o) { others.push(o); others.push(o); });
      var best = null, bestScore = -1, a0 = r() * 6.28;
      for (var ci = 0; ci < 24; ci++) {
        var ang = a0 + ci / 12 * Math.PI * 2, dist = S * (ci < 12 ? 0.12 : 0.18);
        var cand = clampIn({ x: P.cx + Math.cos(ang) * dist * 1.2, y: P.cy + Math.sin(ang) * dist });
        var score = Infinity;
        others.forEach(function (o) { score = Math.min(score, Math.hypot(o.x - cand.x, o.y - cand.y)); });
        if (cand.x < Rp * 4 || cand.x > W - Rp * 4 || cand.y < Rp * 4 || cand.y > VH - Rp * 4) score *= 0.5;
        if (score > bestScore) { bestScore = score; best = cand; }
      }
      var pt = best;
      var planet = { kind: "planet", book: b, x: pt.x, y: pt.y, R: Rp, progress: progress, finished: finished, read: read, tilt: -0.5 + r() * 0.6, ph: r() * 6.28 };
      planets.push(planet);
      for (var i = 0; i < Math.min(read, 60); i++) {
        var q = rng(hash(b.id + "-page-" + i)), a2 = q() * 6.28, rr = Rp * (1.7 + q() * 1.4);
        forms.push({ kind: "page", book: b, planet: planet, x: pt.x + Math.cos(a2) * rr * 1.25, y: pt.y + Math.sin(a2) * rr * 0.8, ph: q() * 6.28, topic: b.topic });
      }
    });
    return { stars: stars, forms: forms, planets: planets, shapes: shapes, total: all.length };
  }

  // Background "dust": fixed random positions, generated once.
  var BG = (function () {
    var r = rng(42), list = [];
    for (var i = 0; i < 380; i++) list.push({ x: r(), y: r(), s: 0.4 + r() * 0.9, a: 0.08 + r() * 0.3, p: r() * 6.28, sp: 0.3 + r() * 0.9 });
    return list;
  })();
  // Spiral-arm dust that appears as the galaxy grows.
  // Bigger, closer stars for the page background (they move a bit faster when you scroll: depth).
  var NEAR = (function () {
    var r = rng(99), list = [];
    for (var i = 0; i < 70; i++) list.push({ x: r(), y: r(), s: 1 + r() * 1.6, a: 0.45 + r() * 0.5, p: r() * 6.28, sp: 0.4 + r() * 1.1 });
    return list;
  })();
  // Planets that drift slowly across the background sky.
  var PLANETS = [
    { r: 26, y: 0.22, period: 140, phase: 0.05, ring: true, tilt: -0.35 },
    { r: 11, y: 0.62, period: 95, phase: 0.55, ring: false },
    { r: 17, y: 0.85, period: 180, phase: 0.8, ring: false, dir: -1 }
  ];
  function drawPlanet(ctx, x, y, R, pl) {
    // soft halo
    var halo = ctx.createRadialGradient(x, y, R * 0.8, x, y, R * 2.4);
    halo.addColorStop(0, "rgba(255,255,255,0.07)"); halo.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(x, y, R * 2.4, 0, Math.PI * 2); ctx.fill();
    if (pl.ring) { // back half of the ring
      ctx.save(); ctx.translate(x, y); ctx.rotate(pl.tilt);
      ctx.strokeStyle = "rgba(255,255,255,0.28)"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(0, 0, R * 2.1, R * 0.5, 0, Math.PI, Math.PI * 2); ctx.stroke(); ctx.restore();
    }
    // the planet, lit from the top left
    var g = ctx.createRadialGradient(x - R * 0.4, y - R * 0.4, R * 0.1, x, y, R);
    g.addColorStop(0, "rgba(235,235,240,0.75)"); g.addColorStop(0.55, "rgba(140,140,150,0.45)"); g.addColorStop(1, "rgba(30,30,36,0.55)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.fill();
    if (pl.ring) { // front half of the ring
      ctx.save(); ctx.translate(x, y); ctx.rotate(pl.tilt);
      ctx.strokeStyle = "rgba(255,255,255,0.45)"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(0, 0, R * 2.1, R * 0.5, 0, 0, Math.PI); ctx.stroke(); ctx.restore();
    }
  }

  /** A book as a planet. progress 0..1: clouds thin out and the planet sharpens. Finished: ring + turning bands. */
  function drawBookPlanet(ctx, pl, t) {
    var x = pl.x, y = pl.y, R = pl.R, p = pl.progress, alpha = pl.finished ? 1 : 0.16 + 0.6 * p;
    ctx.save();
    ctx.globalAlpha = alpha;
    var halo = ctx.createRadialGradient(x, y, R * 0.8, x, y, R * 2.6);
    halo.addColorStop(0, "rgba(255,255,255," + (pl.finished ? 0.12 : 0.05) + ")"); halo.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(x, y, R * 2.6, 0, Math.PI * 2); ctx.fill();
    if (pl.finished) { ctx.save(); ctx.translate(x, y); ctx.rotate(pl.tilt); ctx.strokeStyle = "rgba(255,255,255,0.32)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(0, 0, R * 2.2, R * 0.55, 0, Math.PI, Math.PI * 2); ctx.stroke(); ctx.restore(); }
    var g = ctx.createRadialGradient(x - R * 0.4, y - R * 0.4, R * 0.1, x, y, R);
    g.addColorStop(0, "rgba(240,240,245,0.95)"); g.addColorStop(0.55, "rgba(150,150,160,0.75)"); g.addColorStop(1, "rgba(35,35,42,0.9)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.fill();
    // bands that drift sideways = the planet turning
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.clip();
    var shift = pl.finished ? (t * 0.25 + pl.ph) % 1 : 0;
    ctx.strokeStyle = "rgba(255,255,255,0.18)"; ctx.lineWidth = R * 0.18;
    for (var k = -1; k <= 1; k++) { var yy = y + k * R * 0.45; ctx.beginPath(); ctx.moveTo(x - R * 1.2 + shift * R, yy - R * 0.08); ctx.lineTo(x + R * 1.2 + shift * R, yy + R * 0.08); ctx.stroke(); }
    ctx.restore();
    if (pl.finished) { ctx.save(); ctx.translate(x, y); ctx.rotate(pl.tilt); ctx.strokeStyle = "rgba(255,255,255,0.55)"; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.ellipse(0, 0, R * 2.2, R * 0.55, 0, 0, Math.PI); ctx.stroke(); ctx.restore(); }
    ctx.restore();
    // clouds in front, thinner as you read
    if (!pl.finished) {
      var r = rng(hash("cloud-" + pl.book.id)), dens = 0.55 * (1 - p);
      for (var i = 0; i < 6; i++) {
        var cx = x + (r() - 0.5) * R * 2.6, cy = y + (r() - 0.5) * R * 1.8, cr = R * (0.9 + r() * 1.1);
        var cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, cr);
        cg.addColorStop(0, "rgba(60,60,72," + dens.toFixed(3) + ")"); cg.addColorStop(1, "rgba(60,60,72,0)");
        ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(cx, cy, cr, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  /* ---- Stars with a little character: light spikes that taper, a soft core,
     and a different shape for each kind of discovery. ---- */
  function spike(ctx, x, y, len, ang, w, alpha) {
    var ex = x + Math.cos(ang) * len, ey = y + Math.sin(ang) * len;
    var px = -Math.sin(ang) * w, py = Math.cos(ang) * w;
    var g = ctx.createLinearGradient(x, y, ex, ey);
    g.addColorStop(0, "rgba(255,255,255," + alpha.toFixed(3) + ")");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(x + px, y + py); ctx.lineTo(ex, ey); ctx.lineTo(x - px, y - py); ctx.closePath(); ctx.fill();
  }
  var STAR_SHAPE = {          // spikes: [count, rotation, length factor]; extra: second set of short spikes
    article:  { n: 4, rot: 0 },
    news:     { n: 4, rot: Math.PI / 4 },
    video:    { n: 6, rot: Math.PI / 2 },
    creative: { n: 4, rot: 0, extra: { n: 4, rot: Math.PI / 4, f: 0.45 } },
    moment:   { n: 0, ring: true }
  };
  function drawStar(ctx, x, y, type, bright, a, ph) {
    var sh = STAR_SHAPE[type] || STAR_SHAPE.article;
    var L = bright ? 17 : 7.5, W = bright ? 1.5 : 0.9, core = bright ? 2.6 : 1.5, halo = bright ? 20 : 8;
    var hg = ctx.createRadialGradient(x, y, 0, x, y, halo);
    hg.addColorStop(0, "rgba(255,255,255," + ((bright ? 0.45 : 0.22) * a).toFixed(3) + ")");
    hg.addColorStop(0.35, "rgba(220,225,255," + ((bright ? 0.12 : 0.05) * a).toFixed(3) + ")");
    hg.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(x, y, halo, 0, Math.PI * 2); ctx.fill();
    var i, k;
    for (i = 0; i < sh.n; i++) spike(ctx, x, y, L * (i % 2 ? 0.8 : 1), sh.rot + i * Math.PI * 2 / sh.n, W, 0.85 * a);
    if (sh.extra) for (k = 0; k < sh.extra.n; k++) spike(ctx, x, y, L * sh.extra.f, sh.extra.rot + k * Math.PI * 2 / sh.extra.n, W * 0.8, 0.6 * a);
    if (sh.ring) {
      ctx.strokeStyle = "rgba(255,255,255," + (0.45 * a).toFixed(3) + ")"; ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.arc(x, y, bright ? 7 : 4, 0, Math.PI * 2); ctx.stroke();
    }
    if (bright) { // a slow, thin cross of light that turns: this one is yours
      ctx.save(); ctx.translate(x, y); ctx.rotate(ph);
      ctx.strokeStyle = "rgba(255,255,255," + (0.18 * a).toFixed(3) + ")"; ctx.lineWidth = 0.6;
      ctx.beginPath(); ctx.arc(0, 0, 10.5, 0.2, 1.3); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 10.5, 3.34, 4.44); ctx.stroke();
      ctx.restore();
    }
    var cg = ctx.createRadialGradient(x, y, 0, x, y, core * 1.6);
    cg.addColorStop(0, "#fff"); cg.addColorStop(0.55, "rgba(255,255,255," + (0.9 * a).toFixed(3) + ")"); cg.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(x, y, core * 1.6, 0, Math.PI * 2); ctx.fill();
  }

  var ARMS = (function () {
    var r = rng(7), list = [];
    for (var i = 0; i < 420; i++) {
      var t = r(), arm = i % 2;
      var ang = arm * Math.PI + t * 3.6 + (r() - 0.5) * 0.5;
      var rad = 0.04 + t * 0.46 + (r() - 0.5) * 0.05;
      list.push({ x: 0.5 + Math.cos(ang) * rad, y: 0.5 + Math.sin(ang) * rad * 0.62, s: 0.3 + r() * 0.7, a: 0.05 + r() * 0.18, p: r() * 6.28 });
    }
    return list;
  })();

  function prettyDate(key) {
    var p = key.split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  }

  /**
   * new SkyView(wrapperElement, { interactive: true|false })
   * The wrapper gets a <canvas> (and a label bubble when interactive).
   */
  function SkyView(wrap, opts) {
    this.wrap = wrap;
    this.opts = opts || {};
    this.canvas = document.createElement("canvas");
    this.canvas.className = "sky-canvas";
    wrap.appendChild(this.canvas);
    this.ctx = this.canvas.getContext("2d");
    this.points = [];
    this.pulses = [];
    this.alive = true;
    this.last = 0;

    var self = this;
    this.resize();
    if (window.ResizeObserver) {
      this.ro = new ResizeObserver(function () { self.resize(); });
      this.ro.observe(wrap);
    } else {
      window.addEventListener("resize", function () { self.resize(); });
    }

    if (this.opts.interactive) {
      this.tip = document.createElement("div");
      this.tip.className = "sky-tip";
      this.tip.hidden = true;
      wrap.appendChild(this.tip);
      this.canvas.addEventListener("pointerup", function (e) { self.onTap(e); });
      this.canvas.addEventListener("pointermove", function (e) {
        if (e.pointerType !== "mouse") return;
        self.canvas.style.cursor = self.hit(self.local(e)) ? "pointer" : "default";
      });
    }

    var loop = function (t) {
      if (!self.alive) return;
      requestAnimationFrame(loop);
      // ~30 frames per second is plenty for a calm sky. Pause when hidden.
      if (t - self.last < 33) return;
      if (self.opts.pauseWhen && self.opts.pauseWhen()) return;
      self.last = t;
      self.draw(t / 1000);
    };
    requestAnimationFrame(loop);
  }

  SkyView.prototype.resize = function () {
    var r = this.wrap.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.W = Math.max(50, r.width);
    this.H = Math.max(50, r.height);
    this.canvas.width = Math.round(this.W * dpr);
    this.canvas.height = Math.round(this.H * dpr);
    this.canvas.style.width = this.W + "px";
    this.canvas.style.height = this.H + "px";
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.draw(performance.now() / 1000);
  };

  SkyView.prototype.local = function (e) {
    var r = this.canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  SkyView.prototype.hit = function (p) {
    var best = null, bestD = 20;
    this.points.forEach(function (pt) {
      var reach = pt.kind === "planet" ? pt.R * 1.6 : 0;
      var d = Math.hypot(pt.x - p.x, pt.y - p.y) - reach;
      // stars win a tie against the small forms around them
      if (pt.kind !== "star") d += 4;
      if (d < bestD) { bestD = d; best = pt; }
    });
    return best;
  };

  // Single tap = show label. Double tap on a STAR = make it mine (or faint again).
  // Words, pages, songs, poems and books are progress, not interests: no double tap.
  SkyView.prototype.onTap = function (e) {
    var p = this.local(e);
    var hit = this.hit(p);
    var now = performance.now();
    var id = hit && hit.kind === "star" ? hit.star.id : null;
    if (id && this.lastTap && now - this.lastTap.t < 380 && this.lastTap.id === id) {
      this.lastTap = null;
      var s = Store.toggleBright(id);
      if (s) this.pulses.push({ id: s.id, t0: now / 1000, on: s.bright });
      this.showTip(hit);
      return;
    }
    this.lastTap = { t: now, id: id };
    if (hit) this.showTip(hit); else this.hideTip();
  };

  function short(t, n) { t = String(t || ""); return t.length > n ? t.slice(0, n - 1) + "…" : t; }

  SkyView.prototype.tipLines = function (pt) {
    if (pt.kind === "planet") {
      var b = pt.book;
      return [b.title, pt.finished ? "Finished · " + (pt.read || "all") + " pages read" : (pt.read ? pt.read + " pages read" : "Just started"),
        pt.finished ? "A whole world, read." : "The clouds clear as you read."];
    }
    if (pt.kind === "page") {
      var pl = pt.planet;
      return [pl.book.title, (pl.read || 0) + " pages read", "Every page you read is a speck of dust around its planet."];
    }
    if (pt.kind === "word") {
      var n = Store.stars().filter(function (x) { return x.type === "language"; }).length;
      return [short(pt.src.title, 40), "Language · " + n + (n === 1 ? " day" : " days") + " of words", "Stardust: every word you learn."];
    }
    if (pt.kind === "song") return [short(pt.src.title, 40), "Song · " + prettyDate(pt.src.date), "A little sparkle for every song."];
    if (pt.kind === "poem") return [short(pt.src.title, 40), "Poem · " + prettyDate(pt.src.date), "A small ring for every poem."];
    var s = Store.stars().find(function (x) { return x.id === pt.star.id; }) || pt.star;
    var topic = (window.CONTENT.topics[s.topic] || {}).label || s.topic;
    return [short(s.title, 60), (TYPE_LABEL[s.type] || s.type) + " · " + topic + " · " + prettyDate(s.date),
      s.bright ? "★ One of your stars. Double-tap to dim." : "Double-tap to make it your star."];
  };

  SkyView.prototype.showTip = function (pt) {
    var lines = this.tipLines(pt);
    var tip = this.tip;
    tip.innerHTML = "";
    var t = document.createElement("strong"); t.textContent = lines[0]; tip.appendChild(t);
    var m = document.createElement("span"); m.textContent = lines[1]; tip.appendChild(m);
    var h = document.createElement("em"); h.textContent = lines[2]; tip.appendChild(h);
    tip.hidden = false;
    var x = Math.min(Math.max(pt.x, 110), this.W - 110);
    var below = pt.y < 150;
    tip.style.left = x + "px";
    tip.style.top = (below ? pt.y + 16 : pt.y - 16) + "px";
    tip.classList.toggle("below", below);
    clearTimeout(this.tipTimer);
    var self = this;
    this.tipTimer = setTimeout(function () { self.hideTip(); }, 5000);
  };
  SkyView.prototype.hideTip = function () { if (this.tip) this.tip.hidden = true; };

  SkyView.prototype.destroy = function () {
    this.alive = false;
    if (this.ro) this.ro.disconnect();
    clearTimeout(this.tipTimer);
  };

  SkyView.prototype.draw = function (time) {
    var ctx = this.ctx, W = this.W, H = this.H, S = Math.min(W, H);
    var all = Store.stars();
    var onlyMine = Store.settings().skyFilter === "mine";
    var total = all.length;
    var growth = Math.min(1, total / 60); // 0 = empty sky, 1 = full galaxy
    var tw = reduceMotion ? 0 : 1;

    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, W, H);

    // Background mode: the sky is as tall as the page and scrolls with it (a little slower).
    var VH = H, off = 0;
    if (this.opts.background) {
      var docH = document.documentElement.scrollHeight;
      VH = H + Math.max(0, docH - H) * PARALLAX;
      off = window.scrollY * PARALLAX;
    }
    ctx.save();
    ctx.translate(0, -off);

    // 1. Galaxy haze: grows with the number of stars.
    if (total > 0) {
      ctx.save();
      ctx.translate(W / 2, VH / 2);
      ctx.rotate(VH > W * 1.3 ? -1.25 : -0.32);
      ctx.scale(1, 0.5);
      var R = Math.max(W, VH) * 0.55;
      var g = ctx.createRadialGradient(0, 0, 0, 0, 0, R);
      g.addColorStop(0, "rgba(255,255,255," + (0.03 + growth * 0.09) + ")");
      g.addColorStop(0.4, "rgba(255,255,255," + (0.01 + growth * 0.035) + ")");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // 2. Background stars (always a few, more as the galaxy grows).
    //    Not on the big map: there, every dot you see is something you did.
    var nBg = this.opts.interactive ? 0 : 70 + Math.min(total * 6, 310);
    var boost = 1;
    if (this.opts.background) { nBg = BG.length; boost = 2.4; }
    for (var tile = 0; tile * H < VH; tile++) {        // repeat the star dust down a tall sky
      for (var i = 0; i < nBg; i++) {
        var b = BG[(i + tile * 97) % BG.length];
        var by = (b.y + tile) * H;
        if (by < off - 2 || by > off + H + 2) continue;
        var a = Math.min(1, b.a * boost) * (0.75 + 0.25 * Math.sin(time * b.sp * tw + b.p));
        ctx.fillStyle = "rgba(255,255,255," + a.toFixed(3) + ")";
        ctx.fillRect(b.x * W, by, b.s, b.s);
      }
    }
    // Spiral arm dust.
    var nArm = this.opts.interactive ? 0 : Math.floor(growth * ARMS.length);
    for (var j = 0; j < nArm; j++) {
      var d = ARMS[j];
      var ax = W / 2 + (d.x - 0.5) * W * 0.95, ay = VH / 2 + (d.y - 0.5) * VH * 1.1;
      ctx.fillStyle = "rgba(255,255,255," + (d.a * (0.8 + 0.2 * Math.sin(time * 0.6 * tw + d.p))).toFixed(3) + ")";
      ctx.fillRect(ax, ay, d.s, d.s);
    }

    // 3. Lay out everything (only when something changed or the size changed).
    var key = Store.version() + "|" + Math.round(W) + "|" + Math.round(VH);
    if (this.modelKey !== key) { this.model = buildModel(W, VH, S); this.modelKey = key; }
    var M = this.model, now = time, points = [];
    var showForms = !onlyMine;

    // Soft glow under each constellation
    M.shapes.forEach(function (sh) {
      var rg = ctx.createRadialGradient(sh.cx, sh.cy, 0, sh.cx, sh.cy, sh.R * 2.6);
      rg.addColorStop(0, "rgba(255,255,255," + Math.min(0.012 + sh.count * 0.004, 0.045) + ")");
      rg.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(sh.cx, sh.cy, sh.R * 2.6, 0, Math.PI * 2); ctx.fill();
    });

    // Constellation lines, and (on the big map) a whisper of the stars still to come
    var interactive = this.opts.interactive;
    M.shapes.forEach(function (sh) {
      if (interactive && !onlyMine) {
        // the shape still to fill: only a whisper of a dashed line, no dots
        ctx.setLineDash([2, 5]); ctx.strokeStyle = "rgba(255,255,255,0.05)"; ctx.lineWidth = 0.6; ctx.beginPath();
        sh.edges.forEach(function (e) { if (!(sh.filled[e[0]] && sh.filled[e[1]])) { ctx.moveTo(sh.tpl[e[0]].x, sh.tpl[e[0]].y); ctx.lineTo(sh.tpl[e[1]].x, sh.tpl[e[1]].y); } });
        ctx.stroke(); ctx.setLineDash([]);
      }
      if (onlyMine) return;
      ctx.strokeStyle = "rgba(255,255,255," + Math.min(0.16 + sh.count * 0.02, 0.38).toFixed(3) + ")";
      ctx.lineWidth = 0.8; ctx.beginPath();
      sh.edges.forEach(function (e) { var a1 = sh.filled[e[0]], b1 = sh.filled[e[1]]; if (a1 && b1) { ctx.moveTo(a1.x, a1.y); ctx.lineTo(b1.x, b1.y); } });
      ctx.stroke();
    });

    // Topic names: small and quiet, under the stars
    if (interactive) {
      ctx.font = "italic 400 13px 'Iowan Old Style', Palatino, Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(255,255,255,0.34)";
      M.shapes.forEach(function (sh) {
        var label = (window.CONTENT.topics[sh.topic] || {}).label || sh.topic;
        ctx.fillText(label, sh.cx, sh.cy + sh.R * 1.45 + 10);
      });
    }

    // Small forms: words (finest dust), book pages (dust), songs (tiny sparkles), poems (little rings)
    if (showForms) M.forms.forEach(function (f) {
      var tw2 = 0.75 + 0.25 * Math.sin(now * 0.9 * tw + f.ph);
      if (f.kind === "word") { ctx.fillStyle = "rgba(255,255,255," + (0.55 * tw2).toFixed(3) + ")"; ctx.beginPath(); ctx.arc(f.x, f.y, 0.8, 0, Math.PI * 2); ctx.fill(); }
      else if (f.kind === "page") { ctx.fillStyle = "rgba(225,225,232," + (0.55 * tw2).toFixed(3) + ")"; ctx.beginPath(); ctx.arc(f.x, f.y, 0.9, 0, Math.PI * 2); ctx.fill(); }
      else if (f.kind === "song") {
        ctx.strokeStyle = "rgba(255,255,255," + (0.7 * tw2).toFixed(3) + ")"; ctx.lineWidth = 0.8; ctx.beginPath();
        ctx.moveTo(f.x - 3, f.y); ctx.lineTo(f.x + 3, f.y); ctx.moveTo(f.x, f.y - 3); ctx.lineTo(f.x, f.y + 3); ctx.stroke();
      } else if (f.kind === "poem") {
        ctx.strokeStyle = "rgba(255,255,255," + (0.75 * tw2).toFixed(3) + ")"; ctx.lineWidth = 0.9;
        ctx.beginPath(); ctx.arc(f.x, f.y, 2.6, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255," + (0.8 * tw2).toFixed(3) + ")"; ctx.beginPath(); ctx.arc(f.x, f.y, 0.8, 0, Math.PI * 2); ctx.fill();
      }
      points.push(f);
    });

    // Book planets: hidden in clouds at first, clearer as you read, ringed and turning when finished
    if (showForms) M.planets.forEach(function (pl) { drawBookPlanet(ctx, pl, now * tw); points.push(pl); });

    // The stars themselves (on top: they are the heart of the map)
    var visibleStars = onlyMine ? M.stars.filter(function (p) { return p.star.bright; }) : M.stars;
    visibleStars.forEach(function (p) {
      var a = p.star.bright ? 0.88 + 0.12 * Math.sin(now * p.sp * tw + p.ph) : 0.6 + 0.25 * Math.sin(now * p.sp * tw + p.ph);
      drawStar(ctx, p.x, p.y, p.star.type, p.star.bright, a, p.ph);
      points.push(p);
    });

    // 6. Little ring when a star changes.
    this.pulses = this.pulses.filter(function (pu) {
      var age = now - pu.t0;
      if (age > 0.9) return false;
      var pt = M.stars.find(function (p) { return p.star.id === pu.id; });
      if (!pt) return false;
      ctx.strokeStyle = "rgba(255,255,255," + (0.7 * (1 - age / 0.9)).toFixed(3) + ")";
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(pt.x, pt.y, 4 + age * 28, 0, Math.PI * 2); ctx.stroke();
      return true;
    });
    var total = M.total;

    // 6b. Now and then a shooting star crosses the background sky.
    if (this.opts.background && tw) {
      if (!this.shoot && time - (this.lastShoot || 0) > 2.5 + (hash(String(Math.floor(time))) % 5)) {
        var sr = rng(hash("s" + Math.floor(time)));
        this.shoot = { t0: time, x: W * (0.15 + sr() * 0.7), y: off + H * (0.05 + sr() * 0.4), dx: (sr() > 0.5 ? 1 : -1) * (220 + sr() * 160), dy: 120 + sr() * 80 };
      }
      if (this.shoot) {
        var st = (time - this.shoot.t0) / 0.9;
        if (st >= 1) { this.shoot = null; this.lastShoot = time; }
        else {
          var hx = this.shoot.x + this.shoot.dx * st, hy = this.shoot.y + this.shoot.dy * st;
          var tg = ctx.createLinearGradient(hx, hy, hx - this.shoot.dx * 0.25, hy - this.shoot.dy * 0.25);
          tg.addColorStop(0, "rgba(255,255,255," + (0.9 * (1 - st)).toFixed(3) + ")");
          tg.addColorStop(1, "rgba(255,255,255,0)");
          ctx.strokeStyle = tg; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx - this.shoot.dx * 0.25, hy - this.shoot.dy * 0.25); ctx.stroke();
        }
      }
    }

    // 7. Empty sky message.
    if (!points.length && !this.opts.background) {
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(255,255,255,0.75)";
      ctx.font = "italic " + (S < 260 ? 17 : 22) + "px Georgia, 'Iowan Old Style', serif";
      var msg = onlyMine && total > 0 ? "Double-tap a star to make it yours" : "Your sky starts here";
      ctx.fillText(msg, W / 2, this.opts.interactive ? H / 2 + 6 : H * 0.62);
    }

    ctx.restore();

    if (this.opts.background) {
      // Near stars: a second, closer layer that scrolls faster.
      var nOff = window.scrollY * 0.9, tileH = H * 1.3;
      for (var nt = Math.floor(nOff / tileH); nt * tileH < nOff + H; nt++) {
        for (var q = 0; q < NEAR.length; q++) {
          var ns = NEAR[(q + nt * 31 + 7000) % NEAR.length];
          var nx = ns.x * W, ny = (ns.y + nt) * tileH - nOff;
          if (ny < -6 || ny > H + 6) continue;
          var na = ns.a * (0.7 + 0.3 * Math.sin(time * ns.sp * tw + ns.p));
          var ng = ctx.createRadialGradient(nx, ny, 0, nx, ny, ns.s * 4);
          ng.addColorStop(0, "rgba(255,255,255," + (na * 0.5).toFixed(3) + ")"); ng.addColorStop(1, "rgba(255,255,255,0)");
          ctx.fillStyle = ng; ctx.beginPath(); ctx.arc(nx, ny, ns.s * 4, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "rgba(255,255,255," + na.toFixed(3) + ")"; ctx.beginPath(); ctx.arc(nx, ny, ns.s * 0.75, 0, Math.PI * 2); ctx.fill();
        }
      }
      // Planets drifting across, very slowly.
      if (tw) PLANETS.forEach(function (pl) {
        var t = ((time / pl.period + pl.phase) % 1);
        var px = (pl.dir === -1 ? 1.15 - t * 1.3 : -0.15 + t * 1.3) * W;
        var py = pl.y * H - window.scrollY * 0.25 + Math.sin(time / pl.period * 6.28) * 12;
        if (py > -60 && py < H + 60) drawPlanet(ctx, px, py, pl.r * Math.max(0.7, Math.min(1.2, W / 1100)), pl);
      });
    }

    this.points = points;
  };

  window.SkyView = SkyView;
  window.SkyView.TYPE_LABEL = TYPE_LABEL;
})();
