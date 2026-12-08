# awesome-agent-skills

[English](./README.md) | 한국어

여러 스킬셋을 찾아보고 다운받을 필요 없이, 스킬셋 하나로 효율적으로 AI를 사용할 수 있습니다.

![Skill map](docs/skills-map.svg)

## 동작 방식

1. 평소처럼 요청합니다.
2. 항상 로드되는 스킬은 `dispatch` 하나입니다. 요청한 사람의 역할과 요청에 담긴 키워드를 카드 표와 맞춰 봅니다.
3. 24개 카드 중 맞는 카드만 엽니다. 보통 1~3개입니다.
4. AI가 그 카드의 규칙대로 작업합니다.

## 장점

- 토큰을 적게 씁니다. 카드가 몇 개든 항상 로드되는 것은 설명 하나, 약 120 토큰입니다.
- 한곳에서 관리합니다. 17개 스킬셋의 규칙을 라이브러리 하나에 모아 두었습니다.
- 개발 작업만이 아닙니다. PPT, 엑셀, 워드, PDF, SEO, 마케팅 문구, 자료 조사, 회의록, 데이터 분석 카드가 있습니다.
- 결과가 고르게 나옵니다. 카드마다 여러 스킬셋이 공통으로 강조하는 규칙을 맨 위에 두었습니다.

## 설치

```bash
npx skills add dango0812/awesome-agent-skills
```

## 스킬

`dispatch` 스킬 하나만 설치됩니다. 요청한 사람의 역할과 요청에 담긴 키워드로 아래 카드 중 필요한 것만 골라서 읽습니다.

| 스킬 | 설명 |
| --- | --- |
| [`brainstorm`](plugin/skills/dispatch/library/brainstorm.md) | 코드를 쓰기 전에 무엇을 왜 만드는지 정합니다 |
| [`write-plan`](plugin/skills/dispatch/library/write-plan.md) | 작업을 확인 가능한 작은 단위로 나눕니다 |
| [`split-work`](plugin/skills/dispatch/library/split-work.md) | 요청 하나를 여러 작업으로 나눠 병렬로 처리하고 결과를 합칩니다 |
| [`lean-code`](plugin/skills/dispatch/library/lean-code.md) | 가장 적은 코드로 작업을 끝냅니다 |
| [`test-first`](plugin/skills/dispatch/library/test-first.md) | 실패하는 테스트를 먼저 쓰고 통과할 만큼만 구현합니다 |
| [`root-cause`](plugin/skills/dispatch/library/root-cause.md) | 고치기 전에 버그의 원인을 찾습니다 |
| [`code-review`](plugin/skills/dispatch/library/code-review.md) | 변경 사항에서 실제 문제를 찾고 리뷰 피드백을 처리합니다 |
| [`verify-work`](plugin/skills/dispatch/library/verify-work.md) | 끝났다고 말하기 전에 동작을 증명합니다 |
| [`ui-quality`](plugin/skills/dispatch/library/ui-quality.md) | 의도가 보이고 누구나 쓸 수 있는 화면을 만듭니다 |
| [`ship-it`](plugin/skills/dispatch/library/ship-it.md) | 커밋, PR, 릴리스를 깔끔하게 마무리합니다 |
| [`experiment-loop`](plugin/skills/dispatch/library/experiment-loop.md) | 실험을 반복해 숫자 하나를 개선합니다 |
| [`retro`](plugin/skills/dispatch/library/retro.md) | 실수를 다음에도 남는 개선으로 바꿉니다 |
| [`handoff`](plugin/skills/dispatch/library/handoff.md) | 다음 세션이 이어서 할 수 있게 상태를 저장합니다 |
| [`slides`](plugin/skills/dispatch/library/slides.md) | 슬라이드마다 메시지가 하나인 발표자료를 만듭니다 |
| [`spreadsheet`](plugin/skills/dispatch/library/spreadsheet.md) | 수식이 살아 있고 오류가 없는 엑셀 파일을 만듭니다 |
| [`document`](plugin/skills/dispatch/library/document.md) | 구조가 잡힌 워드 문서와 보고서를 만듭니다 |
| [`pdf`](plugin/skills/dispatch/library/pdf.md) | PDF를 읽고, 만들고, 채우고, 합친 뒤 눈으로 확인합니다 |
| [`work-writing`](plugin/skills/dispatch/library/work-writing.md) | 바쁜 사람이 바로 움직일 수 있는 메일, 보고, 공지를 씁니다 |
| [`plain-writing`](plugin/skills/dispatch/library/plain-writing.md) | 사람이 쓴 것처럼 읽히는 글을 씁니다 |
| [`marketing-copy`](plugin/skills/dispatch/library/marketing-copy.md) | 한 사람에게 한 가지를 분명히 말하는 랜딩 페이지, 광고, SNS 문구를 씁니다 |
| [`seo`](plugin/skills/dispatch/library/seo.md) | 검색 엔진과 AI 답변이 찾고 읽고 인용할 수 있는 페이지를 만듭니다 |
| [`research`](plugin/skills/dispatch/library/research.md) | 자료를 찾아 검증하고 출처와 함께 정리합니다 |
| [`meeting-notes`](plugin/skills/dispatch/library/meeting-notes.md) | 회의 전 안건과 회의 후 결정 사항, 담당자를 정리합니다 |
| [`data-analysis`](plugin/skills/dispatch/library/data-analysis.md) | 데이터로 질문에 답하고 공유 전에 결과를 검증합니다 |

각 스킬의 출처는 [docs/sources.md](docs/sources.md)에 정리되어 있습니다.

## 라이선스

MIT
