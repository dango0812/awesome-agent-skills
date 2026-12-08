# awesome-agent-skills

[English](./README.md) | 한국어

좋은 성능과 효율적으로 AI를 사용할 수 있도록 많은 AI 스킬셋을 탐색, 취합하여 여러 스킬셋을 방문할 필요 없이 최신 트렌드에 맞게 통합 적용한 스킬셋입니다.

![Skill map](docs/skills-map.svg)

## 설치

```bash
npx skills add dango0812/awesome-agent-skills
```

Claude Code, Codex, Cursor, OpenCode 등 스킬을 읽는 에이전트에서 모두 사용할 수 있습니다.

| 방법 | 명령어 |
| --- | --- |
| pnpm | `pnpm dlx github:dango0812/awesome-agent-skills` |
| Python | `uvx --from git+https://github.com/dango0812/awesome-agent-skills awesome-agent-skills` |
| Claude Code 플러그인 | `claude plugin marketplace add dango0812/awesome-agent-skills` 실행 후 `claude plugin install awesome-agent-skills@dango0812` |

## 스킬

| 스킬 | 설명 |
| --- | --- |
| [`dispatch`](skills/dispatch) | 요청 하나를 여러 작업으로 나눠 병렬로 처리하고 결과를 합칩니다 |
| [`brainstorm`](skills/brainstorm) | 코드를 쓰기 전에 무엇을 왜 만드는지 정합니다 |
| [`write-plan`](skills/write-plan) | 작업을 확인 가능한 작은 단위로 나눕니다 |
| [`lean-code`](skills/lean-code) | 가장 적은 코드로 작업을 끝냅니다 |
| [`test-first`](skills/test-first) | 실패하는 테스트를 먼저 쓰고 통과할 만큼만 구현합니다 |
| [`root-cause`](skills/root-cause) | 고치기 전에 버그의 원인을 찾습니다 |
| [`code-review`](skills/code-review) | 변경 사항에서 실제 문제를 찾고 리뷰 피드백을 처리합니다 |
| [`verify-work`](skills/verify-work) | 끝났다고 말하기 전에 동작을 증명합니다 |
| [`ui-quality`](skills/ui-quality) | 의도가 보이고 누구나 쓸 수 있는 화면을 만듭니다 |
| [`ship-it`](skills/ship-it) | 커밋, PR, 릴리스를 깔끔하게 마무리합니다 |
| [`plain-writing`](skills/plain-writing) | 사람이 쓴 것처럼 읽히는 글을 씁니다 |
| [`experiment-loop`](skills/experiment-loop) | 실험을 반복해 숫자 하나를 개선합니다 |
| [`retro`](skills/retro) | 실수를 다음에도 남는 개선으로 바꿉니다 |
| [`handoff`](skills/handoff) | 다음 세션이 이어서 할 수 있게 상태를 저장합니다 |

각 스킬의 출처는 [docs/sources.md](docs/sources.md)에 정리되어 있습니다.

## 라이선스

MIT
