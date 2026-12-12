The average paid order value in March 2026 was **$90.00**. That's $360 across 4 orders.

The 4 orders that count:

| id | date | amount |
|---|---|---|
| 1 | 2026-03-02 | 120 |
| 2 | 2026-03-05 | 80 |
| 4 | 2026-03-15 | 100 |
| 6 | 2026-03-28 | 60 |

Rows I left out:
- **Order 2 appears twice** with the same date, amount and status. I counted it once. If both copies were counted, the average would be $88.00 ($440 across 5 rows).
- **Order 3** ($200, 2026-03-09) was refunded, so it isn't a paid order.
- **Orders 5 and 7** were paid, but on 2026-02-27 and 2026-04-01, which fall outside March.

I worked it out by hand and got the same figure from a script run over the file. The file has no currency column, so I've assumed the amounts are in dollars.
