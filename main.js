(function () {
  'use strict';

  /* ---------- scroll guard: always start at the top on load (no hash) ---------- */
  if ('scrollRestoration' in history) { history.scrollRestoration = 'manual'; }
  if (!window.location.hash) { window.scrollTo(0, 0); }

  /* ---------- mobile menu (instant open/close — no transition on the menu) ---------- */
  var toggle = document.querySelector('[data-menu-toggle]');
  var menu = document.querySelector('[data-mobile-menu]');
  function closeMenu() {
    if (!menu || !toggle) return;
    menu.classList.remove('open');
    menu.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  }
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      menu.hidden = !open;
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeMenu(); closeLightbox(); }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 760) { closeMenu(); }
    });
  }

  /* ---------- active nav link while scrolling ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.main-nav .nav-link'));
  var sections = navLinks.map(function (link) {
    var id = link.getAttribute('href');
    return { link: link, el: document.querySelector(id) };
  }).filter(function (s) { return s.el; });
  if ('IntersectionObserver' in window && sections.length) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        sections.forEach(function (s) {
          s.link.classList.toggle('active', s.el === en.target);
        });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    sections.forEach(function (s) { obs.observe(s.el); });
  }

  /* ---------- reveal on scroll (transform only; content never hidden) ---------- */
  var revealEls = document.querySelectorAll('.section, .feature-band, .journey-band, .final-cta, .trust');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealEls.forEach(function (el) { el.classList.add('reveal'); });
    var robs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('visible'); robs.unobserve(en.target); }
      });
    }, { threshold: 0.05 });
    revealEls.forEach(function (el) { robs.observe(el); });
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.acc-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      var panel = btn.closest('.acc-item').querySelector('.acc-panel');
      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      panel.hidden = expanded;
    });
  });

  /* ---------- gallery lightbox ---------- */
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = lightbox ? lightbox.querySelector('.lightbox-img') : null;
  var lightboxCap = lightbox ? lightbox.querySelector('.lightbox-caption') : null;
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    if (lightboxImg) { lightboxImg.src = ''; lightboxImg.alt = ''; }
  }
  if (lightbox) {
    document.querySelectorAll('.g-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        lightboxImg.src = btn.getAttribute('data-full');
        lightboxImg.alt = btn.getAttribute('data-alt') || '';
        lightboxCap.textContent = btn.getAttribute('data-alt') || '';
        lightbox.hidden = false;
        lightbox.querySelector('.lightbox-close').focus();
      });
    });
    lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) { closeLightbox(); }
    });
  }
})();
