/*
  Laundry Rental Marketing Site - Main JS
  Keep unobtrusive. Only enhance UX (no critical logic).
*/

(function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reveal elements on scroll
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12 });

    document.querySelectorAll('[data-animate]')?.forEach((el) => observer.observe(el));
  }

  // Smooth scroll for internal anchors
  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof HTMLElement)) return;
    if (target.matches('a[href^="#"]')) {
      const id = target.getAttribute('href');
      if (!id || id === '#') return;
      const el = document.querySelector(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
    }
  });

  // Mobile nav toggle
  const menuButton = document.querySelector('[data-menu-button]');
  const menuPanel = document.querySelector('[data-menu-panel]');
  if (menuButton && menuPanel) {
    menuButton.addEventListener('click', () => {
      const expanded = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!expanded));
      if (menuPanel.hasAttribute('data-open')) {
        menuPanel.removeAttribute('data-open');
      } else {
        menuPanel.setAttribute('data-open', '');
      }
    });
  }
})();


