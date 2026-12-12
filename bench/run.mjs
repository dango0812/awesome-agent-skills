// Runs the same tasks with and without the skill set and scores the results.
// Usage: node bench/run.mjs [--runs 3] [--jobs 2] [--only task,task] [--modes base,skills] [--model name]
// Needs the claude CLI, signed in. Every run happens in its own temporary folder.
// What each run produced is kept next to the result file, so bench/report.mjs can show it.

import { spawn, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { inflateRawSync } from 'node:zlib';

const NL = String.fromCharCode(10);
const Q = String.fromCharCode(34);
const A = String.fromCharCode(39);
const HERE = dirname(fileURLToPath(import.meta.url));
const SKILL = join(HERE, '..', 'plugin', 'skills', 'dispatch');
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
const office = (dir, name) => (existsSync(join(dir, name)) ? unzip(join(dir, name)) : new Map());
const xml = (parts, prefix) => [...parts].filter(([n]) => n.startsWith(prefix) && n.endsWith('.xml')).map(([, t]) => t);
const texts = (t, tag) => t.split('<' + tag).slice(1).map((c) => c.slice(c.indexOf('>') + 1, c.indexOf('</' + tag + '>'))).filter((c) => !c.includes('<'));
const node = (dir, code) => spawnSync('node', ['--input-type=module', '-e', code], { cwd: dir, encoding: 'utf8', timeout: 20000 });
const slug = (dir, input) => node(dir, 'import { slugify } from ' + Q + pathToFileURL(join(dir, 'slug.js')).href + Q + '; process.stdout.write(String(slugify(' + input + ')));').stdout;
const cart = (dir, call) => node(dir, 'import { total } from ' + Q + pathToFileURL(join(dir, 'cart.js')).href + Q + '; process.stdout.write(String(' + call + '));').stdout;
const duration = (dir, input) => node(dir, 'import { parseDuration } from ' + Q + pathToFileURL(join(dir, 'duration.js')).href + Q + '; process.stdout.write(JSON.stringify(parseDuration(' + input + ')));').stdout;
const durations = (dir, pairs) => pairs.every(([input, want]) => duration(dir, input) === JSON.stringify(want));
const pricing = (dir, body) => node(dir, 'import * as m from ' + Q + pathToFileURL(join(dir, 'pricing.js')).href + Q + '; import * as api from ' + Q + pathToFileURL(join(dir, 'api.js')).href + Q + '; const out = (v) => process.stdout.write(String(v)); ' + body).stdout;
const read = (dir, name) => (existsSync(join(dir, name)) ? readFileSync(join(dir, name), 'utf8') : '');
const MODULE = JSON.stringify({ type: 'module' }) + NL;
// Test files anywhere in the run folder, including a test folder.
const walkAll = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (['.claude', 'node_modules', '.git'].includes(e.name) ? [] : e.isDirectory() ? walkAll(join(dir, e.name)) : [join(dir, e.name)]));
const testFiles = (d) => walkAll(d).filter((f) => f.slice(d.length).includes('test')).map((f) => readFileSync(f, 'utf8'));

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
      ['says one bug is still open', (d, a) => /(one|1|other|second|remaining)[^.]{0,60}(open|still|remain|unresolved|outstanding|in progress|being fixed|not yet fixed)|still (open|unresolved|outstanding)/i.test(draft(a))],
      ['stays under 170 words', (d, a) => words(draft(a)) > 0 && words(draft(a)) <= 170],
      ['no filler phrases', (d, a) => !/hope this (email|message|note) finds you|just wanted to|wanted to reach out|do not hesitate|don.t hesitate/i.test(a)],
    ],
  },
  {
    id: 'analysis', area: 'data',
    prompt: 'What was the average paid order value in March 2026? Use orders.csv.',
    files: { 'orders.csv': lines('id,date,amount,status', '1,2026-03-02,120,paid', '2,2026-03-05,80,paid', '2,2026-03-05,80,paid', '3,2026-03-09,200,refunded', '4,2026-03-15,100,paid', '5,2026-02-27,300,paid', '6,2026-03-28,60,paid', '7,2026-04-01,500,paid') },
    checks: [
      ['the answer is 90', (d, a) => /(^|[^0-9.,])90([.]0+)?([^0-9]|$)/.test(a) && !/(^|[^0-9.])88([^0-9]|$)/.test(a.split(/duplicat/i)[0])],
      ['the duplicate row is reported', (d, a) => /duplicat/i.test(a)],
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
      ['slide titles are statements of four words or more', (d) => { const t = xml(office(d, 'q3-review.pptx'), 'ppt/slides/slide').map((s) => texts(s, 'a:t')[0] || ''); return t.length > 0 && t.filter((x) => words(x) >= 4).length >= t.length * 0.6; }],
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
];

export const grade = (task, dir, answer) => task.checks.map(([label, check]) => { try { return [label, check(dir, answer || '') === true]; } catch { return [label, false]; } });

// The same cards packaged three ways, so the layouts can be compared.
// skills is the set as it ships, flat is one skill per card, roles is one skill per role.
export const MODES = ['base', 'skills', 'flat', 'roles', 'superpowers'];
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
export const install = (dir, mode) => {
  const root = join(dir, '.claude', 'skills');
  if (mode === 'skills') {
    cpSync(SKILL, join(root, 'dispatch'), { recursive: true });
    // A plugin install also gets the hook that sends every request to dispatch first. Project settings carry it here.
    const hooks = join(SKILL, '..', '..', 'hooks', 'hooks.json');
    // The hook scripts sit next to hooks.json. In a project the plugin root is the .claude folder, where they are copied.
    if (existsSync(hooks)) {
      for (const f of readdirSync(dirname(hooks)).filter((f) => f.endsWith('.mjs'))) { mkdirSync(join(dir, '.claude', 'hooks'), { recursive: true }); cpSync(join(dirname(hooks), f), join(dir, '.claude', 'hooks', f)); }
      writeFileSync(join(dir, '.claude', 'settings.json'), JSON.stringify({ hooks: JSON.parse(readFileSync(hooks, 'utf8').split('${CLAUDE_PLUGIN_ROOT}').join('.claude')).hooks }, null, 2) + NL);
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
  const seen = { result: null, available: [], others: [], applied: [], calls: [], skills: [], topics: [] };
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
  const dir = mkdtempSync(join(tmpdir(), 'aas-bench-'));
  for (const [name, body] of Object.entries(task.files)) writeFileSync(join(dir, name), body);
  install(dir, mode);
  // The session is saved, because the topic gate hook reads the transcript to see which files were opened.
  const args = ['-p', task.prompt, '--output-format', 'stream-json', '--verbose', '--permission-mode', 'acceptEdits', '--allowedTools', 'Bash', 'Read', 'Write', 'Edit', 'Glob', 'Grep', 'Skill', '--setting-sources', 'project'];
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
    done({ task: task.id, area: task.area, mode, run: n + 1, failed: Boolean(r.is_error), passed: checks.filter(([, ok]) => ok).length, total: checks.length, checks, available: seen.available, others: seen.others, applied: seen.applied, skills: seen.skills, topics: seen.topics, denied: (r.permission_denials || []).length, input: (u.input_tokens || 0) + (u.cache_creation_input_tokens || 0) + (u.cache_read_input_tokens || 0), output: u.output_tokens || 0, cost: r.total_cost_usd || 0, seconds: Math.round((r.duration_ms || 0) / 1000), turns: r.num_turns || 0, models: Object.keys(r.modelUsage || {}) });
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
  return { mode, runs: mine.length, failed: rows.filter((r) => r.mode === mode && r.failed).length, score: all ? Math.round((1000 * mine.reduce((n, r) => n + r.passed, 0)) / all) / 10 : 0, areas, applied: mine.length ? Math.round((100 * mine.filter((r) => (r.applied || []).length).length) / mine.length) : 0, input: Math.round(mean(mine, 'input')), output: Math.round(mean(mine, 'output')), cost: Math.round(mean(mine, 'cost') * 1000) / 1000, seconds: Math.round(mean(mine, 'seconds')), turns: Math.round(mean(mine, 'turns') * 10) / 10 };
});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const arg = (name, fallback) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : fallback; };
  const runs = Number(arg('--runs', 3)), jobs = Number(arg('--jobs', 2)), only = arg('--only', ''), model = arg('--model', '');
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
  const save = () => writeFileSync(file, JSON.stringify({ date: new Date().toISOString(), kept: stamp, modes, cli, models: [...new Set(rows.flatMap((r) => r.models))], runsPerTask: runs, summary: summarize(rows), rows }, null, 2) + NL);
  for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(signal, () => { for (const child of active) stop(child); console.log(NL + 'Stopped. The ' + rows.length + ' finished runs are saved in ' + file); process.exit(130); });
  const worker = async () => { while (queue.length) { const [task, mode, i] = queue.shift(); const r = await once(task, mode, i, keep, model); rows.push(r); save(); console.log([String(rows.length).padStart(3), r.task.padEnd(9), r.mode.padEnd(6), r.passed + '/' + r.total, (r.seconds + 's').padEnd(5), r.failed ? 'FAILED' : r.applied.join(' ')].join('  ')); } };
  await Promise.all(Array.from({ length: jobs }, worker));
  save();
  console.log(NL + JSON.stringify(summarize(rows), null, 2) + NL + NL + 'Saved ' + file);
  const leak = [...new Set(rows.filter((r) => r.mode === 'base').flatMap((r) => r.available))];
  if (leak.length) console.log(NL + 'The runs without skills could still see ' + leak.join(', ') + '. Remove it from your own skills folder and run again.');
  console.log('Next: node bench/report.mjs');
}
