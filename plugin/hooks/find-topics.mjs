// Runs on every request. Looks the words of the request up in the keyword map of the dispatch skill
// and tells the agent which topic files match, so finding them does not depend on the agent remembering to search.
// Reads the hook input as JSON on stdin and prints plain text, which Claude Code adds to the context.

import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const MAP = process.env.DISPATCH_KEYWORDS || join(HERE, '..', 'skills', 'dispatch', 'keywords.md');
const LIMIT = 10;
const REMINDER = 'Before anything else, use the dispatch skill on this request and follow its work process.';

const HANGUL = /[가-힣]/;
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// One line of the map reads: - keyword: `library/card/topic.md`, `library/card/other.md`
export const parseMap = (text) => {
  const map = new Map();
  for (const line of text.split('\n')) {
    if (!line.startsWith('- ')) continue;
    const at = line.indexOf(': `');
    if (at < 0) continue;
    map.set(line.slice(2, at).trim().toLowerCase(), [...line.slice(at + 2).matchAll(/`([^`]+)`/g)].map((m) => m[1]));
  }
  return map;
};

// English words are compared by a rough stem, so "merged" finds "merge" and "caching" finds "cache".
// Korean keywords are matched as written and may carry a particle after them.
export const stem = (w) => w.replace(/'s$/, '').replace(/ies$/, 'y').replace(/(ss|sh|ch|x)es$/, '$1').replace(/(ing|ed|es|s)$/, (m, _x, i) => (i >= 3 ? '' : m)).replace(/e$/, '');
const words = (text) => (text.toLowerCase().match(/[a-z0-9][a-z0-9.+#-]*/g) || []).map((w) => stem(w.replace(/[.]+$/, '')));

// Everyday words say nothing about the topic on their own, so a one-word English keyword that is one of them is skipped.
const COMMON = new Set(words('a about after again all also an and any are as at be before but by can could do does done each else even every fix fixed find for from get give go good has have help how if in into is it its just keep know last let like look make many may more most much must need new next no not now of off old on once one only or other our out over own part put quote quoted really right same say see set should show so some still such take than that the their them then there these they thing this those through to too try under up use used very want was way we well were what when where which while who why will with without work would write you your'.split(' ').join(' ')));

const found = (prompt, stems, keyword) => {
  if (HANGUL.test(keyword)) return keyword.length >= 2 && new RegExp('(?<![\uac00-\ud7a3])' + escape(keyword)).test(prompt);
  const k = words(keyword);
  if (!k.length || k.join(' ').length < 3 || (k.length === 1 && COMMON.has(k[0]))) return false;
  for (let i = 0; i + k.length <= stems.length; i++) if (k.every((w, j) => stems[i + j] === w)) return true;
  return false;
};

// Rare and long keywords count more than common short ones, so "pivot table" beats "table".
export const rank = (prompt, map) => {
  const scores = new Map();
  const stems = words(prompt);
  for (const [keyword, files] of map) {
    if (!found(prompt, stems, keyword)) continue;
    const weight = (keyword.split(' ').length + (HANGUL.test(keyword) ? 1 : 0)) / Math.log2(2 + files.length);
    for (const f of files) {
      const s = scores.get(f) || { score: 0, words: [] };
      s.score += weight;
      s.words.push(keyword);
      scores.set(f, s);
    }
  }
  return [...scores].sort((a, b) => b[1].score - a[1].score).slice(0, LIMIT).map(([file, s]) => ({ file, words: s.words }));
};

export const message = (prompt, map) => {
  const hits = rank(prompt, map);
  if (!hits.length) return REMINDER + ' No topic file matched the words of this request, so search keywords.md with other words and synonyms in step 1.';
  return [
    REMINDER,
    'Topic files whose keywords match this request, best first. Open each one that fits, in full, before you plan (paths are under the dispatch skill folder), then search keywords.md for words this list may have missed:',
    ...hits.map((h) => '- ' + h.file + ' (matched: ' + h.words.slice(0, 4).join(', ') + ')'),
  ].join('\n');
};

if (process.argv[1] && fileURLToPath(import.meta.url).toLowerCase() === resolve(process.argv[1]).toLowerCase()) {
  let input = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', (d) => { input += d; });
  process.stdin.on('end', () => {
    let prompt = '';
    try { prompt = String(JSON.parse(input).prompt || ''); } catch { prompt = input; }
    let map = new Map();
    try { map = parseMap(readFileSync(MAP, 'utf8').replace(/\r\n/g, '\n')); } catch { /* no map, only the reminder */ }
    process.stdout.write(message(prompt, map) + '\n');
  });
}
