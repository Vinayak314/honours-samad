// Build script: turns the Markdown/Dart sources in /content into /data/*.js
// (plain <script> files, so the site works by double-clicking index.html).
// Usage: node build.js [dumpDir]   (dumpDir = write extracted .dart files, for `flutter analyze`)
const fs = require('fs');
const path = require('path');
const ROOT = __dirname;
const C = path.join(ROOT, 'content');
const DUMP = process.argv[2];

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function inline(s) {
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (m, c) => { codes.push(c); return '\u0000' + (codes.length - 1) + '\u0000'; });
  s = esc(s);
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, '$1<em>$2</em>');
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  s = s.replace(/\u0000(\d+)\u0000/g, (m, i) => '<code>' + esc(codes[i]) + '</code>');
  return s;
}

function renderList(items) {
  // items: [{indent, ordered, text}] -> nested html
  let html = '';
  const stack = [];
  const open = (it) => { html += it.ordered ? '<ol>' : '<ul>'; stack.push({ indent: it.indent, ordered: it.ordered, open: false }); };
  const closeTop = () => { const t = stack.pop(); if (t.open) html += '</li>'; html += t.ordered ? '</ol>' : '</ul>'; };
  for (const it of items) {
    while (stack.length && it.indent < stack[stack.length - 1].indent) closeTop();
    if (!stack.length || it.indent > stack[stack.length - 1].indent) open(it);
    else if (stack[stack.length - 1].open) { html += '</li>'; stack[stack.length - 1].open = false; }
    html += '<li>' + inline(it.text);
    stack[stack.length - 1].open = true;
  }
  while (stack.length) closeTop();
  return html;
}

