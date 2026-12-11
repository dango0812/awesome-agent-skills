// Checks that the request hook finds the topic files a request needs, and that it never fails the request.
// Run with: npm test

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { message, parseMap, rank, stem } from '../plugin/hooks/find-topics.mjs';
import { build } from './keywords.mjs';

const HOOK = join(dirname(fileURLToPath(import.meta.url)), '..', 'plugin', 'hooks', 'find-topics.mjs');
const map = parseMap(build());
const top = (prompt) => rank(prompt, map).map((h) => h.file);

test('word forms meet', () => {
  assert.equal(stem('merged'), stem('merge'));
  assert.equal(stem('caching'), stem('cache'));
  assert.equal(stem('tables'), stem('table'));
});

test('a request finds the topic it needs', () => {
  assert.ok(top('엑셀로 지역별 월별 매출 피벗 테이블 만들어줘').includes('library/spreadsheet/pivot.md'));
  assert.ok(top('Build sales.xlsx from orders.csv with a pivot table of revenue by region and month').includes('library/spreadsheet/pivot.md'));
  assert.ok(top('랜딩 페이지 헤드라인 써줘').includes('library/marketing-copy/copy-landing-pages.md'));
});

test('everyday words alone match nothing', () => {
  assert.deepEqual(top('Find out why and fix it after that.'), []);
});

test('the hook prints the reminder and the matches, and survives bad input', () => {
  for (const input of [JSON.stringify({ prompt: '엑셀 피벗 테이블' }), 'not json', '']) {
    const r = spawnSync('node', [HOOK], { input, encoding: 'utf8', timeout: 20000 });
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /use the dispatch skill/);
  }
  assert.match(message('엑셀 피벗 테이블', map), /library\/spreadsheet\/pivot[.]md/);
});
