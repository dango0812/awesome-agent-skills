// Checks the two hooks of the plugin. The request hook must find the topic files a request needs from the raw request
// text, stay quiet on requests no topic is about, and never fail the request. The topic gate must stop a file change
// once when no topic file was opened, never stop it twice, and never stop the end of a request.
// Run with: npm test

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { load, message, rank, stem, tokens } from '../plugin/skills/dispatch/hooks/find-topics.mjs';
import { MARK, decide, kindOf, loaded } from '../plugin/skills/dispatch/hooks/require-topics.mjs';

const HOOKS = join(dirname(fileURLToPath(import.meta.url)), '..', 'plugin', 'skills', 'dispatch', 'hooks');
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
  ['로그인 폼을 react-hook-form 기준으로 다시 짜줘', 'ui-quality/frontend-forms-engineering.md'],
  ['interface Props 이름이 이상해, 컴포넌트 이름이랑 타입 규칙 정리해줘', 'ui-quality/frontend-naming-and-types.md'],
  ['zustand나 jotai 같은 전역 상태 라이브러리 써야 할까?', 'ui-quality/frontend-state-management.md'],
  ['tanstack query로 서버 데이터 가져오게 바꿔줘', 'ui-quality/frontend-server-state-and-data.md'],
  ['페이지 안에서만 쓰는 컴포넌트는 _components 폴더로 분리해줘', 'ui-quality/frontend-component-boundaries.md'],
  ['t3-env로 환경 변수 검증 추가', 'ui-quality/frontend-project-structure.md'],
  ['Split this 600 line component into smaller reusable pieces', 'ui-quality/frontend-component-boundaries.md'],
  ['eslint prettier 설정하고 .vscode settings 추가해줘', 'ui-quality/frontend-tooling-setup.md'],
  ['Claude API로 오답 해설 생성하는 기능 만들어줘', 'lean-code/backend-ai-features.md'],
  ['neon postgres 연결 풀 설정이랑 트랜잭션 코드 짜줘', 'lean-code/backend-postgres-access.md'],
  ['로그인 세션 쿠키 구현해줘', 'lean-code/backend-auth-and-sessions.md'],
  ['Add file uploads to private blob storage with signed download links', 'lean-code/backend-files-and-storage.md'],
  ['드롭다운 메뉴를 popover로 만들어줘', 'ui-quality/popover-dialog-and-invokers.md'],
  ['브라우저에서 TTS 모델 돌려서 음성 재생', 'ui-quality/in-browser-ml-and-audio.md'],
  ['Position a tooltip next to its button with CSS anchor positioning', 'ui-quality/modern-css-platform.md'],
  ['PR 리뷰해줘 보안 위주로', 'code-review/security-review.md'],
  ['drizzle zod 스키마 연동', 'ui-quality/library-pairings.md'],
  ['tailwind cva로 버튼 variants 만들어줘', 'ui-quality/library-pairings.md'],
  ['Korean learners say the A to D answer keys do nothing. A tester also picked an answer by accident while typing in the feedback box under the question. Fix the keyboard shortcuts.', 'ui-quality/accessibility-keyboard-and-focus.md'],
  ['퀴즈 화면 키보드 단축키가 한글 입력 상태에서 안 먹어요', 'ui-quality/accessibility-keyboard-and-focus.md'],
  // A file name decides the card even when other words, such as budget, point elsewhere.
  ['Build budget.xlsx from expenses.csv', 'spreadsheet/automation.md'],
  ['Write proposal.docx for the ops committee from notes.md.', 'document/automation.md'],
  ['Make q3-review.pptx from notes.md for a ten minute leadership meeting.', 'slides/automation.md'],
];

// Korean requests stay in Korean because Korean routing is what they test. Test names stay English.
finds.forEach(([prompt, file], i) => {
  test('finds ' + file + ' for request ' + (i + 1) + (/[가-힣]/.test(prompt) ? ' (Korean)' : ''), () => assert.ok(top(prompt).includes(file), 'got ' + top(prompt).join(', ')));
});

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
// A session where the dispatch skill was loaded at the start. bare() is one where it never was.
const skill = use('Skill', { skill: 'dispatch' });
const bare = (...lines) => lines.join('\n') + '\n';
const transcript = (...lines) => bare(skill, ...lines);
const edit = (file) => ({ hook_event_name: 'PreToolUse', tool_name: 'Edit', tool_input: { file_path: file } });
const pre = edit('src/app.js');
const stop = { hook_event_name: 'Stop', stop_hook_active: false };
const seats = (...names) => line({ type: 'assistant', message: { id: 'm-seats', role: 'assistant', content: names.map((n, k) => ({ type: 'tool_use', id: 's' + k, name: 'Agent', input: { description: n + ' seat' } })) } });
const panel = seats('builder', 'breaker', 'receiver', 'expert');
const topic = use('Read', { file_path: 'C:\\x\\.claude\\skills\\dispatch\\library\\root-cause\\flaky-and-timing.md' });

