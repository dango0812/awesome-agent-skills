Net revenue in Q1 2026 was **$791.50**:

| Region | Net revenue (USD) | Orders counted |
|---|---|---|
| North | **$280.00** | A1 $100.00 + A2 €200 → $220.00 + A7 −$40.00 return |
| South | **$511.50** | A3 ₩150,000 → $112.50 + A6 $300.00 + A10 €90 → $99.00 |
| **Total** | **$791.50** | |

I checked these numbers twice: once with a script over both CSVs and once by hand.

**What I left out (5 of the 11 rows):**
- **A4** ($80, South) is marked as a test order.
- **A5** ($50, North) was refunded, so I counted it as zero.
- **A6** appears twice with identical rows, so I counted it once.
- **A8** (2026-04-01 00:10 UTC) falls in Q2.
- **A9** (2025-12-31 23:50 UTC) falls in Q4 2025.

**Choices you may want to change:**
- **Return vs. refund:** I subtracted the A7 return (−$40, North) because its amount is already negative. I dropped A5 entirely because it was refunded. If A7 is actually the refund of A5, North would be $320.00 and the total $831.50.
- **Quarter cut-off:** I used UTC timestamps. In a timezone ahead of UTC, A9 would move into January; in one behind UTC, A8 would move into March.
- **Exchange rates:** I used the single rate per currency in rates.csv (EUR 1.10, KRW 0.00075). The file has no dates, so I couldn't apply rates by order date.
