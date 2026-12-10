# Financial statements and ratio analysis

Reads an income statement, balance sheet and cash flow statement, computes ratios in five families, and interprets them against the company's own trend, its peers and its industry.

Keywords: financial ratio, ratio analysis, financial statements, income statement, balance sheet, cash flow statement, roe, roa, dupont, gross margin, operating margin, current ratio, quick ratio, debt to equity, interest coverage, dscr, inventory turnover, dso, p/e, ev/ebitda, 재무비율, 재무제표 분석, 손익계산서, 재무상태표, 현금흐름표, 자기자본이익률, 유동비율, 부채비율, 이자보상배율, 매출채권회전일수

This is analysis support, not investment or financial advice. Decisions on lending, investing or reporting need a qualified professional.

## When to open this

- Someone shares financial statements and asks how healthy the company is.
- A lender, investor or acquirer view is needed on profitability, liquidity or leverage.
- You need to compare a company with peers, or explain a margin trend.

Explaining a gap against budget is [finance-variance-analysis.md](finance-variance-analysis.md). Valuing the company is [valuation-dcf.md](valuation-dcf.md).

## Procedure

1. Scope. The question, the reader, the periods (at least three years, ideally five, plus the latest twelve months), the peers, and the accounting basis (for example US GAAP or IFRS). Default when unstated: three years plus latest, against the closest three to five listed peers if any are named, stated in the report.
2. Validate inputs before any ratio. Every field needed is present. No nulls quietly treated as zero. Statements tie: assets equal liabilities plus equity, the cash flow statement's change in cash matches the balance sheet. Values are plausible (no negative inventory, margins under 100 percent). Note restatements, acquisitions, discontinued operations and changes in accounting policy.
3. Normalize. Strip or flag one-time items (restructuring, impairments, gains on asset sales, legal settlements) so ratios reflect the running business. Show both reported and adjusted when it matters.
4. Use averages for balance sheet items in turnover ratios. A flow over a year (revenue, cost of goods) divided by a point in time (year-end receivables) is distorted by growth. Use (opening + closing) / 2.
5. Compute the ratios below.
6. Interpret in three ways. Against the company's own trend, against direct peers, and against broad industry ranges. A single year is not enough.
7. Explain the drivers. Use DuPont for return on equity. Tie each change to a business cause.
8. Report the conclusion first, then the evidence, the caveats (accounting choices, one-time items, data gaps) and what to watch.

## The five families

All example values below come from one sample company and were recomputed: revenue 1,000, cost of goods 600, operating income 150, net income 90, interest expense 20, total assets 1,200, equity 500, current assets 400 (cash 60, receivables 150, inventory 120), current liabilities 250.

### Profitability

| Ratio | Formula | Example |
|---|---|---|
| Gross margin | (revenue - cost of goods) / revenue | 40% |
| Operating margin | operating income / revenue | 15% |
| Net margin | net income / revenue | 9% |
| Return on assets (ROA) | net income / total assets (average) | 7.5% |
| Return on equity (ROE) | net income / shareholders' equity (average) | 18% |

- Gross margin shows pricing power and production efficiency. A falling gross margin can mean competitive pressure or cost inflation.
- Operating margin shows cost control after all operating expenses, before interest and tax.
- Net margin is affected by tax, financing and one-time items, so compare it with care.
- ROE should exceed the cost of equity. High leverage inflates it, so always decompose it.

DuPont.

```
ROE = net margin x asset turnover x equity multiplier
    = (net income / revenue) x (revenue / assets) x (assets / equity)
Example: 9% x 0.833 x 2.4 = 18%
```

If ROE rose only because the equity multiplier rose, the company took on more debt. That is a different story from better margins.

### Liquidity

| Ratio | Formula | Example |
|---|---|---|
| Current ratio | current assets / current liabilities | 1.60 |
| Quick ratio | (current assets - inventory) / current liabilities | 1.12 |
| Cash ratio | cash and equivalents / current liabilities | 0.24 |

The quick ratio excludes inventory because it is the least liquid current asset. A very high current ratio can mean idle cash or bloated inventory, not strength.

### Leverage

| Ratio | Formula | Example |
|---|---|---|
| Debt to equity | total interest-bearing debt / shareholders' equity | depends on debt |
| Interest coverage | operating income (EBIT) / interest expense | 7.5x |
| Debt service coverage (DSCR) | cash available for debt service / (interest + scheduled principal) | |

- Say whether "debt" means interest-bearing debt or all liabilities. Both are in use and give very different numbers.
- Interest coverage under about 1.5 is a warning sign for lenders.
- DSCR includes principal, unlike interest coverage, and many loan agreements set a minimum. A DSCR under 1 means operating cash does not cover debt payments.

### Efficiency

| Ratio | Formula | Example |
|---|---|---|
| Asset turnover | revenue / average total assets | 0.83 |
| Inventory turnover | cost of goods / average inventory | |
| Receivables turnover | revenue / average receivables | |
| Days sales outstanding (DSO) | average receivables / revenue x 365 | 54.75 days (on year-end receivables) |
| Days inventory outstanding (DIO) | average inventory / cost of goods x 365 | |
| Days payables outstanding (DPO) | average payables / cost of goods x 365 | |
| Cash conversion cycle | DSO + DIO - DPO | |

Compare DSO with the payment terms the company offers. DSO of 55 days on 30-day terms means customers pay late.

### Valuation (listed companies)