test('the gate stops a file change once when no topic file was opened', () => {
  const t = transcript(request('fix the bug'), use('Read', { file_path: 'src/app.js' }), result('code'));
  assert.equal(decide(pre, t).hookSpecificOutput.permissionDecision, 'deny');
  assert.match(decide(pre, t).hookSpecificOutput.permissionDecisionReason, new RegExp(MARK));
  const after = transcript(request('fix the bug'), panel, use('Edit', { file_path: 'src/app.js' }), result('PreToolUse:Edit hook error: [' + MARK + ': code] ...'));
  assert.equal(decide(pre, after), null);
});

test('the gate lets a file change through once a topic file was opened', () => {
  assert.equal(decide(pre, transcript(request('fix the bug'), topic, panel, result('text'))), null);
  assert.equal(decide(pre, transcript(request('fix the bug'), panel, use('Bash', { command: 'cat .claude/skills/dispatch/library/code-review/review-procedure.md' }), result('text'))), null);
});

test('a topic file opened for an earlier request still counts, until a compaction', () => {
  assert.equal(decide(pre, transcript(request('first task'), topic, result('text'), request('second task'))), null);
  const compacted = line({ type: 'user', isCompactSummary: true, message: { role: 'user', content: 'summary' } });
  const carried = line({ attachment: { type: 'invoked_skills', skills: [{ name: 'dispatch' }] } });
  assert.notEqual(decide(pre, transcript(request('first task'), topic, result('text'), compacted, carried, request('second task'))), null);
});

test('the gate never stops the end of a request, even one that used tools without a topic', () => {
  const worked = transcript(request('언제 끝나?'), use('Bash', { command: 'gh pr list' }), result('#41 merged'));
  assert.equal(decide(stop, worked), null);
  assert.equal(decide(stop, transcript(request('thanks'))), null);
  assert.equal(JSON.parse(readFileSync(new URL('../plugin/hooks/hooks.json', import.meta.url), 'utf8')).hooks.Stop, undefined);
});

test('the gate script lets the action through when it cannot read the transcript', () => {
  for (const input of [JSON.stringify({ ...pre, transcript_path: 'no-such-file.jsonl' }), 'not json', '']) {
    const r = spawnSync('node', [join(HOOKS, 'require-topics.mjs')], { input, encoding: 'utf8', timeout: 20000 });
    assert.equal(r.status, 0, r.stderr);
    assert.equal(r.stdout, '');
  }
});

const read = (card, file) => use('Read', { file_path: 'C:\\x\\.claude\\skills\\dispatch\\library\\' + card + '\\' + file });

test('each kind of file needs a topic of its own kind', () => {
  assert.equal(kindOf('src/app/page.tsx').kind, 'ui');
  assert.equal(kindOf('src/styles/globals.css').kind, 'ui');
  assert.equal(kindOf('src/lib/db.ts').kind, 'code');
  assert.equal(kindOf('README.md').kind, 'any');
  assert.equal(kindOf('C:\\Users\\me\\.claude\\projects\\x\\memory\\note.md'), null);
  const leanOnly = transcript(request('build the login form'), read('lean-code', 'simplification.md'), panel, result('text'));
  assert.equal(decide(edit('src/app/login/login-form.tsx'), leanOnly).hookSpecificOutput.permissionDecision, 'deny');
  assert.match(decide(edit('src/app/login/login-form.tsx'), leanOnly).hookSpecificOutput.permissionDecisionReason, /one to three ui-quality topics/);
  assert.equal(decide(edit('src/lib/auth.ts'), leanOnly), null);
  const ui = transcript(request('build the login form'), read('ui-quality', 'forms.md'), panel, result('text'));
  assert.equal(decide(edit('src/app/login/login-form.tsx'), ui), null);
  assert.equal(decide(edit('src/lib/auth.ts'), ui), null);
});

