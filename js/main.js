/* MINORICA — main.js */

// Header: transparent → scrolled
(function () {
  const header = document.getElementById('header');
  if (!header || !header.classList.contains('header--transparent')) return;

  function tick() {
    if (window.scrollY > 60) {
      header.classList.remove('header--transparent');
      header.classList.add('header--scrolled');
    } else {
      header.classList.add('header--transparent');
      header.classList.remove('header--scrolled');
    }
  }
  window.addEventListener('scroll', tick, { passive: true });
  tick();
})();

// Mobile menu
(function () {
  const toggle  = document.querySelector('.header__toggle');
  const overlay = document.querySelector('.nav-overlay');
  const close   = document.querySelector('.nav-overlay__close');
  if (!toggle || !overlay) return;

  function open()  { overlay.classList.add('is-open');    document.body.style.overflow = 'hidden'; }
  function shut()  { overlay.classList.remove('is-open'); document.body.style.overflow = ''; }

  toggle.addEventListener('click', open);
  if (close) close.addEventListener('click', shut);
  overlay.querySelectorAll('a').forEach(a => a.addEventListener('click', shut));
})();

// Intersection Observer — fade-in animations
(function () {
  const els = document.querySelectorAll('[data-fade]');
  if (!els.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => io.observe(el));
})();

// Contact form — client-side validation
(function () {
  const form    = document.querySelector('.js-contact-form');
  const success = document.querySelector('.form-success');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;

    form.querySelectorAll('[required]').forEach(field => {
      const grp = field.closest('.form-group');
      if (!field.value.trim()) {
        grp.classList.add('has-error');
        valid = false;
      } else {
        grp.classList.remove('has-error');
      }
    });

    const email = form.querySelector('[type="email"]');
    if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      email.closest('.form-group').classList.add('has-error');
      valid = false;
    }

    if (valid && success) {
      form.style.display = 'none';
      success.style.display = 'block';
    }
  });

  form.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('input', () => {
      const grp = field.closest('.form-group');
      if (field.value.trim()) grp.classList.remove('has-error');
    });
  });
})();
