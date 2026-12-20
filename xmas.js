/* Christmas decorations: snowfall + snow drift at the bottom. */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function rand(seed) {
    var s = seed;
    return function () {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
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
