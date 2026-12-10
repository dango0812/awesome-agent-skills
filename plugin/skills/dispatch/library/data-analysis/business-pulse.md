# Business pulse snapshot

Builds a one-page snapshot of how a small business is doing (cash, sales trend, receivables, pipeline, the week's commitments and urgent items) with green, yellow and red thresholds and the single most important thing to act on today.

Keywords: business pulse, business snapshot, daily brief, weekly brief, monday brief, friday recap, owner dashboard, cash position, cash runway, accounts receivable aging, ar aging, overdue invoices, pipeline coverage, stale deals, watch list, red yellow green, rag status, 비즈니스 현황, 경영 현황 요약, 주간 브리핑, 현금 잔고, 매출채권 연령, 미수금, 연체 인보이스, 파이프라인 커버리지, 신호등 상태

## When to open this

- An owner asks how the business is doing, wants a catch-up, a daily brief, a Monday brief or a Friday recap, or asks "what am I missing".
- A recurring report needs a context snapshot around it.
- Several systems (ledger, payments, CRM, calendar, mail, chat) need combining into one page.

The growth side (channels, funnel, campaigns, products, sentiment) is [growth-pulse.md](growth-pulse.md). A custom recurring report is [recurring-report-spec.md](recurring-report-spec.md). Cash forecasting is in [finance-forecasting.md](finance-forecasting.md).

## Procedure

1. Pull every source in one parallel batch. The ledger (cash, month to date revenue, receivables, overdue invoices), payment processors and storefronts (settlements, sales trend, failed payments, disputes, refunds, fulfillment problems), payroll (next run and amount), card spend, CRM (pipeline by stage, deals moved, deals gone cold, new leads), calendar (key meetings and deadlines in the next 7 days), mail and team chat (urgent threads, complaints, cancellations, refund asks), e-signature (unsigned documents), support desk (open and escalated tickets). Serial pulls make the owner wait.
2. Never block on one failing source. Record it, mark its section "n/a" with the reason, and keep going. Do not retry in a loop and do not interrupt the page with connector errors. List unavailable sources once in the appendix.
3. Nothing connected is a supported path. Ask once, in one short message, for the few numbers that carry the pulse. Cash now and roughly a week ago. Anything overdue, owed to them or by them. Sales this week against a normal week. Anything already worrying them. Build the same page from the answers, label the source "owner-supplied, not pulled", and skip sections with no number. Or take file exports instead.
4. Do not ask permission to pull data the owner asked about. Asking "should I check the ledger?" adds round trips and defeats the point.
5. Compute the metrics below and assign each section a status from the thresholds.
6. Scan for risks. Each risk names a record and a next step.
7. Synthesize across sources. The link between a chat message and a stalled deal, or a dispute and a refund request, is what makes the page worth more than opening each tool.
8. Compose the page in the template. Match depth to the ask. "Quick snapshot before a call" gets the summary and the priority only.
9. Deliver in the owner's preferred form, then offer once to save or share. Posting to a shared channel needs an explicit yes and a channel name, because others will see financial data.

## Metrics

- Cash balance with week over week change. Some ledgers do not expose bank balances. Say "not available from this source" rather than substituting receivables.
- Month to date revenue against the same days of last month (not the full month).
- Receivables aging. Open invoices grouped by days past due, 0 to 30, 31 to 60, 61 and over.
- Seven day sales trend. Last 7 days of settlements against the prior 7.
- Pipeline coverage. Weighted pipeline (deal value times stage probability) divided by the monthly revenue target. See [sales-pipeline-forecast.md](sales-pipeline-forecast.md).
- Cash runway. Cash divided by average monthly net burn, when the business is burning cash.

## Thresholds

Defaults for a small business, conservative on purpose. Tune them to the owner's real targets after about four weeks, since with loose thresholds a healthy business always shows green and the owner stops reading. Any threshold still on its default should get a one-line note at the top of the first pulse so the owner knows to adjust it. Amounts are in the business's own currency.

| Section | Green | Yellow | Red |
|---|---|---|---|
| Cash runway | 6 months or more | 3 to 6 months | Under 3 months |
| Revenue, month over month | Flat or up | Down 0 to 5 percent | Down more than 5 percent |
| Receivables aging | Nothing past 30 days | Any invoice 31 to 60 days past due | Any invoice past 60 days, or the 61-plus bucket above 10 percent of receivables |
| Seven day sales | Flat or up | Down 0 to 10 percent | Down more than 10 percent |
| Failed payments | None notable | Any single failure above 200 | Any above 1,000, or three or more in the week |
| Pipeline coverage | 2x monthly target or more | 1x to 2x | Under 1x |

Always name, not just count. Any invoice more than 30 days past due. Any deal with no activity for 7 days (some owners prefer 14) or with a close date in the past while still open. Any mail or chat thread with escalation, complaint, cancel or refund language. Any new payment dispute. Any signature request unsigned for more than 3 days. Five or more expenses without receipts.

The overall status is the worst section status. Override to red when any single risk names a customer, an amount and a deadline within 7 days.

## Writing rules

- Numbers lead, words follow. Not "revenue is healthy" but "43,200 this month, up 8 percent".
- Every number carries a comparison. With no baseline, write "no prior baseline".
- Names and amounts, not adjectives. "4,200 from Acme, 23 days overdue, no reply since 12 March" beats "some receivables are concerning".
- Currency as a code before the amount (USD 43k, GBP 1.2m). Never a bare symbol, since owners deal in several currencies.
- Percentages with one decimal for trends, whole numbers elsewhere. Dates in the owner's local style in prose, ISO format in metadata.
- Write "no material changes" for a quiet section, and "no urgent threads detected" for an empty watch list, so the owner knows the check ran.
- Never invent or estimate a number. A missing figure is "n/a" with its source.
- Do not read totals, margins or aging buckets from a tool's summary fields when they can disagree with the rows. Total the rows yourself.

## Revenue from one source only

Revenue can show up in the ledger, a payment processor, a storefront and a point of sale at once. Summing them inflates it, sometimes by more than double, and an owner who notices stops trusting the whole page.

- Pick one source of record and say which, such as "Revenue 43,200 month to date (source: ledger, storefront used for product mix)".
- Order of preference. The ledger, then the processor, then the storefront. Lower sources supply splits and timing, not totals.
- With two ledgers connected, ask which is the source of record and note it.
- One source can double count too. Customer reports in some ledgers return a parent row and a separate total row for customers with sub-accounts or jobs, carrying the same amount. Drop rows marked as totals before ranking customers or computing concentration.
- Large aging reports may be too big to pull whole. Ask for the top balances above a minimum days-overdue and a minimum amount.

## Template

```markdown
# Business pulse, [weekday, date]

Overall: [green / yellow / red] [one-line status]

## Summary
- [most important number-backed fact]
- [second]
- [third]

## Cash and finance: [status]
- Cash balance: [CCY] [amount] ([up/down/flat] [CCY] [delta] week over week)
- Month to date revenue: [CCY] [amount] vs [CCY] [same days last month] ([pct])
- Receivables: [CCY] [total] across [n] open invoices
  - 0 to 30 days: [amount]
  - 31 to 60 days: [amount]
  - 61 days and over: [amount]
- Overdue more than 30 days:
  - [customer], [CCY] [amount], [days] days

## Revenue and sales: [status]
- 7 day settlements: [CCY] [amount] ([pct] vs prior 7 days)
- Unusual transactions: [amount, counterparty, failed / pending / large] or "none this week"

## Pipeline: [status]
- Weighted pipeline: [CCY] [amount] ([delta] week over week)
- Coverage: [ratio]x monthly target
- Closed won this week: [CCY] [amount] across [n] deals
- New deals: [n] ([CCY] [total])
- Needing attention: [deal, stage, gone cold / slipped / stalled]

## This week
- [3 to 5 meetings or deadlines with external parties and why they matter]

## Watch list
- [source], [one-line summary] or "no urgent threads detected"

## Top priority
[One specific action for today, with amount, person and deadline. Not "review cash
flow" but "the 4,200 invoice to Acme is 23 days overdue, call the finance contact today".]

## Appendix
Window: [dates]. Sources pulled: [list]. Unavailable: [list with reasons].
Thresholds still on defaults: [list].
```

Flat means a change under 1 percent. Aim for one page, two at most.

## Monday and Friday shapes

The same pulse can run on a schedule, and the two days need different documents.
- Monday looks forward. Lead with the week's commitments and the top priority.
- Friday looks back. Lead with what happened against what was expected. What moved, what closed, what slipped.

A Friday recap that reads like a Monday brief is a Monday brief on the wrong day. Offer a schedule once, after a pulse the owner found useful, and never ask twice.

## Narrow cuts

| Owner asks | Give |
|---|---|
| "Just cash", "financial check" | Cash and finance, plus receivable risks |
| "Pipeline only", "deals check" | Pipeline, plus stale and slipped deals |
| "Anything urgent", "watch list" | Watch list and all risks, no metric sections |
| "Quick snapshot before a call" | Summary and top priority only |

## Follow-ups

Close with one line on what the pulse covered and at most three next steps, the most relevant first. Red cash or receivables leads to chasing overdue invoices. Growth questions lead to [growth-pulse.md](growth-pulse.md). A wish for regular delivery leads to a schedule. Never repeat an offer the owner declined.

## Cases to cover

- A source returns an empty or in-progress state without an error. Show the section header with "n/a, source unavailable" so the owner does not assume there is no data.
- Mail access fails intermittently. Skip the watch list quietly and note it in the appendix.
- Two payment processors connected. Report the combined figure and each source, from settlements, not orders.
- Weekend or holiday in the 7 day window. Compare to the same weekday mix.
- A business with no pipeline tool. Omit the section, do not print an empty header.

## Check

- Every number has a comparison and a source, and nothing is estimated.
- Revenue comes from one named source.
- Each risk names a record, an amount and a next step.
- Overall status follows the worst section rule and the 7 day override.
- Unavailable sources and default thresholds appear once, in the appendix.

## Related

- [growth-pulse.md](growth-pulse.md) shares "pulse" and "three actions". The growth-side twin.
- [recurring-report-spec.md](recurring-report-spec.md) shares "recurring report" and "report pack". Custom reports wrapped by this snapshot.
- [sales-pipeline-forecast.md](sales-pipeline-forecast.md) shares "pipeline coverage". Pipeline math in depth.
- [finance-forecasting.md](finance-forecasting.md) shares "cash runway" and "13-week cash flow". Looking ahead on cash.
- [metrics-review.md](metrics-review.md) shares "scorecard". The product version of a status review.
- [status-updates.md](../work-writing/status-updates.md) shares "weekly update". Writing the update that carries these numbers.
