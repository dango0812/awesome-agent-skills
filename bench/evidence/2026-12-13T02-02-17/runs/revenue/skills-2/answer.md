Q1 2026 net revenue was **$791.50**: North **$280.00** and South **$511.50**. I worked it out by hand and got the same figures from a short script.

| Region | Orders counted | Net revenue (USD) |
|---|---|---|
| North | A1 $100.00, A2 €200 → $220.00, A7 −$40.00 | **$280.00** |
| South | A3 ₩150,000 → $112.50, A6 $300.00, A10 €90 → $99.00 | **$511.50** |
| **Total** | | **$791.50** |

**Rows left out, and why:**
- **A4** ($80, South): it's marked as a test order.
- **A5** ($50, North): it was refunded, so it adds nothing to net revenue.
- **A6 duplicate**: this row appears twice with identical values, so I counted it once.
- **A8** (2026-04-01 00:10 UTC): it falls in Q2.
- **A9** (2025-12-31 23:50 UTC): it falls in Q4 2025.

**Choices I made where the data could be read more than one way:**
- **Returns:** A7 (−$40, "returned") stays in as a reduction, because net revenue should be lowered by returns.
- **Quarter boundaries:** I used UTC, since the timestamps are in UTC. The two edge orders depend on this. In a US time zone, A8 would fall on March 31 and South would gain $500. In KST, A9 would fall on January 1 and South would gain $70.
- **Exchange rates:** `rates.csv` has one rate per currency and no date, so I applied it to every order. If you have rates for the order dates or an average rate for Q1, the EUR and KRW figures will change.
