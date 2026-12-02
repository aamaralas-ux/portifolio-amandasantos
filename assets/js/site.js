// Menu mobile e animações de entrada (progressivas: sem JS ou com movimento reduzido, tudo fica visível).
(function () {
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu-mobile');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      var aberto = menu.classList.toggle('aberto');
      btn.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { menu.classList.remove('aberto'); btn.setAttribute('aria-expanded', 'false'); });
    });
  }

  var reduzir = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduzir || !window.gsap) return;
  if (window.ScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);
  document.querySelectorAll('[data-anim]').forEach(function (el, i) {
    el.classList.add('js-anim');
    var cfg = { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: el.dataset.anim === 'hero' ? 0.08 * i : 0,
      clearProps: 'transform', onComplete: function () { el.classList.remove('js-anim'); el.style.opacity = ''; } };
    if (window.ScrollTrigger && el.dataset.anim !== 'hero') cfg.scrollTrigger = { trigger: el, start: 'top 88%', once: true };
    window.gsap.to(el, cfg);
  });
})();
