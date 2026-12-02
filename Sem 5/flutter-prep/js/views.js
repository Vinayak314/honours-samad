/* Views: dashboard, theory, review, diagrams, mock exam, code lab, cheat sheets */
(function () {
  const { $, $$, esc, S, save, dayNum, examDate, daysLeft, dueList, boxOf, highlight, enhance, copy, toast, dartpadPanel, mountDartpad, makeTimer, shuffle, MODS } = window.FP;
  const THEORY = window.THEORY, LABS = window.LABS, PATTERNS = window.PATTERNS, CHEATS = window.CHEATS;
  const byId = (a, id) => a.find(x => x.id === id);
  const md1 = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
  const BOXN = ['Not known', 'Weak', 'Okay', 'Good', 'Strong'];
  const Views = {};

  /* ---------- study plan (offset = days before exam) ---------- */
  const PLAN = [
    { o: 19, t: 'Dart foundations I', d: 'Variables (var/final/const), null safety, functions, lambdas, higher-order functions, collections.', l: [['M1 theory', '#/theory?m=1'], ['Cheat: Dart', '#/cheats/c1-dart']] },
    { o: 18, t: 'Dart foundations II (OOP)', d: 'Constructors, inheritance, abstract classes, interfaces, generics, async. Then drill the OOP patterns – both Q3 papers start with them.', l: [['OOP pattern', '#/lab/p/oop-classes'], ['Abstract + subclasses', '#/lab/p/abstract-subclass']] },
    { o: 17, t: 'Module 2: Flutter & project setup', d: 'Architecture, project structure, hot reload vs restart, setup, Material design.', l: [['M2 theory', '#/theory?m=2'], ['Diagrams', '#/diagrams']] },
    { o: 16, t: 'Module 3 theory I: widgets & layout', d: 'Stateless vs Stateful, lifecycle, layouts, Scaffold, lists.', l: [['M3 theory', '#/theory?m=3'], ['Scaffold pattern', '#/lab/p/scaffold-basic'], ['Drawer pattern', '#/lab/p/drawer-nav']] },
    { o: 15, t: 'Code: Weather app (mid-sem)', d: 'Levels 1–2. Dropdown + Card + horizontal ListView + FAB toggle.', l: [['Weather lab', '#/lab/a/weather'], ['ListView pattern', '#/lab/p/listview-builder']] },
    { o: 14, t: 'Module 3 theory II: input, forms, navigation', d: 'TextFormField, validation, GlobalKey/FormState, Navigator, named routes, passing data.', l: [['Form pattern', '#/lab/p/form-validation'], ['Pass-data pattern', '#/lab/p/nav-pass-data'], ['Navigator demo', '#/diagrams']] },
    { o: 13, t: 'Code: Shopping Cart app (mid-sem)', d: 'Levels 1–2. GridView.builder, bottom sheet, Row of Expanded buttons.', l: [['Cart lab', '#/lab/a/cart'], ['Grid pattern', '#/lab/p/gridview-builder']] },
    { o: 12, t: 'Code: FitFlow (End-sem Set A)', d: 'Levels 1–3. Form + ListView + GestureDetector + Drawer.', l: [['FitFlow lab', '#/lab/a/fitflow'], ['Gesture pattern', '#/lab/p/gesture-longpress']] },
    { o: 11, t: 'Module 4: API & Firebase', d: 'HTTP process, JSON, http package, Firebase auth & Realtime DB.', l: [['M4 theory', '#/theory?m=4'], ['HTTP pattern', '#/lab/p/http-fetch']] },
    { o: 10, t: 'Code: StockWise (End-sem Set B)', d: 'Levels 1–3. Abstract class, subclasses, conditional form fields.', l: [['StockWise lab', '#/lab/a/stockwise'], ['Dropdown/Switch pattern', '#/lab/p/dropdown-switch']] },
    { o: 9, t: 'Module 5 theory I: state', d: 'What is state, setState, callbacks, lifting state up, Provider.', l: [['M5 theory', '#/theory?m=5'], ['Provider pattern', '#/lab/p/provider-counter']] },
    { o: 8, t: 'Module 5 theory II + FitFlow from scratch', d: 'BLoC, streams, setState vs Provider vs BLoC. Then FitFlow Level 4 (timed, blank page).', l: [['FitFlow L4', '#/lab/a/fitflow']] },
    { o: 7, t: 'Module 6 + clear the review queue', d: 'Monetization, Play Store, App Store. Then empty the review queue.', l: [['M6 theory', '#/theory?m=6'], ['Review queue', '#/review']] },
    { o: 6, t: 'Mock Q1 #1 + StockWise from scratch', d: 'Timed theory mock, then StockWise Level 4.', l: [['Mock Q1', '#/mock'], ['StockWise L4', '#/lab/a/stockwise']] },
    { o: 5, t: 'Code from scratch: Weather + Cart', d: 'Skeleton/blank levels for both mid-sem apps. Aim for under 30 minutes each.', l: [['Weather', '#/lab/a/weather'], ['Cart', '#/lab/a/cart']] },
    { o: 4, t: 'Mock Q1 #2 + weak topics', d: 'Another timed mock; revisit every question you rated Missed/Shaky.', l: [['Mock Q1', '#/mock'], ['Review', '#/review']] },
    { o: 3, t: 'Full dress rehearsal', d: 'Mock Q1 (60 min) then one app from scratch (90 min), on paper if you can.', l: [['Mock Q1', '#/mock'], ['FitFlow', '#/lab/a/fitflow']] },
    { o: 2, t: 'Cheat-sheet pass', d: 'Read every cheat sheet. Redraw 6 diagrams from memory.', l: [['Cheat sheets', '#/cheats'], ['Diagrams', '#/diagrams']] },
    { o: 1, t: 'Light revision', d: 'Only cheat sheets and the review queue. Sleep early.', l: [['Cheat sheets', '#/cheats']] },
    { o: 0, t: 'Exam day', d: 'Draw neat diagrams, attempt exactly 3 theory questions, write clean Dart. Good luck!', l: [] }
  ];
  const planDate = o => { const d = examDate(); d.setDate(d.getDate() - o); return d; };
  const fmtD = d => d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });

  /* ---------- progress helpers ---------- */
  const LV = 4;
  const labState = id => (S.lab[id] = S.lab[id] || { l: {}, draft: {} });
  const labDone = id => Object.values(labState(id).l).filter(Boolean).length;
  function modStats(m) {
    const qs = THEORY.filter(q => q.mod === m);
    const known = qs.filter(q => boxOf(q.id) >= 2).length, seen = qs.filter(q => boxOf(q.id) >= 0).length;
    return { n: qs.length, known, seen };
  }
  const pct = (a, b) => (b ? Math.round(100 * a / b) : 0);

  /* ================= DASHBOARD ================= */
  Views.home = el => {
    const dl = daysLeft(), due = dueList().length, ed = examDate();
    const today = PLAN.find(p => p.o === Math.max(0, Math.min(19, dl))) || PLAN[0];
    const totalQ = THEORY.length, knownQ = THEORY.filter(q => boxOf(q.id) >= 2).length;
    const labTot = LABS.length * LV, labDn = LABS.reduce((s, l) => s + labDone(l.id), 0);
    const patDn = PATTERNS.filter(p => (S.lab[p.id] || {}).done).length;
    const last = S.mocks.slice(-3).reverse();
    el.innerHTML = `
      <h1>Flutter exam prep</h1>
      <p class="muted">Mobile application development – Flutter &middot; End-sem: 50 marks, 2.5 hours &middot; Q1 theory (any 3 of 5 = 30) + Q3 app (20)</p>
      <div class="hero">
        <div class="card"><div class="row spread"><div><div class="big">${dl > 0 ? dl : dl === 0 ? 'Today' : '—'}</div><div class="muted">${dl > 0 ? 'days until the exam' : dl === 0 ? 'is the exam – good luck!' : 'exam date has passed'}</div></div>
          <div class="small muted" style="text-align:right">Exam date<br><input type="date" id="exd" style="width:auto" value="${ed.getFullYear()}-${String(ed.getMonth() + 1).padStart(2, '0')}-${String(ed.getDate()).padStart(2, '0')}"></div></div>
          <hr><strong>Today's focus: ${esc(today.t)}</strong><p class="small">${esc(today.d)}</p>
          <div class="row">${today.l.map(x => `<a class="btn sm primary" href="${x[1]}">${x[0]}</a>`).join('')}</div></div>
        <div class="card"><strong>Review queue</strong><p class="muted small">Questions the spaced-repetition scheduler says are due.</p>
          <div class="big" style="font-size:2rem">${due}</div><div class="muted small">due now</div>
          <div class="row" style="margin-top:10px"><a class="btn primary" href="#/review">Start review</a><a class="btn" href="#/mock">Mock Q1</a></div></div>
      </div>
      ${(() => { const r = (S.recent || []).filter(x => x.h !== (S.last || {}).h).slice(0, 5); return S.last ? `<div class="card"><div class="row spread"><div><span class="muted small">Continue where you left off</span><br><a href="${S.last.h}"><strong>${esc(S.last.t)}</strong></a></div><a class="btn primary" href="${S.last.h}">Resume &rarr;</a></div>${r.length ? `<div class="row small" style="margin-top:10px"><span class="muted">Recent:</span>${r.map(x => `<a class="chip" href="${x.h}" style="text-decoration:none">${esc(x.t.length > 34 ? x.t.slice(0, 33) + '…' : x.t)}</a>`).join('')}</div>` : ''}</div>` : ''; })()}
      <h2>Where you stand</h2>
      <div class="grid">
        ${[1, 2, 3, 4, 5, 6].map(m => { const s = modStats(m); return `<a class="card" style="text-decoration:none;color:inherit" href="#/theory?m=${m}"><div class="row spread"><strong>Module ${m}</strong><span class="chip">${s.n} Qs</span></div><div class="muted small">${MODS[m]}</div><div class="bar" style="margin:10px 0 4px"><i style="width:${pct(s.known, s.n)}%"></i></div><div class="small muted">${s.known}/${s.n} solid &middot; ${s.seen}/${s.n} attempted</div></a>`; }).join('')}
        <a class="card" style="text-decoration:none;color:inherit" href="#/lab"><div class="row spread"><strong>Code Lab</strong><span class="chip good">20 marks</span></div><div class="muted small">${LABS.length} exam apps &middot; ${PATTERNS.length} pattern cards</div><div class="bar good" style="margin:10px 0 4px"><i style="width:${pct(labDn, labTot)}%"></i></div><div class="small muted">${labDn}/${labTot} app levels &middot; ${patDn}/${PATTERNS.length} patterns mastered</div></a>
      </div>
      <div class="grid" style="margin-top:14px">
        <div class="card"><strong>What the papers tell us</strong><ul class="small">
          <li>Q1: five theory options <b>spread across Modules 1–5</b> (Module 6 hasn't appeared yet but is in the syllabus). Pick the 3 you know best.</li>
          <li>Q3: one multi-screen app. Always: <b>model classes (OOP)</b> → Stateful screen with form &amp; list → Stateless detail screen via constructor → Drawer → simple 3rd screen.</li>
          <li>The instructions say <b>draw neat diagrams</b> – practise the diagrams page.</li></ul></div>
        <div class="card"><strong>Recent mock scores</strong>${last.length ? last.map(m => `<div class="row spread small" style="margin-top:6px"><span>${new Date(m.t).toLocaleDateString()}</span><span class="chip ${m.score >= 21 ? 'good' : m.score >= 15 ? 'warn' : 'bad'}">${m.score}/30</span></div>`).join('') : '<p class="small muted">No mocks yet. Try one after finishing Modules 1–3.</p>'}</div>
      </div>
      <h2>Day-by-day plan</h2>
      <div class="card" id="plan">${PLAN.map(p => {
        const d = planDate(p.o), key = 'o' + p.o, isToday = p.o === dl;
        return `<div class="planrow${isToday ? ' today' : ''}${S.plan[key] ? ' done' : ''}"><div class="d"><label><input type="checkbox" data-k="${key}" ${S.plan[key] ? 'checked' : ''}> ${fmtD(d)}</label><div class="muted small" style="font-weight:400">${p.o ? 'D-' + p.o : 'EXAM'}</div></div>
        <div><strong>${esc(p.t)}</strong><div class="small muted">${esc(p.d)}</div><div>${p.l.map(x => `<a href="${x[1]}">${x[0]}</a>`).join('')}</div></div></div>`;
      }).join('')}</div>`;
    $('#exd', el).onchange = e => { S.examDate = e.target.value; save(); Views.home(el); enhance(el); };
    $$('#plan input', el).forEach(c => c.onchange = () => { if (c.checked) S.plan[c.dataset.k] = 1; else delete S.plan[c.dataset.k]; save(); c.closest('.planrow').classList.toggle('done', c.checked); });
  };

  /* ================= THEORY LIST ================= */
  Views.theory = (el, a, q) => {
    const m = +(q.m || 0), seenOnly = q.seen === '1';
    // previously asked (seen in papers) first, generated practice questions after; module order kept in "All"
    const list = THEORY.map((x, i) => ({ x, i })).filter(({ x }) => (!m || x.mod === m) && (!seenOnly || x.seen))
      .sort((a, b) => (m || seenOnly ? 0 : a.x.mod - b.x.mod) || (!a.x.seen - !b.x.seen) || a.i - b.i).map(o => o.x);
    let lastGrp = '';
    const grpHead = x => {
      const g = (m ? '' : 'M' + x.mod + ' ' + MODS[x.mod] + ' · ') + (x.seen ? 'Asked in papers' : 'Generated practice');
      if (seenOnly || g === lastGrp) return '';
      lastGrp = g; return `<div class="qgrp">${esc(g)}</div>`;
    };
    el.innerHTML = `<h1>Theory Q&amp;A bank</h1>
      <p class="muted">Each answer is written the way you should write a 10-mark answer. Read the answer; the marking points are at the end if you want to check yourself. ${THEORY.length} questions.</p>
      <div class="stickybar" id="qbar"><div class="row" style="flex-wrap:nowrap"><input type="text" id="srch" placeholder="Filter this list…  ( / )" autocomplete="off"><button class="btn sm" id="expAll" type="button">Expand all</button><button class="btn sm" id="colAll" type="button">Collapse all</button></div>
      <div class="tabs" style="margin:8px 0 0"><button data-m="0" class="${!m && !seenOnly ? 'on' : ''}">All</button>${[1, 2, 3, 4, 5, 6].map(i => `<button data-m="${i}" class="${m === i ? 'on' : ''}">M${i} ${MODS[i]}</button>`).join('')}
        <button data-seen="1" class="${seenOnly ? 'on' : ''}">Asked in papers</button></div></div>
      <div id="qlist">${list.map((x, n) => { const b = boxOf(x.id); return `${grpHead(x)}<section class="qitem" data-s="${esc((x.q + ' ' + x.pts.join(' ')).toLowerCase())}">
        <button class="qrow qtoggle" type="button" aria-expanded="false" aria-controls="answer-${x.id}" data-q="${x.id}"><span class="dot ${b >= 0 ? 'b' + Math.max(1, b) : ''}" title="${b >= 0 ? BOXN[b] : 'Not attempted'}"></span><span class="t"><span class="qn">${n + 1}.</span>${esc(x.q)}</span>${x.seen ? `<span class="chip seen">${esc(x.seen)}</span>` : ''}<span class="chip">M${x.mod}</span><span class="qchev" aria-hidden="true">&#9662;</span></button>
        <div class="qanswer" id="answer-${x.id}" hidden><div class="card answer">${x.diagram ? `<div class="diagram" data-key="${x.diagram}"></div>` : ''}${x.html}</div>
          <details class="card"><summary><strong>Marking points (${x.pts.length})</strong> <span class="muted small">– open to check what you remember</span></summary><div class="pts" style="margin-top:10px">${x.pts.map(p => `<div class="pt">${md1(p)}</div>`).join('')}</div></details>
          <div class="row qfoot"><button class="btn sm qcollapse" type="button">&#9650; Collapse</button><a class="btn sm" href="#/theory/${x.id}">Open as full page</a></div></div>
        </section>`; }).join('') || '<p class="muted">Nothing here.</p>'}</div>`;
    $$('.tabs button', el).forEach(b => b.onclick = () => { location.hash = b.dataset.seen ? '#/theory?seen=1' : '#/theory' + (b.dataset.m !== '0' ? '?m=' + b.dataset.m : ''); });
    $('#srch', el).oninput = e => { const t = e.target.value.toLowerCase().trim(); $$('#qlist .qitem', el).forEach(r => r.style.display = !t || r.dataset.s.includes(t) ? '' : 'none');
      // hide a group label when every question under it is filtered out
      $$('#qlist .qgrp', el).forEach(h => { let s = h.nextElementSibling, any = false; while (s && !s.classList.contains('qgrp')) { if (s.style.display !== 'none') any = true; s = s.nextElementSibling; } h.style.display = any ? '' : 'none'; }); };
    // any number of answers can be open at once
    const setOpen = (b, open) => {
      const panel = $('#' + b.getAttribute('aria-controls'), el);
      panel.hidden = !open; b.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) { enhance(panel); window.FP.nav && window.FP.nav.touch('#/theory?open=' + b.dataset.q, b.querySelector('.t').textContent); }
    };
    const visible = () => $$('.qitem', el).filter(r => r.style.display !== 'none').map(r => $('.qtoggle', r));
    $$('.qtoggle', el).forEach(b => b.onclick = () => setOpen(b, b.getAttribute('aria-expanded') !== 'true'));
    $$('.qcollapse', el).forEach(c => c.onclick = () => { const b = $('.qtoggle', c.closest('.qitem')); setOpen(b, false); b.scrollIntoView({ block: 'center' }); });
    $('#expAll', el).onclick = () => visible().forEach(b => setOpen(b, true));
    $('#colAll', el).onclick = () => { $$('.qtoggle', el).forEach(b => setOpen(b, false)); window.scrollTo({ top: 0 }); };
    // keep open-question headers pinned just under the sticky toolbar
    const sizeBar = () => { const bar = $('#qbar', el); if (bar) $('#qlist', el).style.setProperty('--bar', bar.offsetHeight + 'px'); };
    sizeBar(); window.addEventListener('resize', sizeBar);
    // deep link: #/theory?open=<id>
    if (q.open) {
      const b = $(`.qtoggle[data-q="${q.open}"]`, el);
      if (b) { setOpen(b, true); setTimeout(() => b.scrollIntoView({ block: 'start', behavior: 'instant' }), 50); }
    }
  };

  /* ================= THEORY QUESTION ================= */
  Views.question = (el, a, q) => {
    const id = a[0], i = THEORY.findIndex(x => x.id === id), Q = THEORY[i];
    if (!Q) { el.innerHTML = '<p>Question not found. <a href="#/theory">Back</a></p>'; return; }
    const review = q.r === '1';
    const prv = THEORY[i - 1], nx = THEORY[i + 1];
    el.innerHTML = `<div class="row spread"><div class="crumbs" style="margin:0"><a href="#/theory">Q&amp;A bank</a> &rsaquo; <a href="#/theory?m=${Q.mod}">Module ${Q.mod}: ${MODS[Q.mod]}</a></div>
      <div class="row"><span class="muted small">${i + 1} / ${THEORY.length}</span>
        ${prv ? `<a class="btn sm" href="#/theory/${prv.id}${review ? '?r=1' : ''}">&larr; Previous</a>` : '<button class="btn sm" disabled>&larr; Previous</button>'}
        ${nx ? `<a class="btn sm" href="#/theory/${nx.id}${review ? '?r=1' : ''}">Next &rarr;</a>` : '<button class="btn sm" disabled>Next &rarr;</button>'}</div></div>
      <div class="row" style="margin-top:10px"><span class="chip">${Q.marks} marks</span>${Q.seen ? `<span class="chip seen">Asked: ${esc(Q.seen)}</span>` : ''}${boxOf(id) >= 0 ? `<span class="chip">${BOXN[boxOf(id)]}</span>` : ''}</div>
      <h1 style="font-size:1.55rem;margin-top:.4em">${esc(Q.q)}</h1>
      <div class="card answer">${Q.diagram ? `<div class="diagram" data-key="${Q.diagram}"></div>` : ''}${Q.html}</div>
      <details class="card"><summary><strong>Marking points (${Q.pts.length})</strong> <span class="muted small">&ndash; open to check what you remember</span></summary>
        <div class="pts" style="margin-top:10px">${Q.pts.map((p, j) => `<label><input type="checkbox" data-j="${j}"><span>${md1(p)}</span></label>`).join('')}</div>
        <div class="row spread" style="margin-top:8px"><span class="score" id="sc">0 / ${Q.pts.length}</span><span id="sugg" class="muted small"></span></div></details>
      <div class="row" style="margin:14px 0">${prv ? `<a class="btn" href="#/theory/${prv.id}${review ? '?r=1' : ''}">&larr; Previous</a>` : ''}${nx ? `<a class="btn" href="#/theory/${nx.id}${review ? '?r=1' : ''}">Next &rarr;</a>` : ''}<a class="btn" href="#/theory?open=${Q.id}">Back to list (jump to this question)</a></div>`;
    const n = Q.pts.length;
    const upd = () => {
      const c = $$('.pts input:checked', el).length; $('#sc', el).textContent = `${c} / ${n}`;
      $$('.pts label', el).forEach(l => l.classList.toggle('hit', l.firstElementChild.checked));
      const r = c / n; $('#sugg', el).textContent = c ? 'Suggested rating: ' + (r >= .8 ? 'Got it' : r >= .5 ? 'Shaky' : 'Missed it') : '';
    };
    $$('.pts input', el).forEach(c => c.onchange = upd);
  };

  /* ================= REVIEW QUEUE ================= */
  Views.review = el => {
    const due = dueList(), fresh = THEORY.filter(q => boxOf(q.id) < 0);
    el.innerHTML = `<h1>Review queue</h1><p class="muted">Spaced repetition: questions you missed come back tomorrow, shaky ones in 2 days, solid ones in a week or more.</p>
      <div class="card"><div class="row spread"><div><strong>${due.length}</strong> due now &middot; <strong>${fresh.length}</strong> not yet attempted &middot; ${THEORY.length - fresh.length} attempted</div>
      ${due.length ? `<a class="btn primary" href="#/theory/${due[0].id}?r=1">Start reviewing</a>` : ''}</div></div>
      ${due.length ? '<h2>Due now</h2>' + due.map(x => `<a class="qrow" href="#/theory/${x.id}?r=1"><span class="dot b${Math.max(1, boxOf(x.id))}"></span><span class="t">${esc(x.q)}</span><span class="chip">M${x.mod}</span></a>`).join('') : '<div class="card"><strong>Nothing due.</strong> <span class="muted">Attempt new questions from the Q&amp;A bank, or take a mock.</span></div>'}
      ${fresh.length ? `<h2>Suggested new questions</h2>${shuffle(fresh).slice(0, 5).map(x => `<a class="qrow" href="#/theory/${x.id}"><span class="dot"></span><span class="t">${esc(x.q)}</span><span class="chip">M${x.mod}</span></a>`).join('')}` : ''}`;
  };

  /* ================= DIAGRAMS ================= */
  Views.diagrams = (el, a, q) => {
    const list = window.Diagrams.list();
    el.innerHTML = `<h1>Diagrams</h1><p class="muted">The exam says <b>"draw neat diagrams"</b>. Each diagram here is simple enough to redraw in 1–2 minutes. Click boxes for explanations, then close the page and redraw it on paper.</p>
      <div class="stickybar"><select id="jump"><option value="">Jump to a diagram… (${list.length})</option>${list.map(d => `<option value="${d.key}">${esc(d.title)}</option>`).join('')}</select></div>` +
      list.map(d => `<div id="dg-${d.key}"><div class="diagram" data-key="${d.key}"></div></div>`).join('');
    const go = (key, instant) => { const t = $('#dg-' + key, el); if (t) t.scrollIntoView({ block: 'start', behavior: instant ? 'instant' : 'smooth' }); };
    $('#jump', el).onchange = e => { if (e.target.value) go(e.target.value); };
    if (q && q.d) setTimeout(() => go(q.d, true), 60);
  };

  /* ================= MOCK Q1 ================= */
  Views.mock = el => {
    el.innerHTML = `<h1>Mock Q1 – theory</h1>
      <p class="muted">Mimics Q1 of the end-sem: five questions (one each from Modules 1–5), <b>attempt any three</b>, 10 marks each. Write your answers on paper or type them. Then self-mark against the marking points.</p>
      <div class="card"><div class="row"><label>Time limit (minutes)&nbsp;<input type="text" id="mm" value="60" style="width:80px"></label><button class="btn primary" id="go">Start mock</button></div></div>
      <h2>Past mocks</h2>${S.mocks.length ? S.mocks.slice().reverse().map(m => `<div class="row spread small" style="padding:6px 0;border-bottom:1px dashed var(--line)"><span>${new Date(m.t).toLocaleString()} &middot; ${m.mins} min</span><span class="chip ${m.score >= 21 ? 'good' : m.score >= 15 ? 'warn' : 'bad'}">${m.score}/30</span></div>`).join('') : '<p class="muted small">None yet.</p>'}`;
    $('#go', el).onclick = () => startMock(el, Math.max(5, parseInt($('#mm', el).value, 10) || 60));
  };
  function startMock(el, mins) {
    const picks = [1, 2, 3, 4, 5].map(m => shuffle(THEORY.filter(q => q.mod === m && q.marks === 10))[0]).filter(Boolean);
    el.innerHTML = `<div class="row spread"><h1 style="margin:0">Mock Q1</h1><div class="card" style="margin:0;padding:8px 16px"><span class="timer" id="tm">00:00</span></div></div>
      <p class="muted">Tick <b>Attempt</b> on exactly three questions (max 3).</p>
      ${picks.map((q, i) => `<div class="card"><div class="row spread"><strong>(${['i', 'ii', 'iii', 'iv', 'v'][i]}) ${esc(q.q)}</strong><label class="chip"><input type="checkbox" data-a="${i}"> Attempt</label></div>
        <textarea rows="5" data-t="${i}" placeholder="Your answer (optional – you can use paper)"></textarea></div>`).join('')}
      <div class="row"><button class="btn primary" id="fin">Finish &amp; self-mark</button></div>`;
    const tm = makeTimer($('#tm', el), mins * 60, () => toast('Time is up!')); tm.start();
    const boxes = $$('[data-a]', el);
    boxes.forEach(b => b.onchange = () => { const n = boxes.filter(x => x.checked).length; boxes.forEach(x => { if (!x.checked) x.disabled = n >= 3; }); });
    $('#fin', el).onclick = () => {
      const chosen = boxes.filter(b => b.checked).map(b => +b.dataset.a);
      if (chosen.length < 3 && !confirm('You have selected fewer than 3 questions. Mark anyway?')) return;
      tm.stop(); const used = Math.round(tm.elapsed() / 60);
      el.innerHTML = `<h1>Self-mark</h1><p class="muted">Tick the marking points your answer actually contained. Be honest – examiners are.</p>` +
        chosen.map((i, k) => { const q = picks[i]; return `<div class="card" data-q="${i}"><strong>${esc(q.q)}</strong><div class="pts" style="margin-top:8px">${q.pts.map(p => `<label><input type="checkbox"><span>${md1(p)}</span></label>`).join('')}</div>
          <div class="row spread"><span class="score" data-s>0 / 10</span><a class="small" href="#/theory/${q.id}" target="_blank">Open model answer</a></div></div>`; }).join('') +
        `<div class="card"><div class="row spread"><span>Total</span><span class="score" id="tot">0 / 30</span></div><div class="row" style="margin-top:10px"><button class="btn primary" id="save">Save result</button><a class="btn" href="#/mock">Back</a></div></div>`;
      const calc = () => { let t = 0; $$('[data-q]', el).forEach(c => { const q = picks[+c.dataset.q], k = $$('input:checked', c).length, s = Math.round(10 * k / q.pts.length * 10) / 10; c.querySelector('[data-s]').textContent = `${s} / 10`; t += s; $$('label', c).forEach(l => l.classList.toggle('hit', l.firstElementChild.checked)); }); $('#tot', el).textContent = `${Math.round(t * 10) / 10} / 30`; return Math.round(t * 10) / 10; };
      $$('input', el).forEach(c => c.onchange = calc);
      $('#save', el).onclick = () => { S.mocks.push({ t: Date.now(), mins: used || mins, score: calc() }); save(); toast('Saved'); location.hash = '#/mock'; };
    };
  }

  /* ================= CODE LAB: LIST ================= */
  Views.lab = el => {
    el.innerHTML = `<h1>Code Lab</h1>
      <p class="muted">The 20-mark question is always: <b>model classes → stateful form/list screen → stateless detail screen → drawer → simple 3rd screen</b>. Learn the small <b>pattern cards</b> first, then build the exam apps through four levels, ending with a blank page.</p>
      <div class="tabs"><button data-j="apps">Exam apps (${LABS.length})</button><button data-j="pats">Pattern cards (${PATTERNS.length})</button></div>
      <h2 id="j-apps">Exam apps</h2><div class="grid">${LABS.map(l => { const d = labDone(l.id); return `<a class="card" style="text-decoration:none;color:inherit" href="#/lab/a/${l.id}"><div class="row spread"><strong>${esc(l.title)}</strong><span class="chip">${l.minutes} min</span></div><div class="muted small">${esc(l.source)}</div>
        <div class="bar good" style="margin:10px 0 4px"><i style="width:${pct(d, LV)}%"></i></div><div class="small muted">${d}/${LV} levels complete</div></a>`; }).join('')}</div>
      <h2 id="j-pats">Pattern cards</h2><p class="muted small">Small, runnable building blocks. Read → reorder the lines → type from memory.</p>
      <div class="grid">${PATTERNS.map(p => `<a class="card" style="text-decoration:none;color:inherit" href="#/lab/p/${p.id}"><div class="row spread"><strong>${esc(p.title)}</strong>${(S.lab[p.id] || {}).done ? '<span class="chip good">mastered</span>' : `<span class="chip">M${p.mod}</span>`}</div><div class="muted small">${p.exam ? 'Used in: ' + esc(p.exam) : ''}</div></a>`).join('')}</div>`;
    $$('[data-j]', el).forEach(b => b.onclick = () => $('#j-' + b.dataset.j, el).scrollIntoView({ block: 'start' }));
  };

  // previous / next links for the lab pages
  const pager = (arr, id, base) => {
    const i = arr.findIndex(x => x.id === id), p = arr[i - 1], n = arr[i + 1];
    return `<div class="row"><span class="muted small">${i + 1} / ${arr.length}</span>
      ${p ? `<a class="btn sm" href="#/lab/${base}/${p.id}">&larr; ${esc(p.title.length > 22 ? p.title.slice(0, 21) + '…' : p.title)}</a>` : ''}
      ${n ? `<a class="btn sm" href="#/lab/${base}/${n.id}">${esc(n.title.length > 22 ? n.title.slice(0, 21) + '…' : n.title)} &rarr;</a>` : ''}</div>`;
  };
  const tabsHTML = (names, cur) => `<div class="tabs sticky">${names.map((n, i) => `<button data-t="${i}" class="${i === cur ? 'on' : ''}">${n}</button>`).join('')}</div>`;
  function codeArea(id, init, ph) {
    return `<textarea class="codearea" id="${id}" spellcheck="false" placeholder="${ph || ''}">${esc(init || '')}</textarea>`;
  }
  function tabKey(ta, onChange) {
    ta.addEventListener('keydown', e => {
      if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart; ta.value = ta.value.slice(0, s) + '  ' + ta.value.slice(ta.selectionEnd); ta.selectionStart = ta.selectionEnd = s + 2; onChange && onChange(); }
      if (e.key === 'Enter') { // keep indentation
        const s = ta.selectionStart, ls = ta.value.lastIndexOf('\n', s - 1) + 1, ind = (ta.value.slice(ls, s).match(/^\s*/) || [''])[0];
        const extra = /[{(\[]\s*$/.test(ta.value.slice(ls, s)) ? '  ' : '';
        e.preventDefault(); ta.value = ta.value.slice(0, s) + '\n' + ind + extra + ta.value.slice(ta.selectionEnd); ta.selectionStart = ta.selectionEnd = s + 1 + ind.length + extra.length; onChange && onChange();
      }
    });
    ta.addEventListener('input', () => onChange && onChange());
  }
  const sumReq = r => { const m = r.match(/\((\d+(?:\.\d+)?)\)\s*$/); return m ? +m[1] : 1; };
  const reqText = r => r.replace(/\s*\(\d+(?:\.\d+)?\)\s*$/, '');

  /* ================= CODE LAB: PATTERN ================= */
  Views.pattern = (el, a) => {
    const P = byId(PATTERNS, a[0]); if (!P) { el.innerHTML = '<p>Not found</p>'; return; }
    const st = (S.lab[P.id] = S.lab[P.id] || { l: {}, draft: {} });
    const names = ['1 · Read', P.parsons ? '2 · Reorder lines' : null, '3 · Type from memory'].filter(Boolean);
    let cur = 0;
    const head = `<div class="row spread"><div class="crumbs" style="margin:0"><a href="#/lab">Code Lab</a> &rsaquo; <a href="#/lab" onclick="setTimeout(()=>document.getElementById('j-pats')&&document.getElementById('j-pats').scrollIntoView(),60)">Pattern cards</a></div>${pager(PATTERNS, P.id, 'p')}</div><div class="row spread"><h1 style="margin:0">${esc(P.title)}</h1><div class="row">${P.exam ? `<span class="chip seen">${esc(P.exam)}</span>` : ''}<span class="chip">Module ${P.mod}</span></div></div>
      <div class="card">${P.whenHtml}</div>${tabsHTML(names, cur)}<div id="pane"></div>`;
    el.innerHTML = head;
    const pane = $('#pane', el);
    function draw() {
      $$('.tabs button', el).forEach((b, i) => b.classList.toggle('on', i === cur));
      const which = names[cur].slice(0, 1);
      if (which === '1') {
        pane.innerHTML = `<pre class="code" data-lang="dart"><code>${esc(P.code)}</code></pre><div class="card answer">${P.explainHtml}</div>${dartpadPanel(P.id)}`;
        enhance(pane); mountDartpad(pane);
        const b = document.createElement('div'); b.className = 'row'; b.innerHTML = `<button class="btn good" id="done">${st.done ? '✓ Marked as mastered (click to undo)' : 'I can write this from memory'}</button>`; pane.appendChild(b);
        $('#done', pane).onclick = () => { st.done = !st.done; save(); draw(); };
      } else if (which === '2') parsons();
      else typed();
    }
    function parsons() {
      const orig = P.code.split('\n').filter(l => l.trim());
      let pool = shuffle(orig.map((t, i) => ({ t, i }))), ans = [];
      const render = (res) => {
        pane.innerHTML = `<p class="muted small">Click lines on the left to place them (in order) on the right. Click a placed line to remove it. Indentation is part of the answer.</p>
          <div class="parsons"><div><strong class="small">Shuffled lines</strong><div id="pool">${pool.map(o => `<div class="pline" data-i="${o.i}">${esc(o.t)}</div>`).join('')}</div></div>
          <div><strong class="small">Your program</strong><div id="ans">${ans.map((o, k) => `<div class="pline ${res ? (o.t === orig[k] ? 'ok' : 'no') : ''}" data-k="${k}">${esc(o.t)}</div>`).join('') || '<div class="muted small">empty</div>'}</div></div></div>
          <div class="row" style="margin-top:12px"><button class="btn primary" id="chk">Check</button><button class="btn" id="rs">Reshuffle</button></div><div id="res"></div>`;
        $$('#pool .pline', pane).forEach(d => d.onclick = () => { const o = pool.find(x => x.i === +d.dataset.i); pool = pool.filter(x => x !== o); ans.push(o); render(); });
        $$('#ans .pline', pane).forEach(d => d.onclick = () => {
          const [removed] = ans.splice(+d.dataset.k, 1);
          pool.push(removed); render();
        });
        $('#rs', pane).onclick = () => { pool = shuffle(orig.map((t, i) => ({ t, i }))); ans = []; render(); };
        $('#chk', pane).onclick = () => {
          render(true);
          const ok = ans.length === orig.length && ans.every((o, k) => o.t === orig[k]);
          $('#res', pane).innerHTML = ok ? '<div class="card" style="background:var(--good-soft)"><strong>Perfect!</strong> Now try typing it from memory.</div>' : `<div class="note-box" style="margin-top:10px">Not quite. ${ans.length < orig.length ? 'Some lines are still unplaced.' : 'Red lines are in the wrong position.'}</div>`;
          if (ok) { st.l[2] = true; save(); }
        };
      };
      render();
    }
    function typed() {
      pane.innerHTML = `<p class="muted small">Write the whole program from memory in the box (no autocomplete – like paper). Then compare.</p>${codeArea('ta', st.draft[3] || '', 'Start typing...')}
        <div class="row" style="margin-top:10px"><button class="btn primary" id="cmp">Show model answer</button><button class="btn" id="clr">Clear</button></div><div id="cmpbox"></div>${dartpadPanel(P.id)}`;
      const ta = $('#ta', pane); tabKey(ta, () => { st.draft[3] = ta.value; save(); });
      $('#clr', pane).onclick = () => { ta.value = ''; st.draft[3] = ''; save(); };
      $('#cmp', pane).onclick = () => {
        const norm = s => s.replace(/\s+/g, '');
        const same = norm(ta.value) === norm(P.code);
        $('#cmpbox', pane).innerHTML = `<div class="card">${same ? '<strong style="color:var(--good)">Identical to the model (ignoring whitespace) – excellent!</strong>' : '<strong>Compare yours with the model:</strong>'}<pre class="code" data-lang="dart"><code>${esc(P.code)}</code></pre></div>`;
        enhance($('#cmpbox', pane));
        if (same) { st.l[3] = true; save(); }
      };
      mountDartpad(pane);
    }
    $$('.tabs button', el).forEach((b, i) => b.onclick = () => { cur = i; draw(); });
    draw();
  };

  /* ================= CODE LAB: EXAM APP ================= */
  function splitSteps(sol) {
    const re = /^\/\/ STEP (\d+)[^\n]*$/gm; const marks = []; let m;
    while ((m = re.exec(sol))) marks.push({ n: m[1], i: m.index });
    if (!marks.length) return [{ n: '1', code: sol }];
    return marks.map((x, k) => ({ n: x.n, code: sol.slice(x.i, k + 1 < marks.length ? marks[k + 1].i : sol.length).replace(/\n+$/, '') }));
  }
  Views.app = (el, a) => {
    const L = byId(LABS, a[0]); if (!L) { el.innerHTML = '<p>Not found</p>'; return; }
    const st = labState(L.id);
    const names = ['1 · Walkthrough', '2 · Fill the blanks', '3 · From skeleton', '4 · From scratch (timed)'];
    let cur = (() => { for (let i = 1; i <= 4; i++) if (!st.l[i]) return i - 1; return 3; })();
    el.innerHTML = `<div class="row spread"><div class="crumbs" style="margin:0"><a href="#/lab">Code Lab</a> &rsaquo; Exam app</div>${pager(LABS, L.id, 'a')}</div>
      <div class="row spread"><h1 style="margin:0">${esc(L.title)}</h1><div class="row"><span class="chip seen">${esc(L.source)}</span><span class="chip">${L.minutes} min target</span></div></div>
      <details class="card" open><summary><strong>The question</strong></summary>${L.briefHtml}</details>
      ${tabsHTML(names, cur)}<div id="pane"></div>`;
    const pane = $('#pane', el);
    const doneBtn = n => `<div class="row" style="margin-top:14px"><button class="btn good" data-done="${n}">${st.l[n] ? '✓ Level complete (click to undo)' : 'Mark this level complete'}</button></div>`;
    const bindDone = () => $$('[data-done]', pane).forEach(b => b.onclick = () => { st.l[b.dataset.done] = !st.l[b.dataset.done]; save(); draw(); });
    function draw() {
      $$('.tabs button', el).forEach((b, i) => b.classList.toggle('on', i === cur));
      [walk, blanks, skeleton, scratch][cur]();
    }
    /* L1 */
    function walk() {
      const steps = splitSteps(L.solution); let k = 0;
      pane.innerHTML = `<p class="muted small">Read the solution one step at a time. For each step ask: <i>could I write this without looking?</i></p><div class="stepper" id="st">${steps.map((s, i) => `<button data-k="${i}">${s.n}</button>`).join('')}</div><div id="stp"></div>
        <div class="row" style="margin-top:14px"><button class="btn" id="cpall">Copy full solution</button></div>${dartpadPanel(L.id)}${doneBtn(1)}`;
      const show = () => {
        $$('#st button', pane).forEach((b, i) => b.classList.toggle('on', i === k));
        $('#stp', pane).innerHTML = `<div class="card answer">${L.steps[steps[k].n] || ''}</div><pre class="code" data-lang="dart"><code>${esc(steps[k].code)}</code></pre>`;
        enhance($('#stp', pane));
      };
      $$('#st button', pane).forEach((b, i) => b.onclick = () => { k = i; show(); });
      $('#cpall', pane).onclick = e => copy(L.solution, e.target);
      show(); mountDartpad(pane); bindDone();
    }
    /* L2 */
    function blanks() {
      const sol = L.solution; let pos = 0; const segs = [], ans = [];
      L.blanks.forEach(tok => { const i = sol.indexOf(tok, pos); if (i < 0) return; segs.push(sol.slice(pos, i)); ans.push(tok); pos = i + tok.length; });
      segs.push(sol.slice(pos));
      pane.innerHTML = `<p class="muted small">Fill each dashed blank with the exact code (spaces don't matter). ${ans.length} blanks.</p>
        <div class="blankcode">${segs.map((s, i) => highlight(s) + (i < ans.length ? `<input type="text" data-i="${i}" size="${Math.max(6, ans[i].length)}" spellcheck="false" autocomplete="off">` : '')).join('')}</div>
        <div class="row" style="margin-top:10px"><button class="btn primary" id="chk">Check</button><button class="btn" id="rv">Reveal answers</button><span id="sc" class="muted"></span></div>${doneBtn(2)}`;
      const norm = s => s.replace(/\s+/g, '');
      const inputs = $$('.blankcode input', pane);
      $('#chk', pane).onclick = () => { let ok = 0; inputs.forEach((inp, i) => { const g = norm(inp.value) === norm(ans[i]); inp.className = g ? 'ok' : 'no'; if (g) ok++; }); $('#sc', pane).textContent = `${ok}/${ans.length} correct`; if (ok === ans.length) { st.l[2] = true; save(); toast('All blanks correct!'); } };
      $('#rv', pane).onclick = () => inputs.forEach((inp, i) => { inp.value = ans[i]; inp.className = 'ok'; });
      bindDone();
    }
    /* shared compare + self-grade block */
    function gradeBlock(ta, level) {
      const reqs = L.reqs, total = reqs.reduce((s, r) => s + sumReq(r), 0);
      return `<div class="card"><h3 style="margin-top:0">Self-mark against the requirements</h3><div class="pts">${reqs.map(r => `<label><input type="checkbox" data-w="${sumReq(r)}"><span>${md1(reqText(r))} <span class="chip">${sumReq(r)}</span></span></label>`).join('')}</div>
        <div class="row spread" style="margin-top:8px"><span class="score" id="gs">0 / ${total}</span><span class="muted small">Estimated marks (the real paper is out of 20)</span></div></div>
        <div class="card"><strong>Model solution</strong><pre class="code" data-lang="dart"><code>${esc(L.solution)}</code></pre></div>`;
    }
    function bindGrade(box, level, extra) {
      const upd = () => { let s = 0, t = 0; $$('input[data-w]', box).forEach(c => { t += +c.dataset.w; if (c.checked) s += +c.dataset.w; c.closest('label').classList.toggle('hit', c.checked); }); $('#gs', box).textContent = `${s} / ${t}`; return { s, t }; };
      $$('input[data-w]', box).forEach(c => c.onchange = () => { const r = upd(); if (r.s / r.t >= .8) { st.l[level] = true; if (extra) extra(r); save(); } });
      enhance(box); upd();
    }
    /* L3 */
    function skeleton() {
      pane.innerHTML = `<p class="muted small">The skeleton has the structure and TODO comments. Replace every TODO with real code. Tab indents.</p>${codeArea('ta', st.draft[3] || L.skeleton)}
        <div class="row" style="margin-top:10px"><button class="btn primary" id="cmp">I'm done – compare &amp; self-mark</button><button class="btn" id="rst">Reset to skeleton</button><button class="btn" id="cpy">Copy my code</button></div><div id="gb"></div>${dartpadPanel(L.id)}${doneBtn(3)}`;
      const ta = $('#ta', pane); tabKey(ta, () => { st.draft[3] = ta.value; save(); });
      $('#rst', pane).onclick = () => { ta.value = L.skeleton; st.draft[3] = ''; save(); };
      $('#cpy', pane).onclick = e => copy(ta.value, e.target);
      $('#cmp', pane).onclick = () => { const gb = $('#gb', pane); gb.innerHTML = gradeBlock(ta, 3); bindGrade(gb, 3); gb.scrollIntoView({ behavior: 'smooth' }); };
      mountDartpad(pane); bindDone();
    }
    /* L4 */
    function scratch() {
      const best = st.best;
      pane.innerHTML = `<div class="note-box">Exam conditions: blank page, no hints, ${L.minutes} minutes. Write complete, compilable Dart. (Tip: also try it once on paper.)</div>
        <div class="row spread" style="margin:12px 0"><span class="timer" id="tm">${String(L.minutes).padStart(2, '0')}:00</span><div class="row"><button class="btn primary" id="go">Start timer</button>${best ? `<span class="chip good">best: ${best.s}/${best.t} in ${best.m} min</span>` : ''}</div></div>
        ${codeArea('ta', st.draft[4] || '', '// import ...  void main() ...')}
        <div class="row" style="margin-top:10px"><button class="btn primary" id="cmp">Finish &amp; self-mark</button><button class="btn" id="cpy">Copy my code</button><button class="btn" id="clr">Clear</button></div><div id="gb"></div>${dartpadPanel(L.id)}${doneBtn(4)}`;
      const ta = $('#ta', pane); tabKey(ta, () => { st.draft[4] = ta.value; save(); });
      const tm = makeTimer($('#tm', pane), L.minutes * 60, () => toast('Time is up!'));
      $('#go', pane).onclick = e => { tm.start(); e.target.disabled = true; ta.focus(); };
      $('#cpy', pane).onclick = e => copy(ta.value, e.target);
      $('#clr', pane).onclick = () => { if (confirm('Clear your code?')) { ta.value = ''; st.draft[4] = ''; save(); } };
      $('#cmp', pane).onclick = () => { tm.stop(); const mins = Math.max(1, Math.round(tm.elapsed() / 60)); const gb = $('#gb', pane); gb.innerHTML = gradeBlock(ta, 4); bindGrade(gb, 4, r => { if (!st.best || r.s / r.t > st.best.s / st.best.t) st.best = { s: r.s, t: r.t, m: mins }; }); gb.scrollIntoView({ behavior: 'smooth' }); };
      mountDartpad(pane); bindDone();
    }
    $$('.tabs button', el).forEach((b, i) => b.onclick = () => { cur = i; draw(); });
    enhance($('details', el));
    draw();
  };

  /* ================= DART PROGRAMS ================= */
  Views.programs = (el, a) => {
    const list = window.PROGRAMS || [];
    if (!list.length) { el.innerHTML = '<h1>Dart programs</h1><p class="muted">No programs yet.</p>'; return; }
    const P = byId(list, a[0]) || list[0], i = list.indexOf(P), prev = list[i - 1], next = list[i + 1];
    el.innerHTML = `<h1>Dart programs</h1>
      <p class="muted">Plain Dart console programs (no Flutter). Read the question, write it yourself, then compare with the answer and its output.</p>
      <div class="tabs progtabs">${list.map((p, j) => `<button data-id="${p.id}" class="${p === P ? 'on' : ''}">${j + 1}. ${esc(p.title)}</button>`).join('')}</div>
      <div class="row spread"><h2 style="margin:.4em 0">${i + 1}. ${esc(P.title)}</h2><span class="chip">${esc(P.file)}</span></div>
      ${P.topics ? `<div class="row small" style="margin-bottom:6px">${P.topics.split(',').map(t => `<span class="chip seen">${esc(t.trim())}</span>`).join('')}</div>` : ''}
      <div class="card answer"><h3 style="margin-top:0">Question</h3>${P.questionHtml}</div>
      <h3>Answer</h3>
      <pre class="code" data-lang="dart"><code>${esc(P.code)}</code></pre>
      <h3>Output</h3>
      <pre class="code" data-lang="text"><code>${esc(P.output)}</code></pre>
      <div class="card answer"><h3 style="margin-top:0">How it answers each point</h3>${P.explainHtml}</div>
      ${dartpadPanel('prog-' + P.id)}
      <div class="row spread" style="margin-top:14px">${prev ? `<a class="btn" href="#/programs/${prev.id}">&larr; ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="btn" href="#/programs/${next.id}">${esc(next.title)} &rarr;</a>` : ''}</div>`;
    $$('.tabs button', el).forEach(b => b.onclick = () => { location.hash = '#/programs/' + b.dataset.id; });
    // on phones the tabs scroll sideways: bring the current one into view
    const on = $('.progtabs .on', el), bar = $('.progtabs', el);
    if (on && bar.scrollWidth > bar.clientWidth) {
      const br = bar.getBoundingClientRect(), r = on.getBoundingClientRect();
      bar.scrollLeft += r.left - br.left - (br.width - r.width) / 2;
    }
    mountDartpad(el);
  };

  /* ================= CHEAT SHEETS ================= */
  Views.cheats = (el, a) => {
    const cur = a[0] || CHEATS[0].id, C = byId(CHEATS, cur) || CHEATS[0];
    el.innerHTML = `<div class="row spread noprint"><h1 style="margin:0">Cheat sheets</h1><button class="btn" onclick="window.print()">Print this sheet</button></div>
      <div class="tabs noprint">${CHEATS.map(c => `<button data-id="${c.id}" class="${c.id === C.id ? 'on' : ''}">${esc(c.title)}</button>`).join('')}</div>
      <div class="card answer cheat"><h2>${esc(C.title)}</h2>${C.html}</div>`;
    $$('.tabs button', el).forEach(b => b.onclick = () => { location.hash = '#/cheats/' + b.dataset.id; });
  };

  window.Views = Views;
})();
