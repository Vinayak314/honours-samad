/* Navigation helpers: global search palette (Ctrl+K), recent pages / resume, keyboard shortcuts, back-to-top */
(function () {
  const { $, $$, esc, S, save } = window.FP;
  const PAGES = [['#/', 'Dashboard'], ['#/theory', 'Theory Q&A bank'], ['#/review', 'Review queue'], ['#/diagrams', 'Diagrams'], ['#/mock', 'Mock Q1 exam'], ['#/lab', 'Code Lab'], ['#/programs', 'Dart programs'], ['#/cheats', 'Cheat sheets']];

  /* ---------- titles, recent, resume ---------- */
  function titleFor(h) {
    const [path, qs] = h.replace(/^#\/?/, '').split('?');
    const p = path.split('/').filter(Boolean), qp = new URLSearchParams(qs || '');
    const byId = (a, id) => a.find(x => x.id === id);
    if (p[0] === 'theory') {
      const q = byId(THEORY, p[1] || qp.get('open'));
      if (q) return q.q;
      return 'Theory Q&A bank' + (qp.get('m') ? ' · Module ' + qp.get('m') : '');
    }
    if (p[0] === 'lab') {
      if (p[1] === 'p' && byId(PATTERNS, p[2])) return 'Pattern: ' + byId(PATTERNS, p[2]).title;
      if (p[1] === 'a' && byId(LABS, p[2])) return 'App: ' + byId(LABS, p[2]).title;
      return 'Code Lab';
    }
    if (p[0] === 'programs') { const g = byId(window.PROGRAMS || [], p[1]); return g ? 'Dart program: ' + g.title : 'Dart programs'; }
    if (p[0] === 'cheats') { const c = byId(CHEATS, p[1]) || CHEATS[0]; return 'Cheat sheet: ' + c.title; }
    const pg = PAGES.find(x => x[0] === '#/' + p[0]);
    return pg ? pg[1] : 'Dashboard';
  }
  function touch(h, t) {
    if (!h || h === '#/' || h === '#') return;
    t = t || titleFor(h);
    S.last = { h, t };
    S.recent = [{ h, t }].concat((S.recent || []).filter(x => x.h !== h)).slice(0, 8);
    save();
  }
  const record = () => touch(location.hash || '#/');

  /* ---------- search palette ---------- */
  let index = null, pal, input, ul, sel = 0, res = [];
  function buildIndex() {
    const a = [];
    PAGES.forEach(([h, t]) => a.push({ h, t, k: 'Page', s: t.toLowerCase(), tl: t.toLowerCase() }));
    THEORY.forEach(q => a.push({ h: '#/theory?open=' + q.id, t: q.q, k: 'Theory · M' + q.mod, s: (q.q + ' ' + q.pts.join(' ')).toLowerCase(), tl: q.q.toLowerCase() }));
    LABS.forEach(l => a.push({ h: '#/lab/a/' + l.id, t: l.title, k: 'Exam app', s: (l.title + ' ' + l.source).toLowerCase(), tl: l.title.toLowerCase() }));
    PATTERNS.forEach(p => a.push({ h: '#/lab/p/' + p.id, t: p.title, k: 'Pattern', s: (p.title + ' ' + p.exam).toLowerCase(), tl: p.title.toLowerCase() }));
    (window.PROGRAMS || []).forEach(g => a.push({ h: '#/programs/' + g.id, t: g.title, k: 'Dart program', s: (g.title + ' ' + g.topics).toLowerCase(), tl: g.title.toLowerCase() }));
    CHEATS.forEach(c => a.push({ h: '#/cheats/' + c.id, t: c.title, k: 'Cheat sheet', s: c.title.toLowerCase(), tl: c.title.toLowerCase() }));
    window.Diagrams.list().forEach(d => a.push({ h: '#/diagrams?d=' + d.key, t: d.title, k: 'Diagram', s: d.title.toLowerCase(), tl: d.title.toLowerCase() }));
    return a;
  }
  function go(h) {
    close();
    if (location.hash === h) window.dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = h;
  }
  function render() {
    const qv = input.value.toLowerCase().trim();
    if (!qv) {
      const rec = (S.recent || []).map(x => ({ h: x.h, t: x.t, k: 'Recent' }));
      res = rec.concat(PAGES.map(([h, t]) => ({ h, t, k: 'Page' })));
    } else {
      const toks = qv.split(/\s+/);
      res = index.filter(x => toks.every(t => x.s.includes(t))).sort((a, b) => (toks.every(t => a.tl.includes(t)) ? 0 : 1) - (toks.every(t => b.tl.includes(t)) ? 0 : 1)).slice(0, 14);
    }
    sel = Math.min(sel, Math.max(0, res.length - 1));
    ul.innerHTML = res.map((x, i) => `<li data-i="${i}" class="${i === sel ? 'on' : ''}"><span class="t">${esc(x.t)}</span><span class="chip">${esc(x.k)}</span></li>`).join('') || '<li class="empty">No matches</li>';
    const on = $('li.on', ul); if (on) on.scrollIntoView({ block: 'nearest' });
  }
  function open() {
    if (!index) index = buildIndex();
    if (!pal) {
      pal = document.createElement('div'); pal.id = 'pal';
      pal.innerHTML = '<div class="pbox"><input type="text" placeholder="Search questions, patterns, apps, diagrams, cheat sheets…" autocomplete="off"><ul></ul><div class="phint">↑ ↓ to move &middot; Enter to open &middot; Esc to close</div></div>';
      document.body.appendChild(pal);
      input = $('input', pal); ul = $('ul', pal);
      pal.addEventListener('mousedown', e => { if (e.target === pal) close(); });
      ul.addEventListener('click', e => { const li = e.target.closest('li[data-i]'); if (li) go(res[+li.dataset.i].h); });
      input.addEventListener('input', () => { sel = 0; render(); });
      input.addEventListener('keydown', e => {
        if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(sel + 1, res.length - 1); render(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(sel - 1, 0); render(); }
        else if (e.key === 'Enter') { e.preventDefault(); if (res[sel]) go(res[sel].h); }
        else if (e.key === 'Escape') close();
      });
    }
    pal.style.display = 'flex'; input.value = ''; sel = 0; render(); input.focus();
  }
  function close() { if (pal) pal.style.display = 'none'; }
  const isOpen = () => pal && pal.style.display === 'flex';

  /* ---------- keyboard shortcuts ---------- */
  const typing = t => t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable);
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); isOpen() ? close() : open(); return; }
    if (e.key === 'Escape' && isOpen()) { close(); return; }
    if (typing(e.target) || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === '/') {
      e.preventDefault();
      const s = $('#srch'); if (s) { s.focus(); s.select(); } else open();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const links = $$('#view a.btn').filter(a => /^←/.test(a.textContent.trim()) || /→$/.test(a.textContent.trim()));
      const l = links.find(a => (e.key === 'ArrowLeft') === /^←/.test(a.textContent.trim()) && !/Back/.test(a.textContent));
      if (l) l.click();
    }
  });

  /* ---------- back to top + search buttons ---------- */
  const top = document.createElement('button');
  top.id = 'toTop'; top.type = 'button'; top.title = 'Back to top'; top.textContent = '↑';
  top.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  document.body.appendChild(top);
  window.addEventListener('scroll', () => top.classList.toggle('show', window.scrollY > 600), { passive: true });
  ['palBtn', 'palBtn2'].forEach(id => { const b = document.getElementById(id); if (b) b.onclick = open; });

  /* ---------- copy all code: exam apps, patterns, Dart programs ---------- */
  // Each block is an ALL-CAPS heading line followed directly by its code; blocks are separated by one empty line.
  function allCode() {
    const blocks = [];
    const add = (title, code) => { if (code && code.trim()) blocks.push(title.toUpperCase() + '\n' + code.replace(/\s+$/, '')); };
    LABS.forEach(l => add(l.title, l.solution));
    PATTERNS.forEach(p => add(p.title, p.code));
    (window.PROGRAMS || []).forEach(g => add(g.title, g.code));
    return blocks.join('\n\n') + '\n';
  }
  const cab = document.getElementById('copyAllBtn');
  if (cab) cab.onclick = () => {
    window.FP.copy(allCode());
    const o = cab.textContent; cab.textContent = 'Done ✓'; setTimeout(() => cab.textContent = o, 1200);
  };
  window.FP.allCode = allCode;

  window.FP.nav = { touch, record, titleFor, open };
})();
