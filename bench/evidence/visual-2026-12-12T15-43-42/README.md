# Visual comparison

Each task was built once per setup from the same starting app, then opened in a browser and checked by clicking through it.

| Task | 스킬 v3 |
|---|---|
| [주문 관리 화면](orders.png) | 12/12, $1.53, 4 min |
| [계정 설정 폼](settings.png) | 11/12, $2.02, 6 min |
| [삭제 확인 모달과 되돌리기](undo.png) | 12/12, $3.01, 11 min |

This run tried only the skills, after they were changed to open fewer topic files and run the full checks once (commit 43f6cb9). Compare it with the runs without skills in [visual-2026-12-12T11-08-53](../visual-2026-12-12T11-08-53/README.md), which used the same tasks and checks. The skills still passed 35 of 36 checks, at $6.56 for the three screens against $7.44 before the change and $2.10 without skills.
