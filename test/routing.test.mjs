// Checks that realistic requests, in English and Korean, find the topic files they need through the keyword map.
// The entry skill searches keywords.md with a case-insensitive grep for the words of a request, so this test does the same.
// It builds the map with build() instead of reading keywords.md, so it does not depend on npm run keywords having run.
// Each case lists the words an agent would search for and the topic files that must come back.
// Cases marked paraphrased avoid the target file's own wording, the way people often ask.
// Run with: node --test test/routing.test.mjs

import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { SKILL, build } from './keywords.mjs';

const HANGUL = /[가-힣]/;

const cases = [
  // brainstorm
  { card: 'brainstorm', set: 'paraphrased', request: 'I have an idea for an app that splits grocery bills between roommates. Is it worth building?', words: ['worth building', 'validate idea', 'product idea'], expect: ['brainstorm/startup-diagnostic.md'] },
  { card: 'brainstorm', set: 'direct', request: '다음 분기에 넣을 기능 아이디어 좀 같이 브레인스토밍해줘', words: ['브레인스토밍', '아이디어'], expect: ['brainstorm/idea-refine-frameworks.md'] },
  { card: 'brainstorm', set: 'direct', request: '내 계획에 허점이 없는지 질문을 계속 던져서 검증해줘', words: ['계획 검증', '질문'], expect: ['brainstorm/decision-tree-grilling.md'] },

  // code-review
  { card: 'code-review', set: 'direct', request: 'Can you review this diff before I merge it? I am worried about SQL injection in the Express routes.', words: ['code review', 'sql injection', 'express'], expect: ['code-review/review-procedure.md', 'code-review/security-express.md'] },
  { card: 'code-review', set: 'paraphrased', request: '팀원이 PR에 남긴 코멘트들, 어떤 건 받아들이고 어떤 건 따르지 않을지 정리해줘', words: ['리뷰 코멘트', '리뷰 반영', '반박'], expect: ['code-review/receiving-review.md'] },
  { card: 'code-review', set: 'direct', request: '리뷰어 세 명이 낸 지적이 겹치는데 하나로 합치고 진짜 문제인지 확인해줘', words: ['리뷰 결과 병합', '중복 지적', '오탐'], expect: ['code-review/merging-reviewer-findings.md', 'code-review/finding-validation.md'] },

  // data-analysis
  { card: 'data-analysis', set: 'paraphrased', request: 'We showed half the visitors a new checkout button for two weeks. Did purchases really go up, or is that just chance?', words: ['a/b test', 'statistical significance', 'p-value'], expect: ['data-analysis/ab-test-readout-and-records.md', 'data-analysis/hypothesis-tests-and-power.md'] },
  { card: 'data-analysis', set: 'paraphrased', request: '가입부터 결제까지 어느 단계에서 사람들이 제일 많이 빠져나가는지 봐줘', words: ['퍼널', '이탈', '전환율'], expect: ['data-analysis/funnel-analysis.md'] },
  { card: 'data-analysis', set: 'direct', request: 'This BigQuery query takes four minutes, make it faster', words: ['bigquery', 'slow query', 'sql'], expect: ['data-analysis/sql-dialects-and-performance.md'] },

  // document
  { card: 'document', set: 'direct', request: 'Number the headings in this Word report and add a table of contents', words: ['heading', 'table of contents', 'numbering'], expect: ['document/structure.md', 'document/references.md'] },
  { card: 'document', set: 'direct', request: '계약서 워드 파일에 변경 내용 추적 켜고 메모 단 것들 정리해줘', words: ['변경 내용 추적', '메모', '워드'], expect: ['document/review-and-forms.md'] },

  // experiment-loop
  { card: 'experiment-loop', set: 'paraphrased', request: 'Our orders endpoint got slow after the last release. Try changes one at a time and keep only the ones that make it faster.', words: ['latency', 'optimize', 'one change at a time'], expect: ['experiment-loop/backend-performance.md', 'experiment-loop/loop-setup.md', 'experiment-loop/running-the-loop.md'] },
  { card: 'experiment-loop', set: 'direct', request: '두 모델 중에 어떤 게 나은지 평가 세트로 비교해줘', words: ['모델 비교', '평가'], expect: ['experiment-loop/model-comparison.md'] },

  // handoff
  { card: 'handoff', set: 'paraphrased', request: '오늘은 여기까지 하고 내일 다른 세션에서 바로 이어갈 수 있게 정리해둬', words: ['인수인계', '이어', '작업 저장'], expect: ['handoff/save-note.md'] },
  { card: 'handoff', set: 'paraphrased', request: 'Where did we leave off yesterday? Pick it back up.', words: ['left off', 'resume', 'where was i'], expect: ['handoff/restore-note.md'] },

  // lean-code
  { card: 'lean-code', set: 'paraphrased', request: 'This 300 line function is impossible to follow. Clean it up without changing what it does.', words: ['refactor', 'readability', 'behavior preserving'], expect: ['lean-code/refactoring-safely.md', 'lean-code/simplification.md'] },
  { card: 'lean-code', set: 'direct', request: '날짜 처리 때문에 라이브러리를 새로 추가할까, 아니면 직접 구현할까?', words: ['라이브러리', '의존성', '직접 구현'], expect: ['lean-code/choosing-the-approach.md'] },

  // marketing-copy
  { card: 'marketing-copy', set: 'direct', request: 'Write a cold email sequence for reaching CTOs at mid-size SaaS companies', words: ['cold email', 'outbound', 'email sequence'], expect: ['marketing-copy/outbound-cold-email.md', 'marketing-copy/outbound-sequences-and-cadence.md'] },
  { card: 'marketing-copy', set: 'direct', request: '랜딩 페이지 헤드라인이랑 버튼 문구 다시 써줘', words: ['랜딩 페이지', '헤드라인', '버튼 문구'], expect: ['marketing-copy/copy-headlines-and-ctas.md', 'marketing-copy/copy-landing-pages.md'] },

  // meeting-notes
  { card: 'meeting-notes', set: 'paraphrased', request: '회의 녹음 받아 적은 거 보고 정해진 것들이랑 누가 뭘 하기로 했는지 뽑아줘', words: ['회의록', '결정 사항', '할 일', '녹취'], expect: ['meeting-notes/extracting-decisions-and-actions.md', 'meeting-notes/transcripts-and-transcription.md'] },
  { card: 'meeting-notes', set: 'direct', request: 'Draft an agenda for Thursday\'s planning meeting', words: ['agenda', 'meeting'], expect: ['meeting-notes/agendas-and-pre-reads.md'] },

  // pdf
  { card: 'pdf', set: 'paraphrased', request: 'Stitch these three PDFs into one file and number each page at the bottom', words: ['merge pdf', 'combine pdf', 'page numbers'], expect: ['pdf/editing-pages.md'] },
  { card: 'pdf', set: 'paraphrased', request: '스캔한 계약서 PDF에서 글자 검색이 안 돼요', words: ['스캔', 'ocr', '검색 가능'], expect: ['pdf/ocr-scans.md'] },

  // plain-writing
  { card: 'plain-writing', set: 'paraphrased', request: 'This paragraph sounds like a robot wrote it. Make it read like a person.', words: ['ai tells', 'sounds like ai', 'rewrite', 'humanize'], expect: ['plain-writing/tells-rhythm-inflation-format.md', 'plain-writing/rewrite-workflow.md'] },
  { card: 'plain-writing', set: 'paraphrased', request: '이 문장 너무 길고 어려워요, 누구나 읽기 쉽게 고쳐줘', words: ['쉽게', '문장', '쉬운 글'], expect: ['plain-writing/sentences-and-words.md'] },

  // research
  { card: 'research', set: 'direct', request: 'Find recent papers on retrieval augmented generation and summarize where they agree', words: ['papers', 'literature review', 'summarize'], expect: ['research/literature-review.md', 'research/summarizing-sources.md'] },
  { card: 'research', set: 'direct', request: '경쟁사 세 곳 기능이랑 가격 비교해줘', words: ['경쟁사', '경쟁 분석'], expect: ['research/competitive-analysis.md'] },

  // retro
  { card: 'retro', set: 'direct', request: '이번 스프린트 회고 해보자. 커밋 기록 보고 뭐가 잘 됐고 뭐가 아쉬웠는지', words: ['회고', '커밋'], expect: ['retro/git-retro-analysis.md', 'retro/retro-report.md'] },
  { card: 'retro', set: 'paraphrased', request: 'I keep doing the same release checklist by hand. Turn it into something the agent can reuse.', words: ['skill', 'workflow', 'reusable'], expect: ['retro/skill-from-a-workflow.md'] },

  // root-cause
  { card: 'root-cause', set: 'direct', request: 'The page dies with Cannot read properties of undefined, but only in production', words: ['crash', 'error', 'debug', 'production'], expect: ['root-cause/crashes-and-errors.md', 'root-cause/debugging-process.md'] },
  { card: 'root-cause', set: 'paraphrased', request: '어제까지 되던 테스트가 갑자기 깨졌어. 언제 들어간 변경 때문인지 찾아줘', words: ['bisect', '이분 탐색', '회귀'], expect: ['root-cause/bisecting.md'] },
  { card: 'root-cause', set: 'direct', request: '버그를 고쳤는데 같은 실수가 다른 파일에도 있을 것 같아', words: ['같은 버그', '비슷한 버그', 'same bug'], expect: ['root-cause/same-bug-elsewhere.md'] },

  // seo
  { card: 'seo', set: 'paraphrased', request: '우리 사이트가 구글에서 검색해도 안 나와요', words: ['구글', '검색 노출', '색인'], expect: ['seo/crawl-and-index.md', 'seo/search-console-and-analytics.md'] },
  { card: 'seo', set: 'direct', request: 'Add schema markup to our product pages so they get rich results', words: ['schema markup', 'structured data', 'json-ld', 'product schema'], expect: ['seo/structured-data.md', 'seo/structured-data-implementation.md', 'seo/structured-data-types.md'] },

  // ship-it
  { card: 'ship-it', set: 'direct', request: 'Write a commit message for these changes and open a pull request', words: ['commit message', 'pull request'], expect: ['ship-it/commits-and-messages.md', 'ship-it/pull-requests.md'] },
  { card: 'ship-it', set: 'paraphrased', request: 'CI가 빨간불이야, 원인 찾아서 고치고 다시 올려줘', words: ['ci', '빌드 실패', '파이프라인'], expect: ['ship-it/fixing-ci.md'] },

  // slides
  { card: 'slides', set: 'direct', request: '분기 실적 발표용 PPT 10장 만들어줘', words: ['ppt', '발표', '슬라이드'], expect: ['slides/content.md', 'slides/design.md'] },
  { card: 'slides', set: 'direct', request: 'Add speaker notes and export the deck as a PDF handout', words: ['speaker notes', 'handout', 'export pdf'], expect: ['slides/content.md', 'slides/delivery.md'] },

  // split-work
  { card: 'split-work', set: 'paraphrased', request: 'Break this migration into pieces that can run at the same time and hand each one to a helper agent', words: ['subagent', 'parallel', 'delegate'], expect: ['split-work/when-to-split.md', 'split-work/writing-briefs.md', 'split-work/orchestration-patterns.md'] },
  { card: 'split-work', set: 'direct', request: '에이전트 여러 개가 같은 레포에서 작업하면 서로 충돌 나는데 어떻게 나눠야 해?', words: ['워크트리', '병렬', '충돌'], expect: ['split-work/worktree-isolation.md'] },

  // spreadsheet
  { card: 'spreadsheet', set: 'direct', request: '엑셀에서 부서별 매출 합계를 피벗 테이블로 요약해줘', words: ['피벗', '엑셀', '합계'], expect: ['spreadsheet/pivot.md', 'spreadsheet/functions-aggregation-logic.md'] },
  { card: 'spreadsheet', set: 'paraphrased', request: 'Pull the price from the second sheet by matching the product code', words: ['lookup', 'vlookup', 'xlookup'], expect: ['spreadsheet/functions-lookup.md'] },

  // test-first
  { card: 'test-first', set: 'direct', request: 'Write a failing test first, then fix the off by one in pagination', words: ['failing test', 'tdd', 'regression test'], expect: ['test-first/tdd-loop.md', 'test-first/bug-regression-tests.md'] },
  { card: 'test-first', set: 'paraphrased', request: '이 테스트가 가끔씩만 실패하는데 왜 그런지 모르겠어', words: ['가끔 실패', '불안정한 테스트', 'flaky'], expect: ['test-first/flaky-tests.md'] },

  // ui-quality
  { card: 'ui-quality', set: 'direct', request: 'Make this modal usable with a keyboard and a screen reader', words: ['accessibility', 'keyboard', 'screen reader', 'a11y'], expect: ['ui-quality/accessibility-keyboard-and-focus.md', 'ui-quality/accessibility-screen-readers-and-aria.md'] },
  { card: 'ui-quality', set: 'direct', request: '설정 화면에 다크 모드 추가해줘', words: ['다크 모드', '테마'], expect: ['ui-quality/theming-and-dark-mode.md'] },
  { card: 'ui-quality', set: 'paraphrased', request: 'Our landing page looks like every other template an AI spits out. Give it some character.', words: ['generic', 'ai slop', 'template look'], expect: ['ui-quality/generic-ui-and-ai-slop.md'] },

  // verify-work
  { card: 'verify-work', set: 'paraphrased', request: '다 됐다고 하기 전에 실제로 브라우저에서 눌러보고 확인해', words: ['브라우저', '검증', '완료 확인'], expect: ['verify-work/browser-checks.md', 'verify-work/verification-gate.md'] },
  { card: 'verify-work', set: 'direct', request: 'QA the signup flow end to end and file the bugs you find', words: ['qa', 'bug report', 'end to end'], expect: ['verify-work/qa-process.md', 'verify-work/issue-taxonomy-and-reports.md'] },

  // work-writing
  { card: 'work-writing', set: 'direct', request: 'Write a weekly status update for my manager', words: ['status update', 'weekly update'], expect: ['work-writing/status-updates.md'] },
  { card: 'work-writing', set: 'paraphrased', request: '환불해 달라는 손님 이메일에 정중하게 답장 써줘', words: ['고객 답장', '환불', '고객 문의'], expect: ['work-writing/customer-replies.md'] },

  // write-plan
  { card: 'write-plan', set: 'direct', request: '이 기능 구현 전에 계획부터 세워줘. 작업 단위로 쪼개서', words: ['계획', '작업 분해'], expect: ['write-plan/plan-templates.md', 'write-plan/task-breakdown-and-sizing.md'] },
  { card: 'write-plan', set: 'direct', request: 'Write a spec for the notifications feature before we build it', words: ['spec', 'requirements', 'prd'], expect: ['write-plan/spec-writing.md', 'write-plan/spec-templates.md'] },
  { card: 'write-plan', set: 'paraphrased', request: 'Go through the requirements and point out anything vague or left undecided before we plan', words: ['ambiguity', 'vague', 'underspecified'], expect: ['write-plan/ambiguity-coverage-pass.md'] },
];

