# awesome-agent-skills

[English](./README.md) | 한국어

여러 스킬셋을 찾아보고 다운받을 필요 없이, 스킬셋 하나로 효율적으로 AI를 사용할 수 있어요.

![Skill map](docs/skills-map.svg)

## 동작 방식

1. 평소처럼 요청해요.
2. 항상 켜져 있는 스킬은 `dispatch` 하나예요. 요청한 사람의 역할과 키워드를 보고 카드 표에서 맞는 카드를 찾아요.
3. 24개 중 필요한 카드만 열어요. 보통 1~3개예요.
4. AI가 그 카드에 적힌 규칙대로 작업해요.

## 장점

- 카드가 몇 개든 항상 읽는 건 설명 하나라서 토큰을 약 120개만 써요.
- 17개 스킬셋의 규칙을 한곳에 모아서 관리해요.
- 개발뿐 아니라 PPT, 엑셀, 워드, PDF, SEO, 마케팅 문구, 자료 조사, 회의록, 데이터 분석에도 쓸 수 있어요.
- 여러 스킬셋이 공통으로 강조하는 규칙을 카드 맨 위에 둬서 결과가 고르게 나와요.

## 설치

```bash
npx skills add dango0812/awesome-agent-skills
```

## 스킬

`dispatch` 스킬 하나만 설치돼요. 역할과 키워드에 맞는 카드만 아래에서 골라 읽어요.

| 스킬 | 설명 |
| --- | --- |
| [`brainstorm`](plugin/skills/dispatch/library/brainstorm.md) | 코드 작성 전에 무엇을 왜 만드는지 정리 |
| [`write-plan`](plugin/skills/dispatch/library/write-plan.md) | 작업을 확인 가능한 작은 단위로 분리 |
| [`split-work`](plugin/skills/dispatch/library/split-work.md) | 요청 하나를 여러 작업으로 나눠 병렬 처리 후 결과 통합 |
| [`lean-code`](plugin/skills/dispatch/library/lean-code.md) | 적은 코드로 작업 완료 |
| [`test-first`](plugin/skills/dispatch/library/test-first.md) | 실패하는 테스트를 먼저 쓰고 통과할 만큼만 구현 |
| [`root-cause`](plugin/skills/dispatch/library/root-cause.md) | 고치기 전에 버그 원인 파악 |
| [`code-review`](plugin/skills/dispatch/library/code-review.md) | 변경 사항의 실제 문제 발견과 리뷰 피드백 처리 |
| [`verify-work`](plugin/skills/dispatch/library/verify-work.md) | 완료를 말하기 전에 동작 증명 |
| [`ui-quality`](plugin/skills/dispatch/library/ui-quality.md) | 의도가 보이고 누구나 쓸 수 있는 화면 제작 |
| [`ship-it`](plugin/skills/dispatch/library/ship-it.md) | 커밋, PR, 릴리스를 깔끔하게 처리 |
| [`experiment-loop`](plugin/skills/dispatch/library/experiment-loop.md) | 실험을 반복해 숫자 하나를 개선 |
| [`retro`](plugin/skills/dispatch/library/retro.md) | 실수를 다음에도 남는 개선으로 전환 |
| [`handoff`](plugin/skills/dispatch/library/handoff.md) | 다음 세션이 이어서 할 수 있게 상태 저장 |
| [`slides`](plugin/skills/dispatch/library/slides.md) | 슬라이드마다 메시지가 하나인 발표자료 제작 |
| [`spreadsheet`](plugin/skills/dispatch/library/spreadsheet.md) | 수식이 살아 있고 오류 없는 엑셀 파일 제작 |
| [`document`](plugin/skills/dispatch/library/document.md) | 구조가 잡힌 워드 문서와 보고서 작성 |
| [`pdf`](plugin/skills/dispatch/library/pdf.md) | PDF 읽기, 만들기, 채우기, 합치기와 눈으로 확인 |
| [`work-writing`](plugin/skills/dispatch/library/work-writing.md) | 바쁜 사람이 바로 움직일 수 있는 메일, 보고, 공지 작성 |
| [`plain-writing`](plugin/skills/dispatch/library/plain-writing.md) | 사람이 쓴 것처럼 읽히는 글 작성 |
| [`marketing-copy`](plugin/skills/dispatch/library/marketing-copy.md) | 한 사람에게 한 가지를 분명히 말하는 랜딩 페이지, 광고, SNS 문구 작성 |
| [`seo`](plugin/skills/dispatch/library/seo.md) | 검색 엔진과 AI 답변이 찾고 읽고 인용할 수 있는 페이지 제작 |
| [`research`](plugin/skills/dispatch/library/research.md) | 자료를 찾아 검증하고 출처와 함께 정리 |
| [`meeting-notes`](plugin/skills/dispatch/library/meeting-notes.md) | 회의 전 안건과 회의 후 결정 사항, 담당자 정리 |
| [`data-analysis`](plugin/skills/dispatch/library/data-analysis.md) | 데이터로 질문에 답하고 공유 전에 결과 검증 |

각 스킬의 출처는 [docs/sources.md](docs/sources.md)에 정리해 뒀어요.

## 라이선스

MIT
