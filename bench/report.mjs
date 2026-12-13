// Turns a benchmark result into a page, a chart and a folder of sample outputs.
// Usage: node bench/report.mjs [bench/results/file.json] [--out examples]
// Writes index.html, benchmark.svg, summary.md, results.json and files/ into the output folder.
// With Edge, Chrome or Chromium on the machine it also writes benchmark.png, and runs/ keeps the answer and tool calls of every run.

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, relative, sep } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { MODES, summarize, tasks, unzip } from './run.mjs';

const NL = String.fromCharCode(10);
const Q = String.fromCharCode(34);
const A = String.fromCharCode(39);
const HERE = dirname(fileURLToPath(import.meta.url));
const arg = (name, fallback) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : fallback; };
const latest = () => {
  const dir = join(HERE, 'results');
  const all = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.json')).sort() : [];
  if (!all.length) { console.error('No result file yet. Run node bench/run.mjs first.'); process.exit(1); }
  return join(dir, all[all.length - 1]);
};
const FILE = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : latest();
const OUT = arg('--out', join(HERE, '..', 'examples'));
const data = JSON.parse(readFileSync(FILE, 'utf8'));
const KEPT = join(dirname(FILE), data.kept || '');

const modes = MODES.filter((m) => data.rows.some((r) => r.mode === m));
const main = modes.includes('skills') ? 'skills' : modes[modes.length - 1];
const NAME = { base: 'Without skills', skills: modes.includes('nopanel') ? 'Skills, panel on' : modes.length > 2 ? 'Entry skill, as shipped' : 'With skills', nopanel: 'Skills, panel off', superpowers: 'obra/superpowers', flat: 'One skill per card', roles: 'One skill per role' };
const COLOR = { base: '#b0b8c1', skills: '#3182f6', flat: '#f47230', roles: '#00b894', nopanel: '#f2a600', superpowers: '#ee7fac' };
const AREAS = [['code', 'Code'], ['documents', 'Documents'], ['writing', 'Writing'], ['data', 'Data'], ['marketing', 'Marketing']].filter(([id]) => data.rows.some((r) => r.area === id));
const TITLE = { bugfix: 'Fix a bug from a customer report', feature: 'Build a small feature from a spec', spec: 'Build a function with edge cases from a spec', review: 'Review a diff before merge', email: 'Write a status email', analysis: 'Answer a question from a CSV', seo: 'Audit a page for SEO', excel: 'Build a budget workbook', pivot: 'Build a pivot table and chart in Excel', slides: 'Make a deck for a meeting', word: 'Write a proposal document', review8: 'Review a diff with eight planted defects', cachebug: 'Fix a cache bug with a second cause', aicoach: 'Fix an AI note that never shows', savequeue: 'Fix saves that one refused answer blocks', shortcuts: 'Fix answer keys for Korean input', tokens: 'Fix cards whose theme tokens are missing' };
const SHORT = { aicoach: 'AI coach note', savequeue: 'Save queue', shortcuts: 'Answer keys', tokens: 'Theme tokens', review8: 'Review, 8 defects', cachebug: 'Cache bug' };
const shown = tasks.filter((t) => data.rows.some((r) => r.task === t.id));
const sum = summarize(data.rows);
const of = (mode) => sum.find((s) => s.mode === mode);
const leak = [...new Set(data.rows.filter((r) => r.mode === 'base').flatMap((r) => r.available || []))];
const failed = data.rows.filter((r) => r.failed).length;
const others = [...new Set(data.rows.flatMap((r) => r.others || []))].sort();

