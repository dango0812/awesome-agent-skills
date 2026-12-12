// Checks that every topic file can be found by keyword and links to related topics that exist.
// Run with: npm test

import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { INDEX, SKILL, build, keywordsOf, topics } from './keywords.mjs';
import { INDEX_FILE, load, parse, serialize } from '../plugin/skills/dispatch/hooks/find-topics.mjs';

test('every topic file opens with a title, a purpose and a keywords line', () => {
  for (const { path, lines } of topics()) {
    assert.ok(lines[0].startsWith('# '), path + ' should start with a title');
    assert.ok(lines[2].length > 10, path + ' should say its purpose on line 3');
    assert.ok(lines[4].startsWith('Keywords: '), path + ' should have its Keywords line on line 5');
    assert.ok(keywordsOf(lines).length >= 5, path + ' should have at least five keywords');
  }
});

test('every topic file ends with related links that resolve', () => {
  for (const { path, lines } of topics()) {
    const at = lines.findIndex((l) => l === '## Related');
    assert.ok(at > 0, path + ' should have a Related section');
    for (const m of lines.slice(at).join(' ').matchAll(/\]\(([^)#]+)(#[^)]*)?\)/g)) {
      if (/^https?:/.test(m[1])) continue;
      assert.ok(existsSync(join(SKILL, dirname(path), m[1])), path + ' links to a missing file ' + m[1]);
    }
  }
});

test('the keyword index is up to date', () => {
  assert.ok(existsSync(INDEX) && readFileSync(INDEX, 'utf8') === build(), 'keywords.md is out of date. Run npm run keywords');
});

test('topics.json, the index the request hook reads, matches the topic files', () => {
  assert.ok(existsSync(INDEX_FILE) && readFileSync(INDEX_FILE, 'utf8') === serialize(load(SKILL)) + '\n', 'topics.json is out of date. Run npm run keywords');
  assert.equal(serialize(parse(readFileSync(INDEX_FILE, 'utf8'))), serialize(load(SKILL)));
});
