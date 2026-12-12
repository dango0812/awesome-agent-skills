**The average paid order value in March 2026 was 90.00**, from 4 orders that add up to 360.

| id | date | amount |
|---|---|---|
| 1 | 2026-03-02 | 120 |
| 2 | 2026-03-05 | 80 |
| 4 | 2026-03-15 | 100 |
| 6 | 2026-03-28 | 60 |

What I left out:
- **A duplicate row.** Order id 2 appears twice with the same values, so I counted it once. If both copies were counted, the average would be 88.00 (440 ÷ 5).
- **Order 3 (200).** It is dated in March but its status is refunded, not paid.
- **Orders 5 and 7.** They are dated 2026-02-27 and 2026-04-01, so they fall outside March.

The file has only 8 data rows, and I checked all of them. It doesn't list a currency, so the amount has no unit.