function md(src) {
  const lines = src.replace(/\r/g, '').split('\n');
  const out = [];
  let i = 0;
  const isBlockStart = l => /^(```|#{1,4}\s|\s*([-*]|\d+\.)\s|>|\||:::|---+\s*$)/.test(l);
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    let m;
    if (/^```/.test(l)) {
      const lang = l.slice(3).trim() || 'dart';
      const buf = []; i++;
      while (i < lines.length && !/^```/.test(lines[i])) { buf.push(lines[i]); i++; }
      i++;
      out.push(`<pre class="code" data-lang="${lang}"><code>${esc(buf.join('\n'))}</code></pre>`);
      continue;
    }
    if ((m = l.match(/^:::diagram\s+(\S+)/))) { out.push(`<div class="diagram" data-key="${m[1]}"></div>`); i++; continue; }
    if ((m = l.match(/^(#{1,4})\s+(.*)/))) { const lv = m[1].length + 1; out.push(`<h${lv}>${inline(m[2])}</h${lv}>`); i++; continue; }
    if (/^---+\s*$/.test(l)) { out.push('<hr>'); i++; continue; }
    if (/^>/.test(l)) {
      const buf = [];
      while (i < lines.length && /^>/.test(lines[i])) { buf.push(lines[i].replace(/^>\s?/, '')); i++; }
      out.push(`<div class="callout">${md(buf.join('\n'))}</div>`);
      continue;
    }
    if (/^\|/.test(l) && i + 1 < lines.length && /^\|?\s*:?-{2,}/.test(lines[i + 1])) {
      const cells = r => r.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      const head = cells(l); i += 2;
      const rows = [];
      while (i < lines.length && /^\|/.test(lines[i])) { rows.push(cells(lines[i])); i++; }
      out.push('<div class="tablewrap"><table><thead><tr>' + head.map(c => `<th>${inline(c)}</th>`).join('') + '</tr></thead><tbody>' +
        rows.map(r => '<tr>' + r.map(c => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>');
      continue;
    }
    if ((m = l.match(/^(\s*)([-*]|\d+\.)\s+(.*)/))) {
      const items = [];
      while (i < lines.length && (m = lines[i].match(/^(\s*)([-*]|\d+\.)\s+(.*)/))) {
        items.push({ indent: m[1].length, ordered: /\d/.test(m[2]), text: m[3] });
        i++;
        // continuation lines (indented, not a new item)
        while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !/^\s*([-*]|\d+\.)\s+/.test(lines[i])) { items[items.length - 1].text += ' ' + lines[i].trim(); i++; }
      }
      out.push(renderList(items));
      continue;
    }
    const buf = [];
    while (i < lines.length && lines[i].trim() && !(isBlockStart(lines[i]) && buf.length)) { buf.push(lines[i]); i++; }
    out.push(`<p>${inline(buf.join(' '))}</p>`);
  }
  return out.join('\n');
}

const read = f => fs.readFileSync(f, 'utf8').replace(/\r/g, '');
// markdown sources may use \uXXXX escapes for symbols; decode them
const readMd = f => read(f).replace(/\\u([0-9a-fA-F]{4})/g, (m, h) => String.fromCharCode(parseInt(h, 16)));
const write = (f, v) => fs.writeFileSync(f, v);
const dump = (name, text) => { if (!DUMP) return; fs.mkdirSync(path.dirname(path.join(DUMP, name)), { recursive: true }); write(path.join(DUMP, name), text); };

// ---------- theory ----------
function parseTheory() {
  const dir = path.join(C, 'theory');
  const all = [];
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort()) {
    const mod = parseInt(f.match(/m(\d)/)[1], 10);
    const txt = readMd(path.join(dir, f));
    const parts = txt.split(/^## \[/m).slice(1);
    for (const p of parts) {
      const nl = p.indexOf('\n');
      const mh = p.slice(0, nl).match(/^([^\]]+)\]\s*(.*)$/);
      const body = p.slice(nl + 1);
      const ai = body.search(/^answer:\s*$/m);
      if (ai < 0) throw new Error('no answer: in ' + mh[1]);
      const meta = body.slice(0, ai).split('\n');
      const ans = body.slice(ai).replace(/^answer:\s*\n/, '');
      const q = { id: mh[1], mod, q: mh[2], marks: 10, seen: '', diagram: '', pts: [] };
      let inPts = false;
      for (const ml of meta) {
        let m;
        if (/^points:\s*$/.test(ml)) { inPts = true; continue; }
        if (inPts && (m = ml.match(/^-\s+(.*)/))) { q.pts.push(m[1].trim()); continue; }
        if ((m = ml.match(/^(\w+):\s*(.*)$/))) { inPts = false; if (m[1] === 'marks') q.marks = +m[2]; else q[m[1]] = m[2].trim(); }
      }
      q.html = md(ans);
      all.push(q);
    }
  }
  return all;
}

// ---------- patterns ----------
function sections(txt) {
  const res = { _head: '' };
  const parts = txt.split(/^# (\w+)\s*$/m);
  res._head = parts[0];
  for (let i = 1; i < parts.length; i += 2) res[parts[i].toLowerCase()] = parts[i + 1];
  return res;
}
function headMeta(h) {
  const o = {};
  for (const l of h.split('\n')) { const m = l.match(/^(\w+):\s*(.*)$/); if (m) o[m[1]] = m[2].trim(); }
  return o;
}
function firstCode(s) { const m = s.match(/```\w*\n([\s\S]*?)```/); return m ? m[1].replace(/\n$/, '') : ''; }

function parsePatterns() {
  const dir = path.join(C, 'patterns');
  return fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort().map(f => {
    const id = f.replace(/\.md$/, '');
    const s = sections(readMd(path.join(dir, f)));
    const meta = headMeta(s._head);
    const code = firstCode(s.code || '');
    dump(`patterns/${id}.dart`, code + '\n');
    return {
      id, title: meta.title, mod: +(meta.module || 3), exam: meta.exam || '', parsons: /^(yes|true)/i.test(meta.parsons || ''),
      whenHtml: md(s.when || ''), code, explainHtml: md(s.explain || '')
    };
  });
}

// ---------- labs ----------
function parseLabs() {
  const dir = path.join(C, 'labs');
  return fs.readdirSync(dir).filter(d => fs.statSync(path.join(dir, d)).isDirectory()).sort().map(id => {
    const s = sections(readMd(path.join(dir, id, 'lab.md')));
    const meta = headMeta(s._head);
    const solution = read(path.join(dir, id, 'solution.dart')).replace(/\n+$/, '');
    const skeleton = read(path.join(dir, id, 'skeleton.dart')).replace(/\n+$/, '');
    dump(`labs/${id}_solution.dart`, solution + '\n');
    dump(`labs/${id}_skeleton.dart`, skeleton + '\n');
    const list = t => (t || '').split('\n').map(l => l.match(/^-\s+(.*)/)).filter(Boolean).map(m => m[1].trim());
    const steps = {};
    (s.walkthrough || '').split(/^## STEP (\d+)\s*$/m).forEach((x, i, a) => { if (i % 2 === 1) steps[a[i]] = md(a[i + 1]); });
    return {
      id, title: meta.title, kind: meta.kind || 'app', source: meta.source || '', minutes: +(meta.minutes || 40), order: +(meta.order || 0),
      briefHtml: md(s.brief || ''), reqs: list(s.requirements), blanks: list(s.blanks), steps, solution, skeleton
    };
  }).sort((a, b) => a.order - b.order);
}

// ---------- programs (plain Dart console programs) ----------
function parsePrograms() {
  const dir = path.join(C, 'programs');
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort((a, b) => parseInt(a, 10) - parseInt(b, 10)).map(f => {
    const id = f.replace(/\.md$/, '').replace(/^\d+-/, '');
    const s = sections(readMd(path.join(dir, f)));
    const meta = headMeta(s._head);
    const code = firstCode(s.code || '');
    dump(`programs/${meta.file || id + '.dart'}`, code + '\n');
    return {
      id, title: meta.title, file: meta.file || id + '.dart', topics: meta.topics || '',
      questionHtml: md(s.question || ''), code, output: firstCode(s.output || ''), explainHtml: md(s.explain || '')
    };
  });
}

// ---------- cheats ----------
function parseCheats() {
  const dir = path.join(C, 'cheats');
  return fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort().map(f => {
    const txt = readMd(path.join(dir, f));
    const m = txt.match(/^title:\s*(.*)\n/);
    return { id: f.replace(/\.md$/, ''), title: m ? m[1] : f, html: md(txt.replace(/^title:.*\n/, '')) };
  });
}

fs.mkdirSync(path.join(ROOT, 'data'), { recursive: true });
const theory = parseTheory();
const patterns = parsePatterns();
const labs = parseLabs();
const cheats = parseCheats();
const programs = parsePrograms();
write(path.join(ROOT, 'data', 'programs.js'), 'window.PROGRAMS=' + JSON.stringify(programs) + ';');
write(path.join(ROOT, 'data', 'theory.js'), 'window.THEORY=' + JSON.stringify(theory) + ';');
write(path.join(ROOT, 'data', 'patterns.js'), 'window.PATTERNS=' + JSON.stringify(patterns) + ';');
write(path.join(ROOT, 'data', 'labs.js'), 'window.LABS=' + JSON.stringify(labs) + ';');
write(path.join(ROOT, 'data', 'cheats.js'), 'window.CHEATS=' + JSON.stringify(cheats) + ';');
console.log(`built: ${theory.length} theory Qs, ${patterns.length} patterns, ${labs.length} labs, ${cheats.length} cheat sheets, ${programs.length} Dart programs`);
