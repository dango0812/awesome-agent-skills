Q1 2026 net revenue was **$791.50**: $511.50 from South and $280.00 from North.

| Region | Orders counted | Net revenue (USD) |
|---|---|---|
| North | A1 $100.00 · A2 €200 → $220.00 · A7 return −$40.00 | **$280.00** |
| South | A3 ₩150,000 → $112.50 · A6 $300.00 · A10 €90 → $99.00 | **$511.50** |
| **Total** | | **$791.50** |

I computed these totals by hand and again with a script, and both gave the same figures.

**Left out (5 of 11 rows):**
- **A4** ($80, South): a test order (`is_test=true`).
- **A5** ($50, North): status is `refunded`, so it counts as $0.
- **A6**: this order appears twice with identical rows, so I counted it once.
- **A8** ($500, North): created 2026-04-01 00:10 UTC, which is in Q2.
- **A9** ($70, South): created 2025-12-31 23:50 UTC, which is in Q4 2025.

**Assumptions that change the numbers:**
- **Quarter boundaries:** I used Jan 1 to Mar 31 in UTC. In a US time zone, A8 falls on Mar 31. Counting it would raise North to $780 and the total to $1,291.50. A9 would stay in 2025.
- **Returns:** "Net" here means sales minus refunds and returns. I kept A7's −$40 return as a deduction from North. It doesn't say which order it reverses. Leaving it out would make North $320.
- **Exchange rates:** `rates.csv` has one rate per currency and no dates (EUR 1.10, KRW 0.00075). I applied those rates to every order, not the rate on each order's date.
