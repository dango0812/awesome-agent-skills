**Q1 2026 net revenue, in USD:**

| Region | Net revenue (USD) |
|---|---|
| North | **280.00** |
| South | **511.50** |
| **Total** | **791.50** |

**How each order was counted**

- **North:** A1 $100.00 + A2 €200 × 1.10 = $220.00 + A7 return −$40.00 = **$280.00**
- **South:** A3 ₩150,000 × 0.00075 = $112.50 + A6 $300.00 + A10 €90 × 1.10 = $99.00 = **$511.50**

**Orders left out, and judgment calls you should check**

1. **Duplicate:** A6 appears twice with identical values, so I counted it once. Counting it twice would add $300 to South.
2. **Test order:** A4 ($80, South) has `is_test=true`, so I left it out.
3. **Refund:** A5 ($50, North) has status `refunded`, so it adds $0.
4. **Return:** A7 (−$40, North) is a return, so I subtracted it. If you only want positive paid orders, North would be $320.00.
5. **Date range:** I used Jan 1 to Mar 31, 2026 in UTC. That leaves out A9 (Dec 31, 2025) and A8 ($500, Apr 1 00:10 UTC). In a US time zone, A8 would still fall on Mar 31 and would add $500 to North.
6. **Exchange rates:** `rates.csv` has one rate per currency and no dates, so I used the same rate for every order in the quarter.
