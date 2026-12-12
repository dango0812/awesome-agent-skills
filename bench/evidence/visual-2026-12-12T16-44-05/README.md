# Visual comparison

Each task was built once per setup from the same starting app, then opened in a browser and checked by clicking through it.

| Task | 스킬 v3 |
|---|---|
| [주문 관리 화면](orders.png) | 12/12, $1.43, 5 min |
| [계정 설정 폼](settings.png) | 11/12, $0.95, 3 min |
| [삭제 확인 모달과 되돌리기](undo.png) | 12/12, $1.83, 8 min |

This run tried only the skills at commit 22a0901, where the request hook also hands over the Core, cases and checks of the best card and screen requests are routed to ui-quality. The settings form missed focus on the first wrong field, which led to the forms fix in the next commit. Runs without skills for the same tasks are in [visual-2026-12-12T11-08-53](../visual-2026-12-12T11-08-53/README.md).
