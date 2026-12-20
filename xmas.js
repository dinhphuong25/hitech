/* Christmas decorations: snowfall + snow caps sticking to the card edges. */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Snow caps (snow "sticking" to edges) ---- */
  function rand(seed) {
    var s = seed;
    return function () {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
  }

  // Builds a lumpy snow band: lumps above baseline b, flat-ish underside with drips.
  function snowPath(W, b, opt, r) {
    var inset = opt.inset, x0 = inset, x1 = W - inset;
    var d = "M" + x0 + " " + (b + 2);
    d += " Q" + (x0 - 3) + " " + (b - opt.lump * 0.4) + " " + (x0 + 5) + " " + (b - opt.lump * 0.55);
    var x = x0 + 5;
    while (x < x1 - 12) {
      var step = opt.step * (0.7 + r() * 0.7);
      var nx = Math.min(x + step, x1 - 6);
      var peak = b - opt.lump * (0.65 + r() * 0.45);
      var valley = b - opt.lump * (0.35 + r() * 0.25);
      d += " Q" + ((x + nx) / 2).toFixed(1) + " " + (peak - opt.lump * 0.5).toFixed(1) + " " + nx.toFixed(1) + " " + valley.toFixed(1);
      x = nx;
    }
    d += " Q" + (x1 + 3) + " " + (b - opt.lump * 0.3) + " " + x1 + " " + (b + 2);
    // underside going back left, with drips
    var under = b + opt.under;
    d += " L" + (x1 - 2) + " " + under;
    var cx = x1 - 2;
    while (cx > x0 + 14) {
      var gap = opt.dripGap * (0.6 + r() * 0.9);
      var dx = cx - gap;
      if (dx < x0 + 10) break;
      if (r() < opt.dripChance) {
        var len = opt.drip * (0.4 + r() * 0.8);
        var wd = 3 + r() * 3;
        d += " L" + (dx + wd).toFixed(1) + " " + under;
        d += " Q" + (dx + wd * 0.6).toFixed(1) + " " + (under + len).toFixed(1) + " " + dx.toFixed(1) + " " + (under + len).toFixed(1);
        d += " Q" + (dx - wd * 0.6).toFixed(1) + " " + (under + len).toFixed(1) + " " + (dx - wd).toFixed(1) + " " + under;
      } else {
        d += " L" + dx.toFixed(1) + " " + (under + (r() * 1.6 - 0.4)).toFixed(1);
      }
      cx = dx;
    }
    d += " L" + (x0 + 2) + " " + under + " Z";
    return d;
  }

  function attachCap(host, cls, opt, seed) {
    var cap = document.createElement("div");
    cap.className = "snow-cap " + cls;
    cap.setAttribute("aria-hidden", "true");
    var svg = document.createElementNS(NS, "svg");
    var path = document.createElementNS(NS, "path");
    svg.appendChild(path);
    cap.appendChild(svg);
    host.appendChild(cap);
    function draw() {
      var W = Math.max(40, Math.round(cap.getBoundingClientRect().width));
      var Hh = opt.height;
      svg.setAttribute("viewBox", "0 0 " + W + " " + Hh);
      svg.setAttribute("width", W);
      svg.setAttribute("height", Hh);
      path.setAttribute("d", snowPath(W, opt.base, opt, rand(seed)));
    }
    draw();
    if (window.ResizeObserver) new ResizeObserver(draw).observe(cap);
    else window.addEventListener("resize", draw);
  }

  var shell = document.querySelector(".popup-float-shell");
  if (shell) {
    attachCap(shell, "snow-cap--card", { height: 48, base: 22, lump: 15, step: 34, under: 8, drip: 16, dripGap: 40, dripChance: 0.65, inset: 14 }, 7);
  }
  var tiles = document.querySelectorAll(".mini-project-card .bento-inner");
  for (var i = 0; i < tiles.length; i++) {
    attachCap(tiles[i], "snow-cap--tile", { height: 12, base: 7, lump: 6, step: 20, under: 2.5, drip: 0, dripGap: 30, dripChance: 0, inset: 8 }, 11 + i * 13);
  }
  /* Snow drift along the bottom of the page */
  var ground = document.createElement("div");
  ground.className = "snow-ground";
  ground.setAttribute("aria-hidden", "true");
  var gsvg = document.createElementNS(NS, "svg");
  var gpath = document.createElementNS(NS, "path");
  gsvg.appendChild(gpath);
  ground.appendChild(gsvg);
  document.body.appendChild(ground);
  function drawGround() {
    var GW = Math.max(200, window.innerWidth), GH = 46, r = rand(29);
    var d = "M0 " + GH + " L0 " + (22 + r() * 8).toFixed(1);
    var gx = 0;
    while (gx < GW) {
      var step = 60 + r() * 90, nx = Math.min(gx + step, GW);
      d += " Q" + ((gx + nx) / 2).toFixed(1) + " " + (4 + r() * 14).toFixed(1) + " " + nx.toFixed(1) + " " + (18 + r() * 14).toFixed(1);
      gx = nx;
    }
    d += " L" + GW + " " + GH + " Z";
    gsvg.setAttribute("viewBox", "0 0 " + GW + " " + GH);
    gsvg.setAttribute("width", GW);
    gsvg.setAttribute("height", GH);
    gpath.setAttribute("d", d);
  }
  drawGround();
  window.addEventListener("resize", drawGround);
  /* ---- Snowfall ---- */
  if (reduceMotion) return;
  var canvas = document.createElement("canvas");
  canvas.id = "snow-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  if (!ctx) return;

  var flakes = [], W = 0, H = 0, dpr = 1, running = true, last = 0;

  function makeFlake(randomY) {
    var r = Math.random() * 2.4 + 0.9;
    return {
      x: Math.random() * W,
      y: randomY ? Math.random() * H : -10,
      r: r,
      vy: r * 0.22 + Math.random() * 0.25 + 0.15,
      drift: Math.random() * Math.PI * 2,
      sway: Math.random() * 0.5 + 0.2,
      a: Math.random() * 0.35 + 0.45
    };
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var target = Math.min(150, Math.round((W * H) / 10000));
    while (flakes.length < target) flakes.push(makeFlake(true));
    flakes.length = target;
  }

  function frame(now) {
    if (!running) return;
    var dt = last ? Math.min((now - last) / 16.67, 3) : 1;
    last = now;
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.drift += 0.012 * dt;
      f.y += f.vy * dt;
      f.x += Math.sin(f.drift) * f.sway * 0.35 * dt;
      if (f.y - f.r > H) { flakes[i] = makeFlake(false); continue; }
      if (f.x < -5) f.x = W + 5; else if (f.x > W + 5) f.x = -5;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(148,163,184," + f.a + ")";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(f.x - f.r * 0.25, f.y - f.r * 0.25, f.r * 0.55, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255," + (f.a * 0.9) + ")";
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }

  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", function () {
    running = !document.hidden;
    if (running) { last = 0; requestAnimationFrame(frame); }
  });
  resize();
  requestAnimationFrame(frame);
})();
