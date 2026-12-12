# Visual comparison

Each task was built once per setup from the same starting app, then opened in a browser and checked by clicking through it.

| Task | 스킬 v3 |
|---|---|
| [주문 관리 화면](orders.png) | 12/12, $1.64, 5 min |
| [계정 설정 폼](settings.png) | 12/12, $1.64, 0 min |
| [삭제 확인 모달과 되돌리기](undo.png) | 12/12, $2.13, 6 min |

This run tried only the skills, after the request hook started handing over the Check list of the two best topics and the browser check became one script and two screenshots. Compare it with the runs without skills in [visual-2026-12-12T11-08-53](../visual-2026-12-12T11-08-53/README.md), which used the same tasks and checks. The skills passed all 36 checks, at $5.41 for the three screens, against $6.56 and $7.44 for the two earlier versions and $2.10 without skills.

The settings run shows 3 seconds because a background task woke the agent after its answer and the script kept only the time of that last short turn. Its cost is the total for the run. The script now adds up the time of every turn.
