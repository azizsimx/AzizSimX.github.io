/* =====================================================================
   home.js — effects for the Home page only
   · Selected work and headings fade up as they scroll into view
   · the "What I do" cards stack on top of each other while you scroll
   · a soft light follows the mouse over the cards and rows
   · the plain-number figures (3, 6) count up when they come into view
   Visitors who turn off motion get everything still and fully visible.
   ===================================================================== */
(function () {
  var reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var touch = !!(window.matchMedia && window.matchMedia('(max-width: 760px), (pointer: coarse)').matches);

  /* 1. fade up (uses the same classes as the other pages) */
  if ('IntersectionObserver' in window && !reduce.matches) {
    var items = document.querySelectorAll('#page-home .sw-head, #page-home .sw-row, #page-home .sw-find, #page-home .wid-head');
    document.documentElement.classList.add('fl-js');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target; io.unobserve(el); el.classList.add('fl-in');
        setTimeout(function () { el.classList.remove('fl-reveal', 'fl-in'); el.style.removeProperty('--fl-d'); }, 900);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    Array.prototype.forEach.call(items, function (el, i) {
      el.style.setProperty('--fl-d', Math.min(i % 5, 4) * 60 + 'ms'); el.classList.add('fl-reveal'); io.observe(el);
    });
  }

  /* 2. stacking "What I do" cards */
  var cards = Array.prototype.slice.call(document.querySelectorAll('.wid-card')), ticking = false;
  function update() {
    ticking = false;
    var home = document.getElementById('page-home');
    if (!home || !home.classList.contains('active')) return;
    var stacked = window.innerWidth > 760 && !reduce.matches;
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i], next = cards[i + 1], k = 0;
      if (stacked && next) {
        var top = c.getBoundingClientRect().top, ntop = next.getBoundingClientRect().top, h = c.offsetHeight || 1;
        k = Math.max(0, Math.min(1, 1 - (ntop - top) / h));
      }
      var scale = (1 - 0.06 * k).toFixed(4);
      if (c._s !== scale) { c._s = scale; c.style.setProperty('--wid-scale', scale); c.style.setProperty('--wid-dim', (0.55 * k).toFixed(3)); }
    }
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  if (cards.length) { window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', onScroll); update(); }

  /* 3. light that follows the mouse */
  if (!touch && !reduce.matches) {
    document.addEventListener('pointermove', function (e) {
      var c = e.target.closest && e.target.closest('#page-home .wid-card, #page-home .sw-row');
      if (!c) return;
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  /* 4. figures count up */
  if (!reduce.matches && 'IntersectionObserver' in window) {
    Array.prototype.forEach.call(document.querySelectorAll('.hero-stat strong'), function (el) {
      var end = parseInt(el.textContent, 10);
      if (String(end) !== el.textContent.trim() || end < 2) return;
      var seen = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting) return; seen.disconnect();
        var t0 = 0;
        (function tick(now) { if (!t0) t0 = now; var k = Math.min(1, (now - t0) / 1100);
          el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); })(performance.now());
      });
      seen.observe(el);
    });
  }
})();
