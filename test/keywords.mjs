// Builds plugin/skills/dispatch/keywords.md from the Keywords line of every topic file in the card folders.
// The entry skill looks request words up there to find the topic files to open.
// It also writes topics.json, the prebuilt index the request hook reads.
// Run with: npm run keywords. The test in keywords.test.mjs fails when the index is out of date.

import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { INDEX_FILE, load, serialize } from '../plugin/skills/dispatch/hooks/find-topics.mjs';

const NL = String.fromCharCode(10);
export const SKILL = join(dirname(fileURLToPath(import.meta.url)), '..', 'plugin', 'skills', 'dispatch');
export const INDEX = join(SKILL, 'keywords.md');
const LIBRARY = join(SKILL, 'library');

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));

// Every Markdown file inside a card folder, except the folder indexes.
export const topics = () => readdirSync(LIBRARY, { withFileTypes: true })
  .filter((e) => e.isDirectory())
  .flatMap((e) => walk(join(LIBRARY, e.name)))
  .filter((f) => f.endsWith('.md') && !f.endsWith(sep + 'index.md'))
  .map((f) => ({ path: relative(SKILL, f).split(sep).join('/'), lines: readFileSync(f, 'utf8').split(NL) }))
  .sort((a, b) => a.path.localeCompare(b.path));

export const keywordsOf = (lines) => {
  const line = lines.find((l) => l.startsWith('Keywords: '));
  return line ? [...new Set(line.slice('Keywords: '.length).split(',').map((k) => k.trim().toLowerCase()).filter(Boolean))] : [];
};

export const build = () => {
  const map = new Map();
  for (const t of topics()) for (const k of keywordsOf(t.lines)) map.set(k, [...(map.get(k) || []), t.path]);
  const keys = [...map.keys()].sort((a, b) => a.localeCompare(b));
  return ['# keywords', '', 'Every keyword of the topic files, with the files that carry it. Look up the words of a request here, in English or Korean, and open the files listed.', '', ...keys.map((k) => '- ' + k + ': ' + map.get(k).map((p) => '`' + p + '`').join(', ')), ''].join(NL);
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(INDEX, build());
  console.log('Wrote ' + INDEX);
  writeFileSync(INDEX_FILE, serialize(load(SKILL)) + NL);
  console.log('Wrote ' + INDEX_FILE);
}
