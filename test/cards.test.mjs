// Checks that the cards, the pick table and the skill lists carry the same names, and that the plugin folder stays script free.
// Run with: npm test

import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, extname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PLUGIN = join(ROOT, 'plugin');
const SKILL = join(PLUGIN, 'skills', 'dispatch');
const NL = String.fromCharCode(10);
const CR = String.fromCharCode(13);
const ROLES = ['planner', 'developer', 'reviewer', 'designer', 'writer', 'presenter', 'analyst', 'marketer'];

const read = (...parts) => readFileSync(join(...parts), 'utf8');
const cards = readdirSync(join(SKILL, 'library')).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3)).sort();
const rows = read(SKILL, 'SKILL.md').split(NL).filter((l) => l.startsWith('| ') && !l.startsWith('| Card') && !l.startsWith('| ---')).map((l) => l.split('|').map((c) => c.trim()));

test('every card has one row in the pick table', () => {
  assert.deepEqual(rows.map((r) => r[1]).sort(), cards);
});

test('every row names known roles and says what to pick the card for', () => {
  for (const [, name, roles, use] of rows) {
    for (const role of roles.split(',').map((r) => r.trim())) assert.ok(ROLES.includes(role), name + ' has the role ' + role);
    assert.ok(use.length > 10, name);
  }
});

test('every card opens with its name, a description and a core that fits in twelve lines', () => {
  for (const name of cards) {
    const lines = read(SKILL, 'library', name + '.md').split(NL);
    assert.equal(lines[0], '# ' + name);
    assert.ok(lines[2].length > 10, name);
    assert.equal(lines[4], '## Core', name);
    const next = lines.findIndex((l, i) => i > 4 && l.startsWith('## '));
    assert.ok(next > 6 && next <= 13, name + ' core ends at line ' + next);
  }
});

// After a compaction Claude Code attaches each skill again cut off at 20,000 characters, so the rest would be lost.
test('the skill file stays under the length kept after a compaction', () => {
  const length = read(SKILL, 'SKILL.md').length;
  assert.ok(length < 20000, 'SKILL.md has ' + length + ' characters');
});

test('the skill list names every card', () => {
  for (const file of [join(ROOT, 'docs', 'sources.md')]) {
    const text = read(file);
    for (const name of cards) assert.ok(text.includes(name), name + ' is missing in ' + file);
  }
});

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));

test('the banner states the current skill count and size', () => {
  const mb = (walk(SKILL).reduce((n, f) => n + Buffer.byteLength(read(f).split(CR).join('')), 0) / 1e6).toFixed(1);
  const banner = read(ROOT, 'docs/banner.svg');
  assert.ok(banner.includes('>' + mb + ' MB<'), 'docs/banner.svg should say ' + mb + ' MB');
  assert.ok(banner.includes('>' + cards.length + ' skills, '), 'docs/banner.svg should say ' + cards.length + ' skills');
});

test('the plugin folder holds only files the plugin directory accepts, plus hook scripts', () => {
  for (const file of walk(PLUGIN)) {
    // Hook scripts are the one kind of code allowed, and only in the hooks folder of the dispatch skill,
    // so an install that copies only the skill still gets them.
    const hook = extname(file) === '.mjs' && dirname(file) === join(PLUGIN, 'skills', 'dispatch', 'hooks');
    const ok = ['.md', '.json', '.png'].includes(extname(file)) || file.endsWith('LICENSE') || hook;
    assert.ok(ok, file);
    if (extname(file) !== '.png') assert.ok(!read(file).startsWith('#!'), file);
  }
});

test('no readme besides the two at the root', () => {
  // bench/results holds local runs, whose task files may include a README the agent was given. It is not committed.
  const skip = ['node_modules', '.git', join('bench', 'results')].map((d) => join(ROOT, d));
  const extra = walk(ROOT).filter((f) => !skip.some((d) => f.startsWith(d)) && /^readme([.]md)?$/i.test(f.split(/[\\/]/).pop()) && f !== join(ROOT, 'README.md'));
  assert.deepEqual(extra, []);
});
