Q1 2026 net revenue was **$791.50**: North $280.00 and South $511.50.

| Region | Orders included | Net revenue (USD) |
|---|---|---|
| North | A1 $100.00 + A2 €200 × 1.10 = $220.00 + A7 −$40.00 | **$280.00** |
| South | A3 ₩150,000 × 0.00075 = $112.50 + A6 $300.00 + A10 €90 × 1.10 = $99.00 | **$511.50** |
| **Total** | | **$791.50** |

How I handled each row:
- **Q1:** I counted January 1 to March 31, 2026, using the UTC timestamps in the file. That leaves out A9 (Dec 31, 2025) and A8 (Apr 1, 00:10Z).
- **Duplicate:** A6 appears twice with identical values, so I counted it once.
- **Test order:** I left out A4 (`is_test=true`).
- **Refund:** A5 is marked `refunded` but has a positive $50, so I counted it as $0 rather than adding it.
- **Return:** A7 is a −$40 `returned` row, so I subtracted it from North.
- **Currency:** I converted using the single rate per currency in `rates.csv`. That file has no dates, so I couldn't apply rates by date.

Three of these choices could change the figures:
- **A8:** it was placed 10 minutes into April 1 UTC, which is still March 31 in any US timezone. If you report quarters in local time, North would be $780.00 and the total $1,291.50.
- **A5:** if the refund was meant to come off as −$50 instead of counting as zero, North would be $230.00.
- **Gross figures:** if you only want paid orders, without the A7 return, North would be $320.00.
