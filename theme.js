// Apply the saved palette before the first paint on both pages.
(() => {
  const key = 'kt-theme';
  const root = document.documentElement;
  const browserColour = document.querySelector('meta[name="theme-color"]');
  const dayColour = browserColour.content;

  function apply(theme) {
    const night = theme === 'dark';
    root.dataset.theme = night ? 'dark' : 'light';
    browserColour.content = night ? '#100b0e' : dayColour;
    const button = document.querySelector('.theme-toggle');
    if (button) {
      button.title = night ? 'Switch to day mode' : 'Switch to night mode';
      button.setAttribute('aria-label', button.title);
    }
  }

  function restore() {
    let theme = root.dataset.theme;
    try {
      theme = localStorage.getItem(key);
    } catch {
      // The switch still works if the browser disables storage.
    }
    apply(theme);
  }

  restore();
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.theme-toggle');
    apply(root.dataset.theme);
    button.hidden = false;
    function toggle() {
      apply(root.dataset.theme === 'dark' ? 'light' : 'dark');
      try {
        localStorage.setItem(key, root.dataset.theme);
      } catch {
        // Keep this page's selection for the rest of the visit.
      }
    }
    button.addEventListener('click', () => {
      if (document.startViewTransition && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
        document.startViewTransition(toggle);
      } else {
        toggle();
      }
    });
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) restore();
  });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) restore();
  });
})();