const esc = (s) => String(s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split(A).join('&#39;');
const mean = (rows, key) => (rows.length ? rows.reduce((n, r) => n + r[key], 0) / rows.length : 0);
const sign = (n) => (n > 0 ? '+' : '') + n;
const compact = (n) => (n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e4 ? Math.round(n / 1e3) + 'K' : n >= 1e3 ? (n / 1e3).toFixed(1) + 'K' : String(Math.round(n)));
const time = (s) => (s >= 90 ? (s / 60).toFixed(1) + ' min' : Math.round(s) + ' s');
const points = (a, b) => sign(Math.round(a) - Math.round(b)) + ' pts';
const percent = (a, b) => (b ? sign(Math.round((100 * (a - b)) / b)) + '%' : '');
const METRICS = [
  { label: 'Checks passed', get: (s) => s.score, show: (v) => Math.round(v) + '%', up: true, delta: points },
  { label: 'Cost per task', get: (s) => s.cost, show: (v) => '$' + v.toFixed(2), up: false, delta: percent },
  { label: 'Time per task', get: (s) => s.seconds, show: time, up: false, delta: percent },
  { label: 'Tokens per task', get: (s) => s.input + s.output, show: compact, up: false, delta: percent },
  { label: 'Subagents per task', get: (s) => s.agents || 0, show: (v) => (Math.round(v * 10) / 10).toString(), up: false, delta: (a, b) => sign(Math.round((a - b) * 10) / 10) },
].filter((k) => modes.some((m) => k.get(of(m)) > 0));
const unfinished = data.rows.filter((r) => r.failed).length;
const note = [shown.length + ' tasks', shown.reduce((n, t) => n + t.checks.length, 0) + ' checks', data.runsPerTask + (data.runsPerTask === 1 ? ' run' : ' runs') + ' per setup'].join(', ') + '. ' + [(data.models || []).join(', '), data.cli ? 'Claude Code ' + data.cli.split(' ')[0] : ''].filter(Boolean).join(', ') + '.' + (unfinished ? ' ' + unfinished + (unfinished === 1 ? ' run' : ' runs') + ' that did not finish are left out.' : '') + (data.regraded ? ' Graded again on ' + data.regraded.at.slice(0, 10) + ', see summary.md.' : '');

// One chart for the readme and the page. Tiles for the headline numbers, bars for each area.
const chart = () => {
  const W = 1040, P = 28, FONT = 'system-ui, -apple-system, Segoe UI, sans-serif';
  const text = (x, y, t, size, fill, weight, anchor) => `<text x='${x}' y='${y}' font-size='${size}' fill='${fill}'${weight ? ` font-weight='${weight}'` : ''}${anchor ? ` text-anchor='${anchor}'` : ''}>${esc(t)}</text>`;
  const others = modes.filter((m) => m !== main);
  const gap = 12, tw = (W - 2 * P - gap * (METRICS.length - 1)) / METRICS.length, th = 96 + 22 * others.length;
  const s = [];
  METRICS.forEach((k, i) => {
    const x = P + i * (tw + gap), v = k.get(of(main)), b = modes.includes('base') && main !== 'base' ? k.get(of('base')) : null;
    s.push(`<rect x='${x}' y='${P}' width='${tw}' height='${th}' rx='16' fill='#f2f4f6'/>`);
    s.push(text(x + 20, P + 30, k.label, 14, '#6b7684'));
    s.push(`<circle cx='${x + 25}' cy='${P + 60}' r='5' fill='${COLOR[main]}'/>`);
    s.push(text(x + 38, P + 72, k.show(v), 32, '#191f28', 700));
    if (b !== null && v !== b) s.push(text(x + tw - 20, P + 30, k.delta(v, b), 14, v > b === k.up ? '#006c10' : '#c5222f', 600, 'end'));
    others.forEach((m, j) => {
      s.push(`<circle cx='${x + 25}' cy='${P + 96 + 22 * j}' r='4' fill='${COLOR[m]}'/>`);
      s.push(text(x + 38, P + 101 + 22 * j, NAME[m] + ' ' + k.show(k.get(of(m))), 13, '#4e5968'));
    });
  });
  const GROUPS = AREAS.length > 1 ? AREAS.map(([id, label]) => [label, (r) => r.area === id]) : shown.map((t) => [SHORT[t.id] || t.id, (r) => r.task === t.id]);
  const scoreOf = (m, keep) => { const rs = data.rows.filter((r) => r.mode === m && !r.failed && keep(r)); const all = rs.reduce((n, r) => n + r.total, 0); return all ? Math.round((1000 * rs.reduce((n, r) => n + r.passed, 0)) / all) / 10 : 0; };
  const top = P + th + 46, x0 = 150, x1 = W - P - 64, bh = 12, bg = 3, rh = modes.length * bh + (modes.length - 1) * bg, rg = 22;
  s.push(text(P, top, AREAS.length > 1 ? 'Checks passed by area' : 'Checks passed by task', 16, '#191f28', 700));
  let lx = W - P;
  for (const m of [...modes].reverse()) {
    lx -= NAME[m].length * 7.1;
    s.push(text(lx, top, NAME[m], 13, '#4e5968'));
    s.push(`<rect x='${lx - 18}' y='${top - 10}' width='12' height='12' rx='3' fill='${COLOR[m]}'/>`);
    lx -= 40;
  }
  const y0 = top + 26, y1 = y0 + GROUPS.length * (rh + rg) - rg;
  for (const t of [0, 25, 50, 75, 100]) {
    const x = x0 + ((x1 - x0) * t) / 100;
    s.push(`<line x1='${x}' y1='${y0 - 8}' x2='${x}' y2='${y1 + 8}' stroke='${t ? '#e5e8eb' : '#c9cdd2'}' stroke-width='1'/>`);
    s.push(text(x, y1 + 28, t + '%', 12, '#8b95a1', 0, 'middle'));
  }
  GROUPS.forEach(([label, keep], i) => {
    const y = y0 + i * (rh + rg);
    s.push(text(P, y + rh / 2 + 5, label, 14, '#333d4b', 600));
    modes.forEach((m, j) => {
      const v = scoreOf(m, keep), w = ((x1 - x0) * v) / 100, by = y + j * (bh + bg), r = Math.min(4, w);
      if (w > 0) s.push(`<path d='M${x0} ${by}h${w - r}a${r} ${r} 0 0 1 ${r} ${r}v${bh - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${r - w}z' fill='${COLOR[m]}'/>`);
      s.push(text(x0 + w + 8, by + bh - 1.5, v + '%', 12, '#333d4b', m === main ? 700 : 0));
      s.push(`<rect x='${x0}' y='${by - 1}' width='${x1 - x0 + 56}' height='${bh + 2}' fill='transparent' tabindex='0' data-tip='${esc(label + ', ' + NAME[m] + ': ' + v + '% of checks passed')}'/>`);
    });
  });
  // About 150 characters fit one line at this size, so a long note wraps at a sentence.
  const notes = [];
  for (const part of note.split(/(?<=[.]) /)) { if (notes.length && (notes[notes.length - 1] + ' ' + part).length <= 150) notes[notes.length - 1] += ' ' + part; else notes.push(part); }
  const H = y1 + 28 + 32 + 18 * notes.length;
  notes.forEach((n, i) => s.push(text(P, H - 22 - 18 * (notes.length - 1 - i), n, 12, '#8b95a1')));
  return `<svg class='chart' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${W} ${H}' width='${W}' height='${H}' font-family='${FONT}' role='img' aria-label='Benchmark of the same tasks with and without the skill set'>` + NL + `<rect x='0.5' y='0.5' width='${W - 1}' height='${H - 1}' rx='20' fill='#ffffff' stroke='#e5e8eb'/>` + NL + s.join(NL) + NL + '</svg>' + NL;
};

// Previews. Office files are zip archives of XML, so the text can be shown without opening them.
const TEXT = ['.js', '.mjs', '.ts', '.py', '.md', '.txt', '.csv', '.html', '.json', '.diff', '.css', '.yml'];
const un = (s) => s.split('&lt;').join('<').split('&gt;').join('>').split('&quot;').join(Q).split('&apos;').join(A).split('&amp;').join('&');
const all = (s, pattern) => [...s.matchAll(new RegExp(pattern, 'gs'))];
const inner = (s, tag) => all(s, '<' + tag + '(?: [^>/]*)?>(.*?)</' + tag + '>').map((m) => un(m[1])).join('');
const attr = (s, name) => (s.match(new RegExp('(?:^| )' + name + '=' + Q + '([^' + Q + ']*)' + Q)) || [])[1] || '';
const clip = (text, n) => { const l = text.trimEnd().split(NL); return l.length > n ? `<pre>${esc(l.slice(0, n).join(NL))}</pre><details><summary>${l.length - n} more lines</summary><pre>${esc(l.slice(n).join(NL))}</pre></details>` : `<pre>${esc(l.join(NL))}</pre>`; };

const sheet = (file) => {
  const parts = unzip(file);
  const strings = all(parts.get('xl/sharedStrings.xml') || '', '<si>(.*?)</si>').map((m) => inner(m[1], 't'));
  const first = [...parts.keys()].filter((n) => n.startsWith('xl/worksheets/sheet')).sort()[0];
  const grid = all(parts.get(first) || '', '<row(?: [^>/]*)?>(.*?)</row>').slice(0, 40).map((row) => {
    const cells = [];
    for (const c of all(row[1], '<c ([^>/]*?)(?:/>|>(.*?)</c>)')) {
      const col = [...attr(c[1], 'r')].filter((ch) => ch >= 'A' && ch <= 'Z').reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0) - 1;
      const kind = attr(c[1], 't'), body = c[2] || '', raw = inner(body, 'v');
      const number = kind === '' || kind === 'n' ? Number(raw) : NaN;
      if (col >= 0 && col < 12) cells[col] = { formula: inner(body, 'f'), value: kind === 's' ? strings[Number(raw)] || '' : kind === 'inlineStr' ? inner(body, 't') : raw && !Number.isNaN(number) ? String(Math.round(number * 1e6) / 1e6) : raw };
    }
    return cells;
  });
  const width = Math.max(0, ...grid.map((r) => r.length));
  const cell = (c, tag) => (c && c.formula ? `<${tag} class='fx' title='${esc('=' + c.formula)}'>${esc(c.value || '=' + c.formula)}</${tag}>` : `<${tag}>${esc(c ? c.value : '')}</${tag}>`);
  return `<div class='scroll'><table class='sheet'>${grid.map((r, i) => '<tr>' + Array.from({ length: width }, (_, k) => cell(r[k], i ? 'td' : 'th')).join('') + '</tr>').join('')}</table></div><p class='hint'>${grid.some((r) => r.some((c) => c && c.formula)) ? 'Blue cells are formulas.' : 'No formulas in this sheet.'}</p>`;
};

