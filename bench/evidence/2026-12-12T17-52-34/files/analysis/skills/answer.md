The average paid order value in March 2026 was **$90.00**. That's 4 paid orders totalling $360.

| id | date | amount |
|---|---|---|
| 1 | 2026-03-02 | 120 |
| 2 | 2026-03-05 | 80 |
| 4 | 2026-03-15 | 100 |
| 6 | 2026-03-28 | 60 |

**Rows left out:**
- **Order 2 appears twice**, with the same id, date, amount and status. I counted it once because it looks like a double-loaded row. If both rows are real orders, the average would be **$88.00** (5 orders, $440).
- **Order 3** (2026-03-09, $200) was refunded, so it's not a paid order.
- **Order 5** (2026-02-27) is in February and **order 7** (2026-04-01) is in April, so both fall outside March.

I worked it out by hand and checked it with a script, and both gave the same result. The file doesn't say what currency the amounts are in, so I've shown them as dollars.
