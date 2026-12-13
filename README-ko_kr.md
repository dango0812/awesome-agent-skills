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

Next.js 앱 저장소의 실제 요청 6개, 세트당 1회 실행, 모든 세트에 같은 체크 적용. 요청은 버그 수정, 링크 미리보기, README 갱신, PR 설명, 로그인 문구, 404 애니메이션

| 세트 | 통과한 체크 | 완전히 끝낸 요청 | 비용 |
|---|---|---|---|
| awesome-agent-skills v2.1.2 | 81 / 88 | 4 / 6 | $3.30 |
| superpowers v7.1.0 | 79 / 88 | 2 / 6 | $4.15 |
| 스킬셋 없는 Claude Code | 78 / 88 | 1 / 6 | $2.45 |

같은 요청으로 앞서 돌린 스킬셋 없는 Claude Code 결과는 82 / 88. 버그 수정은 세 세트 모두 12분 안에 미완료

## 스킬

스킬 목록과 출처는 [docs/sources.md](docs/sources.md)에 정리

## 라이선스

MIT
