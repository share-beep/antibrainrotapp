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
  function topicCenter(topic) {
    var i = TOPIC_ORDER.indexOf(topic);
    if (i < 0) i = 0;
    var n = TOPIC_ORDER.length, r = rng(hash("region-" + topic));
    var a = i * 2.39996 + 0.6 + (r() - 0.5) * 0.5;                 // golden angle + a little wobble
    var d = 0.08 + 0.27 * Math.sqrt((i + 0.6) / n) + (r() - 0.5) * 0.04;
    return { x: 0.5 + d * 1.12 * Math.cos(a), y: 0.5 + d * Math.sin(a), axis: r() * Math.PI, stretch: 1.3 + r() * 0.9 };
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
    var best = null, bestD = 18;
    this.points.forEach(function (pt) {
      var d = Math.hypot(pt.x - p.x, pt.y - p.y);
      if (d < bestD) { bestD = d; best = pt; }
    });
    return best;
  };

  // Single tap = show label. Double tap = make it MY star (or faint again).
  SkyView.prototype.onTap = function (e) {
    var p = this.local(e);
    var hit = this.hit(p);
    var now = performance.now();
    if (hit && this.lastTap && now - this.lastTap.t < 380 && this.lastTap.id === hit.star.id) {
      this.lastTap = null;
      var s = Store.toggleBright(hit.star.id);
      if (s) this.pulses.push({ id: s.id, t0: now / 1000, on: s.bright });
      this.showTip(hit);
      return;
    }
    this.lastTap = { t: now, id: hit ? hit.star.id : null };
    if (hit) this.showTip(hit); else this.hideTip();
  };

  SkyView.prototype.showTip = function (pt) {
    var s = Store.stars().find(function (x) { return x.id === pt.star.id; }) || pt.star;
    var topic = (window.CONTENT.topics[s.topic] || {}).label || s.topic;
    var tip = this.tip;
    tip.innerHTML = "";
    var t = document.createElement("strong"); t.textContent = s.title; tip.appendChild(t);
    var m = document.createElement("span"); m.textContent = (TYPE_LABEL[s.type] || s.type) + " · " + topic + " · " + prettyDate(s.date); tip.appendChild(m);
    var h = document.createElement("em"); h.textContent = s.bright ? "★ One of your stars. Double-tap to dim." : "Double-tap to make it your star."; tip.appendChild(h);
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
    var stars = onlyMine ? all.filter(function (s) { return s.bright; }) : all;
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
    var nBg = 70 + Math.min(total * 6, 310);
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
    var nArm = Math.floor(growth * ARMS.length);
    for (var j = 0; j < nArm; j++) {
      var d = ARMS[j];
      var ax = W / 2 + (d.x - 0.5) * W * 0.95, ay = VH / 2 + (d.y - 0.5) * VH * 1.1;
      ctx.fillStyle = "rgba(255,255,255," + (d.a * (0.8 + 0.2 * Math.sin(time * 0.6 * tw + d.p))).toFixed(3) + ")";
      ctx.fillRect(ax, ay, d.s, d.s);
    }

    // 3. Group stars by topic and place them in their region.
    var byTopic = {};
    all.forEach(function (s) { (byTopic[s.topic] = byTopic[s.topic] || []).push(s); });
    var visible = {};
    stars.forEach(function (s) { visible[s.id] = true; });

    var points = [];
    var self = this;
    Object.keys(byTopic).forEach(function (topic) {
      var list = byTopic[topic].slice().sort(function (a, b) { return a.at - b.at; });
      var c = topicCenter(topic);
      var cx = c.x * W, cy = c.y * VH;
      var R = S * 0.06 * (0.7 + 0.5 * Math.min(1, list.length / 15)); // cluster slowly spreads as it grows
      var ca = Math.cos(c.axis), sa = Math.sin(c.axis);
      var pts = list.map(function (s) {
        var r = rng(hash(s.id));
        // Soft, uneven cloud: most stars near the middle, a few drifting far away.
        var u = Math.max(1e-6, r()), v = r();
        var g1 = Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2832 * v), g2 = Math.sqrt(-2 * Math.log(u)) * Math.sin(6.2832 * v);
        var spread = r() < 0.15 ? 2.4 : 1;                               // some stray stars
        var lx = g1 * R * c.stretch * spread, ly = g2 * R * 0.65 * spread; // stretched along the region's own axis
        var px = cx + lx * ca - ly * sa, py = cy + lx * sa + ly * ca, m = 16;
        // keep stray stars inside the sky (bounce back from the edges)
        if (px < m) px = m + (m - px) * 0.3; if (px > W - m) px = W - m - (px - W + m) * 0.3;
        if (py < m) py = m + (m - py) * 0.3; if (py > VH - m) py = VH - m - (py - VH + m) * 0.3;
        return { star: s, x: px, y: py, ph: r() * 6.28, sp: 0.6 + r() * 1.2 };
      }).filter(function (p) { return visible[p.star.id]; });

      // Region glow
      if (pts.length) {
        var rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 2.6);
        rg.addColorStop(0, "rgba(255,255,255," + Math.min(0.015 + pts.length * 0.004, 0.05) + ")");
        rg.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = rg;
        ctx.beginPath(); ctx.arc(cx, cy, R * 2.6, 0, Math.PI * 2); ctx.fill();
      }

      // Constellation lines: each star links to its nearest earlier star, but only if it is close.
      if (pts.length >= 3) {
        var maxLink = R * 2.2;
        ctx.strokeStyle = "rgba(255,255,255," + Math.min(0.1 + pts.length * 0.02, 0.32).toFixed(3) + ")";
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        for (var k = 1; k < pts.length; k++) {
          var best = null, bd = Infinity;
          for (var m = 0; m < k; m++) {
            var dd = Math.hypot(pts[k].x - pts[m].x, pts[k].y - pts[m].y);
            if (dd < bd) { bd = dd; best = pts[m]; }
          }
          if (bd > maxLink) continue;
          ctx.moveTo(best.x, best.y); ctx.lineTo(pts[k].x, pts[k].y);
        }
        ctx.stroke();
      }
      points = points.concat(pts);
    });

    // 4. Topic labels (full map only).
    if (this.opts.interactive) {
      ctx.font = "600 10px system-ui, -apple-system, Segoe UI, sans-serif";
      ctx.textAlign = "center";
      TOPIC_ORDER.forEach(function (topic) {
        var c = topicCenter(topic);
        // Only name the regions where you already have stars: your map shows only what you did.
        if (!(byTopic[topic] || []).length) return;
        ctx.fillStyle = "rgba(255,255,255,0.5)";
        var label = ((window.CONTENT.topics[topic] || {}).label || topic).toUpperCase().split("").join(" ");
        ctx.fillText(label, c.x * W, c.y * VH - S * 0.09 - 6);
      });
    }

    // 5. The stars themselves.
    var now = time;
    points.forEach(function (p) {
      var s = p.star;
      if (s.bright) {
        var a = 0.88 + 0.12 * Math.sin(now * p.sp * tw + p.ph);
        var gl = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 12);
        gl.addColorStop(0, "rgba(255,255,255," + (0.45 * a).toFixed(3) + ")");
        gl.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = gl;
        ctx.beginPath(); ctx.arc(p.x, p.y, 12, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255," + (0.55 * a).toFixed(3) + ")";
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(p.x - 8, p.y); ctx.lineTo(p.x + 8, p.y);
        ctx.moveTo(p.x, p.y - 8); ctx.lineTo(p.x, p.y + 8);
        ctx.stroke();
        ctx.fillStyle = "#fff";
        ctx.beginPath(); ctx.arc(p.x, p.y, 2.4, 0, Math.PI * 2); ctx.fill();
      } else {
        var fa = 0.42 + 0.2 * Math.sin(now * p.sp * tw + p.ph);
        ctx.fillStyle = "rgba(255,255,255," + fa.toFixed(3) + ")";
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.4, 0, Math.PI * 2); ctx.fill();
      }
    });

    // 6. Little ring when a star changes.
    this.pulses = this.pulses.filter(function (pu) {
      var age = now - pu.t0;
      if (age > 0.9) return false;
      var pt = points.find(function (p) { return p.star.id === pu.id; });
      if (!pt) return false;
      ctx.strokeStyle = "rgba(255,255,255," + (0.7 * (1 - age / 0.9)).toFixed(3) + ")";
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(pt.x, pt.y, 4 + age * 28, 0, Math.PI * 2); ctx.stroke();
      return true;
    });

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