const deck = (file) => {
  const parts = unzip(file);
  const num = (n) => Number(n.slice(n.lastIndexOf('slide') + 5, -4));
  const names = [...parts.keys()].filter((n) => n.startsWith('ppt/slides/slide') && n.endsWith('.xml')).sort((a, b) => num(a) - num(b));
  const notes = [...parts.keys()].filter((n) => n.startsWith('ppt/notesSlides/') && n.endsWith('.xml')).length;
  const slides = names.map((n) => {
    const shapes = parts.get(n).split(new RegExp('<p:sp[ >]')).slice(1).map((sp) => ({ title: sp.includes('type=' + Q + 'title' + Q) || sp.includes('type=' + Q + 'ctrTitle' + Q), paras: all(sp, '<a:p>(.*?)</a:p>').map((m) => inner(m[1], 'a:t')).filter(Boolean) }));
    const head = shapes.find((x) => x.title && x.paras.length);
    const rest = shapes.filter((x) => x !== head).flatMap((x) => x.paras);
    return head ? { title: head.paras.join(' '), body: rest } : { title: rest[0] || '', body: rest.slice(1) };
  });
  return `<div class='slides'>${slides.map((sl, i) => `<div class='slide'><span>${i + 1}</span><b>${esc(sl.title)}</b><ul>${sl.body.slice(0, 7).map((p) => `<li>${esc(p)}</li>`).join('')}</ul></div>`).join('')}</div><p class='hint'>Text of each slide. Speaker notes on ${notes} of ${slides.length} slides.</p>`;
};

