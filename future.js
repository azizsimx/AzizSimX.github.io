/* =====================================================================
   future.js — living background + reveal-on-scroll for the "future lab" look
   · a slow network of glowing molecules drawn on one canvas behind the site
     (about 25 frames a second on computers, pauses in background tabs; phones,
      tablets and visitors who turn off motion get a still picture)
   · cards and section headings glide in as they scroll into view
   ===================================================================== */
(function () {
  var reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  // phones and touch tablets get a still background (saves battery, keeps scrolling smooth)
  var still = !!(window.matchMedia && window.matchMedia('(max-width: 760px), (pointer: coarse)').matches);
  if (still) document.documentElement.classList.add('fl-still');

  /* ---------- 1. background layer ---------- */
  var wrap = document.createElement('div');
  wrap.className = 'fl-bg';
  wrap.setAttribute('aria-hidden', 'true');
  wrap.innerHTML = '<div class="fl-aurora a1"></div><div class="fl-aurora a2"></div><canvas></canvas>';
  document.body.insertBefore(wrap, document.body.firstChild);

  var canvas = wrap.querySelector('canvas');
  var ctx = canvas.getContext && canvas.getContext('2d');
  if (ctx) {
    var COLORS = { dark: ['34,211,238', '167,139,250', '244,114,182'], light: ['8,145,178', '124,58,237', '219,39,119'] };
    var W = 0, H = 0, nodes = [], sprites = {}, raf = 0, last = 0;
    var theme = function () { return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; };

    // glowing dots are drawn once into small sprites (cheaper than blurring every frame)
    var makeSprites = function () {
      var t = theme(); sprites = {};
      COLORS[t].forEach(function (c) {
        var s = document.createElement('canvas'), R = 16; s.width = s.height = R * 2;
        var g = s.getContext('2d'), grd = g.createRadialGradient(R, R, 0, R, R, R);
        grd.addColorStop(0, 'rgba(' + c + ',' + (t === 'dark' ? 0.95 : 0.75) + ')');
        grd.addColorStop(0.2, 'rgba(' + c + ',' + (t === 'dark' ? 0.5 : 0.35) + ')');
        grd.addColorStop(1, 'rgba(' + c + ',0)');
        g.fillStyle = grd; g.fillRect(0, 0, R * 2, R * 2); sprites[c] = s;
      });
    };
    var resize = function () {
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var target = Math.round(Math.min(still ? 22 : 64, Math.max(18, W * H / 24000)));
      while (nodes.length < target) nodes.push({ x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.16, vy: (Math.random() - 0.5) * 0.16, r: 0.9 + Math.random() * 1.7, c: Math.floor(Math.random() * 3) });
      nodes.length = target;
    };
    var draw = function () {
      var t = theme(), cols = COLORS[t], D = 150, D2 = D * D, lineA = t === 'dark' ? 0.17 : 0.13, i, j, a, b, dx, dy, d2, s, size;
      ctx.clearRect(0, 0, W, H); ctx.lineWidth = 0.8;
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        for (j = i + 1; j < nodes.length; j++) {
          b = nodes[j]; dx = a.x - b.x; dy = a.y - b.y; d2 = dx * dx + dy * dy;
          if (d2 < D2) {
            ctx.strokeStyle = 'rgba(' + cols[a.c] + ',' + ((1 - d2 / D2) * lineA).toFixed(3) + ')';
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i]; s = sprites[cols[a.c]]; size = a.r * 9;
        ctx.drawImage(s, a.x - size / 2, a.y - size / 2, size, size);
      }
    };
    var step = function (now) {
      raf = requestAnimationFrame(step);
      if (now - last < 40) return;                       // ~25 frames a second is plenty for slow drift
      var dt = last ? Math.min(50, now - last) : 33; last = now;
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i]; n.x += n.vx * dt / 16; n.y += n.vy * dt / 16;
        if (n.x < -20) n.x = W + 20; else if (n.x > W + 20) n.x = -20;
        if (n.y < -20) n.y = H + 20; else if (n.y > H + 20) n.y = -20;
      }
      draw();
    };
    var start = function () { if (!raf && !still && !document.hidden && !reduce.matches) { last = 0; raf = requestAnimationFrame(step); } };
    var stop = function () { if (raf) cancelAnimationFrame(raf); raf = 0; };

    makeSprites(); resize(); draw(); start();
    window.addEventListener('resize', function () { resize(); draw(); });
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
    if (reduce.addEventListener) reduce.addEventListener('change', function () { stop(); draw(); start(); });
    if (window.MutationObserver) new MutationObserver(function () { makeSprites(); draw(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  /* ---------- 2. reveal on scroll ---------- */
  if (!('IntersectionObserver' in window) || reduce.matches) return;
  var targets = document.querySelectorAll([
    '.page:not(#page-home) .glass-card', '.publication-card', '.about-section-head', '.research-section-heading',
    '.pub-filters', '.page-body > h2', '.tools-grid', '.research-pill-wrap', '.pub-empty'
  ].join(','));
  if (!targets.length) return;
  document.documentElement.classList.add('fl-js');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target; io.unobserve(el);
      el.classList.add('fl-in');
      // after it has arrived, hand the element back to its normal hover transitions
      setTimeout(function () { el.classList.remove('fl-reveal', 'fl-in'); el.style.removeProperty('--fl-d'); },
                 900 + (parseInt(el.style.getPropertyValue('--fl-d'), 10) || 0));
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  Array.prototype.forEach.call(targets, function (el) {
    // small stagger between neighbours in the same grid
    var sibs = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
    el.style.setProperty('--fl-d', Math.min(sibs, 5) * 70 + 'ms');
    el.classList.add('fl-reveal');
    io.observe(el);
  });
})();
