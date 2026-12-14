(() => {
  const root = document.documentElement;
  const key = 'homepage-theme';
  try {
    if (localStorage.getItem(key) === 'dark') root.dataset.theme = 'dark';
  } catch {
  }

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('theme-toggle');
    const sync = () => toggle.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
    toggle.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      sync();
      try {
        localStorage.setItem(key, root.dataset.theme);
      } catch {
      }
    });
    sync();
    toggle.hidden = false;
  });
})();
