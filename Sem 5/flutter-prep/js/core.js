/* Core helpers: storage, spaced repetition, Dart highlighter, clipboard, DartPad panel */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  /* ---------- storage ---------- */
  const KEY = 'fprep.v1';
  let S = {};
  try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
  S.theory = S.theory || {}; S.lab = S.lab || {}; S.mocks = S.mocks || []; S.plan = S.plan || {};
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode etc. */ } };

  /* ---------- dates ---------- */
  const dayNum = (d = new Date()) => Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5);
  function examDate() {
    if (S.examDate) { const p = S.examDate.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
    const n = new Date(); let d = new Date(n.getFullYear(), 11, 3);
    if (dayNum(d) < dayNum(n)) d = new Date(n.getFullYear() + 1, 11, 3);
    return d;
  }
  const daysLeft = () => dayNum(examDate()) - dayNum();

  /* ---------- spaced repetition (Leitner boxes) ---------- */
  const GAP = [1, 2, 4, 7, 10];
  function rate(id, r) {
    const t = S.theory[id] || { box: 0, seen: 0 };
    if (r === 'miss') t.box = 0;
    else if (r === 'shaky') t.box = Math.max(1, Math.min(t.box, 2));
    else t.box = t.seen ? Math.min(t.box + 1, 4) : 2;
    t.seen = (t.seen || 0) + 1; t.last = dayNum(); t.due = dayNum() + GAP[t.box]; t.r = r;
    S.theory[id] = t; save();
  }
  const dueList = () => window.THEORY.filter(q => S.theory[q.id] && S.theory[q.id].due <= dayNum());
  const boxOf = id => (S.theory[id] ? S.theory[id].box : -1);

  /* ---------- Dart syntax highlighter ---------- */
  const KW = new Set('abstract as assert async await break case catch class const continue covariant default deferred do dynamic else enum export extends extension external factory false final finally for Function get hide if implements import in interface is late library mixin new null on operator part required rethrow return set show static super switch sync this throw true try typedef var void while with yield'.split(' '));
  const RE = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|('''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)/g;
  function highlight(code) {
    let out = '', last = 0, m;
    RE.lastIndex = 0;
    while ((m = RE.exec(code))) {
      out += esc(code.slice(last, m.index));
      const t = m[0];
      if (m[1]) out += `<span class="tk-com">${esc(t)}</span>`;
      else if (m[2]) out += `<span class="tk-str">${esc(t)}</span>`;
      else if (m[3]) out += `<span class="tk-num">${t}</span>`;
      else if (KW.has(t)) out += `<span class="tk-kw">${t}</span>`;
      else if (/^[A-Z]/.test(t)) out += `<span class="tk-type">${t}</span>`;
      else if (code[RE.lastIndex] === '(') out += `<span class="tk-fn">${t}</span>`;
      else out += t;
      last = RE.lastIndex;
    }
    return out + esc(code.slice(last));
  }
  function enhance(root) {
    $$('pre.code', root).forEach(pre => {
      if (pre.dataset.done) return;
      pre.dataset.done = 1;
      const code = $('code', pre), raw = code.textContent;
      if ((pre.dataset.lang || 'dart') === 'dart') code.innerHTML = highlight(raw);
      const b = document.createElement('button');
      b.className = 'btn sm copybtn noprint'; b.textContent = 'Copy';
      b.onclick = () => copy(raw, b);
      pre.appendChild(b);
    });
    if (window.Diagrams) window.Diagrams.mount(root);
  }

  /* ---------- clipboard + toast ---------- */
  function toast(msg) {
    let t = $('#toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.style.cssText = 'position:fixed;bottom:22px;left:50%;transform:translateX(-50%);background:#111;color:#fff;padding:9px 16px;border-radius:9px;z-index:99;font-size:.9rem;transition:opacity .2s'; document.body.appendChild(t); }
    t.textContent = msg; t.style.opacity = 1; clearTimeout(t._h); t._h = setTimeout(() => t.style.opacity = 0, 1800);
  }
  function copy(text, btn) {
    const done = () => { toast('Copied to clipboard'); if (btn) { const o = btn.textContent; btn.textContent = 'Copied ✓'; setTimeout(() => btn.textContent = o, 1200); } };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => fallback());
    else fallback();
    function fallback() {
      const ta = document.createElement('textarea'); ta.value = text; ta.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { toast('Copy failed – select the code manually'); }
      ta.remove();
    }
  }

  /* ---------- DartPad panel ---------- */
  function dartpadPanel(id) {
    return `<div class="card noprint" id="dp-${id}">
      <div class="row spread"><strong>Run it in DartPad (real Flutter)</strong>
        <span class="row"><button class="btn sm primary" data-dp-open="${id}">Open DartPad here</button>
        <a class="btn sm" target="_blank" rel="noopener" href="https://dartpad.dev/">Open in new tab</a></span></div>
      <p class="small muted">DartPad does not accept code from other pages, so: (1) press <b>Copy code</b> on the code box, (2) click inside DartPad's editor, <kbd>Ctrl</kbd>+<kbd>A</kbd> then <kbd>Ctrl</kbd>+<kbd>V</kbd>, (3) press <b>Run</b>. Needs internet.</p>
      <div data-dp-slot="${id}"></div></div>`;
  }
  function mountDartpad(root) {
    $$('[data-dp-open]', root).forEach(b => b.onclick = () => {
      const slot = $(`[data-dp-slot="${b.dataset.dpOpen}"]`, root);
      const dark = document.documentElement.dataset.theme === 'dark';
      slot.innerHTML = `<iframe class="dartpad" loading="lazy" src="https://dartpad.dev/?embed=true&theme=${dark ? 'dark' : 'light'}"></iframe>`;
      b.remove();
    });
  }

  /* ---------- timer ---------- */
  function makeTimer(el, seconds, onEnd) {
    let left = seconds, h = null;
    const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    const draw = () => { el.textContent = fmt(Math.max(left, 0)); el.style.color = left < 300 ? 'var(--bad)' : ''; };
    draw();
    return {
      start() { if (h) return; h = setInterval(() => { left--; draw(); if (left <= 0) { clearInterval(h); h = null; onEnd && onEnd(); } }, 1000); },
      stop() { clearInterval(h); h = null; }, elapsed() { return seconds - left; }
    };
  }

  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const MODS = { 1: 'Dart & OOP', 2: 'Flutter & setup', 3: 'UI & navigation', 4: 'API & backend', 5: 'State management', 6: 'Monetize & deploy' };

  window.FP = { $, $$, esc, S, save, dayNum, examDate, daysLeft, rate, dueList, boxOf, highlight, enhance, copy, toast, dartpadPanel, mountDartpad, makeTimer, shuffle, MODS };
})();
