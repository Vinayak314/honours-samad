/* Router + shell wiring */
(function () {
  const { $, $$, enhance, dueList, save, S } = window.FP;
  const view = $('#view');

  window.FP.refreshDue = () => { const n = dueList().length; const c = $('#dueChip'); c.textContent = n; c.className = 'chip' + (n ? ' warn' : ''); };

  function route() {
    const raw = location.hash.replace(/^#\/?/, '');
    const [path, qs] = raw.split('?');
    const q = {}; (qs || '').split('&').filter(Boolean).forEach(p => { const [k, v] = p.split('='); q[k] = decodeURIComponent(v || ''); });
    const parts = path.split('/').filter(Boolean);
    const V = window.Views;
    let key = parts[0] || 'home';
    view.innerHTML = '';
    try {
      if (key === 'theory') (parts[1] ? V.question : V.theory)(view, parts.slice(1), q);
      else if (key === 'lab') {
        if (parts[1] === 'p') V.pattern(view, parts.slice(2), q);
        else if (parts[1] === 'a') V.app(view, parts.slice(2), q);
        else V.lab(view);
      } else if (V[key]) V[key](view, parts.slice(1), q);
      else { key = 'home'; V.home(view); }
    } catch (e) { view.innerHTML = `<div class="card"><strong>Something went wrong.</strong><pre>${String(e && e.stack || e)}</pre></div>`; console.error(e); }
    enhance(view);
    $$('#nav a').forEach(a => a.classList.toggle('on', a.dataset.r === (key === 'question' ? 'theory' : key)));
    $('#side').classList.remove('open');
    window.scrollTo(0, 0);
    window.FP.refreshDue();
    if (window.FP.nav) window.FP.nav.record();
  }

  // theme + menu
  const root = document.documentElement;
  const saved = S.theme || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.dataset.theme = saved;
  $('#themeBtn').onclick = () => { S.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; root.dataset.theme = S.theme; save(); };
  $('#menuBtn').onclick = () => $('#side').classList.toggle('open');
  $('#scrim').onclick = () => $('#side').classList.remove('open');
  document.addEventListener('keydown', e => { if (e.key === 'Escape') $('#side').classList.remove('open'); });

  window.addEventListener('hashchange', route);
  route();
})();
