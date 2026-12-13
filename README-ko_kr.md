<p align="center"><img src="docs/banner.svg" alt="awesome-agent-skills" width="100%"></p>

<p align="center"><a href="./README.md">English</a> | 한국어</p>

요청마다 코드, 엑셀, 워드, 슬라이드, SEO, 데이터까지 맞는 전문 규칙을 AI에게 넘기고, 완료 전 결과 확인까지 시키는 Claude Code 스킬셋. 스킬 24개, 전체 용량 13.3MB, 주제 파일 809개

## 설치

```bash
npx skills add dango0812/awesome-agent-skills -g
```

Claude Code 플러그인 설치 시 규칙을 넘겨주는 hook도 함께 적용

```
/plugin marketplace add dango0812/awesome-agent-skills
/plugin install awesome-agent-skills@dango0812
```

`npx skills` 설치는 [plugin/hooks/hooks.json](plugin/hooks/hooks.json)의 `hooks` 부분을 `.claude/settings.json`에 복사하고 `${CLAUDE_PLUGIN_ROOT}`를 `${CLAUDE_PROJECT_DIR}/.claude`로 교체

## 작동 방식

![How it works](docs/how-it-works.svg)

![Skill map](docs/skills-map.svg)

## 측정 결과

같은 일상 과제 15개를 설정마다 새 폴더에서 2회씩 실행, 결과는 스크립트가 예 또는 아니오 검사로 채점. 설정마다 검사 204개

![Checks passed against tokens spent](docs/tradeoff.svg)

![Where the results differ](docs/differences.svg)

| 설정 | 검사 통과율 | 놓친 검사 | 과제당 비용 | 과제당 시간 | 과제당 토큰 |
| --- | --- | --- | --- | --- | --- |
| Claude Code 단독 | 93.1% | 14 | $0.19 | 31초 | 181k |
| obra/superpowers | 93.6% | 13 | $0.23 | 34초 | 229k |
| awesome-agent-skills v2.0.0 | 98.0% | 4 | $0.56 | 91초 | 616k |
| awesome-agent-skills v2.1.0 | 99.0% | 2 | $0.41 | 66초 | 429k |

![Checks passed by area](docs/benchmark.svg)

![Cost and time](docs/cost.svg)

같은 요청으로 만든 화면 3개를 브라우저에서 직접 눌러 검색, 필터, 정렬, 폼 오류, 키보드 포커스, 모바일 폭, 접근성 검사로 확인

![Screens checked in a browser](docs/screens.svg)

- 차이는 검토자가 되돌려 보낼 부분. 입력한 표 대신 실제 피벗 테이블, 굵은 글씨 대신 워드 제목 스타일, 새 코드의 테스트
- 데이터와 마케팅 과제는 모든 설정이 통과, 이 영역에서는 결과 차이 없이 비용만 증가
- 토큰은 Claude Code 단독의 약 2배. 규칙을 읽고 결과를 직접 확인하느라 6턴 대신 12턴, 턴마다 대화 전체를 다시 읽는 구조
- v2.1.0은 v2.0.0 대비 비용 26%, 시간 27% 감소, 놓친 검사 2개 감소
- 화면 측정은 설정마다 1회라 검사 1개 차이는 작은 차이
- 정답을 실패로 처리하던 검사 3개를 찾아 수정. 모든 결과를 같은 검사로 다시 채점했고 이유는 결과 파일마다 기록

`node bench/run.mjs`와 `node bench/visual.mjs`로 같은 측정 재실행, `node bench/charts.mjs`로 보관된 결과에서 차트 생성. 실행별 파일, 화면 캡처, 검사 결과는 [bench/evidence](bench/evidence)에 보관

## 스킬

스킬 목록과 출처는 [docs/sources.md](docs/sources.md)에 정리

## 라이선스

MIT
