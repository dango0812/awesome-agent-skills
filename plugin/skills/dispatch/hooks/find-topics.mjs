// Runs on every request. Scores every topic file of the dispatch skill against the words of the request
// and tells the agent which files fit best, so finding them does not depend on the agent remembering to search.
// Reads the hook input as JSON on stdin and prints plain text, which Claude Code adds to the context.

import { readFileSync, readdirSync, realpathSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
// The script lives in the hooks folder of the dispatch skill, so the skill is one folder up.
const SKILL = process.env.DISPATCH_SKILL || join(HERE, '..');
const REMINDER = 'Before anything else, use the dispatch skill on this request and follow its work process.';
const HANGUL = /[가-힣]/;

// English words are compared by a rough stem, so "merged" finds "merge" and "caching" finds "cache".
export const stem = (w) => w.replace(/'s$/, '').replace(/ies$/, 'y').replace(/(ss|sh|ch|x)es$/, '$1').replace(/(ing|ed|es|s)$/, (m, _x, i) => (i >= 3 ? '' : m)).replace(/e$/, '');

// Everyday words say nothing about the topic, so they are left out of the search.
const COMMON = new Set('a about after again all also an and any are as at be before but by can could do does done each else even every fix find for from get give go good has have help how i if in into is it its just keep know last let like look make many may me more most much must my need new next no not now of off old on once one only or other our out over own part put really right same say see set should show so some still such take than that the their them then there these they thing this those through to too try under up use used very want was way we well were what when where which while who why will with without work would write you your'.split(' ').map(stem));

// Korean has no spaces between a word and its particle, so Korean text is compared in pairs of letters.
// Pairs that only come from request endings and particles are left out.
const KOREAN_COMMON = new Set('해줘 어줘 줘요 주세 세요 해요 하고 해서 에서 으로 하는 있는 니다 습니 는데 은데 한데 이랑 하게 되는 이거 저거 그거 다시 같이 어떻 어떤 게요 할까 볼까 까요'.split(' '));

// One-letter words that say nothing about the topic.
const KOREAN_SINGLE = new Set('좀 다 또 잘 더 꼭 왜 뭐 이 그 저 것 수 등 및 후 전 때 안 못 줘 해 한 할 거 게 걸 네 내 나 너 제 좋 새 각 위 앞 뒤 중 간 곳 번 개 건 장 명 분 초 시 일 월 년'.split(' '));

// A name joined by hyphens, dots or a leading underscore, such as react-hook-form, next.js or _components,
// counts as one word as well as its parts, so a library name finds the file about that library.
export const tokens = (text) => {
  const out = [];
  for (const w of String(text).toLowerCase().match(/_?[a-z0-9][a-z0-9+#]*(?:[-.][a-z0-9+#]+)*|[가-힣]+/g) || []) {
    if (/[-._]/.test(w)) {
      out.push(w);
      out.push(...tokens(w.replace(/[-._]+/g, ' ')));
    } else if (HANGUL.test(w)) {
      // A one-letter word such as 폼 or 표 has no pair, so it counts as itself.
      if (w.length === 1 && !KOREAN_SINGLE.has(w)) out.push(w);
      for (let i = 0; i + 2 <= w.length; i++) if (!KOREAN_COMMON.has(w.slice(i, i + 2))) out.push(w.slice(i, i + 2));
    } else {
      const s = stem(w);
      if (s.length >= 2 && !COMMON.has(s)) out.push(s);
    }
  }
  return out;
};

// The title and keywords say most about a file, the purpose line next, the headings least.
const FIELDS = { title: 3, keywords: 3, purpose: 2, headings: 1 };
// Korean particles attach straight to English words, as in "tanstack query로", so the two scripts are split apart.
const plain = (s) => ' ' + s.toLowerCase().replace(/([a-z0-9+#])(?=[가-힣])|([가-힣])(?=[a-z0-9])/g, '$1$2 ').replace(/[^a-z0-9가-힣+#]+/g, ' ').trim() + ' ';

// Reads line 1 (title), line 3 (purpose), line 5 (keywords) and the headings of every topic file. Index files are skipped.
export const load = (skill = SKILL) => {
  const lib = join(skill, 'library');
  const docs = [];
  for (const card of readdirSync(lib, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)) {
    for (const f of readdirSync(join(lib, card)).filter((f) => f.endsWith('.md') && !/^index(-.*)?[.]md$/.test(f))) {
      const lines = readFileSync(join(lib, card, f), 'utf8').replace(/\r\n/g, '\n').split('\n');
      const keywords = (lines[4] || '').replace(/^Keywords:\s*/, '');
      // The Check list at the end of a topic holds its rules in a few lines, so the hook can hand those over directly.
      const at = lines.findIndex((l) => /^## Check\s*$/.test(l));
      const check = at < 0 ? '' : lines.slice(at + 1, lines.findIndex((l, i) => i > at && /^## /.test(l)) >>> 0).join('\n').trim();
      const parts = { title: (lines[0] || '').replace(/^#+\s*/, ''), keywords, purpose: lines[2] || '', headings: lines.filter((l) => /^#{2,4} /.test(l) && !l.startsWith('## Related')).join(' ') };
      const tf = new Map();
      let len = 0;
      for (const [field, weight] of Object.entries(FIELDS)) for (const t of tokens(parts[field])) { tf.set(t, (tf.get(t) || 0) + weight); len += weight; }
      // A keyword of two or more words that appears whole in the request is a strong sign.
      const phrases = keywords.split(',').map((s) => s.trim()).filter((s) => s.includes(' ') || (HANGUL.test(s) && s.length >= 3)).map(plain);
      docs.push({ file: `library/${card}/${f}`, card, purpose: parts.purpose, check, tf, len, phrases });
    }
  }
  // The short sections of each card, handed over with the best topics so the agent need not read the whole card.
  const cards = {};
  for (const f of readdirSync(lib).filter((f) => f.endsWith('.md'))) {
    const text = readFileSync(join(lib, f), 'utf8').replace(/\r\n/g, '\n');
    const part = (name) => { const m = text.match(new RegExp('^## ' + name + '\\s*\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))', 'm')); return m ? m[1].trim() : ''; };
    cards[f.slice(0, -3)] = [['Core', part('Core')], ['Cases to cover', part('Cases to cover')], ['Check', part('Check')]].filter(([, body]) => body).map(([name, body]) => '### ' + name + '\n' + body).join('\n\n');
  }
  const df = new Map();
  for (const d of docs) for (const t of d.tf.keys()) df.set(t, (df.get(t) || 0) + 1);
  return { docs, df, cards, avg: docs.reduce((a, d) => a + d.len, 0) / Math.max(1, docs.length) };
};

// Reading about 870 topic files on every request took 4 to 70 seconds on a busy machine, past the hook's time limit,
// so nothing reached the agent. The same index is kept prebuilt in topics.json, one file the hook parses in milliseconds.
// npm run keywords writes it, and a test fails when it is out of date.
export const INDEX_FILE = join(SKILL, 'topics.json');
export const serialize = (index) => JSON.stringify({ avg: index.avg, df: Object.fromEntries(index.df), cards: index.cards, docs: index.docs.map((d) => ({ ...d, tf: [...d.tf] })) });
export const parse = (text) => { const j = JSON.parse(text); return { avg: j.avg, df: new Map(Object.entries(j.df)), cards: j.cards, docs: j.docs.map((d) => ({ ...d, tf: new Map(d.tf) })) }; };

// BM25 over the fields above, plus a bonus for whole keyword phrases. Only files of the two best cards are kept,
// and only those close to the best score, so a lone loose word does not pull in an unrelated card.
const K1 = 1.2;
const B = 0.75;
const PHRASE = 4;
const MIN = 12;
const KEEP = 0.45;
const CARDS = 2;
const LIMIT = 3;
const SCREEN = / (화면|모달|팝업|폼|버튼|토스트|뱃지|배지|컴포넌트)| (screen|modal|dialog|form|button|toast|badge|component|ui)s? /;
const SCREEN_BOOST = 1.5;
const CHECKS = 2;
// A file name says what the work is even when the other words point elsewhere, as budget.xlsx does.
// Its extension adds the words of its card to the request and counts that card's files for more.
const FILES = { xlsx: ['spreadsheet', 'excel'], xlsm: ['spreadsheet', 'excel'], xls: ['spreadsheet', 'excel'], csv: ['spreadsheet', 'csv'], docx: ['document', 'word'], pptx: ['slides', 'powerpoint'], pdf: ['pdf', 'pdf'] };
const FILE_BOOST = 2;
export const CHECKED = 'Check list of ';
export const CARD = 'From the card library/';

export const rank = (prompt, index) => {
  // A pasted log or file can be megabytes long. The words that say what the task is sit at the start.
  prompt = String(prompt).slice(0, 8000);
  const named = [...new Set([...prompt.toLowerCase().matchAll(/[a-z0-9_-]+[.](xlsx|xlsm|xls|csv|docx|pptx|pdf)\b/g)].map((m) => FILES[m[1]]))];
  const query = [...new Set([...tokens(prompt), ...named.flatMap(([, word]) => tokens(word))])];
  const text = plain(prompt);
  const N = index.docs.length;
  const scored = [];
  for (const d of index.docs) {
    let score = 0;
    for (const t of query) {
      const f = d.tf.get(t);
      if (!f) continue;
      const n = index.df.get(t);
      score += Math.log(1 + (N - n + 0.5) / (n + 0.5)) * (f * (K1 + 1)) / (f + K1 * (1 - B + B * d.len / index.avg));
    }
    for (const p of d.phrases) if (text.includes(HANGUL.test(p) ? p.trimEnd() : p)) score += PHRASE;
    if (score > 0) scored.push({ file: d.file, card: d.card, purpose: d.purpose, check: d.check, score });
  }
  // A request that names a screen, a page or a part of one is UI work, so ui-quality files count for more there.
  if (SCREEN.test(text)) for (const s of scored) if (s.card === 'ui-quality') s.score *= SCREEN_BOOST;
  for (const s of scored) if (named.some(([card]) => card === s.card)) s.score *= FILE_BOOST;
  scored.sort((a, b) => b.score - a.score);
  if (!scored.length || scored[0].score < MIN) return [];
  // A card counts by its best file, so a card with many files does not win on size alone.
  const cards = [];
  for (const s of scored) if (!cards.includes(s.card)) cards.push(s.card);
  const best = cards.slice(0, CARDS);
  return scored.filter((s) => s.score >= KEEP * scored[0].score && best.includes(s.card)).slice(0, LIMIT);
};

export const message = (prompt, index) => {
  const hits = rank(prompt, index);
  if (!hits.length) return REMINDER + ' No topic file stood out for the words of this request, so search keywords.md with the words and synonyms of the task in step 1 and open the files that fit.';
  const lines = [
    REMINDER,
    'Topic files that best match the words of this request, best first. The match is by words, so judge each by its purpose (paths are under the dispatch skill folder). If none fits, search keywords.md with other words and open what fits there.',
    ...hits.map((h) => '- ' + h.file + ': ' + h.purpose),
  ];
  // The Core, cases and checks of the best card, then the Check list of the two best files that have one.
  const card = index.cards && index.cards[hits[0].card];
  if (card) lines.push('', CARD + hits[0].card + '.md (its rules for this request; open the card only for its procedure):', card.slice(0, 4000));
  // The Check list of the two best files that have one. Apply these rules; open the file itself only for the detail the change needs.
  for (const h of hits.filter((x) => x.check).slice(0, CHECKS)) lines.push('', CHECKED + h.file + ' (apply these; open the file only for the detail a rule needs):', h.check.slice(0, 1600));
  return lines.join('\n');
};

// npx skills links the skill folder by default. Node resolves the link for import.meta.url but not for argv[1], so compare real paths.
const isMain = () => { try { return realpathSync(process.argv[1]).toLowerCase() === realpathSync(fileURLToPath(import.meta.url)).toLowerCase(); } catch { return false; } };

if (process.argv[1] && isMain()) {
  let input = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', (d) => { input += d; });
  process.stdin.on('end', () => {
    let prompt = '';
    try { prompt = String(JSON.parse(input).prompt || ''); } catch { prompt = input; }
    let index = { docs: [], df: new Map(), avg: 1 };
    try { index = parse(readFileSync(INDEX_FILE, 'utf8')); } catch { try { index = load(); } catch { /* no library, only the reminder */ } }
    process.stdout.write(message(prompt, index) + '\n');
  });
}