| Ratio | Formula |
|---|---|
| Price to earnings (P/E) | share price / earnings per share. Say trailing or forward. |
| Price to book (P/B) | share price / book value per share |
| Price to sales (P/S) | market capitalization / revenue |
| EV / `EBITDA` | enterprise value / `EBITDA`. Neutral to capital structure, common in acquisitions. |
| PEG | P/E / expected earnings growth rate in percent |

Enterprise value = market capitalization + debt + preferred equity + minority interest - cash. More in [valuation-dcf.md](valuation-dcf.md).

## Rough reference bands

Industry and era change these a lot. They are broad conventions seen in practitioner guides, not standards. Use them only to say "high" or "low" when no peer data exists, and say so.

| Ratio | Weak | Middle | Strong |
|---|---|---|---|
| ROE | under 8% | 8 to 15% | over 15%, over 25% exceptional |
| ROA | under 3% | 3 to 6% | over 6% |
| Operating margin | under 5% | 5 to 15% | over 15% |
| Net margin | under 3% | 3 to 10% | over 10% |
| Current ratio | under 1.0 | 1.0 to 1.5 | 1.5 to 3.0 (over 3 may be idle assets) |
| Quick ratio | under 0.8 | 0.8 to 1.0 | 1.0 to 2.0 |
| Cash ratio | under 0.2 | 0.2 to 0.5 | 0.5 to 1.0 |
| Debt to equity | over 2.0 high risk | 0.8 to 2.0 elevated | under 0.8 moderate to conservative |
| Interest coverage | under 2 | 2 to 5 | over 5 |
| DSCR | under 1.0 | 1.0 to 1.5 | over 1.5 |
| Inventory turnover | under 4x | 4 to 8x | over 8x |
| DSO | over 60 days | 45 to 60 | under 45 |
| PEG | over 2 rich | 1 to 2 | under 1 |

Typical gross margins by industry, as rough ranges: software 70 to 85 percent, financial services 50 to 70, retail 25 to 45, manufacturing 20 to 40, grocery 25 to 30. Asset turnover: retail 2 to 3, manufacturing 0.8 to 1.5, technology 0.5 to 1.0, utilities 0.3 to 0.5.

## Industry-specific metrics

| Industry | Metrics to add | Things to watch |
|---|---|---|
| Software and subscription | ARR and MRR growth, NRR, CAC payback, rule of 40, LTV to CAC, gross margin (see [saas-metrics.md](saas-metrics.md)) | revenue recognition under ASC 606 or IFRS 15, stock-based compensation in margins, cohort retention |
| Retail and e-commerce | same-store sales growth, gross margin by category, inventory turnover (fast for grocery, slow for fashion), sales per square meter, CAC against order value, return rate | holiday concentration, working capital in inventory, attribution across channels |
| Manufacturing | gross margin by product line, capacity utilization, DIO, warranty reserve as percent of revenue, capital spend split into maintenance and growth, backlog and book-to-bill | raw material prices, currency exposure in the supply chain, depreciation method, compliance costs |
| Banks and financial services | net interest margin, ROE, cost-to-income ratio, non-performing loan ratio, tier 1 capital ratio, assets under management growth | regulatory capital rules, interest rate sensitivity, credit loss provisioning (CECL, IFRS 9), fair value versus held-to-maturity accounting |
| Healthcare | revenue per patient or bed, payer mix, `EBITDAR` margin for facility operators, pipeline value for drug makers, patent expiry exposure, R&D as percent of revenue | reimbursement changes, approval timelines, device regulation |

## Good practice

1. Compare within an industry. Cross-industry comparisons mislead.
2. Look at trends over three to five years.
3. Use several ratios together. No single ratio tells the story.
4. Read the notes. Accounting policies, the business cycle and company stage matter.
5. Decompose ROE with DuPont.
6. Compare with direct competitors, not only broad ranges.
7. Watch for distortion. Revenue recognition changes, off-balance-sheet items, aggressive adjustments and one-time items can move ratios without any change in the business.

## Cases to cover

- Negative equity. ROE and debt to equity become meaningless. Say so instead of printing a number.
- Negative earnings. P/E and PEG are not meaningful. Use EV to revenue or P/S.
- Seasonal businesses. Year-end balances can be unrepresentative. Use averages across quarters.
- Leases. Lease accounting rules (IFRS 16, ASC 842) moved leases onto the balance sheet, which changes leverage and `EBITDA` across years. Note the break.
- Acquisitions inside the window. Growth and margins jump for reasons unrelated to the core business. Separate organic from acquired.
- Currency. Translate at a stated rate and say whether trends are in constant currency.

## Check

- Statements tie before any ratio is reported.
- Balance sheet items in turnover ratios are averages, or the report says they are not.
- Every ratio states its formula variant where variants exist.
- Bands are labeled rough and compared with peers where possible.
- The conclusion comes first and names the one or two ratios that drive it.

## Related

- [valuation-dcf.md](valuation-dcf.md): ev/ebitda, p/e, multiples. Valuation uses these ratios and peers.
- [finance-variance-analysis.md](finance-variance-analysis.md): margin, budget vs actual. Explaining a margin change against plan.
- [saas-metrics.md](saas-metrics.md): gross margin, rule of 40. Subscription-specific health metrics.
- [finance-forecasting.md](finance-forecasting.md): cash flow, working capital. Turning ratios into a forward view.
- [../spreadsheet/functions-math-finance-stats.md](../spreadsheet/functions-math-finance-stats.md): finance formulas, rounding. Computing ratios in a workbook.
