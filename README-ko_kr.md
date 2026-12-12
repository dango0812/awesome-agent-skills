# awesome-agent-skills

[English](./README.md) | 한국어

여러 스킬셋을 찾아보고 다운받을 필요 없이, 스킬셋 하나로 AI가 처음부터 정확하게 일하도록 만들 수 있습니다.

![Skill map](docs/skills-map.svg)

- 모든 요청에 목표 정의, 케이스 정리, 관점 검토, 테스트 계획, 작업 후 검증 과정을 진행
- 명령 하나로 기획부터 구현, 검증, 문서 작업
- 코드 작성, 테스트, 디버깅, 리뷰, 배포
- PPT, 엑셀, 워드, PDF, SEO, 마케팅 문구, 자료 조사, 회의록, 데이터 분석
- 요청의 역할과 키워드에 맞는 스킬만 선별해 적용
- 스킬 24개, 전체 용량 11855KB, 영어와 한국어 키워드로 연결된 주제 파일 809개

## 측정 결과

![Benchmark](docs/benchmark.svg)

- 주문 목록, 계정 설정 폼, 되돌리기가 있는 삭제 모달 세 화면을 같은 요청과 같은 시작 앱으로 제작
- 결과를 브라우저로 열어 검색, 필터, 정렬, 폼 오류, 키보드 포커스, 모바일 폭, 접근성 검사를 직접 눌러 보며 확인
- 스킬 사용 시 36개 전부 통과, 미사용 시 32개 통과. 미사용 쪽은 모바일 레이아웃, 글자 대비, 저장 완료 메시지, 첫 오류 칸 포커스 이동 누락
- 비용은 세 화면 합계 $4.49 대 $2.10으로 약 2.1배. 과제당 1회 측정이라 참고용 예시
- 실행별 코드, 화면 캡처, 검사 결과는 [bench/evidence](bench/evidence)에 보관, `node bench/visual.mjs`로 재실행 가능

## 설치

### macOS, Windows, Linux

```bash
npx skills add dango0812/awesome-agent-skills -g
```

### Claude Code

```
/plugin marketplace add dango0812/awesome-agent-skills
/plugin install awesome-agent-skills@dango0812
```

플러그인 설치 시 hook도 함께 켜짐. 요청마다 맞는 주제 파일 목록을 보여 주는 hook, dispatch 스킬을 불러오기 전까지 모든 파일 수정을 막고 요청의 첫 파일 수정 전에 맞는 주제 파일을 한 번 요구하는 hook, compaction 후 dispatch를 다시 불러오는 hook. Claude Code에서 `npx skills`로 설치했다면 [plugin/hooks/hooks.json](plugin/hooks/hooks.json)의 `hooks` 부분을 `.claude/settings.json`에 복사하고 `${CLAUDE_PLUGIN_ROOT}`를 `${CLAUDE_PROJECT_DIR}/.claude`로 바꾸면 적용. 전역 설치는 `~/.claude/settings.json`에 복사하고 홈 폴더 `.claude`의 전체 경로로 교체.

## 스킬

스킬 목록과 출처는 [docs/sources.md](docs/sources.md)에서 확인할 수 있습니다.

## 라이선스

MIT
