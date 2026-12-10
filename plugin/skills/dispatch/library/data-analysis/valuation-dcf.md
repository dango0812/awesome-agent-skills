# Valuation with DCF, comparables and precedent deals

Estimates what a business is worth with a discounted cash flow model, cross-checks it with trading comparables and past transactions, and presents a range with its sensitivities instead of a single point.

Keywords: valuation, dcf, discounted cash flow, wacc, capm, cost of equity, cost of debt, terminal value, perpetuity growth, gordon growth, exit multiple, enterprise value, equity value, free cash flow, ufcf, sensitivity table, comparable companies, trading comps, precedent transactions, ev/ebitda, 기업가치 평가, 현금흐름할인법, 가중평균자본비용, 잔존가치, 영구성장률, 기업가치, 주주가치, 유사기업 비교법, 민감도 분석

This is analysis support, not investment advice. A valuation used for a transaction, a fundraise, tax or financial reporting needs a qualified professional.

## When to open this

- Someone asks what a company, a business unit or a project is worth.
- An investment memo, fundraise or acquisition needs a valuation range.
- You need to check someone else's DCF for errors.

Ratios and peer metrics are in [financial-statements-ratios.md](financial-statements-ratios.md). Building the projections is in [finance-forecasting.md](finance-forecasting.md).

## Picking the method

| Situation | Main method | Cross-check |
|---|---|---|
| Profitable and stable | DCF | trading comparables |
| Fast growing, not yet profitable | comparables on EV to revenue | DCF with scenarios |
| Acquisition target | precedent transactions | DCF |
| Asset-heavy or cyclical | asset-based value | DCF on normalized cycle earnings |
| Bank or insurer | dividend discount model | P/B and P/E comparables |
| Distressed | liquidation value | DCF after restructuring |

Always use at least two methods. When they disagree a lot, the assumptions disagree. Find out which before blending.

## DCF procedure

### 1. Study the history

Three to five years. Revenue growth split into organic and acquired, margin trends, capital spend as a percent of revenue, working capital and the cash conversion cycle, and free cash flow as a share of net income.

### 2. Project revenue

- Top-down: market size x share x price. Bottom-up: units x price, or customers x average revenue. Or extrapolate history with growth that decays.
- Five to seven explicit years, longer for a business far from steady state.
- Growth should fade toward a long-run level close to nominal economic growth by the final year.
- Model by segment where the data allows. Tie assumptions to market data and management plans.

### 3. Compute unlevered free cash flow

```
UFCF = EBIT x (1 - tax rate)
     + depreciation and amortization
     - capital expenditure
     - increase in net working capital
```

### 4. Discount rate (WACC)

```
WACC = E/V x cost of equity + D/V x cost of debt x (1 - tax rate)
Cost of equity (CAPM) = risk-free rate + beta x equity risk premium (+ size premium + company-specific premium, if used)
Cost of debt = yield on the company's comparable-maturity debt, or risk-free rate + credit spread
```

- Use market values for the weights, or a target capital structure. Say which.
- Use the marginal tax rate for the debt shield.
- Beta. Regress two to five years of weekly returns against a broad index, or better, take the median unlevered beta of peers and relever it to the target structure. Peer medians are more stable than one company's regression.
- Size and company-specific premiums are judgment calls and contested. Disclose them separately so a reader can remove them.
- Market inputs such as the risk-free rate and the equity risk premium change over time. Look up current values and give the date. Do not reuse numbers from an old model. Practitioner ranges quoted in the mid-2020s were roughly 3.5 to 5 percent for a long government bond yield and 5 to 7 percent for the equity risk premium, but check before using.
- Credit spreads rise as ratings fall. Use the spread for the company's actual or implied rating on the valuation date.

### 5. Terminal value

Usually the largest part of the value, often 60 to 80 percent. Compute it two ways and compare.

```
Perpetuity growth: TV = UFCF in final year x (1 + g) / (WACC - g)
Exit multiple:     TV = final-year EBITDA x exit EV/EBITDA multiple
```

- The perpetuity growth rate g must sit below WACC and should not exceed long-run nominal economic growth. A common choice is around 2 to 3 percent.
- Take the exit multiple from current peer trading multiples, and ask whether today's multiples are high or low against history.
- Convert each method into the other. Work out the exit multiple implied by the perpetuity value, and the growth rate implied by the exit value. If the implied numbers look odd, the assumptions are inconsistent.
- If the discounted terminal value is more than about 80 percent of enterprise value, the explicit period is doing too little work. Lengthen it or challenge the final-year assumptions.

