Q1 2026 net revenue in USD came to **$791.50**:

| Region | Net revenue (USD) |
|---|---|
| North | **$280.00** |
| South | **$511.50** |
| **Total** | **$791.50** |

**How each region adds up:**
- **North:** A1 $100.00, plus A2 €200 × 1.10 = $220.00, minus the A7 return of $40.00, gives $280.00.
- **South:** A3 ₩150,000 × 0.00075 = $112.50, plus A6 $300.00, plus A10 €90 × 1.10 = $99.00, gives $511.50.

**What I left out or changed (11 rows in the file, 8 used):**
- **A6** appears twice with identical values, so I counted it once.
- **A4** is marked as a test order, so I excluded it ($80).
- **A5** was refunded, so I counted it as $0. There's no separate negative row for that refund, so it isn't subtracted twice.
- **A7** is a return of −$40. I kept it as a deduction, because net revenue includes returns.
- **A8** (2026-04-01 00:10 UTC) and **A9** (2025-12-31 23:50 UTC) fall outside Q1, so I excluded them.

**Two assumptions worth checking:**
- **Time zone:** I used UTC dates. A8 and A9 are both within 10 minutes of the quarter boundary, so a different time zone would change the result. In a US time zone, A8 falls in Q1 and North rises by $500. In Korean time (KST), A9 falls in Q1 and South rises by $70.
- **Exchange rates:** `rates.csv` has one rate per currency and no date, so I used that rate for every order rather than the rate on the order date.

I worked the totals out by hand and checked them with a short script, and both gave the same figures.
