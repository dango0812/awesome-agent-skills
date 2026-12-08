# awesome-agent-skills

[English](./README.md) | 한국어

어떤 AI 에이전트든 쓸 수 있는 스킬 모음입니다. 잘 알려진 저장소에서 쓸모 있는 부분만 뽑아 한곳에 모았습니다. 한 번 설치하면 전부 씁니다.

![Skill map](docs/skills-map.svg)

## 설치

```bash
git clone https://github.com/dango0812/awesome-agent-skills.git
bash awesome-agent-skills/install.sh
```

## 스킬

| 스킬 | 설명 |
| --- | --- |
| [`autoresearch`](skills/autoresearch) | NVIDIA GPU 한 장에서 5분 단위로 keep/discard를 반복하는 연구 루프 |
| [`nanochat`](skills/nanochat) | nanochat 모델 학습, 평가, 채팅 |
| [`autoresearch-macos`](skills/autoresearch-macos) | PyTorch로 Apple Silicon 또는 CPU에서 autoresearch 실행 |
| [`autoresearch-mlx`](skills/autoresearch-mlx) | MLX로 Apple Silicon에서 autoresearch 실행, 시드 여러 개로 keep 판정 |
| [`autoresearch-win-rtx`](skills/autoresearch-win-rtx) | Windows 데스크톱 RTX 카드에서 autoresearch 실행 |
| [`autoresearch-amd`](skills/autoresearch-amd) | ROCm으로 AMD 카드에서 autoresearch 실행 |
| [`autoresearch-small-compute`](skills/autoresearch-small-compute) | 노트북이나 작은 GPU에 맞게 기본값 줄이기 |
| [`experiment-loop`](skills/experiment-loop) | 숫자 하나만 있으면 어떤 프로젝트에든 같은 루프 적용 |
| [`results-review`](skills/results-review) | 밤새 돌린 결과를 짧은 보고서로 정리 |

## 라이선스

MIT