// Turns the generated map into keyword and file pairs, one per line of keywords.md.
const entries = build().split(String.fromCharCode(10))
  .filter((l) => l.startsWith('- '))
  .map((l) => {
    const at = l.indexOf(': `');
    return { key: l.slice(2, at).toLowerCase(), files: [...l.slice(at).matchAll(/`library\/([^`]+)`/g)].map((m) => m[1]) };
  });

// A case-insensitive grep for the word over keywords.md, matched against the keyword part of each line only.
// A real grep would also match words inside file paths, so this is a little stricter than what the agent runs.
const lookup = (word) => new Set(entries.filter((e) => e.key.includes(word.toLowerCase())).flatMap((e) => e.files));
const found = (c) => new Set(c.words.flatMap((w) => [...lookup(w)]));

// True when the request text contains the keyword: as a whole word for Latin text, as a substring for Korean,
// since Korean attaches particles to the end of a word.
const contains = (text, key) => (/[a-z0-9]/.test(key)
  ? new RegExp('(^|[^a-z0-9])' + key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-z0-9])').test(text)
  : text.includes(key));

const cards = readdirSync(join(SKILL, 'library')).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3));

test('the corpus has at least forty requests, half of them in Korean, and covers every card in both languages', () => {
  assert.ok(cases.length >= 40, 'only ' + cases.length + ' cases');
  const korean = cases.filter((c) => HANGUL.test(c.request)).length;
  assert.ok(Math.abs(korean * 2 - cases.length) <= 2, korean + ' of ' + cases.length + ' cases are in Korean');
  for (const card of cards) {
    const mine = cases.filter((c) => c.card === card);
    assert.ok(mine.some((c) => HANGUL.test(c.request)), card + ' has no Korean request');
    assert.ok(mine.some((c) => !HANGUL.test(c.request)), card + ' has no English request');
  }
  assert.ok(cases.some((c) => c.set === 'paraphrased'), 'no paraphrased requests');
});

test('every expected file exists and belongs to its card', () => {
  for (const c of cases) {
    for (const f of c.expect) {
      assert.ok(existsSync(join(SKILL, 'library', f)), f + ' does not exist');
      assert.ok(f.startsWith(c.card + '/'), f + ' is not in ' + c.card);
    }
  }
});

test('paraphrased requests avoid the keywords of the files they expect', () => {
  for (const c of cases.filter((x) => x.set === 'paraphrased')) {
    const request = c.request.toLowerCase();
    const shared = entries.filter((e) => e.files.some((f) => c.expect.includes(f)) && contains(request, e.key)).map((e) => e.key);
    assert.deepEqual(shared, [], c.request + ' uses keywords of its target files: ' + shared.join(', '));
  }
});

for (const c of cases) {
  test(c.card + ' (' + c.set + '): ' + c.request, () => {
    const hits = found(c);
    const missing = c.expect.filter((f) => !hits.has(f));
    assert.deepEqual(missing, [], 'searching ' + c.words.join(', ') + ' did not find ' + missing.join(', '));
  });
}

test('hit rate', (t) => {
  let hit = 0;
  let total = 0;
  for (const set of ['direct', 'paraphrased']) {
    const mine = cases.filter((c) => c.set === set);
    const n = mine.reduce((s, c) => s + c.expect.length, 0);
    const h = mine.reduce((s, c) => s + c.expect.filter((f) => found(c).has(f)).length, 0);
    t.diagnostic(set + ': ' + h + ' of ' + n + ' expected files found in ' + mine.length + ' requests');
    hit += h;
    total += n;
  }
  t.diagnostic('all: ' + hit + ' of ' + total + ' (' + Math.round((hit / total) * 100) + '%)');
  assert.ok(total > 0);
});
