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
