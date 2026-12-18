(() => {
  const light = document.getElementById('light');
  const allow = matchMedia('(any-pointer: fine) and (prefers-reduced-motion: no-preference)');
  let pointerFrame = 0, x, y;
  function hide() {
    cancelAnimationFrame(pointerFrame);
    pointerFrame = 0;
    light.style.opacity = 0;
  }
  document.addEventListener('pointermove', event => {
    if (!allow.matches || event.pointerType === 'touch') return;
    x = event.clientX;
    y = event.clientY;
    if (!pointerFrame) pointerFrame = requestAnimationFrame(() => {
      light.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
      light.style.opacity = 1;
      pointerFrame = 0;
    });
  }, {passive:true});
  allow.addEventListener('change', hide);
  document.documentElement.addEventListener('pointerleave', hide);
  window.addEventListener('blur', hide);

  const links = [...document.querySelectorAll('nav a')];
  const sections = links.map(link => document.querySelector(link.hash));
  function updateNavigation() {
    let active = 0;
    const threshold = Math.min(innerHeight * .28, 240);
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= threshold) active = index;
    });
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 1) {
      // On tall screens, several links can land at the same scroll limit.
      const target = links.findIndex(link => link.hash === location.hash);
      if (target >= 0 && sections[target].getBoundingClientRect().top >= 0) active = target;
      else if (scrollY > 0) active = links.length - 1;
    }
    links.forEach((link, index) => {
      if (active === index) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', updateNavigation, {passive:true});
  window.addEventListener('resize', updateNavigation);
  window.addEventListener('hashchange', updateNavigation);
  document.addEventListener('toggle', updateNavigation, true);
  updateNavigation();
})();
