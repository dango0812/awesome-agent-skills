The average paid order value in March 2026 was **$90.00**. That's 4 paid orders adding up to $360.

| id | date | amount |
|---|---|---|
| 1 | 2026-03-02 | 120 |
| 2 | 2026-03-05 | 80 |
| 4 | 2026-03-15 | 100 |
| 6 | 2026-03-28 | 60 |

**Rows I left out:**
- **A duplicate row:** order id 2 appears twice with the same date, amount and status, so I counted it once. If both copies are counted, the average comes out to $88.00 (440 / 5). That's the only figure that changes depending on how duplicates are handled. If the source system really records two separate $80 orders under one id, the right answer is $88.
- **A refunded order:** id 3 ($200, March 9) wasn't paid.
- **Orders outside March:** id 5 is from February 27 and id 7 is from April 1.

The file is only 8 data rows, so I read it in full and did the sums by hand. The data is clean otherwise: every date is in YYYY-MM-DD format, every amount is a plain number, and the status column holds only "paid" and "refunded". The amounts have no currency column, so I've shown them as dollars.
