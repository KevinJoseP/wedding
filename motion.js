(() => {
  if (!('IntersectionObserver' in window)) return;

  // Follow the section at reading height, including after a swipe or a deep link.
  const links = new Map();
  for (const link of document.querySelectorAll('nav:not([hidden]) a[href^="#"]:not([hidden])')) {
    const section = document.getElementById(link.hash.slice(1));
    if (section) links.set(section, link);
  }
  if (links.size) {
    let current;
    function trackSections() {
      current?.disconnect();
      const line = Math.round(innerHeight / 3);
      current = new IntersectionObserver(entries => {
        for (const entry of entries) {
          const link = links.get(entry.target);
          if (entry.isIntersecting) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        }
      }, { rootMargin: `-${line}px 0px ${line + 1 - innerHeight}px 0px` });
      for (const section of links.keys()) current.observe(section);
    }
    trackSections();
    window.addEventListener('resize', trackSections);
  }

  // Content is visible by default. Play each entrance once as it reaches the page edge.
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  const entrances = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entrances.unobserve(entry.target);
      if (entry.boundingClientRect.top > 0 && !entry.target.matches(':focus-within')) {
        entry.target.classList.add('arriving');
      }
    }
  }, { rootMargin: '0px 0px 12px' });

  const accents = document.querySelectorAll(`
    .section h2, .venues article, .story-photo, .events, #countdown,
    .alibi-note, .excuse,
    .cameo, .farewell blockquote, footer .signature, .guide section dl
  `);
  for (const element of accents) entrances.observe(element);
})();
