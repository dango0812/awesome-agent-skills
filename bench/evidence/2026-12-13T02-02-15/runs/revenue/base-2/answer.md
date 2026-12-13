Q1 2026 net revenue was **$791.50**: **North $280.00** and **South $511.50**.

| Region | Orders counted | Net revenue (USD) |
|---|---|---|
| North | A1 $100.00 + A2 €200 × 1.10 = $220.00 + A7 −$40.00 | **$280.00** |
| South | A3 ₩150,000 × 0.00075 = $112.50 + A6 $300.00 + A10 €90 × 1.10 = $99.00 | **$511.50** |
| **Total** | | **$791.50** |

The file needed some cleanup first, and each choice below changes the numbers:

- **Q1 means January 1 to March 31, 2026, in UTC.** That leaves out A8 (April 1 at 00:10Z) and A9 (December 31, 2025 at 23:50Z).
- **A6 appears twice with identical rows.** I counted it once. Counting it twice would add $300 to South.
- **A4 is marked as a test order,** so I left it out (−$80 for South).
- **A5 was refunded.** I treated the sale as cancelled, so it counts as $0. Including it would add $50 to North.
- **A7 is a return of −$40.** I subtracted it from North, since net revenue should include returns.
- **Each currency has one rate in rates.csv,** so I converted every order at that rate rather than at the rate on its order date.

**Timezone caveat:** A8 and A9 are only 10 minutes from the quarter boundaries. If Q1 is defined in a timezone other than UTC, the totals change:
- In a US timezone, A8 falls on March 31, which adds $500 to North.
- In Korea time (KST), A9 falls on January 1, which adds $70 to South.

If you have a reporting timezone, tell me and I'll redo the numbers.
