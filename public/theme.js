(function () {
  var root = document.documentElement;
  var button = document.getElementById('theme-toggle');
  if (!button) return;
  function effective() {
    return root.getAttribute('data-theme') ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }
  function sync() {
    var dark = effective() === 'dark';
    button.setAttribute('aria-pressed', String(dark));
    button.textContent = dark ? 'Use light theme' : 'Use dark theme';
  }
  try {
    var saved = window.localStorage.getItem('mona-theme');
    if (saved === 'dark' || saved === 'light') root.setAttribute('data-theme', saved);
  } catch (e) { /* storage unavailable: follow system theme */ }
  sync();
  button.addEventListener('click', function () {
    var next = effective() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { window.localStorage.setItem('mona-theme', next); } catch (e) { /* ignore */ }
    sync();
  });
})();