test('a card index is not a topic file, and a stop of one kind does not let another kind through', () => {
  const indexOnly = transcript(request('build it'), read('ui-quality', 'index.md'), result('text'));
  assert.notEqual(decide(edit('src/app/page.tsx'), indexOnly), null);
  const gatedUi = transcript(request('build it'), panel, use('Edit', { file_path: 'src/app/page.tsx' }), result('PreToolUse:Edit hook error: [' + MARK + ': ui] ...'));
  assert.equal(decide(edit('src/app/page.tsx'), gatedUi), null);
  assert.notEqual(decide(edit('src/lib/db.ts'), gatedUi), null);
});

test('a name joined by hyphens counts as one word', () => {
  assert.ok(tokens('rewrite it with react-hook-form').includes('react-hook-form'));
  assert.ok(tokens('put it in _components').includes('_components'));
});

// The panel as subagents scored lower at three times the cost (bench/evidence/2026-12-12T04-36-01), so the gate no longer asks for it.
test('once a topic is open, a file change goes through without any subagent', () => {
  assert.equal(decide(pre, transcript(request('fix the bug'), topic, result('text'))), null);
});

test('a topic path named in a subagent brief does not count as a topic the agent opened', () => {
  const brief = (n) => ({ description: n + ' seat', prompt: 'Apply library/ui-quality/frontend-forms-engineering.md' });
  const briefs = line({ type: 'assistant', message: { id: 'm-b', role: 'assistant', content: ['builder', 'breaker'].map((n, k) => ({ type: 'tool_use', id: 'b' + k, name: 'Agent', input: brief(n) })) } });
  assert.notEqual(decide(edit('src/app/login/page.tsx'), transcript(request('build the login form'), briefs, result('text'))), null);
});