const doc = (file) => {
  const xml = unzip(file).get('word/document.xml') || '';
  const out = [];
  for (const m of all(xml, '<w:tbl>(.*?)</w:tbl>|<w:p(?: [^>/]*)?>(.*?)</w:p>').slice(0, 80)) {
    if (m[1] !== undefined) {
      out.push(`<table class='sheet'>${all(m[1], '<w:tr(?: [^>/]*)?>(.*?)</w:tr>').map((row, i) => '<tr>' + all(row[1], '<w:tc>(.*?)</w:tc>').map((c) => `<${i ? 'td' : 'th'}>${esc(inner(c[1], 'w:t'))}</${i ? 'td' : 'th'}>`).join('') + '</tr>').join('')}</table>`);
      continue;
    }
    const style = attr((m[2].match(new RegExp('<w:pStyle [^>]*>')) || [''])[0].slice(10, -2), 'w:val'), t = inner(m[2], 'w:t');
    if (!t) continue;
    if (style.startsWith('Title')) out.push(`<h3>${esc(t)}</h3>`);
    else if (style.startsWith('Heading')) out.push(`<h4>${esc(t)}</h4>`);
    else if (style.startsWith('List') || m[2].includes('<w:numPr>')) out.push(`<p class='li'>${esc(t)}</p>`);
    else out.push(`<p>${esc(t)}</p>`);
  }
  return `<div class='doc'>${out.join('')}</div>`;
};

