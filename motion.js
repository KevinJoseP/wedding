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

  // Tactile press feedback and a subtle gold ink-bloom on button clicks/taps.
  const RIPPLE_BUTTONS = [
    '.button', '.calendar', '.return', '.directions a', '.excuse .go', '.place-notes .go',
    '[data-album]', '.farewell .back', '.exterior-card', '#guide-photo .photo-views button',
    '.theme-toggle', '.details-arrow'
  ].join(', ');
  const PRESS_ONLY = '.monogram, .qr, .excuse-photo, .postcard, dialog form button';

  function triggerPress(target, clientX, clientY, withRipple) {
    target.classList.remove('is-pressed');
    void target.offsetWidth;
    target.classList.add('is-pressed');
    clearTimeout(target._pressTimer);
    target._pressTimer = setTimeout(() => target.classList.remove('is-pressed'), 170);

    if (!withRipple) return;
    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2.1;
    const x = clientX != null ? clientX - rect.left : rect.width / 2;
    const y = clientY != null ? clientY - rect.top : rect.height / 2;
    const ripple = document.createElement('span');
    ripple.className = 'btn-ripple';
    ripple.setAttribute('aria-hidden', 'true');
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    target.append(ripple);
    const clean = () => ripple.remove();
    ripple.addEventListener('animationend', clean, { once: true });
    setTimeout(clean, 600);
  }

  document.addEventListener('pointerdown', event => {
    if (event.button && event.button !== 0) return;
    const btn = event.target.closest(RIPPLE_BUTTONS);
    if (btn) { triggerPress(btn, event.clientX, event.clientY, true); return; }
    const soft = event.target.closest(PRESS_ONLY);
    if (soft) triggerPress(soft, null, null, false);
  });

  document.addEventListener('click', event => {
    if (event.detail !== 0) return; // Keyboard activation only; pointer already handled.
    const btn = event.target.closest(RIPPLE_BUTTONS);
    if (btn) { triggerPress(btn, null, null, true); return; }
    const soft = event.target.closest(PRESS_ONLY);
    if (soft) triggerPress(soft, null, null, false);
  });
})();