### 6. Discount and add up

```
EV = sum over t of UFCF_t / (1 + WACC)^t  +  TV / (1 + WACC)^n
```

End-of-year discounting is the simple default. The mid-year convention (discount each year's flow at t - 0.5) treats cash as arriving through the year and raises the value. State which you used, and how you discounted the terminal value under it.

### 7. Enterprise value to equity value

```
Equity value = enterprise value
             - total debt + cash            (that is, minus net debt)
             - minority interest
             - preferred equity
             + equity-method investments and other non-operating assets
Value per share = equity value / fully diluted shares
```

Count options and convertibles with the treasury stock method or the if-converted method, not just basic shares.

### 8. Sensitivity and scenarios

Present a range, never only a point.

- WACC against terminal growth.
- WACC against exit multiple.
- Revenue growth against operating margin.
- Base, upside and downside cases built from the forecast drivers.

## Worked example

All figures recomputed. Revenue 1,000 in year 0, growing 10, 9, 8, 7 and 6 percent. EBIT margin 20 percent, tax 25 percent, depreciation 4 percent of revenue, capital spend 5 percent of revenue, working capital 10 percent of the revenue increase. Target structure 80 percent equity and 20 percent debt. Risk-free 4.5 percent, beta 1.2, equity risk premium 5.5 percent, pre-tax cost of debt 6 percent. Terminal growth 2.5 percent. Net debt 150, 100 million diluted shares. Example inputs only, not current market data.

Cost of equity 4.5 + 1.2 x 5.5 = 11.1 percent. After-tax cost of debt 4.5 percent. WACC 0.8 x 11.1 + 0.2 x 4.5 = 9.78 percent.

| Year | Revenue | EBIT | `NOPAT` | D&A | Capex | Change in NWC | UFCF | Discount factor | PV |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 1,100.0 | 220.0 | 165.0 | 44.0 | 55.0 | 10.0 | 144.0 | 0.9109 | 131.2 |
| 2 | 1,199.0 | 239.8 | 179.9 | 48.0 | 60.0 | 9.9 | 158.0 | 0.8298 | 131.1 |
| 3 | 1,294.9 | 259.0 | 194.2 | 51.8 | 64.7 | 9.6 | 171.7 | 0.7558 | 129.8 |
| 4 | 1,385.6 | 277.1 | 207.8 | 55.4 | 69.3 | 9.1 | 184.9 | 0.6885 | 127.3 |
| 5 | 1,468.7 | 293.7 | 220.3 | 58.7 | 73.4 | 8.3 | 197.3 | 0.6272 | 123.7 |

Sum of PVs 643.1. Perpetuity terminal value 197.3 x 1.025 / (0.0978 - 0.025) = 2,778.0, discounted 1,742.3. Enterprise value 2,385.3, of which the terminal value is 73 percent. Equity value 2,385.3 - 150 = 2,235.3, so 22.35 per share.

Cross-check. Final-year `EBITDA` is 352.5. A 10 times exit multiple gives a terminal value of 3,524.9 and an enterprise value of 2,853.8, or 27.04 per share. The perpetuity value implies only 7.9 times `EBITDA`, and the 10 times multiple implies a perpetual growth of about 4 percent. The two methods disagree by about 20 percent, which says the exit multiple is too rich for a business growing 2.5 percent forever, or the growth assumption is too low. Resolve that before reporting.

Sensitivity of enterprise value (perpetuity method).

| WACC \ g | 2.0% | 2.5% | 3.0% |
|---|---|---|---|
| 8.78% | 2,610 | 2,775 | 2,969 |
| 9.78% | 2,265 | 2,385 | 2,523 |
| 10.78% | 2,000 | 2,090 | 2,192 |

Half a point on g moves value by about 6 percent here. One point on WACC moves it by 12 to 16 percent. The closer WACC is to g, the more violent the swing.

With mid-year discounting, the PV of the five yearly flows rises from 643.1 to 673.8.

## Trading comparables

1. Pick peers. Same or adjacent industry, similar size (roughly half to double the target's revenue or market value), same main markets, similar growth (within roughly 5 to 10 points), similar margins and business model.
2. Compute each peer's multiples on the same basis (trailing or forward, same fiscal alignment, adjusted for one-time items).
3. Take the median and the interquartile range rather than the mean. One outlier can drag a mean.
4. Apply to the target's matching metric, then adjust.

| Multiple | When it fits |
|---|---|
| EV / revenue | not yet profitable, fast growing |
| EV / `EBITDA` | most mature companies |
| EV / EBIT | when depreciation differs a lot across peers |
| P / E | stable earnings, financial companies |
| P / B | banks, insurers, asset-heavy firms |
| EV / FCF | capital-light firms with clean cash flow |

Adjustments that practitioners commonly apply, as rough ranges: a premium for higher growth, a discount for lower margins or smaller scale (often 10 to 20 percent), a discount for lack of marketability in a private company (often 15 to 30 percent), and a control premium in acquisitions (often 20 to 40 percent). These ranges vary by market and year. Justify each one you use.

Rough multiple ranges for orientation only, as seen in practitioner material around the mid-2020s. Subscription software often traded at about 3 to 8 times ARR at low growth, about 8 to 15 times at moderate growth and higher for fast growers. EV to `EBITDA` was often about 6 to 12 times for manufacturing, 8 to 15 for retail and 10 to 20 for health care. Markets move these quickly. Use current peers, dated.

## Precedent transactions

1. Find comparable deals in the same industry, preferably recent.
2. Compute the deal multiples (EV to revenue, EV to `EBITDA`).
3. Adjust for market conditions at the time and for deal specifics.
4. Apply to the target.

Deal multiples include a control premium and often expected synergies, so they run above trading multiples. Strategic buyers pay more than financial buyers when synergies are large. Older deals reflect older markets.

## Common mistakes

1. A hockey stick. Growth that accelerates in the out years with no reason.
2. Terminal value above about 80 percent of the total.
3. A circular WACC. Market-value weights depend on the equity value you are solving for. Use a target structure or iterate to convergence.
4. Working capital ignored. It can swallow a large share of free cash flow in a growing company.
5. A single point estimate.
6. Stale comparables or stale market inputs.
7. Working backward from a wanted answer.
8. Basic shares instead of fully diluted.
9. Mixing nominal and real. A nominal discount rate needs nominal cash flows.
10. Using levered (after-interest) cash flows with WACC. Unlevered flows go with WACC. Flows to equity go with the cost of equity.

## Report template

```markdown
# Valuation: [company], as of [date]

Analysis support only; inputs as of [date]; reviewed by [name].

## Summary
[Value range per share or total, against the current price or offer, and the one or two assumptions that drive it.]

| Method | Enterprise value | Equity value | Per share | Against current |
|---|---|---|---|---|
| DCF, perpetuity growth | | | | |
| DCF, exit multiple | | | | |
| Trading comparables | | | | |
| Precedent transactions | | | | |
| Range used | | | | |

## History
| | FY-4 | FY-3 | FY-2 | FY-1 | LTM |
Revenue, growth, gross profit and margin, EBITDA and margin, net income, free cash flow.

## WACC
Risk-free (source, date), equity risk premium (source, date), beta (method), premiums, cost of equity,
pre-tax and after-tax cost of debt, weights and their basis, WACC.

## Projections
Revenue and growth by year with the assumptions. UFCF build by year.

## Terminal value
Perpetuity: final UFCF, g, TV, share of EV. Exit: final EBITDA, multiple, TV, share of EV.
Implied multiple and implied growth.

## Bridge to equity
PV of flows, PV of TV, EV, less net debt, minority interest, preferred, plus non-operating assets,
equity value, diluted shares, per share.

## Sensitivity
WACC against g. WACC against exit multiple. Downside, base, upside.

## Comparables
| Company | EV/Revenue | EV/EBITDA | P/E | Growth | Margin |, median, target.

## Risks to the value
[Each with its likely effect on the number.]
```

## Check

- UFCF uses unlevered flows and WACC, consistently.
- g is below WACC and below long-run nominal growth.
- Both terminal methods are shown with their implied cross-values.
- Terminal value share of EV is stated.
- Market inputs carry a source and a date.
- Diluted share count is used.
- The result is a range with sensitivity tables.

## Related

- [financial-statements-ratios.md](financial-statements-ratios.md): ev/ebitda, p/e, peers. Ratios and peer metrics behind comparables.
- [finance-forecasting.md](finance-forecasting.md): projection, scenarios. The forecast that feeds the DCF.
- [saas-metrics.md](saas-metrics.md): arr, growth, rule of 40. Subscription inputs to revenue multiples.
- [data-rights-and-assets.md](data-rights-and-assets.md): data as an asset. How a data asset can change a strategic buyer's price.
- [../spreadsheet/functions-math-finance-stats.md](../spreadsheet/functions-math-finance-stats.md): npv, xnpv, irr. Building the discounting in a workbook.