const preview = (f) => {
  const ext = extname(f.name).toLowerCase();
  try {
    if (ext === '.xlsx') return sheet(f.path);
    if (ext === '.pptx') return deck(f.path);
    if (ext === '.docx') return doc(f.path);
    if (TEXT.includes(ext)) return clip(readFileSync(f.path, 'utf8'), 40);
  } catch { return `<p class='hint'>No preview for this file.</p>`; }
  return `<p class='hint'>No preview for this file type.</p>`;
};

// The sample of a task is the first run of each setup, never a picked one.
const walk = (dir) => (existsSync(dir) ? readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)])) : []);
const sample = (task, mode) => {
  const row = data.rows.find((r) => r.task === task.id && r.mode === mode && (r.run || 1) === 1);
  if (!row) return null;
  const from = join(KEPT, task.id, mode + '-1');
  const files = walk(join(from, 'files')).map((path) => ({ path, name: relative(join(from, 'files'), path).split(sep).join('/') })).filter((f) => statSync(f.path).size < 2e6 && (task.files[f.name] === undefined || readFileSync(f.path, 'utf8') !== task.files[f.name])).slice(0, 8);
  return { row, files, answer: existsSync(join(from, 'answer.md')) ? readFileSync(join(from, 'answer.md'), 'utf8').trim() : '' };
};
const cell = (task, mode) => {
  const x = data.rows.filter((r) => r.task === task.id && r.mode === mode && !r.failed);
  const p = mean(x, 'passed');
  return x.length ? { passed: Number.isInteger(p) ? String(p) : p.toFixed(1), total: x[0].total, seconds: mean(x, 'seconds'), applied: [...new Set(x.flatMap((r) => r.applied || []))].filter((n) => n !== 'dispatch') } : null;
};

const dot = (m) => `<i class='dot' style='background:${COLOR[m]}'></i>`;
const chips = (list) => list.map((n) => `<span class='chip'>${esc(n)}</span>`).join(' ');
const column = (task, mode) => {
  const s = sample(task, mode);
  if (!s) return `<div class='col'><p class='mode'>${dot(mode)}${esc(NAME[mode])}</p><p class='hint'>No run.</p></div>`;
  const used = (s.row.applied || []).filter((n) => n !== 'dispatch');
  mkdirSync(join(OUT, 'files', task.id, mode), { recursive: true });
  for (const f of s.files) { mkdirSync(dirname(join(OUT, 'files', task.id, mode, f.name)), { recursive: true }); cpSync(f.path, join(OUT, 'files', task.id, mode, f.name)); }
  writeFileSync(join(OUT, 'files', task.id, mode, 'answer.md'), s.answer + NL);
  return `<div class='col'>
<p class='mode'>${dot(mode)}${esc(NAME[mode])}<b>${s.row.passed} / ${s.row.total}</b></p>
${mode === 'base' ? '' : `<p class='used'>${used.length ? 'Skills applied ' + chips(used) : 'No skill was applied in this run'}</p>`}
<ul class='checks'>${s.row.checks.map(([label, ok]) => `<li class='${ok ? 'ok' : 'no'}'><i>${ok ? '&#10003;' : '&#10007;'}</i>${esc(label)}</li>`).join('')}</ul>
<h4>What the agent said</h4>
${s.answer ? clip(s.answer, 24) : `<p class='hint'>Nothing.</p>`}
${s.files.map((f) => `<h4><a href='files/${task.id}/${mode}/${esc(f.name)}'>${esc(f.name)}</a></h4>${preview(f)}`).join(NL)}
</div>`;
};