test('both hooks run when the skill folder is reached through a link, as npx skills installs it', () => {
  const dir = mkdtempSync(join(tmpdir(), 'dispatch-link-'));
  const link = join(dir, 'dispatch');
  try {
    symlinkSync(join(HOOKS, '..'), link, 'junction');
    const found = spawnSync('node', [join(link, 'hooks', 'find-topics.mjs')], { input: '{"prompt":"엑셀 피벗 테이블"}', encoding: 'utf8', timeout: 20000 });
    assert.match(found.stdout, /spreadsheet\/pivot[.]md/);
    const file = join(dir, 't.jsonl');
    writeFileSync(file, transcript(request('fix the bug'), use('Read', { file_path: 'src/app.js' }), result('code')));
    const gate = spawnSync('node', [join(link, 'hooks', 'require-topics.mjs')], { input: JSON.stringify({ ...pre, transcript_path: file }), encoding: 'utf8', timeout: 20000 });
    assert.match(gate.stdout, /"permissionDecision":"deny"/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('the gates leave subagents alone, since the main transcript holds none of their reads', () => {
  const bare = transcript(request('fix the bug'), use('Read', { file_path: 'src/app.js' }), result('code'));
  assert.equal(decide({ ...pre, agent_id: 'a1', agent_type: 'general-purpose' }, bare), null);
  assert.equal(decide({ hook_event_name: 'SubagentStop', stop_hook_active: false }, bare), null);
});

test('a background task notification or a local command does not start a new request, and a compaction asks for the topic again', () => {
  const ui = read('ui-quality', 'frontend-forms-engineering.md');
  const note = line({ type: 'user', origin: { kind: 'task-notification' }, message: { role: 'user', content: '<task-notification>agent done</task-notification>' } });
  const bare = line({ type: 'user', message: { role: 'user', content: '<task-notification>agent done</task-notification>' } });
  const compact = line({ type: 'user', isCompactSummary: true, message: { role: 'user', content: 'This session is being continued...' } });
  // Claude Code carries an invoked skill across a compaction, right after the summary.
  const compact2 = compact + '\n' + line({ attachment: { type: 'invoked_skills', skills: [{ name: 'dispatch' }] } });
  const local = line({ type: 'user', message: { role: 'user', content: '<local-command-stdout>model set</local-command-stdout>' } });
  for (const mid of [note, bare, local]) {
    assert.equal(decide(edit('src/app/login/page.tsx'), transcript(request('build the login form'), ui, panel, mid)), null);
  }
  // After a compaction the topic text is gone from the context, so it has to be opened again, but the skill carried over.
  assert.match(decide(edit('src/app/login/page.tsx'), transcript(request('build the login form'), ui, panel, compact2)).hookSpecificOutput.permissionDecisionReason, /topic gate: ui/);
});

test('the gate covers temp folders but not the session scratchpad', () => {
  assert.notEqual(kindOf('C:\\Users\\me\\AppData\\Local\\Temp\\bench-1\\src\\app.ts'), null);
  assert.notEqual(kindOf('/tmp/bench-1/src/app.ts'), null);
  assert.equal(kindOf('C:\\Users\\me\\AppData\\Local\\Temp\\claude\\s\\1\\scratchpad\\x.ts', 'C:\\Users\\me\\AppData\\Local\\Temp\\claude\\s\\1\\scratchpad'), null);
  assert.equal(kindOf('C:/work/.claude/settings.json'), null);
});

test('a very long pasted prompt is ranked quickly', () => {
  const start = Date.now();
  rank('엑셀 피벗 테이블 '.repeat(100000), index);
  assert.ok(Date.now() - start < 3000, 'took ' + (Date.now() - start) + ' ms');
});

test('every file change is stopped until the dispatch skill is loaded, even with a topic open and on a second try', () => {
  const t = bare(request('fix the bug'), topic, result('text'));
  const out = decide(pre, t).hookSpecificOutput;
  assert.equal(out.permissionDecision, 'deny');
  assert.match(out.permissionDecisionReason, /dispatch topic gate: skill/);
  assert.match(out.permissionDecisionReason, /SKILL[.]md/);
  const again = bare(request('fix the bug'), topic, use('Edit', { file_path: 'src/app.js' }), result('PreToolUse:Edit hook error: [' + MARK + ': skill] ...'));
  assert.equal(decide(pre, again).hookSpecificOutput.permissionDecision, 'deny');
  assert.equal(decide(pre, bare(request('fix the bug'), topic, use('Skill', { skill: 'dispatch' }), result('loaded'))), null);
});

test('the skill counts as loaded by a plugin name, by reading SKILL.md or when carried across a compaction', () => {
  assert.ok(loaded(bare(use('Skill', { skill: 'awesome-agent-skills:dispatch' }))));
  assert.ok(loaded(bare(use('Skill', { skill: '.claude/worktrees/integ:dispatch' }))));
  assert.ok(loaded(bare(use('Read', { file_path: 'C:\\x\\.claude\\skills\\dispatch\\SKILL.md' }))));
  assert.ok(!loaded(bare(use('Skill', { skill: 'dispatcher' }))));
  const compacted = line({ type: 'user', isCompactSummary: true, message: { role: 'user', content: 'summary' } });
  assert.ok(!loaded(bare(skill, compacted, request('go on'))));
  const carried = line({ attachment: { type: 'invoked_skills', skills: [{ name: 'dispatch', content: '# dispatch' }] } });
  assert.ok(loaded(bare(skill, compacted, carried, request('go on'))));
});

test('the request hook hands over the Check list of the best topics, and the gate counts it as read', () => {
  const out = message('계정 설정 폼 만들어줘. react-hook-form이랑 zod 써서', index);
  assert.match(out, /Check list of library\/ui-quality\/frontend-forms-engineering[.]md/);
  assert.match(out, /focuses the first invalid field/);
  const hooked = line({ attachment: { type: 'hook_success', hookEvent: 'UserPromptSubmit', content: out } });
  assert.equal(decide(edit('src/settings/form.tsx'), transcript(request('계정 설정 폼'), hooked)), null);
  assert.notEqual(decide(edit('src/settings/form.tsx'), transcript(request('계정 설정 폼'), line({ attachment: { type: 'hook_success', hookEvent: 'UserPromptSubmit', content: '- library/ui-quality/frontend-forms-engineering.md: purpose only' } }))), null);
});

test('a request about a screen reaches the ui-quality topic before a card that only shares a word', () => {
  assert.equal(rank('쇼핑몰 어드민의 주문 관리 화면을 만들어줘. 상태 필터, 검색, 정렬, 페이지 나누기', index)[0].file, 'library/ui-quality/data-display-and-tables.md');
  assert.equal(rank('삭제 누르면 확인 모달을 띄우고 삭제 후에는 토스트로 되돌리기', index)[0].file, 'library/ui-quality/components-and-states.md');
  assert.equal(rank('배포한 PR이 문제라 롤백해줘', index)[0].file, 'library/ship-it/canary-and-rollback.md');
  assert.match(message('계정 설정 폼 만들어줘', index), /From the card library\/ui-quality[.]md/);
});
