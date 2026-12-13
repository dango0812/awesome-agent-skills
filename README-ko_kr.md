<p align="center"><img src="docs/banner.svg" alt="awesome-agent-skills" width="100%"></p>

<p align="center"><a href="./README.md">English</a> | 한국어</p>

## 설치

### npx

```bash
npx skills add dango0812/awesome-agent-skills -g
```

### Claude Code

```
/plugin marketplace add dango0812/awesome-agent-skills
/plugin install awesome-agent-skills@dango0812
```

## 작동 방식

![How it works](docs/how-it-works.svg)

![Skill map](docs/skills-map.svg)

## 측정 결과

![Checks passed against tokens spent](docs/tradeoff.svg)

![Where the results differ](docs/differences.svg)

| 설정 | 검사 통과율 | 놓친 검사 | 과제당 비용 | 과제당 시간 | 과제당 토큰 |
| --- | --- | --- | --- | --- | --- |
| Claude Code 단독 | 93.1% | 14 | $0.19 | 31초 | 181k |
| obra/superpowers | 93.6% | 13 | $0.23 | 34초 | 229k |
| awesome-agent-skills v2.1.0 | 99.0% | 2 | $0.41 | 66초 | 429k |

![Checks passed by area](docs/benchmark.svg)

![Cost and time](docs/cost.svg)

## 스킬

스킬 목록과 출처는 [docs/sources.md](docs/sources.md)에 정리

## 라이선스

MIT