const CSS = `
*{box-sizing:border-box}
body{margin:0;background:#f2f4f6;color:#191f28;font:16px/1.6 system-ui,-apple-system,Segoe UI,sans-serif;-webkit-font-smoothing:antialiased}
main{max-width:1096px;margin:0 auto;padding:56px 20px 96px}
.eyebrow{margin:0;color:#3182f6;font-weight:700;font-size:15px}
h1{margin:6px 0 10px;font-size:30px;line-height:1.3;letter-spacing:-0.01em}
h2{margin:0 0 16px;font-size:21px}
h3{margin:0 0 4px;font-size:19px}
h4{margin:20px 0 8px;font-size:14px;color:#4e5968}
a{color:#1b64da;text-decoration:none}
a:hover{text-decoration:underline}
.lead{margin:0;color:#4e5968;max-width:720px}
.meta{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 0;padding:0}
.meta span,.chip{display:inline-block;background:#fff;color:#4e5968;border-radius:999px;padding:5px 12px;font-size:13px}
.chip{background:#e8f3ff;color:#1b64da;border-radius:8px;padding:2px 8px;font-size:12px;font-weight:600}
.card{background:#fff;border-radius:24px;padding:28px;margin-top:16px}
.chart{display:block;width:100%;height:auto}
.plain{padding:8px}
.band{margin:48px 4px 0}
.band+p{margin:4px 4px 0;color:#6b7684;font-size:15px}
.warn{background:#fff3e0;color:#8a5300;border-radius:16px;padding:14px 18px;margin-top:16px;font-size:15px}
table{border-collapse:collapse;width:100%}
.list th{text-align:left;font-size:13px;font-weight:600;color:#8b95a1;padding:8px}
.list td{padding:13px 8px;border-top:1px solid #f2f4f6;font-size:15px;font-variant-numeric:tabular-nums;vertical-align:top}
.list td small{color:#8b95a1}
.area{color:#6b7684;font-size:14px;margin:0 0 16px}
.request{background:#f2f4f6;border-radius:14px;padding:14px 18px;margin:0;font-size:16px;font-weight:600}
.request small{display:block;color:#8b95a1;font-weight:600;font-size:12px;margin-bottom:2px}
details{margin-top:8px}
summary{cursor:pointer;color:#6b7684;font-size:13px}
.cols{display:grid;grid-template-columns:repeat(${modes.length > 2 ? 2 : modes.length},minmax(0,1fr));gap:16px;margin-top:18px}
.col{background:#f9fafb;border-radius:18px;padding:20px;min-width:0}
.mode{display:flex;align-items:center;gap:8px;margin:0 0 4px;font-weight:700}
.mode b{margin-left:auto;font-size:18px;font-variant-numeric:tabular-nums}
.dot{width:10px;height:10px;border-radius:50%;flex:none}
.used{margin:0 0 6px;font-size:13px;color:#6b7684}
.checks{list-style:none;margin:10px 0 0;padding:0;font-size:14px}
.checks li{display:flex;gap:8px;padding:3px 0;color:#333d4b}
.checks i{font-style:normal;font-weight:700;width:14px;flex:none}
.checks .ok i{color:#008a17}
.checks .no i{color:#d22030}
.checks .no{color:#8b95a1}
pre{margin:0;background:#fff;border:1px solid #e5e8eb;border-radius:12px;padding:14px;font:12.5px/1.65 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;white-space:pre-wrap;word-break:break-word}
.hint{margin:6px 0 0;color:#8b95a1;font-size:12.5px}
.scroll{overflow-x:auto;border:1px solid #e5e8eb;border-radius:12px;background:#fff}
.sheet{font-size:12.5px;font-variant-numeric:tabular-nums}
.sheet th,.sheet td{border:1px solid #eef0f2;padding:6px 10px;text-align:left;white-space:nowrap}
.sheet th{background:#f2f4f6;font-weight:600}
.sheet .fx{color:#1b64da;font-weight:600}
.slides{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.slide{position:relative;aspect-ratio:16/9;background:#fff;border:1px solid #e5e8eb;border-radius:10px;padding:12px 14px;overflow:hidden}
.slide span{position:absolute;right:10px;bottom:6px;color:#b0b8c1;font-size:10px}
.slide b{display:block;font-size:12.5px;line-height:1.35}
.slide ul{margin:6px 0 0;padding-left:14px;color:#4e5968;font-size:10.5px;line-height:1.45}
.doc{background:#fff;border:1px solid #e5e8eb;border-radius:12px;padding:18px 20px;font-size:13.5px}
.doc h3{font-size:17px}
.doc h4{margin:14px 0 4px;color:#191f28;font-size:14.5px}
.doc p{margin:4px 0}
.doc .li{padding-left:14px;position:relative}
.doc .li:before{content:'';position:absolute;left:2px;top:9px;width:4px;height:4px;border-radius:50%;background:#8b95a1}
.doc table{margin:8px 0;width:auto}
.notes{color:#6b7684;font-size:14px;margin:32px 4px 0;padding-left:18px}
.tip{position:absolute;z-index:10;pointer-events:none;background:#191f28;color:#fff;border-radius:8px;padding:7px 10px;font-size:13px;max-width:280px}
[data-tip]{outline:none}
[data-tip]:hover,[data-tip]:focus{fill:rgba(49,130,246,0.08)}
@media (max-width:820px){.cols{grid-template-columns:1fr}.card{padding:20px;border-radius:20px}h1{font-size:25px}}
`;

