**The average paid order value in March 2026 was 90.00.** That's four paid orders (ids 1, 2, 4 and 6) adding up to 360.

| id | date | amount |
|---|---|---|
| 1 | 2026-03-02 | 120 |
| 2 | 2026-03-05 | 80 |
| 4 | 2026-03-15 | 100 |
| 6 | 2026-03-28 | 60 |

Four rows were left out:
- **The second copy of order 2:** order 2 appears twice with the same date, amount and status, so I counted it once. If both copies were really separate orders, the average would be **88.00** (440 ÷ 5).
- **Order 3 (200):** it was refunded, not paid.
- **Order 5 and order 7:** they fall outside March (2026-02-27 and 2026-04-01).

The file has no currency column, so the amount is shown without a unit.
