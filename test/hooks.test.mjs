// Checks the two hooks of the plugin. The request hook must find the topic files a request needs from the raw request
// text, stay quiet on requests no topic is about, and never fail the request. The topic gate must stop a file change
// or the end of a request once when no topic file was opened, and never stop it twice.
// Run with: npm test

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { load, message, rank, stem } from '../plugin/hooks/find-topics.mjs';
import { MARK, decide } from '../plugin/hooks/require-topics.mjs';

const HOOKS = join(dirname(fileURLToPath(import.meta.url)), '..', 'plugin', 'hooks');
const index = load();
const top = (prompt) => rank(prompt, index).map((h) => h.file.replace(/^library\//, ''));

test('word forms meet', () => {
  assert.equal(stem('merged'), stem('merge'));
  assert.equal(stem('caching'), stem('cache'));
  assert.equal(stem('tables'), stem('table'));
});

// Raw requests as people type them, with a file each must bring back.
const finds = [
  ['엑셀로 지역별 월별 매출 피벗 테이블 만들어줘', 'spreadsheet/pivot.md'],
  ['Build sales.xlsx from orders.csv with a pivot table of revenue by region and month', 'spreadsheet/pivot.md'],
  ['랜딩 페이지 헤드라인 써줘', 'marketing-copy/copy-landing-pages.md'],
  ['Review changes.diff before it is merged.', 'code-review/review-procedure.md'],
  ['Review this Spring Boot PR for security bugs before I merge', 'code-review/security-spring-boot.md'],
  ['Fix the flaky date test that fails on some laptops', 'root-cause/flaky-and-timing.md'],
  ['Write a cold email sequence for reaching CTOs at mid-size SaaS companies', 'marketing-copy/outbound-cold-email.md'],
  ['스캔한 계약서 PDF에서 글자 검색이 안 돼요', 'pdf/ocr-scans.md'],
];

for (const [prompt, file] of finds) {
  test('finds ' + file + ' for: ' + prompt, () => assert.ok(top(prompt).includes(file), 'got ' + top(prompt).join(', ')));
}

// Requests that no topic file is about. Listing files for them would only add noise.
const quiet = ['Find out why and fix it after that.', 'write a haiku about autumn', 'thanks, that looks good', '고마워 잘했어', 'what time is it in Seoul', 'hi', '안녕'];

test('requests no topic is about list nothing', () => {
  for (const prompt of quiet) assert.deepEqual(top(prompt), [], prompt);
});

test('the listed files come from at most two cards', () => {
  for (const [prompt] of finds) assert.ok(new Set(top(prompt).map((f) => f.split('/')[0])).size <= 2, prompt);
});

test('the request hook prints the reminder and the matches, and survives bad input', () => {
  for (const input of [JSON.stringify({ prompt: '엑셀 피벗 테이블' }), 'not json', '']) {
    const r = spawnSync('node', [join(HOOKS, 'find-topics.mjs')], { input, encoding: 'utf8', timeout: 20000 });
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /use the dispatch skill/);
  }
  const r = spawnSync('node', [join(HOOKS, 'find-topics.mjs')], { input: '{"prompt":"pivot"}', encoding: 'utf8', timeout: 20000, env: { ...process.env, DISPATCH_SKILL: 'no-such-folder' } });
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /use the dispatch skill/);
  assert.match(message('엑셀 피벗 테이블', index), /library\/spreadsheet\/pivot[.]md: /);
});

// Transcript lines in the shape Claude Code writes them.
const line = (o) => JSON.stringify(o);
const request = (text) => line({ type: 'user', message: { role: 'user', content: text } });
const use = (name, input) => line({ type: 'assistant', message: { role: 'assistant', content: [{ type: 'tool_use', id: 't', name, input }] } });
const result = (text) => line({ type: 'user', message: { role: 'user', content: [{ type: 'tool_result', tool_use_id: 't', content: text }] } });
const transcript = (...lines) => lines.join('\n') + '\n';
const pre = { hook_event_name: 'PreToolUse', tool_name: 'Edit' };
const stop = { hook_event_name: 'Stop', stop_hook_active: false };
const topic = use('Read', { file_path: 'C:\\x\\.claude\\skills\\dispatch\\library\\root-cause\\flaky-and-timing.md' });

test('the gate stops a file change once when no topic file was opened', () => {
  const t = transcript(request('fix the bug'), use('Read', { file_path: 'src/app.js' }), result('code'));
  assert.equal(decide(pre, t).hookSpecificOutput.permissionDecision, 'deny');
  assert.match(decide(pre, t).hookSpecificOutput.permissionDecisionReason, new RegExp(MARK));
  const after = transcript(request('fix the bug'), use('Edit', { file_path: 'src/app.js' }), result('PreToolUse:Edit hook error: [' + MARK + '] ...'));
  assert.equal(decide(pre, after), null);
});

test('the gate lets a file change through once a topic file was opened', () => {
  assert.equal(decide(pre, transcript(request('fix the bug'), topic, result('text'))), null);
  assert.equal(decide(pre, transcript(request('fix the bug'), use('Bash', { command: 'cat .claude/skills/dispatch/library/code-review/review-procedure.md' }), result('text'))), null);
});

test('a topic file opened for an earlier request does not count', () => {
  assert.notEqual(decide(pre, transcript(request('first task'), topic, result('text'), request('second task'))), null);
});

test('the gate stops the end of a request that used tools, but not a plain reply or a second stop', () => {
  const worked = transcript(request('review this'), use('Read', { file_path: 'changes.diff' }), result('diff'));
  assert.equal(decide(stop, worked).decision, 'block');
  assert.match(decide(stop, worked).reason, /write the whole answer again in full/);
  assert.equal(decide({ ...stop, stop_hook_active: true }, worked), null);
  assert.equal(decide(stop, transcript(request('thanks'))), null);
  assert.equal(decide(stop, transcript(request('review this'), topic, result('text'))), null);
});

test('the gate script lets the action through when it cannot read the transcript', () => {
  for (const input of [JSON.stringify({ ...pre, transcript_path: 'no-such-file.jsonl' }), 'not json', '']) {
    const r = spawnSync('node', [join(HOOKS, 'require-topics.mjs')], { input, encoding: 'utf8', timeout: 20000 });
    assert.equal(r.status, 0, r.stderr);
    assert.equal(r.stdout, '');
  }
});