const SCRIPT = `
const tip = document.querySelector('.tip');
for (const el of document.querySelectorAll('[data-tip]')) {
  const show = (e) => {
    tip.textContent = el.getAttribute('data-tip');
    tip.hidden = false;
    const r = el.getBoundingClientRect();
    const x = e && e.clientX ? e.clientX + 14 : r.left + 40;
    tip.style.left = Math.max(8, Math.min(window.innerWidth - tip.offsetWidth - 8, x)) + window.scrollX + 'px';
    tip.style.top = r.top + window.scrollY - tip.offsetHeight - 6 + 'px';
  };
  const hide = () => { tip.hidden = true; };
  el.addEventListener('pointermove', show);
  el.addEventListener('focus', show);
  el.addEventListener('pointerleave', hide);
  el.addEventListener('blur', hide);
}
`;

const page = (svg) => `<!doctype html>
<html lang='en'>
<head>
<meta charset='utf-8'>
<meta name='viewport' content='width=device-width, initial-scale=1'>
<title>awesome-agent-skills benchmark</title>
<style>${CSS}</style>
</head>
<body>
<main>
<header>
<p class='eyebrow'>awesome-agent-skills</p>
<h1>The same ${shown.length} tasks, with and without the skill set</h1>
<p class='lead'>Every task went to the agent ${data.runsPerTask} ${data.runsPerTask === 1 ? 'time' : 'times'} per setup, in an empty folder with only the task files. A script scored each result with yes or no checks.</p>
<p class='meta'>${[...(data.models || []), data.cli ? 'Claude Code ' + data.cli.split(' ')[0] : '', data.rows.length + ' runs'].filter(Boolean).map((t) => `<span>${esc(t)}</span>`).join('')}</p>
</header>
${leak.length ? `<p class='warn'>The runs without skills could still see ${esc(leak.join(', '))}, so the two setups were not apart. Do not trust this comparison.</p>` : ''}
${failed ? `<p class='warn'>${failed} of ${data.rows.length} runs ended with an error and are left out of the averages.</p>` : ''}
<section class='card plain'>${svg}</section>
<section class='card'>
<h2>Task by task</h2>
<table class='list'>
<tr><th>Task</th><th>Area</th>${modes.map((m) => `<th>${esc(NAME[m])}</th>`).join('')}<th>Skills applied</th></tr>
${shown.map((t) => `<tr><td><a href='#${t.id}'>${esc(TITLE[t.id] || t.id)}</a></td><td>${esc((AREAS.find(([id]) => id === t.area) || [0, t.area])[1])}</td>${modes.map((m) => { const c = cell(t, m); return c ? `<td>${c.passed} / ${c.total} <small>${time(c.seconds)}</small></td>` : '<td></td>'; }).join('')}<td>${chips([...new Set(modes.filter((m) => m !== 'base').flatMap((m) => (cell(t, m) || { applied: [] }).applied))])}</td></tr>`).join(NL)}
</table>
</section>
<h2 class='band'>Samples</h2>
<p>The first run of each setup, not the best one. Checks, the reply and the files the agent wrote or changed.</p>
${shown.map((t) => `<section class='card' id='${t.id}'>
<h3>${esc(TITLE[t.id] || t.id)}</h3>
<p class='area'>${esc((AREAS.find(([id]) => id === t.area) || [0, t.area])[1])}</p>
<p class='request'><small>Request</small>${esc(t.prompt)}</p>
<details><summary>Files the agent was given (${Object.keys(t.files).length})</summary>${Object.entries(t.files).map(([n, body]) => `<h4>${esc(n)}</h4><pre>${esc(body.trimEnd())}</pre>`).join('')}</details>
<div class='cols'>
${modes.map((m) => column(t, m)).join(NL)}
</div>
</section>`).join(NL)}
<ul class='notes'>
<li>The checks are habits a careful person would agree with, and they overlap with what the skills teach. That favors the runs with skills.</li>
<li>A few tasks and a few runs each is a small sample. Look at the size of a gap, not the decimals.</li>
<li>Office files are shown as text here. Open the file to see the real layout.</li>
${others.length ? `<li>Skills that were already on in every setup: ${esc(others.join(', '))}.</li>` : ''}
</ul>
</main>
<div class='tip' hidden></div>
<script>${SCRIPT}</script>
</body>
</html>
`;

