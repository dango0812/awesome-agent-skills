# Visual comparison

Each task was built once per setup from the same starting app, then opened in a browser and checked by clicking through it.

| Task | 기본 AI | 스킬 v3 |
|---|---|---|
| [주문 관리 화면](orders.png) | 11/12, $0.76, 3 min | 12/12, $1.58, 4 min |
| [계정 설정 폼](settings.png) | 10/12, $0.46, 2 min | 11/12, $1.82, 7 min |
| [삭제 확인 모달과 되돌리기](undo.png) | 11/12, $0.88, 4 min | 12/12, $4.04, 14 min |

One run per task and setup, so a single check is the whole gap on each task. Read it as an example, not a rate.

The first grading is kept in `results-first-grading.json`. Two checks were fixed after it and every run was graded again from its kept code. The sort check had picked a sort menu that was hidden on desktop, and the money check now also accepts a column titled 금액(원) over plain numbers.

The run of the orders task with skills stopped on a cleanup error of the script and was run again, so 7 agent runs were spent for these 6 results.
