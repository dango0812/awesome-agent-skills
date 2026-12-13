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

| 영역 | 요청 | awesome-agent-skills v2.1.2 | superpowers v7.1.0 | 스킬셋 없는 Claude Code |
|---|---|---|---|---|
| 코드 | 버그 수정, 기능 추가, 스펙 구현, 코드 리뷰, 버그 4개 수정, 실제 앱의 음성 재생 오류 수정 | **42 / 49** | 41 / 49 | 41 / 49 |
| UI | 실제 앱의 404 화면 애니메이션 | **16 / 16** | 15 / 16 | 15 / 16 |
| SEO | 페이지 점검, 메타 태그 작성, 실제 앱의 링크 미리보기 | **30 / 30** | 29 / 30 | 29 / 30 |
| 마케팅 문구 | 실제 앱의 로그인 문구 개선 | **16 / 16** | **16 / 16** | 15 / 16 |
| 글쓰기 | 진행 상황 메일, PR 설명 | 15 / 15 | 15 / 15 | 15 / 15 |
| 문서 | 워드 제안서, 실제 앱의 README 갱신 | 22 / 22 | 22 / 22 | 22 / 22 |
| 스프레드시트 | 엑셀 예산표 | **6 / 6** | 5 / 6 | 5 / 6 |
| 데이터 분석 | 평균 주문 금액, 지역별 매출 | 10 / 10 | 10 / 10 | 10 / 10 |
| 합계 | 통과한 체크 | **157 / 164 (95.7%)** | 153 / 164 (93.3%) | 152 / 164 (92.7%) |

## 스킬

스킬 목록과 출처는 [docs/sources.md](docs/sources.md)에 정리

## 라이선스

MIT