const readme = () => [
  '# Examples',
  '',
  'The same ' + shown.length + ' tasks, run with and without the skill set. ' + note,
  '',
  '![Benchmark](benchmark.svg)',
  '',
  '`index.html` has the same numbers with a preview of every file. `files/` holds what each run wrote.',
  '',
  '| Task | Area | ' + modes.map((m) => NAME[m]).join(' | ') + ' | Skills applied |',
  '| --- | --- | ' + modes.map(() => '---').join(' | ') + ' | --- |',
  ...shown.map((t) => '| [' + (TITLE[t.id] || t.id) + '](files/' + t.id + ') | ' + (AREAS.find(([id]) => id === t.area) || [0, t.area])[1] + ' | ' + modes.map((m) => { const c = cell(t, m); return c ? c.passed + ' / ' + c.total : ''; }).join(' | ') + ' | ' + [...new Set(modes.filter((m) => m !== 'base').flatMap((m) => (cell(t, m) || { applied: [] }).applied))].join(', ') + ' |'),
  '',
  'The checks overlap with what the skills teach, which favors the runs with skills. The files are from the first run of each setup.',
  '',
].join(NL);

rmSync(join(OUT, 'files'), { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const svg = chart();
writeFileSync(join(OUT, 'index.html'), page(svg));
writeFileSync(join(OUT, 'benchmark.svg'), svg);
writeFileSync(join(OUT, 'summary.md'), readme());
writeFileSync(join(OUT, 'results.json'), JSON.stringify({ ...data, kept: undefined }, null, 2) + NL);
// Every run's final answer and tool calls, so a reader can check any number on the chart against what the agent did.
rmSync(join(OUT, 'runs'), { recursive: true, force: true });
for (const r of data.rows) {
  const from = join(KEPT, r.task, r.mode + '-' + (r.run || 1)), to = join(OUT, 'runs', r.task, r.mode + '-' + (r.run || 1));
  mkdirSync(to, { recursive: true });
  for (const f of ['answer.md', 'trace.txt']) if (existsSync(join(from, f))) cpSync(join(from, f), join(to, f));
  writeFileSync(join(to, 'checks.txt'), (r.checks || []).map(([label, ok]) => (ok ? 'pass  ' : 'FAIL  ') + label).join(NL) + NL);
}
// A picture of the chart for places that do not show SVG. Any Chromium browser can take it.
const browser = [process.env.CHROME_BIN, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find((b) => b && existsSync(b));
const height = Number((svg.match(/height='([0-9.]+)'/) || [])[1]) || 600;
if (browser) spawnSync(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2', '--window-size=1040,' + Math.ceil(height), '--screenshot=' + join(OUT, 'benchmark.png'), pathToFileURL(join(OUT, 'benchmark.svg')).href], { stdio: 'ignore', timeout: 60000 });
console.log('Wrote ' + join(OUT, 'index.html') + NL + 'Wrote ' + join(OUT, 'benchmark.svg') + (existsSync(join(OUT, 'benchmark.png')) ? NL + 'Wrote ' + join(OUT, 'benchmark.png') : ''));
