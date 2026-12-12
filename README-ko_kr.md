# awesome-agent-skills

[English](./README.md) | 한국어

여러 스킬셋을 찾아보고 다운받을 필요 없이, 스킬셋 하나로 AI가 처음부터 정확하게 일하도록 만들 수 있습니다.

![Skill map](docs/skills-map.svg)

- 모든 요청에 목표 정의, 케이스 정리, 관점 검토, 테스트 계획, 작업 후 검증 과정을 진행
- 명령 하나로 기획부터 구현, 검증, 문서 작업
- 코드 작성, 테스트, 디버깅, 리뷰, 배포
- PPT, 엑셀, 워드, PDF, SEO, 마케팅 문구, 자료 조사, 회의록, 데이터 분석
- 요청의 역할과 키워드에 맞는 스킬만 선별해 적용
- 스킬 24개, 전체 용량 11835KB, 영어와 한국어 키워드로 연결된 주제 파일 808개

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

플러그인 설치 시 hook도 함께 켜짐. 요청마다 맞는 주제 파일 목록을 보여 주는 hook, 요청의 첫 파일 수정 전에 맞는 주제 파일과 subagent 검토를 한 번 요구하고 주제 파일 없이 끝나는 요청을 한 번 멈추는 hook, compaction 후 dispatch를 다시 불러오는 hook. Claude Code에서 `npx skills`로 설치했다면 [plugin/hooks/hooks.json](plugin/hooks/hooks.json)의 `hooks` 부분을 `.claude/settings.json`에 복사하고 `${CLAUDE_PLUGIN_ROOT}`를 `${CLAUDE_PROJECT_DIR}/.claude`로 바꾸면 적용. 전역 설치는 `~/.claude/settings.json`에 복사하고 홈 폴더 `.claude`의 전체 경로로 교체.

## 스킬

스킬 목록과 출처는 [docs/sources.md](docs/sources.md)에서 확인할 수 있습니다.

## 라이선스

MIT
