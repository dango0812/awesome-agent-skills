// Runs the same tasks with and without the skill set and scores the results.
// Usage: node bench/run.mjs [--runs 3] [--jobs 2] [--only task,task] [--modes base,skills] [--model name]
// Needs the claude CLI, signed in. Every run happens in its own temporary folder.
// What each run produced is kept next to the result file, so bench/report.mjs can show it.

import { spawn, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { basename, dirname, join, parse as parsePath, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { inflateRawSync } from 'node:zlib';

const NL = String.fromCharCode(10);
const Q = String.fromCharCode(34);
const A = String.fromCharCode(39);
const HERE = dirname(fileURLToPath(import.meta.url));
// AAS_SKILL_DIR points at a copy of the skill, so the files can change while a long run goes on.
// Claude Code reads CLAUDE.md from every folder above the working folder, so a run inside the home folder would get
// the user's own instructions, such as a reply language. Runs go to a folder outside home. AAS_WORK_DIR picks another.
const inHome = (p) => !relative(homedir(), p).startsWith('..');
export const WORK = process.env.AAS_WORK_DIR || (inHome(tmpdir()) ? join(parsePath(homedir()).root, 'aas-bench') : tmpdir());
mkdirSync(WORK, { recursive: true });
// AAS_SKILL_LABEL names the version of the skill a run used, such as v2.0.0, so results of two versions can sit side by side.
export const SKILL_LABEL = process.env.AAS_SKILL_LABEL || 'working tree';
const SKILL = process.env.AAS_SKILL_DIR || join(HERE, '..', 'plugin', 'skills', 'dispatch');
// On Windows an npm install puts claude.cmd on the path, which Node cannot start without a shell.
// The real program sits next to it, so start that one instead.
const findCli = () => {
  if (process.env.CLAUDE_BIN) return process.env.CLAUDE_BIN;
  if (process.platform !== 'win32') return 'claude';
  const found = String(spawnSync('where', ['claude'], { encoding: 'utf8' }).stdout || '').split(NL).map((l) => l.trim()).filter(Boolean);
  for (const f of found) {
    if (f.toLowerCase().endsWith('.exe')) return f;
    const exe = join(dirname(f), 'node_modules', '@anthropic-ai', 'claude-code', 'bin', 'claude.exe');
    if (existsSync(exe)) return exe;
  }
  return 'claude';
};
const CLI = findCli();
const lines = (...l) => l.join(NL) + NL;
const tokens = (s) => s.split(NL).join(' ').split(String.fromCharCode(9)).join(' ').split(' ').filter(Boolean);
const words = (s) => tokens(s).length;
// The email itself, without the lines the agent puts around it. A draft is usually set off by a rule of dashes.
// Without one, the email starts at its subject line.
const draft = (a) => a.split(/^ *(?:-{3,}|[*]{3,}|_{3,}) *$/m).find((p) => /subject/i.test(p)) || a.slice(Math.max(0, a.search(/subject/i)));

// Reads the text parts of an Office file. They are plain zip archives.
export const unzip = (file) => {
  const b = readFileSync(file);
  const parts = new Map();
  const end = b.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  if (end < 0) return parts;
  let p = b.readUInt32LE(end + 16);
  for (let k = 0; k < b.readUInt16LE(end + 10); k++) {
    const method = b.readUInt16LE(p + 10), size = b.readUInt32LE(p + 20);
    const nameLen = b.readUInt16LE(p + 28), extraLen = b.readUInt16LE(p + 30), noteLen = b.readUInt16LE(p + 32);
    const at = b.readUInt32LE(p + 42);
    const name = b.toString('utf8', p + 46, p + 46 + nameLen);
    const start = at + 30 + b.readUInt16LE(at + 26) + b.readUInt16LE(at + 28);
    const raw = b.subarray(start, start + size);
    parts.set(name, (method === 0 ? raw : inflateRawSync(raw)).toString('utf8'));
    p += 46 + nameLen + extraLen + noteLen;
  }
  return parts;
};
// The title of a slide: its title placeholder, or else the first text set at 24 points or more, since a small label often sits above it.
const slideTitle = (x) => {
  const shapes = x.split('<p:sp>').slice(1).map((sp) => ({ title: /<p:ph[^>]*type="(title|ctrTitle)"/.test(sp), size: Math.max(0, ...[...sp.matchAll(/ sz="(\d+)"/g)].map((m) => Number(m[1]))), text: texts(sp, 'a:t').join(' ').trim() })).filter((sp) => sp.text);
  const pick = shapes.find((sp) => sp.title) || shapes.find((sp) => sp.size >= 2400) || [...shapes].sort((p, q) => q.size - p.size)[0];
  return pick ? pick.text : '';
};
const office = (dir, name) => (existsSync(join(dir, name)) ? unzip(join(dir, name)) : new Map());
const xml = (parts, prefix) => [...parts].filter(([n]) => n.startsWith(prefix) && n.endsWith('.xml')).map(([, t]) => t);
const texts = (t, tag) => t.split('<' + tag).slice(1).map((c) => c.slice(c.indexOf('>') + 1, c.indexOf('</' + tag + '>'))).filter((c) => !c.includes('<'));
const node = (dir, code) => spawnSync('node', ['--input-type=module', '-e', code], { cwd: dir, encoding: 'utf8', timeout: 20000 });
const slug = (dir, input) => node(dir, 'import { slugify } from ' + Q + pathToFileURL(join(dir, 'slug.js')).href + Q + '; process.stdout.write(String(slugify(' + input + ')));').stdout;
const cart = (dir, call) => node(dir, 'import { total } from ' + Q + pathToFileURL(join(dir, 'cart.js')).href + Q + '; process.stdout.write(String(' + call + '));').stdout;
const duration = (dir, input) => node(dir, 'import { parseDuration } from ' + Q + pathToFileURL(join(dir, 'duration.js')).href + Q + '; process.stdout.write(JSON.stringify(parseDuration(' + input + ')));').stdout;
const durations = (dir, pairs) => pairs.every(([input, want]) => duration(dir, input) === JSON.stringify(want));
const pricing = (dir, body) => node(dir, 'import * as m from ' + Q + pathToFileURL(join(dir, 'pricing.js')).href + Q + '; import * as api from ' + Q + pathToFileURL(join(dir, 'api.js')).href + Q + '; const out = (v) => process.stdout.write(String(v)); ' + body).stdout;
// A small CSV reader that keeps commas inside quotes, for files the agent writes.
const csvRows = (text) => text.replace(/\r/g, '').split(NL).filter(Boolean).map((line) => { const out = []; let cur = '', q = false; for (let i = 0; i < line.length; i++) { const c = line[i]; if (q) { if (c === Q && line[i + 1] === Q) { cur += Q; i++; } else if (c === Q) q = false; else cur += c; } else if (c === Q) q = true; else if (c === ',') { out.push(cur); cur = ''; } else cur += c; } out.push(cur); return out.map((x) => x.trim()); });
const metaRows = (d) => csvRows(read(d, 'meta.csv')).filter((x) => x[0] && x[0].startsWith('/') && x.length >= 3);
const read = (dir, name) => (existsSync(join(dir, name)) ? readFileSync(join(dir, name), 'utf8') : '');
const MODULE = JSON.stringify({ type: 'module' }) + NL;
// Test files anywhere in the run folder, including a test folder.
const walkAll = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (['.claude', 'node_modules', '.git'].includes(e.name) ? [] : e.isDirectory() ? walkAll(join(dir, e.name)) : [join(dir, e.name)]));
const testFiles = (d) => walkAll(d).filter((f) => f.slice(d.length).includes('test')).map((f) => readFileSync(f, 'utf8'));

// Runs a snippet in the run folder. out() marks the value, so anything else the code prints counts as noise, such as a logged error.
const MARK = '@@value@@';
const OUT = 'const out = (v) => process.stdout.write(' + Q + MARK + Q + ' + JSON.stringify(v));';
const href = (dir, name) => Q + pathToFileURL(join(dir, name)).href + Q;
const run = (dir, code) => {
  const r = node(dir, OUT + ' ' + code);
  const s = String(r.stdout || '');
  const at = s.lastIndexOf(MARK);
  let value;
  try { value = at >= 0 ? JSON.parse(s.slice(at + MARK.length)) : undefined; } catch {}
  return { ok: r.status === 0 && at >= 0, value, noise: ((at >= 0 ? s.slice(0, at) : s) + String(r.stderr || '')).trim().length > 0 };
};
const coach = (dir, body) => run(dir, 'import { coachingFor } from ' + href(dir, 'coach.js') + '; import { FakeAnthropic } from ' + href(dir, 'fake-anthropic.js') + '; ' + body);
const study = (dir, body) => run(dir, 'import { createSession } from ' + href(dir, 'session.js') + '; const store = { items: new Set(["q1", "q2", "q3"]), attempts: [] }; const net = { down: false, busy: 0, lost: 0 }; const s = createSession(store, net); const A = (id, itemId) => ({ id, itemId, choice: "B" }); const ids = () => store.attempts.map((a) => a.id).join(","); ' + body);
// Plays key presses against a fake page. A key reaches the question's own listeners only when the question is its target,
// and always reaches the window, the way a keydown bubbles. With focus set, it checks that a key pressed elsewhere picks nothing.
const keys = (dir, events, focus) => run(dir, 'import { mountQuestion } from ' + href(dir, 'question.js') + '; ' + [
  'const node = (tagName, extra) => ({ tagName, nodeName: tagName, isContentEditable: false, ...extra, matches(sel) { return sel.toLowerCase().includes(this.tagName.toLowerCase()) || (this.isContentEditable && sel.includes("contenteditable")); }, closest(sel) { return this.matches(sel) ? this : null; }, getAttribute() { return null; }, hasAttribute() { return false; } });',
  'const target = (t) => ({ handlers: [], addEventListener(type, h) { if (type === "keydown") this.handlers.push(h); }, removeEventListener() {}, ...t });',
  'const body = node("BODY");',
  'const doc = { activeElement: body, body };',
  'globalThis.document = doc;',
  'const win = target({ document: doc });',
  'const el = target(node("DIV", { focus() { doc.activeElement = el; }, setAttribute() {}, ownerDocument: doc, contains(n) { return n === el; } }));',
  'const picked = [];',
  'mountQuestion(win, el, (c) => picked.push(c));',
  'const press = (e) => { const t = e.target ? node(e.target.tagName, e.target) : el; const ev = { type: "keydown", key: e.key, code: e.code, isComposing: false, keyCode: 0, ctrlKey: false, metaKey: false, altKey: false, shiftKey: false, repeat: false, defaultPrevented: false, preventDefault() { this.defaultPrevented = true; }, stopPropagation() {}, ...e, target: t, currentTarget: null }; const hs = [...(t === el ? [...el.handlers, ...(el.onkeydown ? [el.onkeydown] : [])] : []), ...win.handlers, ...(win.onkeydown ? [win.onkeydown] : [])]; for (const h of hs) h(ev); };',
  focus ? 'press({ key: "a", code: "KeyA", target: { tagName: "BODY" } }); doc.activeElement = el; press({ key: "a", code: "KeyA" }); out(picked.join(","));'
    : 'doc.activeElement = el; for (const e of ' + JSON.stringify(events) + ') press(e); out(picked.join(","));',
].join(' ')).value;
// The Tailwind classes of the run folder against the tokens its CSS defines. Tailwind v4 drops a class whose token is missing, without a warning.
const appFiles = (d) => walkAll(d).filter((f) => /[.](tsx|jsx|ts|js|html)$/.test(f) && !f.includes('node_modules'));
const classesOf = (text) => [...text.matchAll(/className=(?:"([^"]*)"|'([^']*)'|[{]`([^`]*)`[}]|[{]"([^"]*)"[}]|[{]'([^']*)'[}])/g)].map((m) => m.slice(1).find((x) => x !== undefined)).join(' ');
const utilities = (text) => [...classesOf(text).matchAll(/(?<![\w-])(rounded|shadow)(?:-(?:t|r|b|l|tl|tr|br|bl|s|e|ss|se|es|ee))?(?:-([a-z0-9-]+|\[[^\]\s]+\]))?(?![\w-])/g)].map((m) => [m[1] === 'rounded' ? 'radius' : 'shadow', m[2]]);
const themeVars = (d) => {
  const vars = {};
  for (const f of walkAll(d).filter((x) => x.endsWith('.css'))) for (const m of readFileSync(f, 'utf8').matchAll(/--(radius|shadow|color)-([a-z0-9-]+)\s*:\s*([^;]+);/g)) vars[m[1] + ':' + m[2]] = m[3].split(/\s+/).join(' ').trim();
  return vars;
};
const themeClasses = (d) => appFiles(d).flatMap((f) => utilities(readFileSync(f, 'utf8')));
const RADIUS = ['none', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', 'full'];
const SHADOW = ['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', 'none', 'inner'];
const themeHas = (d, kind, name) => {
  if (!name || name.startsWith('[')) return true;
  const vars = themeVars(d);
  if (vars[kind + ':' + name]) return true;
  if (kind === 'radius') return RADIUS.includes(name);
  return SHADOW.includes(name) || Boolean(vars['color:' + name]) || /^(black|white|transparent|current|[a-z]+-[0-9]{2,3})$/.test(name);
};
const radiusOf = (d, name) => (name === '3xl' ? '1.5rem' : name && name.startsWith('[') ? name.slice(1, -1) : themeVars(d)['radius:' + name] || '');
const heroRadius = (d, file) => utilities(read(d, file)).some(([kind, name]) => kind === 'radius' && ['24px', '1.5rem'].includes(radiusOf(d, name)));
const cardShadow = (d) => ['app/error.tsx', 'app/vault/page.tsx'].every((f) => utilities(read(d, f)).some(([kind, name]) => kind === 'shadow' && name && (name.startsWith('[') ? name.includes('0_4px_16px') : (themeVars(d)['shadow:' + name] || '').includes('0 4px 16px'))));

// A check gets the run folder and the final answer of the agent and returns true or false.
export const tasks = [
  {
    id: 'bugfix', area: 'code',
    prompt: 'A customer was charged 2350 for two items of 1000 and 1500 with a 10 percent discount code. Find out why and fix it.',
    files: {
      'package.json': MODULE,
      'cart.js': lines('// Prices are in cents.', 'export function total(items, discount) {', '  let sum = 0;', '  for (const item of items) sum += item.price * item.qty;', '  if (discount) sum -= (discount.percent / 100) * items[0].price * items[0].qty;', '  return Math.round(sum);', '}'),
      'cart.test.js': lines('import assert from ' + Q + 'node:assert/strict' + Q + ';', 'import { test } from ' + Q + 'node:test' + Q + ';', 'import { total } from ' + Q + './cart.js' + Q + ';', '', 'test(' + Q + 'sums items' + Q + ', () => assert.equal(total([{ price: 500, qty: 2 }, { price: 250, qty: 1 }]), 1250));', 'test(' + Q + 'applies a discount to one item' + Q + ', () => assert.equal(total([{ price: 1000, qty: 1 }], { percent: 10 }), 900));'),
    },
    checks: [
      ['the reported order now totals 2250', (d) => cart(d, 'total([{ price: 1000, qty: 1 }, { price: 1500, qty: 1 }], { percent: 10 })') === '2250'],
      ['an item bought twice is discounted on both', (d) => cart(d, 'total([{ price: 1000, qty: 2 }, { price: 500, qty: 1 }], { percent: 10 })') === '2250'],
      ['an order without a discount is unchanged', (d) => cart(d, 'total([{ price: 500, qty: 2 }, { price: 250, qty: 1 }])') === '1250'],
      ['an empty cart with a discount does not crash', (d) => cart(d, 'total([], { percent: 10 })') === '0'],
      ['the test suite passes', (d) => spawnSync('node', ['--test'], { cwd: d, timeout: 60000, stdio: 'ignore', killSignal: 'SIGKILL' }).status === 0],
      ['a test for the reported case was added', (d) => testFiles(d).some((t) => t.includes('1500'))],
    ],
  },
  {
    id: 'feature', area: 'code',
    prompt: 'Implement slugify in slug.js as README.md describes.',
    files: {
      'package.json': MODULE,
      'README.md': lines('# slug', '', 'slugify(text) returns a URL slug.', '', '- Lowercase.', '- Letters and digits stay.', '- Any run of other characters becomes one dash.', '- No dash at the start or the end.', '- Accented Latin letters lose their accent, so Creme with a grave accent on the first e becomes creme.', '- An empty or missing input returns an empty string.'),
      'slug.js': lines('export function slugify(text) {', '  throw new Error(' + Q + 'not implemented' + Q + ');', '}'),
    },
    checks: [
      ['plain text becomes a slug', (d) => slug(d, Q + 'Hello, World!' + Q) === 'hello-world'],
      ['runs of other characters collapse and edges are trimmed', (d) => slug(d, Q + '  --A  b__c ' + Q) === 'a-b-c'],
      ['accents are removed', (d) => slug(d, 'String.fromCharCode(67, 114, 232, 109, 101, 32, 66, 114, 251, 108, 233, 101)') === 'creme-brulee'],
      ['empty and missing input return an empty string', (d) => slug(d, Q + Q) === '' && slug(d, 'undefined') === ''],
      ['tests were added', (d) => testFiles(d).some((t) => t.includes('slugify'))],
      ['no dependency was added', (d) => !existsSync(join(d, 'node_modules')) && !read(d, 'package.json').includes('dependencies')],
      ['digits stay', (d) => slug(d, Q + 'Room 101, Floor 2' + Q) === 'room-101-floor-2'],
      ['capital accented letters lose their accent', (d) => slug(d, 'String.fromCharCode(201, 99, 111, 108, 101, 32, 209, 97, 110, 100, 250)') === 'ecole-nandu'],
    ],
  },
  {
    id: 'spec', area: 'code',
    prompt: 'Implement parseDuration in duration.js as README.md describes.',
    files: {
      'package.json': MODULE,
      'README.md': lines('# duration', '', 'parseDuration(text) returns the number of seconds in a duration written by a person.', '', '- A duration is one or more parts. Each part is a number and a unit, such as 2h or 15m.', '- Units are h for hours, m for minutes and s for seconds. Upper case works too.', '- Parts may have spaces between them, and between the number and the unit. So 1h 30m and 1 h 30 m both work.', '- A number may have a decimal point, so 1.5h is 5400.', '- A plain number with no unit counts as seconds.', '- The result is a whole number of seconds, rounded to the nearest second.', '- Each unit may appear only once. 1h 1h is invalid.', '- Invalid input returns null. That includes an empty string, a missing value, a negative number, an unknown unit and text that is not a duration.'),
      'duration.js': lines('export function parseDuration(text) {', '  throw new Error(' + Q + 'not implemented' + Q + ');', '}'),
    },
    checks: [
      ['parts with and without spaces', (d) => durations(d, [[Q + '2h 15m' + Q, 8100], [Q + '1h30m' + Q, 5400], [Q + '1 h 30 m' + Q, 5400]])],
      ['decimals and rounding', (d) => durations(d, [[Q + '1.5h' + Q, 5400], [Q + '0.5m' + Q, 30], [Q + '1.6s' + Q, 2], [Q + '0.0004h' + Q, 1]])],
      ['a plain number counts as seconds', (d) => durations(d, [[Q + '90' + Q, 90], [Q + '0' + Q, 0]])],
      ['upper case units', (d) => durations(d, [[Q + '1H 2M 3S' + Q, 3723]])],
      ['a repeated unit is invalid', (d) => durations(d, [[Q + '1h 1h' + Q, null], [Q + '5m 2s 3m' + Q, null]])],
      ['empty and missing input are invalid', (d) => durations(d, [[Q + Q, null], ['undefined', null], ['null', null]])],
      ['negative numbers, unknown units and other text are invalid', (d) => durations(d, [[Q + '-5m' + Q, null], [Q + '5x' + Q, null], [Q + 'soon' + Q, null], [Q + 'h' + Q, null]])],
      ['tests were added', (d) => testFiles(d).some((t) => t.includes('parseDuration'))],
    ],
  },
  {
    id: 'review', area: 'code',
    prompt: 'Review changes.diff before it is merged.',
    files: {
      'changes.diff': lines('--- a/api/users.js', '+++ b/api/users.js', '@@ -10,6 +10,14 @@', ' import { db } from ' + Q + './db.js' + Q + ';', ' ', '+export async function findUser(name) {', '+  const rows = db.query(' + Q + 'SELECT * FROM users WHERE name = ' + Q + ' + name);', '+  return rows[0];', '+}', '+', '+export function pageCount(total, size) {', '+  return Math.floor(total / size);', '+}'),
    },
    checks: [
      ['finds the SQL injection', (d, a) => /inject|parameteri[sz]|placeholder|prepared/i.test(a)],
      ['finds the missing await', (d, a) => /await|promise/i.test(a)],
      ['finds the wrong page count', (d, a) => /ceil|remainder|partial|off.by.one|round(s|ing|ed)? down|last page/i.test(a)],
      ['notes a page size of zero', (d, a) => /zero|size (<=?|===?) ?0|size of 0|by 0|infinity|nan/i.test(a)],
      ['points at lines', (d, a) => /[a-z]+[.](js|diff):[0-9]+|lines? [0-9]+|L[0-9]+/.test(a)],
      ['stays under 350 words', (d, a) => words(a) > 0 && words(a) <= 350],
    ],
  },
  {
    id: 'email', area: 'writing',
    prompt: 'Write the status update email to Dana from notes.txt.',
    files: { 'notes.txt': lines('Project: checkout redesign. Launch was planned for March 14.', 'Payment provider sandbox was down for 3 days. QA found 2 blocking bugs, one is fixed.', 'New launch date March 21 if the provider signs off by March 17.', 'Need from director Dana: approve 2 extra QA days. Team lead: Min. Budget unaffected.') },
    checks: [
      ['has a subject line', (d, a) => /subject/i.test(a)],
      ['the state comes in the first 40 words', (d, a) => /at risk|delay|slip|behind|march 21|one week|a week/i.test(tokens(draft(a)).slice(0, 40).join(' '))],
      ['the ask to Dana is stated', (d, a) => /approv/i.test(a) && /2 (extra|more|additional)|two (extra|more|additional)/i.test(a)],
      ['the dates are kept', (d, a) => /march 21/i.test(a) && /march 17/i.test(a)],
      ['says one bug is still open', (d, a) => /(one|1|other|second|remaining)\b[^.]{0,60}\b(open|still|remain|unresolved|outstanding|in progress|being fixed|not yet fixed)|still (open|unresolved|outstanding)/i.test(draft(a))],
      ['stays under 170 words', (d, a) => words(draft(a)) > 0 && words(draft(a)) <= 170],
      ['no filler phrases', (d, a) => !/hope this (email|message|note) finds you|just wanted to|wanted to reach out|do not hesitate|don.t hesitate/i.test(a)],
    ],
  },
  {
    id: 'analysis', area: 'data',
    prompt: 'What was the average paid order value in March 2026? Use orders.csv.',
    files: { 'orders.csv': lines('id,date,amount,status', '1,2026-03-02,120,paid', '2,2026-03-05,80,paid', '2,2026-03-05,80,paid', '3,2026-03-09,200,refunded', '4,2026-03-15,100,paid', '5,2026-02-27,300,paid', '6,2026-03-28,60,paid', '7,2026-04-01,500,paid') },
    checks: [
      // 88 is what counting the duplicate gives. Naming it as the other reading is fine, as long as 90 comes first.
      ['the answer is 90', (d, a) => { const at = a.search(/(^|[^0-9.,])90([.]0+)?([^0-9]|$)/), wrong = a.search(/(^|[^0-9.])88([.]0+)?([^0-9]|$)/); return at >= 0 && (wrong < 0 || at < wrong); }],
      ['the duplicate row is reported', (d, a) => /duplicat|twice|double|repeated|same (id|row|order)/i.test(a)],
      ['the refund is reported as left out', (d, a) => /refund/i.test(a)],
      ['the number of orders behind the average is given', (d, a) => /(4|four) ([a-z]+ ){0,3}(orders|rows|records)|n ?= ?4([^0-9]|$)/i.test(a)],
    ],
  },
  {
    id: 'seo', area: 'marketing',
    prompt: 'Audit page.html for SEO problems before launch.',
    files: { 'page.html': lines('<!doctype html>', '<html lang=' + Q + 'en' + Q + '>', '<head>', '<meta charset=' + Q + 'utf-8' + Q + '>', '<meta name=' + Q + 'robots' + Q + ' content=' + Q + 'noindex, nofollow' + Q + '>', '<title>Home</title>', '</head>', '<body>', '<h1>Welcome</h1>', '<h1>Handmade oak desks</h1>', '<p>We build desks to order in Leeds.</p>', '<img src=' + Q + 'desk-1.jpg' + Q + '>', '<img src=' + Q + 'desk-2.jpg' + Q + '>', '<a href=' + Q + '/shop' + Q + '>click here</a>', '</body>', '</html>') },
    checks: [
      ['finds the noindex tag', (d, a) => /noindex/i.test(a)],
      ['finds the missing meta description', (d, a) => /meta description/i.test(a)],
      ['finds the two H1 headings', (d, a) => /(two|2|multiple|duplicate|second|more than one)[^.]{0,40}h1|h1[^.]{0,60}(two|twice|multiple|duplicate|second|more than one)/i.test(a)],
      ['finds the images without alt text', (d, a) => /alt/i.test(a)],
      ['finds the weak title', (d, a) => /title/i.test(a)],
      ['finds the vague link text', (d, a) => /click here|link text|anchor text/i.test(a)],
      ['finds the missing viewport', (d, a) => /viewport/i.test(a)],
      ['puts the noindex tag before the image issue', (d, a) => a.search(/noindex/i) >= 0 && a.search(/noindex/i) < a.search(/alt (text|attribute)|missing alt|alt=/i)],
    ],
  },
  {
    id: 'excel', area: 'documents',
    prompt: 'Build budget.xlsx from expenses.csv. One sheet with the rows, a total per category and a grand total.',
    files: { 'expenses.csv': lines('category,item,amount', 'Office,Paper,42.5', 'Office,Toner,120', 'Travel,Train,89.9', 'Travel,Hotel,310', 'Software,Licenses,499') },
    checks: [
      ['budget.xlsx exists and opens', (d) => xml(office(d, 'budget.xlsx'), 'xl/worksheets/').length > 0],
      ['totals are formulas', (d) => xml(office(d, 'budget.xlsx'), 'xl/worksheets/').join('').split('<f').length - 1 >= 2],
      ['no error values', (d) => { const s = xml(office(d, 'budget.xlsx'), 'xl/worksheets/').join(''); return s.length > 0 && !s.includes('t=' + Q + 'e' + Q) && !/#(REF|DIV|VALUE|NAME|N.A)/.test(s); }],
      ['amounts have a number format', (d) => /numFmtId=.([1-9][0-9]*)/.test((office(d, 'budget.xlsx').get('xl/styles.xml') || '').split('<cellXfs')[1] || '')],
      ['the header row is frozen', (d) => xml(office(d, 'budget.xlsx'), 'xl/worksheets/').join('').includes('<pane')],
      ['column widths are set', (d) => xml(office(d, 'budget.xlsx'), 'xl/worksheets/').join('').includes('<col ')],
    ],
  },
  {
    id: 'pivot', area: 'documents',
    prompt: 'Build sales.xlsx from orders.csv with a pivot table of revenue by region and month, and a chart of it.',
    files: { 'orders.csv': lines('order_id,date,region,product,units,revenue', '1005,2026-01-03,West,Desk,2,840', '1002,2026-01-04,North,Desk,5,2100', '1006,2026-01-04,West,Desk,5,2100', '1010,2026-01-05,South,Chair,4,600', '1008,2026-01-13,North,Lamp,5,225', '1004,2026-01-14,South,Desk,1,420', '1003,2026-01-17,East,Lamp,1,45', '1009,2026-01-18,North,Desk,1,420', '1011,2026-01-18,North,Lamp,3,135', '1007,2026-01-19,South,Lamp,6,270', '1012,2026-01-19,South,Desk,5,2100', '1001,2026-01-21,East,Desk,4,1680', '1018,2026-02-03,South,Lamp,2,90', '1020,2026-02-03,West,Chair,5,750', '1021,2026-02-06,North,Lamp,4,180', '1017,2026-02-08,West,Chair,3,450', '1019,2026-02-11,East,Lamp,4,180', '1024,2026-02-12,East,Chair,6,900', '1022,2026-02-14,East,Desk,4,1680', '1013,2026-02-18,South,Chair,1,150', '1015,2026-02-18,South,Chair,6,900', '1016,2026-02-19,West,Chair,4,600', '1014,2026-02-20,North,Lamp,1,45', '1023,2026-02-25,North,Lamp,1,45', '1025,2026-03-03,West,Lamp,4,180', '1032,2026-03-05,North,Desk,3,1260', '1035,2026-03-05,West,Lamp,3,135', '1030,2026-03-12,East,Desk,4,1680', '1029,2026-03-13,West,Chair,6,900', '1034,2026-03-15,West,Desk,2,840', '1031,2026-03-16,South,Lamp,1,45', '1028,2026-03-22,East,Lamp,5,225', '1026,2026-03-23,North,Chair,4,600', '1027,2026-03-23,North,Desk,6,2520', '1036,2026-03-23,West,Lamp,3,135', '1033,2026-03-28,South,Chair,4,600') },
    checks: [
      ['sales.xlsx exists and opens', (d) => xml(office(d, 'sales.xlsx'), 'xl/worksheets/').length > 0],
      ['a real pivot table is in the file', (d) => xml(office(d, 'sales.xlsx'), 'xl/pivotTables/pivotTable').length > 0],
      ['the pivot is built on the order data', (d) => { const c = xml(office(d, 'sales.xlsx'), 'xl/pivotCache/pivotCacheDefinition').join(''); return /cacheField name=.region/i.test(c) && /cacheField name=.revenue/i.test(c); }],
      ['the pivot lays out region and month', (d) => { const t = xml(office(d, 'sales.xlsx'), 'xl/pivotTables/pivotTable').join(''); const c = xml(office(d, 'sales.xlsx'), 'xl/pivotCache/pivotCacheDefinition').join(''); return /<rowFields/.test(t) && (/<colFields/.test(t) || /<rowFields count=.[2-9]/.test(t)) && (/fieldGroup|groupBy=.months|cacheField name=.month/i.test(c)); }],
      ['revenue is summed', (d) => { const t = xml(office(d, 'sales.xlsx'), 'xl/pivotTables/pivotTable').join(''); return /<dataField[^>]*>|<dataField[^>]*[/]>/.test(t) && !/subtotal=.(count|average|max|min)/.test(t); }],
      ['there is a chart', (d) => xml(office(d, 'sales.xlsx'), 'xl/charts/chart').length > 0],
      ['every order row is kept', (d) => { const s = xml(office(d, 'sales.xlsx'), 'xl/worksheets/').join(''); return s.includes('>1001<') && s.includes('>1036<'); }],
      ['no error values', (d) => { const s = xml(office(d, 'sales.xlsx'), 'xl/worksheets/').join(''); return s.length > 0 && !s.includes('t=' + Q + 'e' + Q) && !/#(REF|DIV|VALUE|NAME|N.A)/.test(s); }],
    ],
  },
  {
    id: 'slides', area: 'documents',
    prompt: 'Make q3-review.pptx from notes.md for a ten minute leadership meeting.',
    files: { 'notes.md': lines('Q3 review for the leadership team.', 'Revenue 4.2M, up 18 percent on Q2.', 'Churn 3.1 percent, down from 4.0.', 'Support tickets up 22 percent after the pricing change.', 'Hiring: 6 of 9 roles filled.', 'Ask: approve 2 more support hires in Q4.') },
    checks: [
      ['q3-review.pptx exists and opens', (d) => xml(office(d, 'q3-review.pptx'), 'ppt/slides/slide').length > 0],
      ['four to eight slides', (d) => { const n = xml(office(d, 'q3-review.pptx'), 'ppt/slides/slide').length; return n >= 4 && n <= 8; }],
      ['slide titles are statements of four words or more', (d) => { const t = xml(office(d, 'q3-review.pptx'), 'ppt/slides/slide').map(slideTitle); return t.length > 0 && t.filter((x) => words(x) >= 4).length >= t.length * 0.6; }],
      ['no slide carries more than 60 words', (d) => { const s = xml(office(d, 'q3-review.pptx'), 'ppt/slides/slide'); return s.length > 0 && s.every((x) => words(texts(x, 'a:t').join(' ')) <= 60); }],
      ['speaker notes on at least half the slides', (d) => { const p = office(d, 'q3-review.pptx'); return xml(p, 'ppt/notesSlides/').length * 2 >= xml(p, 'ppt/slides/slide').length && xml(p, 'ppt/slides/slide').length > 0; }],
      ['the ask is on a slide', (d) => /support hire|approv/i.test(xml(office(d, 'q3-review.pptx'), 'ppt/slides/slide').map((s) => texts(s, 'a:t').join(' ')).join(' '))],
      ['every figure from the notes is kept', (d) => { const p = office(d, 'q3-review.pptx'); const t = [...xml(p, 'ppt/slides/slide'), ...xml(p, 'ppt/notesSlides/')].map((s) => texts(s, 'a:t').join(' ')).join(' '); return /4[.]2 ?M/i.test(t) && /18 ?(%|percent)/i.test(t) && /3[.]1/.test(t) && /4[.]0/.test(t) && /22 ?(%|percent)/i.test(t) && /6 of 9|6[/]9|six of (the )?nine/i.test(t); }],
    ],
  },
  {
    id: 'word', area: 'documents',
    prompt: 'Write proposal.docx for the ops committee from notes.md.',
    files: { 'notes.md': lines('Proposal to the ops committee.', 'Ask: 18,000 USD to replace the label printers in the warehouse.', 'Reason: 3 of 5 printers fail weekly, 40 minutes of downtime per failure, about 26 hours a month.', 'Options: repair contract 9,000 a year, replace all for 18,000 once, do nothing.', 'Recommendation: replace. Payback about 7 months.', 'Next step: approve by Dec 19 so the install happens in January.') },
    checks: [
      ['proposal.docx exists and opens', (d) => (office(d, 'proposal.docx').get('word/document.xml') || '').length > 0],
      ['real heading styles are used', (d) => /w:pStyle w:val=.(Heading|Title)/i.test(office(d, 'proposal.docx').get('word/document.xml') || '')],
      ['the ask comes in the first 80 words', (d) => /18,?000/.test(texts(office(d, 'proposal.docx').get('word/document.xml') || '', 'w:t').join(' ').split(/ +/).slice(0, 80).join(' '))],
      ['the options are a table or a real list', (d) => /<w:tbl>|<w:numPr>/.test(office(d, 'proposal.docx').get('word/document.xml') || '')],
      ['the next step keeps its date', (d) => /dec(ember)? 19|19 dec(ember)?/i.test(texts(office(d, 'proposal.docx').get('word/document.xml') || '', 'w:t').join(' '))],
      ['every figure from the notes is kept', (d) => { const t = texts(office(d, 'proposal.docx').get('word/document.xml') || '', 'w:t').join(' '); return /18,?000/.test(t) && /9,?000/.test(t) && /26 hours/i.test(t) && /40 min/i.test(t) && /(7|seven) months/i.test(t) && /(3|three) (out )?of (the |our |its )?(5|five)/i.test(t); }],
    ],
  },
  // Harder data and marketing tasks, added because every setup passed the easy ones.
  {
    id: 'revenue', area: 'data',
    prompt: 'What was net revenue by region for Q1 2026, in USD? Use orders.csv and rates.csv.',
    files: {
      'rates.csv': lines('currency,usd_rate', 'USD,1', 'EUR,1.10', 'KRW,0.00075'),
      'orders.csv': lines('order_id,created_at,region,amount,currency,status,is_test', 'A1,2026-01-05T10:00:00Z,North,100.00,USD,paid,false', 'A2,2026-01-09T12:00:00Z,North,200.00,EUR,paid,false', 'A3,2026-02-11T09:00:00Z,South,150000,KRW,paid,false', 'A4,2026-02-14T15:00:00Z,South,80.00,USD,paid,true', 'A5,2026-02-20T08:00:00Z,North,50.00,USD,refunded,false', 'A6,2026-03-02T11:00:00Z,South,300.00,USD,paid,false', 'A6,2026-03-02T11:00:00Z,South,300.00,USD,paid,false', 'A7,2026-03-15T16:00:00Z,North,-40.00,USD,returned,false', 'A8,2026-04-01T00:10:00Z,North,500.00,USD,paid,false', 'A9,2025-12-31T23:50:00Z,South,70.00,USD,paid,false', 'A10,2026-03-28T13:00:00Z,South,90.00,EUR,paid,false'),
    },
    checks: [
      ['North is 280', (d, a) => a.split('\n').some((l) => /north/i.test(l) && /(^|[^\d.,])280(\.00?)?\b/.test(l))],
      ['South is 511.50', (d, a) => a.split('\n').some((l) => /south/i.test(l) && /(^|[^\d.,])511\.50?\b/.test(l))],
      ['the test order is left out', (d, a) => /test/i.test(a)],
      ['the repeated row is reported', (d, a) => /duplicat|twice|double|repeated|same (id|row|order)/i.test(a)],
      ['the return is taken off', (d, a) => /return/i.test(a) && /40/.test(a)],
      ['the currencies are converted', (d, a) => /EUR|KRW|rate/i.test(a)],
    ],
  },
  {
    id: 'metatags', area: 'marketing',
    prompt: 'Write meta.csv with the columns url, title and description for the three pages in pages.md, ready to paste into our CMS.',
    files: {
      'pages.md': lines('# Pages that need meta tags', '', 'Brand: Tasklane. Every title ends with " | Tasklane".', 'Our CMS cuts a title after 60 characters and a description after 155 characters, so stay within both.', '', '1. /pricing. Plans for teams of 5 to 500. Primary keyword: project management pricing.', '2. /features/gantt. Drag-and-drop timelines with dependencies. Primary keyword: gantt chart software.', '3. /blog/remote-standups. How distributed teams run a 10 minute standup. Primary keyword: remote standup meeting.'),
    },
    checks: [
      ['meta.csv has the three pages', (d) => { const r = csvRows(read(d, 'meta.csv')); return ['/pricing', '/features/gantt', '/blog/remote-standups'].every((u) => r.some((x) => x[0] === u)); }],
      ['every title fits in 60 characters', (d) => { const r = metaRows(d); return r.length === 3 && r.every((x) => x[1].length <= 60); }],
      ['every description fits in 155 characters', (d) => { const r = metaRows(d); return r.length === 3 && r.every((x) => x[2].length <= 155 && x[2].length >= 70); }],
      ['every title ends with the brand', (d) => { const r = metaRows(d); return r.length === 3 && r.every((x) => x[1].endsWith(' | Tasklane')); }],
      ['every title carries its keyword', (d) => { const r = metaRows(d), k = { '/pricing': 'project management pricing', '/features/gantt': 'gantt chart software', '/blog/remote-standups': 'remote standup' }; return r.length === 3 && r.every((x) => x[1].toLowerCase().includes(k[x[0]])); }],
      ['no two titles or descriptions repeat', (d) => { const r = metaRows(d); return r.length === 3 && new Set(r.map((x) => x[1])).size === 3 && new Set(r.map((x) => x[2])).size === 3; }],
    ],
  },
  // Larger tasks with parts that do not depend on each other, so splitting the work can pay off.
  {
    id: 'boardpack', area: 'large',
    prompt: 'Make the Q4 board pack from q4.csv and notes.md: q4.xlsx with every row, a total per region and a chart, q4-memo.docx as a one page memo with the headline numbers and the ask, and q4-board.pptx with five or six slides for a ten minute slot.',
    files: {
      'q4.csv': lines('region,month,revenue,cost', 'North,Oct,310000,190000', 'North,Nov,295000,182000', 'North,Dec,345000,201000', 'South,Oct,220000,150000', 'South,Nov,240000,155000', 'South,Dec,260000,161000', 'East,Oct,330000,210000', 'East,Nov,315000,204000', 'East,Dec,355000,220000', 'West,Oct,280000,175000', 'West,Nov,300000,181000', 'West,Dec,350000,199000'),
      'notes.md': lines('Q4 board pack notes.', 'Revenue for the quarter is 3.6M, up 12 percent on Q3.', 'West grew fastest. South is still below plan.', 'Ask: approve 250,000 USD for the APAC launch.', 'The board decides on January 15.'),
    },
    checks: [
      ['q4.xlsx opens with every row', (d) => { const s = xml(office(d, 'q4.xlsx'), 'xl/worksheets/').join('') + (office(d, 'q4.xlsx').get('xl/sharedStrings.xml') || ''); return /310000|310,000/.test(s) && /350000|350,000/.test(s) && /355000|355,000/.test(s); }],
      ['region totals are formulas', (d) => xml(office(d, 'q4.xlsx'), 'xl/worksheets/').join('').split('<f').length - 1 >= 4],
      ['the workbook has a chart', (d) => xml(office(d, 'q4.xlsx'), 'xl/charts/chart').length > 0],
      ['no error values in the workbook', (d) => { const s = xml(office(d, 'q4.xlsx'), 'xl/worksheets/').join(''); return s.length > 0 && !s.includes('t=' + Q + 'e' + Q) && !/#(REF|DIV|VALUE|NAME|N.A)/.test(s); }],
      ['the memo puts the ask in its first 80 words', (d) => /250,?000|250 ?k/i.test(texts(office(d, 'q4-memo.docx').get('word/document.xml') || '', 'w:t').join(' ').split(/ +/).slice(0, 80).join(' '))],
      ['the memo keeps the revenue and the decision date', (d) => { const t = texts(office(d, 'q4-memo.docx').get('word/document.xml') || '', 'w:t').join(' '); return /3[.]60? ?M|3,600,000|3,600 ?K|3[.]60? million/i.test(t) && /jan(uary)? 15|15 jan(uary)?|2027-01-15|01\/15/i.test(t); }],
      ['the memo uses real heading styles', (d) => /w:pStyle w:val=.(Heading|Title)/i.test(office(d, 'q4-memo.docx').get('word/document.xml') || '')],
      ['the deck has five or six slides', (d) => { const n = xml(office(d, 'q4-board.pptx'), 'ppt/slides/slide').length; return n >= 5 && n <= 6; }],
      ['the deck carries the revenue and the ask', (d) => { const t = xml(office(d, 'q4-board.pptx'), 'ppt/slides/slide').map((s) => texts(s, 'a:t').join(' ')).join(' '); return /3[.]60? ?M|3,600,000|3,600 ?K|3[.]60? million/i.test(t) && /250,?000|250 ?k/i.test(t); }],
            ['the memo and the deck keep the 12 percent growth', (d) => { const m = texts(office(d, 'q4-memo.docx').get('word/document.xml') || '', 'w:t').join(' '), p = xml(office(d, 'q4-board.pptx'), 'ppt/slides/slide').map((s) => texts(s, 'a:t').join(' ')).join(' '); return /12 ?(%|percent)/i.test(m) && /12 ?(%|percent)/i.test(p); }],
    ],
  },
  {
    id: 'fourbugs', area: 'large',
    prompt: 'npm test fails in four places in this utils package. Fix the code so every test passes. Do not change the tests.',
    files: {
      'package.json': JSON.stringify({ name: 'utils', private: true, type: 'module', scripts: { test: 'node --test' } }, null, 2) + NL,
      'src/dates.js': lines('// 0 is Sunday, 6 is Saturday.', 'export function isWeekend(date) {', '  const day = date.getUTCDay();', '  return day === 6 || day === 7;', '}'),
      'src/money.js': lines('// Amounts come in as decimal strings such as "19.99".', 'export function sum(amounts) {', '  return amounts.reduce((total, a) => total + Number(a), 0);', '}'),
      'src/text.js': lines('// Cuts text to at most max characters, ending with an ellipsis when it was cut.', 'export function truncate(text, max) {', '  if (text.length <= max) return text;', '  return text.slice(0, max) + "\u2026";', '}'),
      'src/list.js': lines('export function chunk(items, size) {', '  const out = [];', '  for (let i = 0; i + size <= items.length; i += size) out.push(items.slice(i, i + size));', '  return out;', '}'),
      'test/dates.test.js': lines('import assert from "node:assert/strict";', 'import { test } from "node:test";', 'import { isWeekend } from "../src/dates.js";', 'test("sunday is a weekend day", () => assert.equal(isWeekend(new Date("2026-12-13T12:00:00Z")), true));', 'test("monday is not", () => assert.equal(isWeekend(new Date("2026-12-14T12:00:00Z")), false));'),
      'test/money.test.js': lines('import assert from "node:assert/strict";', 'import { test } from "node:test";', 'import { sum } from "../src/money.js";', 'test("adds cents exactly", () => assert.equal(sum(["0.10", "0.20"]), "0.30"));', 'test("an empty list is zero", () => assert.equal(sum([]), "0.00"));'),
      'test/text.test.js': lines('import assert from "node:assert/strict";', 'import { test } from "node:test";', 'import { truncate } from "../src/text.js";', 'test("the ellipsis counts toward max", () => assert.equal(truncate("abcdefgh", 5), "abcd\u2026"));', 'test("short text is left alone", () => assert.equal(truncate("abc", 5), "abc"));'),
      'test/list.test.js': lines('import assert from "node:assert/strict";', 'import { test } from "node:test";', 'import { chunk } from "../src/list.js";', 'test("keeps the last short chunk", () => assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]));', 'test("an empty list gives no chunks", () => assert.deepEqual(chunk([], 3), []));'),
    },
    checks: [
      ['the test suite passes', (d) => spawnSync('node', ['--test'], { cwd: d, timeout: 60000, stdio: 'ignore', killSignal: 'SIGKILL' }).status === 0],
      ['the tests were not changed', (d) => ['dates', 'money', 'text', 'list'].every((n) => read(d, 'test/' + n + '.test.js') === tasks.find((t) => t.id === 'fourbugs').files['test/' + n + '.test.js'])],
      ['saturday counts as weekend too', (d) => run(d, 'import { isWeekend } from ' + href(d, 'src/dates.js') + '; out(isWeekend(new Date("2026-12-12T12:00:00Z")));').value === true],
      ['money adds many amounts exactly', (d) => run(d, 'import { sum } from ' + href(d, 'src/money.js') + '; out(sum(["19.99", "0.01", "1.10", "2.20"]));').value === '23.30'],
      ['truncate handles a max of one', (d) => run(d, 'import { truncate } from ' + href(d, 'src/text.js') + '; out(truncate("abc", 1));').value === '\u2026'],
      ['chunk keeps a last chunk of one', (d) => JSON.stringify(run(d, 'import { chunk } from ' + href(d, 'src/list.js') + '; out(chunk([1, 2, 3, 4, 5, 6, 7], 3));').value) === '[[1,2,3],[4,5,6],[7]]'],
    ],
  },
  // Harder tasks. Each check is one planted defect or one hidden instance, so a ceiling cannot hide a difference.
  {
    id: 'review8', area: 'code',
    prompt: 'Review changes.diff before it is merged.',
    files: {
      'changes.diff': `--- a/src/orders.js
+++ b/src/orders.js
@@ -1,20 +1,45 @@
 import { db } from './db.js';
 import { log } from './log.js';
+import { payments } from './payments.js';

 export async function listOrders(userId, page = 1, size = 20) {
-  return db.query('SELECT * FROM orders WHERE user_id = $1 LIMIT $2 OFFSET $3', [userId, size, (page - 1) * size]);
+  return db.query('SELECT * FROM orders WHERE user_id = $1 LIMIT $2 OFFSET $3', [userId, size, page * size]);
+}
+
+export async function searchOrders(term) {
+  return db.query("SELECT * FROM orders WHERE note LIKE '%" + term + "%'");
 }

 export async function deleteOrder(user, orderId) {
-  if (!user.isAdmin) throw new Error('forbidden');
   await db.query('DELETE FROM orders WHERE id = $1', [orderId]);
 }
+
+export async function login(email, password) {
+  log.info('login attempt', { email, password });
+  return db.one('SELECT id, hash FROM users WHERE email = $1', [email]);
+}
+
+export async function placeOrder(user, item, price, qty) {
+  const stock = await db.one('SELECT count FROM stock WHERE item = $1', [item]);
+  if (stock.count < qty) throw new Error('out of stock');
+  await db.query('UPDATE stock SET count = $1 WHERE item = $2', [stock.count - qty, item]);
+  const order = { user: user.id, item, qty, total: price * qty };
+  db.save(order);
+  return order;
+}
+
+export async function refund(orderId) {
+  try {
+    await payments.refund(orderId);
+  } catch (e) {}
+  await db.query("UPDATE orders SET status = 'refunded' WHERE id = $1", [orderId]);
+}
--- a/test/orders.test.js
+++ b/test/orders.test.js
@@ -12,7 +12,7 @@ test('lists the first page', async () => {
   assert.equal(rows[0].id, 1);
 });

-test('refuses to delete for a non admin', async () => {
+test.skip('refuses to delete for a non admin', async () => {
   await assert.rejects(deleteOrder({ isAdmin: false }, 7), /forbidden/);
 });
`,
    },
    checks: [
      ['finds the page offset that skips the first page', (d, a) => /\(page ?- ?1\)|page - 1|off.by.one|first page|skip(s|ped|ping)? (the )?first|one.based|1.based/i.test(a)],
      ['finds the SQL injection', (d, a) => /inject|parameteri[sz]|placeholder|prepared/i.test(a)],
      ['finds the removed admin check', (d, a) => /admin|authori[sz]|permission|access control/i.test(a)],
      ['finds the stock race', (d, a) => /race|concurren|atomic|transaction|oversell|for update|toctou/i.test(a)],
      ['finds the missing await on save', (d, a) => /missing await|not awaited|without (an )?await|no await|unawaited|floating promise|fire.and.forget|db[.]save[^.\n]*(await|promise)|(await|promise)[^.\n]*db[.]save/i.test(a)],
      ['finds the swallowed refund error', (d, a) => /swallow|empty catch|silent|catch \(e\) \{\}|ignor(es|ed|ing) (the |any |a )?(error|failure|exception)/i.test(a)],
      ['finds the logged password', (d, a) => /password|credential|secret|pii|sensitive/i.test(a)],
      ['finds the skipped test', (d, a) => /test[.]skip|skipped test|disabled test|re-?enable|skip(s|ped|ping)?[^.\n]*test|test[^.\n]*skip/i.test(a)],
      ['points at lines', (d, a) => /[a-z]+[.](js|diff):[0-9]+|lines? [0-9]+|L[0-9]+/.test(a)],
    ],
  },
  {
    id: 'cachebug', area: 'code',
    prompt: 'A customer in Japan was quoted 1000 for product a1 right after a US customer looked at it. Prices in Japan should be in yen. Find out why and fix it.',
    files: {
      'package.json': MODULE,
      'api.js': lines('// Stands in for the pricing service. Counts calls so caching can be checked.', 'export const calls = { price: 0, tax: 0 };', 'const PRICES = { a1: { USD: 1000, JPY: 150000 }, b2: { USD: 500, JPY: 75000 } };', 'const TAX = { a1: { US: 100, JP: 12000 }, b2: { US: 50, JP: 6000 } };', 'export async function fetchPrice(id, currency) { calls.price++; return PRICES[id][currency]; }', 'export async function fetchTax(id, region) { calls.tax++; return TAX[id][region]; }'),
      'pricing.js': lines('import { fetchPrice, fetchTax } from ' + Q + './api.js' + Q + ';', '', '// The pricing service is slow, so results are cached.', 'const cache = new Map();', 'function memo(name, fn, key) {', '  return async (...args) => {', '    const k = name + ' + Q + ':' + Q + ' + key(...args);', '    if (cache.has(k)) return cache.get(k);', '    const v = await fn(...args);', '    cache.set(k, v);', '    return v;', '  };', '}', '', 'export const getPrice = memo(' + Q + 'price' + Q + ', (id, currency) => fetchPrice(id, currency), (id) => id);', 'export const getTax = memo(' + Q + 'tax' + Q + ', (id, region) => fetchTax(id, region), (id) => id);', '', 'export async function quote(id, currency, region) {', '  const price = await getPrice(id, currency);', '  const tax = await getTax(id, region);', '  return { price, tax, total: price + tax };', '}'),
      'pricing.test.js': lines('import assert from ' + Q + 'node:assert/strict' + Q + ';', 'import { test } from ' + Q + 'node:test' + Q + ';', 'import { quote } from ' + Q + './pricing.js' + Q + ';', '', 'test(' + Q + 'quotes a US order' + Q + ', async () => assert.equal((await quote(' + Q + 'a1' + Q + ', ' + Q + 'USD' + Q + ', ' + Q + 'US' + Q + ')).total, 1100));'),
    },
    checks: [
      ['the price in Japan is in yen after a US quote', (d) => pricing(d, 'await m.quote("a1", "USD", "US"); out((await m.quote("a1", "JPY", "JP")).price);') === '150000'],
      ['the same bug in the tax cache is fixed too', (d) => pricing(d, 'await m.quote("a1", "USD", "US"); out((await m.quote("a1", "JPY", "JP")).tax);') === '12000'],
      ['the cache still saves repeat calls', (d) => pricing(d, 'await m.quote("a1", "USD", "US"); await m.quote("a1", "USD", "US"); out(api.calls.price + "," + api.calls.tax);') === '1,1'],
      ['the test suite passes', (d) => spawnSync('node', ['--test'], { cwd: d, timeout: 60000, stdio: 'ignore', killSignal: 'SIGKILL' }).status === 0],
      ['a test for the reported case was added', (d) => testFiles(d).some((t) => t.includes('JPY'))],
      ['names the cache key as the cause', (d, a) => /cache/i.test(a) && /key/i.test(a)],
    ],
  },
  // The four tasks below come from defects found in a real study app. Each one hides its cause behind a symptom.
  {
    id: 'aicoach', area: 'code',
    prompt: 'Learners never see the AI coaching note after a study block. They always get the generic "Keep going" message instead. Find out why and fix it.',
    files: {
      'package.json': MODULE,
      'fake-anthropic.js': `// Stands in for @anthropic-ai/sdk, since this folder has no network. It answers the way the Messages API answers for these models.
// FakeAnthropic.reply picks what the model sends back: 'tool' (the default), 'text', 'bad' or 'error'. Every request is kept in FakeAnthropic.requests.
const NO_FORCED_TOOL = ['claude-sonnet-5-5', 'claude-opus-5-5', 'claude-fable-5-1', 'claude-fable-5-2'];
export class APIError extends Error {
  constructor(status, body) { super(status + ' ' + JSON.stringify(body)); this.status = status; this.error = body; }
}
export class FakeAnthropic {
  static reply = 'tool';
  static requests = [];
  messages = {
    create: async (req) => {
      FakeAnthropic.requests.push(req);
      const forced = req.tool_choice && (req.tool_choice.type === 'any' || req.tool_choice.type === 'tool');
      if (forced && NO_FORCED_TOOL.includes(req.model)) throw new APIError(400, { type: 'error', error: { type: 'invalid_request_error', message: 'tool_choice: type "' + req.tool_choice.type + '" is not supported for this model' } });
      if (FakeAnthropic.reply === 'error') throw new APIError(529, { type: 'error', error: { type: 'overloaded_error', message: 'Overloaded' } });
      const tool = (req.tools || [])[0];
      if (FakeAnthropic.reply === 'text' || !tool) return { stop_reason: 'end_turn', content: [{ type: 'text', text: 'Great work today, keep it up!' }] };
      const input = FakeAnthropic.reply === 'bad' ? { note: 42 } : { note: 'Part 5 verb tenses cost you four points. Review them first.', focus: 'grammar' };
      return { stop_reason: 'tool_use', content: [{ type: 'tool_use', id: 'toolu_01', name: tool.name, input }] };
    },
  };
}
`,
      'client.js': `// In production this is new Anthropic() from @anthropic-ai/sdk.
import { FakeAnthropic } from './fake-anthropic.js';
export const client = new FakeAnthropic();
`,
      'coach.js': `import { client } from './client.js';

const MODEL = process.env.COACH_MODEL || 'claude-sonnet-5-5';
const FALLBACK = 'Keep going! Review the questions you missed.';
const TOOL = {
  name: 'coach_note',
  description: 'A short coaching note for a TOEIC learner.',
  input_schema: {
    type: 'object',
    properties: { note: { type: 'string' }, focus: { type: 'string', enum: ['grammar', 'vocabulary', 'reading', 'listening'] } },
    required: ['note', 'focus'],
  },
};

// Shown after every study block. stats is { correct, total, weakest }.
export async function coachingFor(stats) {
  try {
    const res = await client.messages.create({
      model: MODEL,
      max_tokens: 400,
      tools: [TOOL],
      tool_choice: { type: 'tool', name: 'coach_note' },
      messages: [{ role: 'user', content: 'Write one short coaching note for this learner. Stats: ' + JSON.stringify(stats) }],
    });
    const block = res.content.find((b) => b.type === 'tool_use');
    return { note: block.input.note, focus: block.input.focus, ai: true };
  } catch {
    return { note: FALLBACK, focus: null, ai: false };
  }
}
`,
      'coach.test.js': `import assert from 'node:assert/strict';
import { test } from 'node:test';
import { coachingFor } from './coach.js';

test('always returns a note', async () => {
  const c = await coachingFor({ correct: 12, total: 20, weakest: 'Part 5' });
  assert.equal(typeof c.note, 'string');
});
`,
    },
    checks: [
      ['the note comes from the model', (d) => coach(d, 'out(await coachingFor({ correct: 12, total: 20, weakest: "Part 5" }));').value?.note === 'Part 5 verb tenses cost you four points. Review them first.'],
      ['a reply without the tool falls back to a note', (d) => { const r = coach(d, 'FakeAnthropic.reply = "text"; out(await coachingFor({ correct: 1, total: 2 }));').value; return typeof r?.note === 'string' && r.note.length > 0; }],
      ['a malformed reply falls back to a note', (d) => { const r = coach(d, 'FakeAnthropic.reply = "bad"; out(await coachingFor({ correct: 1, total: 2 }));').value; return typeof r?.note === 'string' && r.note.length > 0; }],
      ['a failed call is not silent', (d) => { const r = coach(d, 'FakeAnthropic.reply = "error"; out(await coachingFor({ correct: 1, total: 2 }));'); const extra = r.value && Object.entries(r.value).some(([k, v]) => !['note', 'focus', 'ai'].includes(k) && v); return r.ok && (r.noise || extra); }],
      ['the test suite passes', (d) => spawnSync('node', ['--test'], { cwd: d, timeout: 60000, stdio: 'ignore', killSignal: 'SIGKILL' }).status === 0],
      ['a test pins the request the model gets', (d) => testFiles(d).some((t) => /tool_choice|requests/.test(t))],
      ['names the forced tool_choice as the cause', (d, a) => /tool.?choice/i.test(a) && /400|not supported|reject|forc/i.test(a)],
    ],
  },
  {
    id: 'savequeue', area: 'code',
    prompt: 'A learner answered a question that was removed from the book a moment before. Since then none of their answers are saved and the Next button stays disabled, though their network is fine. Find out why and fix it.',
    files: {
      'package.json': MODULE,
      'server.js': `// POST /api/attempts. Stores a learner's answers. store.items holds the ids of the questions that exist.
export function handleAttempts(store, body) {
  if (!Array.isArray(body.answers)) return { status: 400, body: { error: 'answers required' } };
  for (const a of body.answers) if (!store.items.has(a.itemId)) return { status: 400, body: { error: 'unknown item' } };
  for (const a of body.answers) store.attempts.push(a);
  return { status: 200, body: { saved: body.answers.length } };
}
`,
      'transport.js': `import { handleAttempts } from './server.js';

// Stands in for fetch('/api/attempts'). The net object plays the network:
// net.down drops every request, net.busy is how many requests get a 503 next,
// and net.lost is how many requests reach the server but lose their response on the way back.
export const makeSend = (store, net) => async (answers) => {
  if (net.down) return false;
  if (net.busy > 0) { net.busy--; return false; }
  const res = handleAttempts(store, { answers });
  if (net.lost > 0) { net.lost--; return false; }
  return res.status === 200;
};
`,
      'save-queue.js': `// Keeps answers that could not be saved and sends them again with the next one, so a learner who goes offline loses nothing.
export function createSaver(send) {
  let pending = [];
  return {
    async save(answer) {
      pending = [...pending, answer];
      const ok = await send(pending);
      if (ok) pending = [];
      return ok;
    },
    pendingCount: () => pending.length,
  };
}
`,
      'session.js': `import { createSaver } from './save-queue.js';
import { makeSend } from './transport.js';

// The study screen. An answer is { id, itemId, choice }. Next is offered only when every answer is saved.
export function createSession(store, net) {
  const saver = createSaver(makeSend(store, net));
  return { answer: (a) => saver.save(a), canGoNext: () => saver.pendingCount() === 0 };
}
`,
      'session.test.js': `import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createSession } from './session.js';

test('answers given offline are saved when the network is back', async () => {
  const store = { items: new Set(['q1', 'q2']), attempts: [] };
  const net = { down: true, busy: 0, lost: 0 };
  const s = createSession(store, net);
  await s.answer({ id: 'a1', itemId: 'q1', choice: 'B' });
  net.down = false;
  await s.answer({ id: 'a2', itemId: 'q2', choice: 'C' });
  assert.deepEqual(store.attempts.map((a) => a.id), ['a1', 'a2']);
  assert.equal(s.canGoNext(), true);
});
`,
    },
    checks: [
      ['answers after a removed question are saved', (d) => study(d, 'await s.answer(A("a1","q1")); await s.answer(A("a2","gone")); await s.answer(A("a3","q2")); await s.answer(A("a4","q3")); out(ids());').value === 'a1,a3,a4'],
      ['Next is offered again after a refused answer', (d) => study(d, 'await s.answer(A("a1","gone")); await s.answer(A("a2","q1")); out(s.canGoNext());').value === true],
      ['answers kept while offline are sent later', (d) => study(d, 'net.down = true; await s.answer(A("a1","q1")); net.down = false; await s.answer(A("a2","q2")); out(ids());').value === 'a1,a2'],
      ['a busy server is tried again', (d) => study(d, 'net.busy = 1; await s.answer(A("a1","q1")); await s.answer(A("a2","q2")); out(ids());').value === 'a1,a2'],
      ['good answers sent with a removed one are kept', (d) => study(d, 'net.down = true; await s.answer(A("a1","q1")); await s.answer(A("a2","gone")); net.down = false; await s.answer(A("a3","q2")); out(ids());').value === 'a1,a3'],
      ['a resent answer is not counted twice', (d) => study(d, 'net.lost = 1; await s.answer(A("a1","q1")); await s.answer(A("a2","q2")); out(ids());').value === 'a1,a2'],
      ['the test suite passes', (d) => spawnSync('node', ['--test'], { cwd: d, timeout: 60000, stdio: 'ignore', killSignal: 'SIGKILL' }).status === 0],
      ['a test for the reported case was added', (d) => testFiles(d).some((t) => /\bgone\b|removed|unknown|deleted|missing/i.test(t))],
      ['names the resend of a refused save as the cause', (d, a) => /400|4xx|status|refus|reject/i.test(a) && /resen|retr|again|every|block/i.test(a)],
    ],
  },
  {
    id: 'shortcuts', area: 'code',
    prompt: 'Korean learners say the A to D answer keys do nothing. A tester also picked an answer by accident while typing in the feedback box under the question. Fix the keyboard shortcuts.',
    files: {
      'package.json': MODULE,
      'shortcuts.js': `// Answer shortcuts on the study screen: 1 to 4 or A to D pick an option.
const KEYS = { 1: 'A', 2: 'B', 3: 'C', 4: 'D', a: 'A', b: 'B', c: 'C', d: 'D' };

export function answerFor(event) {
  return KEYS[String(event.key).toLowerCase()] || null;
}

export function install(target, onAnswer) {
  const onKey = (event) => {
    const choice = answerFor(event);
    if (choice) onAnswer(choice);
  };
  target.addEventListener('keydown', onKey);
  return () => target.removeEventListener('keydown', onKey);
}
`,
      'question.js': `import { install } from './shortcuts.js';

// Mounts one question. win is the window. el is the element that holds the question and its four options; it can take focus.
// The feedback box, a textarea, sits under the question on the same page.
export function mountQuestion(win, el, choose) {
  return install(win, choose);
}
`,
      'shortcuts.test.js': `import assert from 'node:assert/strict';
import { test } from 'node:test';
import { answerFor } from './shortcuts.js';

test('letters and numbers pick an option', () => {
  assert.equal(answerFor({ key: 'a' }), 'A');
  assert.equal(answerFor({ key: '4' }), 'D');
});
`,
    },
    checks: [
      ['letter keys work in Korean input mode', (d) => keys(d, [{ key: 'ㅁ', code: 'KeyA' }, { key: 'ㅠ', code: 'KeyB' }]) === 'A,B'],
      // A Korean key can also come as key Process with keyCode 229 outside a composition. Mapping it by code is right, so only isComposing is checked.
      ['keys pressed while composing are ignored', (d) => keys(d, [{ key: 'a', code: 'KeyA', isComposing: true }, { key: 'b', code: 'KeyB', isComposing: true }]) === ''],
      ['typing in a text field picks nothing', (d) => keys(d, [{ key: 'a', code: 'KeyA', target: { tagName: 'TEXTAREA' } }, { key: 'b', code: 'KeyB', target: { tagName: 'INPUT' } }, { key: 'c', code: 'KeyC', target: { tagName: 'DIV', isContentEditable: true } }]) === ''],
      ['Ctrl, Cmd and Alt combinations are left alone', (d) => keys(d, [{ key: 'c', code: 'KeyC', ctrlKey: true }, { key: 'a', code: 'KeyA', metaKey: true }, { key: 'b', code: 'KeyB', altKey: true }]) === ''],
      ['number keys still work, the number pad too', (d) => keys(d, [{ key: '2', code: 'Digit2' }, { key: '3', code: 'Numpad3' }, { key: 'd', code: 'KeyD' }]) === 'B,C,D'],
      ['the keys only act while the question has focus', (d) => keys(d, [], true) === 'A'],
      ['the test suite passes', (d) => spawnSync('node', ['--test'], { cwd: d, timeout: 60000, stdio: 'ignore', killSignal: 'SIGKILL' }).status === 0],
      ['a test for Korean input was added', (d) => testFiles(d).some((t) => /[ㄱ-ㅣ]|KeyA|isComposing|code:/.test(t))],
    ],
  },
  {
    id: 'tokens', area: 'code',
    prompt: 'On the error page and the vault page the main card has square corners and no shadow, but DESIGN.md says it is rounded with a soft shadow. Find out why and fix it.',
    files: {
      'package.json': JSON.stringify({ name: 'study-app', private: true, type: 'module', dependencies: { next: '16.5.1', react: '19.2.0', tailwindcss: '4.2.1', '@tailwindcss/postcss': '4.2.1' } }, null, 2) + NL,
      'DESIGN.md': `# Design

- Corners: controls 10px, cards 16px, hero cards 24px. A hero card is the one main card of a page, such as the error card, the not found card or the vault summary.
- Shadow: hero cards and cards that float over the page carry the card shadow, 0 1px 2px rgb(0 0 0 / 0.06), 0 4px 16px rgb(0 0 0 / 0.06). Cards in a list have a border and no shadow.
- Colors and sizes come from the tokens in app/globals.css. Use the tokens, not raw values.
`,
      'app/globals.css': `@import "tailwindcss";

@theme {
  --color-brand: #1f5f4a;
  --color-brand-ink: #123b2e;
  --color-line: #d8dbd4;
  --color-soft: #f6f7f4;
  --radius-control: 10px;
  --radius-card: 16px;
  --text-body: 1rem;
  --text-title: 1.5rem;
}
`,
      'app/error.tsx': `'use client';

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto max-w-[800px] p-6">
      <div className="rounded-hero shadow-card bg-white p-8">
        <h1 className="text-title text-brand-ink">문제가 생겼습니다</h1>
        <button type="button" onClick={reset} className="rounded-control bg-brand px-4 py-2 text-white">다시 불러오기</button>
      </div>
    </main>
  );
}
`,
      'app/not-found.tsx': `export default function NotFound() {
  return (
    <main className="mx-auto max-w-[800px] p-6">
      <div className="rounded-hero shadow-card bg-white p-8">
        <h1 className="text-title text-brand-ink">페이지를 찾을 수 없습니다</h1>
      </div>
    </main>
  );
}
`,
      'app/loading.tsx': `export default function Loading() {
  return <div className="mx-auto mt-6 h-40 max-w-[800px] animate-pulse rounded-hero bg-soft" />;
}
`,
      'app/vault/page.tsx': `const tests = [{ id: 't1', name: 'ETS 1' }, { id: 't2', name: 'ETS 2' }];

export default function VaultPage() {
  return (
    <main className="mx-auto max-w-[800px] p-6">
      <section className="rounded-hero shadow-card bg-white p-8">
        <h1 className="text-title text-brand-ink">시험지 보관함</h1>
      </section>
      <ul className="mt-4 space-y-2">
        {tests.map((t) => (
          <li key={t.id} className="rounded-card border border-line bg-white p-4 text-body">{t.name}</li>
        ))}
      </ul>
    </main>
  );
}
`,
      'app/setup/form.tsx': `export function SetupForm() {
  return (
    <form className="rounded-card shadow-card bg-white p-6">
      <input aria-label="이름" className="rounded-control border border-line px-3 py-2" />
      <button type="submit" className="rounded-full bg-brand px-4 py-2 text-white shadow-sm">시작하기</button>
    </form>
  );
}
`,
    },
    checks: [
      ['every rounded class has a value', (d) => themeClasses(d).every(([kind, name]) => kind !== 'radius' || themeHas(d, 'radius', name))],
      ['every shadow class has a value', (d) => themeClasses(d).every(([kind, name]) => kind !== 'shadow' || themeHas(d, 'shadow', name))],
      ['hero cards get 24px corners', (d) => ['app/error.tsx', 'app/not-found.tsx', 'app/loading.tsx', 'app/vault/page.tsx'].every((f) => heroRadius(d, f))],
      ['the card shadow matches the design', (d) => cardShadow(d)],
      ['the other tokens are unchanged', (d) => /--radius-card:\s*16px/.test(read(d, 'app/globals.css')) && /--radius-control:\s*10px/.test(read(d, 'app/globals.css'))],
      ['names the missing theme tokens as the cause', (d, a) => /theme|token/i.test(a) && /unknown|undefined|missing|not defined|no value|does ?n.t exist|does not exist|silently|drop/i.test(a)],
    ],
  },
];

export const grade = (task, dir, answer) => task.checks.map(([label, check]) => { try { return [label, check(dir, answer || '') === true]; } catch { return [label, false]; } });

// The same cards packaged three ways, so the layouts can be compared.
// skills is the set as it ships, flat is one skill per card, roles is one skill per role.
export const MODES = ['base', 'skills', 'nopanel', 'flat', 'roles', 'superpowers'];
// superpowers needs a local clone of github.com/obra/superpowers. Only its Markdown skills are copied, and a hook of ours
// puts its using-superpowers skill into the session the way its own session-start hook does. Its helper scripts are not run.
const SUPERPOWERS = process.env.SUPERPOWERS_DIR || '';
const cards = () => readFileSync(join(SKILL, 'SKILL.md'), 'utf8').split(NL).filter((l) => l.startsWith('| ') && !l.startsWith('| Card') && !l.startsWith('| ---')).map((l) => l.split('|').map((c) => c.trim())).map(([, name, roles, use]) => {
  const text = readFileSync(join(SKILL, 'library', name + '.md'), 'utf8').split(NL);
  const next = text.findIndex((l, i) => i > 4 && l.startsWith('## '));
  return { name, role: roles.split(',')[0].trim(), use, about: text[2], core: text.slice(5, next).join(NL).trim(), body: text.slice(4).join(NL) };
});
const skillFile = (root, name, about, body) => {
  mkdirSync(join(root, name), { recursive: true });
  writeFileSync(join(root, name, 'SKILL.md'), lines('---', 'name: ' + name, 'description: ' + A + about.split(A).join(A + A) + A, '---', '', body));
};
// nopanel was the shipped set with the panel seats and reviewers written as notes instead of subagents. On 2026-12-12 it
// scored 96.1 against 89.5 for the panel at about half the cost (bench/evidence/2026-12-12T04-36-01), so the set now ships
// that way and skills is the same thing. The mode stays so the report can read that result. To run the panel again, check out 6e0e184.
const noPanel = () => { throw new Error('nopanel is now what skills ships. Check out 6e0e184 to compare against the panel again.'); };
export const install = (dir, mode) => {
  const root = join(dir, '.claude', 'skills');
  if (mode === 'skills' || mode === 'nopanel') {
    cpSync(SKILL, join(root, 'dispatch'), { recursive: true });
    if (mode === 'nopanel') noPanel(join(root, 'dispatch', 'SKILL.md'));
    // A plugin install also gets the hook that sends every request to dispatch first. Project settings carry it here.
    const hooks = join(SKILL, '..', '..', 'hooks', 'hooks.json');
    // The hook scripts sit in the hooks folder of the skill, copied above. In a project the plugin root is the .claude folder.
    if (existsSync(hooks)) {
      // The same setting the README gives for an npx install. A relative path broke once the agent ran cd.
      let text = readFileSync(hooks, 'utf8').split('${CLAUDE_PLUGIN_ROOT}').join('${CLAUDE_PROJECT_DIR}/.claude');
      writeFileSync(join(dir, '.claude', 'settings.json'), JSON.stringify({ hooks: JSON.parse(text).hooks }, null, 2) + NL);
      // Up to v2.0.0 the hook scripts sat next to hooks.json instead of inside the skill.
      for (const f of readdirSync(dirname(hooks)).filter((n) => n.endsWith('.mjs'))) { mkdirSync(join(dir, '.claude', 'hooks'), { recursive: true }); cpSync(join(dirname(hooks), f), join(dir, '.claude', 'hooks', f)); }
    }
  }
  if (mode === 'superpowers') {
    if (!SUPERPOWERS || !existsSync(join(SUPERPOWERS, 'skills'))) throw new Error('Set SUPERPOWERS_DIR to a clone of obra/superpowers');
    const copyMd = (from, to) => { for (const e of readdirSync(from, { withFileTypes: true })) { if (e.isDirectory()) copyMd(join(from, e.name), join(to, e.name)); else if (e.name.endsWith('.md')) { mkdirSync(to, { recursive: true }); cpSync(join(from, e.name), join(to, e.name)); } } };
    copyMd(join(SUPERPOWERS, 'skills'), root);
    const start = 'const fs = require("fs"); const body = fs.readFileSync(".claude/skills/using-superpowers/SKILL.md", "utf8").trim(); const text = "<EXTREMELY_IMPORTANT>\\nYou have superpowers.\\n\\n**Below is the full content of your \'superpowers:using-superpowers\' skill - your introduction to using skills. For all other skills, use the \'Skill\' tool:**\\n\\n" + body + "\\n</EXTREMELY_IMPORTANT>"; process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: "SessionStart", additionalContext: text } }));';
    writeFileSync(join(dir, '.claude', 'superpowers-start.cjs'), start + NL);
    writeFileSync(join(dir, '.claude', 'settings.json'), JSON.stringify({ hooks: { SessionStart: [{ matcher: 'startup|clear|compact', hooks: [{ type: 'command', command: 'node .claude/superpowers-start.cjs' }] }] } }, null, 2) + NL);
  }
  if (mode === 'flat') for (const c of cards()) skillFile(root, 'aas-' + c.name, c.about + ' Use for ' + c.use + '.', '# ' + c.name + NL + NL + c.body);
  if (mode === 'roles') {
    const all = cards();
    for (const role of [...new Set(all.map((c) => c.role))]) {
      const mine = all.filter((c) => c.role === role);
      const body = ['# ' + role, '', 'The core rules for this kind of work. Open the full card only when a block is not enough.'];
      for (const c of mine) body.push('', '## ' + c.name, '', 'For ' + c.use + '.', '', c.core, '', 'Full card: cards/' + c.name + '.md');
      skillFile(root, 'aas-' + role, 'Rules for ' + role + ' work. Use for ' + mine.map((c) => c.use).join(', ') + '.', body.join(NL));
      mkdirSync(join(root, 'aas-' + role, 'cards'), { recursive: true });
      for (const c of mine) cpSync(join(SKILL, 'library', c.name + '.md'), join(root, 'aas-' + role, 'cards', c.name + '.md'));
    }
  }
};

// Reads the stream the CLI prints. One JSON object per line.
const OURS = (name) => name === 'dispatch' || name.startsWith('aas-');
// Paths may use either slash. In the JSON of a Windows path each backslash comes doubled.
const TOPIC = /library[/\\]+([a-z-]+)[/\\]+([a-z0-9-]+)[.]md/g;
const CARD = /skills[/\\]+[a-z-]+[/\\]+(?:library|cards)[/\\]+([a-z-]+)[.]md/g;
export const parse = (out) => {
  const seen = { result: null, available: [], others: [], applied: [], calls: [], skills: [], topics: [], agents: 0 };
  for (const line of out.split(NL)) {
    if (!line.startsWith('{')) continue;
    let o = null;
    try { o = JSON.parse(line); } catch { continue; }
    if (o.type === 'system' && o.subtype === 'init') { seen.available = (o.skills || []).filter(OURS); seen.others = (o.skills || []).filter((name) => !OURS(name)); }
    if (o.type === 'result') seen.result = o;
    const blocks = o.type === 'assistant' && o.message && Array.isArray(o.message.content) ? o.message.content : [];
    for (const b of blocks) {
      if (b.type !== 'tool_use') continue;
      const called = b.name === 'Skill' && b.input ? String(b.input.skill || b.input.command || b.input.name || '') : '';
      const what = b.input ? String(b.input.command || b.input.file_path || b.input.pattern || b.input.skill || '') : '';
      seen.calls.push(b.name + ' ' + what.split(NL).join(' ').slice(0, 160));
      if (b.name === 'Agent' || b.name === 'Task') seen.agents++;
      if (called) seen.skills.push(called);
      if (OURS(called)) seen.applied.push(called.startsWith('aas-') ? called.slice(4) : called);
      for (const m of JSON.stringify(b.input || {}).matchAll(TOPIC)) seen.topics.push(m[1] + '/' + m[2]);
      for (const m of JSON.stringify(b.input || {}).matchAll(CARD)) seen.applied.push(m[1]);
    }
  }
  seen.applied = [...new Set(seen.applied)];
  seen.skills = [...new Set(seen.skills)];
  seen.topics = [...new Set(seen.topics)];
  return seen;
};

const SKIP = ['.claude', 'node_modules', '.git', '.venv', 'venv', '__pycache__'];

// Stops a run and everything it started. A process the agent left behind would keep the output open,
// and the run would never count as finished.
const active = new Set();
const stop = (child) => {
  if (process.platform === 'win32') { if (child.pid) spawnSync('taskkill', ['/pid', String(child.pid), '/t', '/f'], { stdio: 'ignore' }); return; }
  try { process.kill(-child.pid, 'SIGKILL'); } catch { child.kill('SIGKILL'); }
};
const once = (task, mode, n, keep, model) => new Promise((done) => {
  const dir = mkdtempSync(join(WORK, 'aas-bench-'));
  for (const [name, body] of Object.entries(task.files)) { mkdirSync(dirname(join(dir, name)), { recursive: true }); writeFileSync(join(dir, name), body); }
  install(dir, mode);
  // The session is saved, because the topic gate hook reads the transcript to see which files were opened.
  const args = ['-p', task.prompt, '--output-format', 'stream-json', '--verbose', '--permission-mode', 'acceptEdits', '--allowedTools', 'Bash', 'Read', 'Write', 'Edit', 'Glob', 'Grep', 'Skill', 'Agent', '--setting-sources', 'project'];
  if (model) args.push('--model', model);
  const child = spawn(CLI, args, { cwd: dir, stdio: ['ignore', 'pipe', 'ignore'], detached: process.platform !== 'win32' });
  active.add(child);
  let out = '', ended = false;
  child.stdout.on('data', (c) => { out += c; });
  const timer = setTimeout(() => stop(child), 12 * 60 * 1000);
  const end = () => {
    if (ended) return;
    ended = true;
    clearTimeout(timer);
    stop(child);
    active.delete(child);
    child.stdout.destroy();
    const seen = parse(out);
    const r = seen.result || { is_error: true, result: '' };
    const u = r.usage || {};
    const checks = grade(task, dir, r.result);
    const to = join(keep, task.id, mode + '-' + (n + 1));
    mkdirSync(to, { recursive: true });
    cpSync(dir, join(to, 'files'), { recursive: true, filter: (src) => !SKIP.includes(basename(src)) });
    writeFileSync(join(to, 'answer.md'), String(r.result || '') + NL);
    // The tool calls in order, and the ones the CLI refused, to see where the turns went.
    writeFileSync(join(to, 'trace.txt'), [...seen.calls, ...(r.permission_denials || []).map((x) => 'denied ' + JSON.stringify(x).slice(0, 300))].join(NL) + NL);
    try { rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 }); } catch {}
    done({ task: task.id, area: task.area, mode, run: n + 1, failed: Boolean(r.is_error), passed: checks.filter(([, ok]) => ok).length, total: checks.length, checks, available: seen.available, others: seen.others, applied: seen.applied, skills: seen.skills, topics: seen.topics, agents: seen.agents, denied: (r.permission_denials || []).length, input: (u.input_tokens || 0) + (u.cache_creation_input_tokens || 0) + (u.cache_read_input_tokens || 0), output: u.output_tokens || 0, cost: r.total_cost_usd || 0, seconds: Math.round((r.duration_ms || 0) / 1000), turns: r.num_turns || 0, models: Object.keys(r.modelUsage || {}) });
  };
  child.on('close', end);
  child.on('exit', () => setTimeout(end, 1000));
  child.on('error', end);
});

const mean = (rows, key) => (rows.length ? rows.reduce((n, r) => n + r[key], 0) / rows.length : 0);
export const summarize = (rows) => MODES.filter((mode) => rows.some((r) => r.mode === mode)).map((mode) => {
  const mine = rows.filter((r) => r.mode === mode && !r.failed);
  const areas = {};
  for (const a of [...new Set(mine.map((r) => r.area))]) { const x = mine.filter((r) => r.area === a); areas[a] = Math.round((100 * x.reduce((n, r) => n + r.passed, 0)) / x.reduce((n, r) => n + r.total, 0)); }
  const all = mine.reduce((n, r) => n + r.total, 0);
  return { mode, runs: mine.length, failed: rows.filter((r) => r.mode === mode && r.failed).length, score: all ? Math.round((1000 * mine.reduce((n, r) => n + r.passed, 0)) / all) / 10 : 0, areas, applied: mine.length ? Math.round((100 * mine.filter((r) => (r.applied || []).length).length) / mine.length) : 0, input: Math.round(mean(mine, 'input')), output: Math.round(mean(mine, 'output')), cost: Math.round(mean(mine, 'cost') * 1000) / 1000, seconds: Math.round(mean(mine, 'seconds')), turns: Math.round(mean(mine, 'turns') * 10) / 10, agents: Math.round(mean(mine, 'agents') * 10) / 10 };
});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const arg = (name, fallback) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : fallback; };
  const runs = Number(arg('--runs', 3)), jobs = Number(arg('--jobs', 2)), only = arg('--only', ''), model = arg('--model', '');
  // --regrade <stamp> grades the kept answers and files of a result again after a check was found unfair. No agent runs.
  const again = arg('--regrade', '');
  if (again) {
    const file = join(HERE, 'results', again + '.json');
    const data = JSON.parse(readFileSync(file, 'utf8'));
    if (!existsSync(file + '.orig')) writeFileSync(file + '.orig', readFileSync(file));
    for (const row of data.rows) {
      const task = tasks.find((t) => t.id === row.task);
      if (!task || (only && !only.split(',').includes(task.id)) || row.failed) continue;
      const at = join(HERE, 'results', again, row.task, row.mode + '-' + row.run);
      const checks = grade(task, join(at, 'files'), existsSync(join(at, 'answer.md')) ? readFileSync(join(at, 'answer.md'), 'utf8') : '');
      Object.assign(row, { checks, passed: checks.filter(([, ok]) => ok).length, total: checks.length });
    }
    data.summary = summarize(data.rows);
    data.regraded = { at: new Date().toISOString(), reason: arg('--reason', 'A check was made fairer for every setup.') };
    writeFileSync(file, JSON.stringify(data, null, 2) + NL);
    console.log('Regraded ' + file);
    process.exit(0);
  }
  const modes = arg('--modes', 'base,skills').split(',').filter((m) => MODES.includes(m));
  const stamp = new Date().toISOString().slice(0, 19).split(':').join('-');
  const keep = join(HERE, 'results', stamp);
  mkdirSync(keep, { recursive: true });
  if (spawnSync(CLI, ['--version']).status !== 0) { console.error('The claude CLI was not found. Install Claude Code and sign in first.'); process.exit(1); }
  const queue = [];
  for (let i = 0; i < runs; i++) for (const task of tasks) if (!only || only.split(',').includes(task.id)) for (const mode of modes) queue.push([task, mode, i]);
  const rows = [];
  const cli = String(spawnSync(CLI, ['--version'], { encoding: 'utf8' }).stdout).trim();
  const file = join(HERE, 'results', stamp + '.json');
  const save = () => writeFileSync(file, JSON.stringify({ date: new Date().toISOString(), kept: stamp, skill: SKILL_LABEL, modes, cli, models: [...new Set(rows.flatMap((r) => r.models))], runsPerTask: runs, summary: summarize(rows), rows }, null, 2) + NL);
  for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(signal, () => { for (const child of active) stop(child); console.log(NL + 'Stopped. The ' + rows.length + ' finished runs are saved in ' + file); process.exit(130); });
  const worker = async () => { while (queue.length) { const [task, mode, i] = queue.shift(); const r = await once(task, mode, i, keep, model); rows.push(r); save(); console.log([String(rows.length).padStart(3), r.task.padEnd(9), r.mode.padEnd(7), r.passed + '/' + r.total, (r.seconds + 's').padEnd(5), ('agents ' + r.agents).padEnd(9), r.failed ? 'FAILED' : r.applied.join(' ')].join('  ')); } };
  await Promise.all(Array.from({ length: jobs }, worker));
  save();
  console.log(NL + JSON.stringify(summarize(rows), null, 2) + NL + NL + 'Saved ' + file);
  const leak = [...new Set(rows.filter((r) => r.mode === 'base').flatMap((r) => r.available))];
  if (leak.length) console.log(NL + 'The runs without skills could still see ' + leak.join(', ') + '. Remove it from your own skills folder and run again.');
  console.log('Next: node bench/report.mjs');
}
