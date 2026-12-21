// JT's Pressure Washing — small site script
(function () {
  var btn = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  var top = document.getElementById('site-top');
  function onScroll() { if (top) top.classList.toggle('scrolled', window.scrollY > 40 || (nav && nav.classList.contains('open'))); }
  window.addEventListener('scroll', onScroll, { passive: true });
  if (btn) btn.addEventListener('click', onScroll);
  onScroll();
  // Homepage hero: photo + headline slideshow
  var hero = document.querySelector('.hero-text');
  if (hero) {
    var bgs = document.querySelectorAll('.hero-slides span');
    var msgs = hero.querySelectorAll('.hero-msg');
    var bars = document.querySelectorAll('.hero-bars button');
    var count = document.querySelector('.hero-count b');
    var cur = 0, timer, DELAY = 7000;
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function show(n) {
      cur = (n + msgs.length) % msgs.length;
      for (var i = 0; i < msgs.length; i++) {
        var on = i === cur;
        msgs[i].classList.toggle('is-active', on);
        msgs[i].setAttribute('aria-hidden', on ? 'false' : 'true');
        if (bgs[i]) bgs[i].classList.toggle('is-active', on);
        if (on && bgs[i]) { var h = bgs[i].closest('.hero'); if (h) h.classList.toggle('true-colour', bgs[i].getAttribute('data-tint') === 'off'); }
        if (bars[i]) {
          bars[i].classList.remove('is-active', 'is-done');
          if (i < cur) bars[i].classList.add('is-done');
        }
      }
      if (bars[cur]) { void bars[cur].offsetWidth; bars[cur].classList.add('is-active'); }
      if (count) count.textContent = '0' + (cur + 1);
      clearTimeout(timer);
      if (!still) timer = setTimeout(function () { show(cur + 1); }, DELAY);
    }
    for (var b = 0; b < bars.length; b++) {
      (function (k) { bars[k].addEventListener('click', function () { show(k); }); })(b);
    }
    show(0);
    function loadRest() {
      for (var k = 0; k < bgs.length; k++) {
        var src = bgs[k].getAttribute('data-bg');
        if (src) { bgs[k].style.backgroundImage = 'url(' + src + ')'; bgs[k].removeAttribute('data-bg'); }
      }
    }
    if (document.readyState === 'complete') setTimeout(loadRest, 300);
    else window.addEventListener('load', function () { setTimeout(loadRest, 300); });
  }
  // On narrow screens the map scrolls sideways: start it centred on Rosedale
  var map = document.querySelector('.area-map');
  if (map && map.scrollWidth > map.clientWidth) map.scrollLeft = (map.scrollWidth - map.clientWidth) * 0.75;
  // Email addresses are stored backwards and put together here, so spam robots can't read them
  document.querySelectorAll('a.js-email').forEach(function (a) {
    var addr = a.getAttribute('data-u').split('').reverse().join('') + '@' + a.getAttribute('data-d').split('').reverse().join('');
    a.href = 'mailto:' + addr;
    a.textContent = addr;
  });
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
  // PREVIEW: the quote form isn't connected yet
  document.querySelectorAll('form.form').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      if (f.action.indexOf('REPLACE_ME') !== -1) {
        e.preventDefault();
        alert('Preview only: the quote form will be connected before launch.');
      }
    });
  });
})();
