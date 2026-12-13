(() => {
  const languageLinks = document.querySelectorAll('[data-language]');
  const syncLanguageLinks = () => {
    languageLinks.forEach(link => {
      const target = new URL(link.href, location.href);
      target.hash = location.hash;
      link.href = target.href;
    });
  };
  syncLanguageLinks();
  window.addEventListener('hashchange', syncLanguageLinks);
  window.addEventListener('pageshow', syncLanguageLinks);

  if (!('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const sections = document.querySelectorAll('main > section:not(#home)');
  const reveal = section => {
    section.classList.add('is-visible');
    observer.unobserve(section);
  };
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) reveal(entry.target);
    });
  }, { threshold: 0 });

  const revealTarget = () => {
    const section = document.querySelector('main > section:target');
    if (section) reveal(section);
  };
  sections.forEach(section => {
    section.classList.add('section-reveal');
    const rect = section.getBoundingClientRect();
    if (section.matches(':target') ||
        (rect.top < window.innerHeight && rect.bottom > 0)) {
      reveal(section);
    } else {
      observer.observe(section);
    }
    section.addEventListener('focusin', () => reveal(section));
  });
  document.documentElement.classList.add('js-reveal');
  window.addEventListener('hashchange', revealTarget);
  window.addEventListener('pageshow', revealTarget);
})();
