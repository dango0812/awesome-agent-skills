# Weekly ad account operating check

Run a recurring account review that ends in one actionable call (hold, fix, test or investigate), using fixed inputs, an ordered six-question check, a baseline of the trailing six to eight periods, and a one-minute Friday readout.

Keywords: weekly ad review, account check, ad performance review, hold fix test investigate, what changed, change history, normal variance, stakeholder readout, ad reporting, pacing, 주간 광고 점검, 광고 계정 리뷰, 변경 이력, 성과 변동, 이해관계자 보고, 광고 리포트

A check that lists metrics without a decision is reporting theater; everyone reads it and nothing changes. Run this weekly on every account, and daily on accounts with active tests, recent launches or large daily spend. It takes about 15 minutes once inputs are pulled. What counts as evidence is governed by [ads-audit.md](ads-audit.md).

## Inputs

Pull the same inputs each time for the same comparison window (this period against the prior comparable one, or today against the trailing seven days for a daily check). Also pull them for the trailing six to eight periods (weeks, or the same weekday for daily checks); that range is the account's normal variance and the hold call depends on it.

- Spend, budget and pacing by campaign.
- Impressions, clicks, cost per click, click rate, cost per thousand, and impression share lost to budget and to rank.
- Conversions, conversion rate, cost per acquisition or return on ad spend, and conversion value, each with its attribution window named.
- Lead quality or downstream outcome from the customer database for lead generation accounts.
- Frequency and click rate trend for the top-spending ads.
- Landing page conversion by device from analytics.
- Change history for the period (who changed what, and when).

If an input is unavailable, mark it missing and continue. Never estimate it.

## The check, top to bottom

Stop at the first real cause, because a problem higher up explains symptoms lower down.

| Step | Question | Look at | Usual cause |
|---|---|---|---|
| 1 | Did spend move? | Pacing, caps hit, delivery limits, share lost to budget | Budget change, cap hit, limited campaign, billing |
| 2 | Did traffic change? | Clicks, costs, click rate, new search terms or placements | Auction pressure, a new competitor, match drift, a placement spike |
| 3 | Did conversions change? | Conversion rate, cost, value, lead quality | Offer change, seasonality, quality drop, lag on recent days |
| 4 | Did creative fatigue? | Frequency, click rate against the ad's own peak, spend stuck on aging ads | Saturation, no new concepts |
| 5 | Did the landing page break? | Speed, form or checkout errors, mobile versus desktop gap | A deploy, a broken form, a script blocking render |
| 6 | Did tracking break? | Platform counts against analytics and database, match quality, consent rate, offline imports | Tag removed, double firing, consent banner change, failed import |

Match every movement against change history; a metric that moved the day after a budget edit, bid strategy switch or new launch probably moved because of it. Recent days undercount conversions in any account with conversion lag, so never call a trend from them alone.

One period against one period is not a trend. Before calling anything but hold on a performance metric, see where this period sits in the trailing six to eight. Inside that range is normal variance; outside it, or three or more periods moving the same way, merits a fix, test or investigate.

Exceptions that do not need a baseline: spend problems, tracking breaks and broken pages, which are facts rather than trends; explicit stop thresholds against a target (such as cost per qualified lead above 1.5 times target in [ads-meta.md](ads-meta.md)), which fire even when the metric is normal for itself, since a persistently bad ad is consistent; and fatigue bands and the rolling reach guardrail, which already measure over weeks.

## The call

Every check ends in exactly one call for the account, optionally one per campaign that moved.

| Call | Meaning | When |
|---|---|---|
| Hold | Change nothing; recheck next time | Inside normal variance and not a three-period run or exempt threshold; small sample; learning phase; lag |
| Fix | A named problem with a known fix | Broken form, capped budget on a winner, disapproved ad, a tag that stopped firing |
| Test | A hypothesis worth spending to answer | Fatigue with a new concept ready, a bid change with enough volume, a page variant |
| Investigate | The data cannot be trusted yet | Platform, analytics and database disagree; counts jump without a business reason; a source is missing |

Rules.
- Investigate beats everything. With tracking in doubt, no performance call is valid.
- A fix names the problem and the remedy; "performance is down" is not a fix.
- A test names the hypothesis, the metric and the stopping rule; without a stopping rule it becomes a permanent change nobody chose.
- A hold still gives a reason and what would change it.
- No call moves money by itself. Budget, bid, status and tracking changes go to a person as a draft of current state, change, expected effect and rollback, for approval.

Every call ends with three short lists: facts (in the data, with source and window), hypotheses (inferred, with confidence) and missing data (what would change the decision).

## The Friday readout

A stakeholder should read it in a minute.

1. Results against target, one line per account or program, marked green, amber or red against the cost, return or pipeline goal.
2. What moved and why, the top two or three movers with likely cause and a high, medium or low confidence.
3. Next week's decisions, each labeled hold, fix, test or investigate with one line of reasoning.

Leave out metrics nobody acts on; each number should support a result, a cause or a decision. Name missing data that limits a conclusion, and make clear any change moving money awaits approval.

## Making it a habit

Run it by hand for two weeks before automating anything. Manual runs reveal which inputs are hard to get and which calls you keep making, which is what automation must handle. Scheduled recurring checks with memory between runs are covered in [loops-operating.md](loops-operating.md).

Headless default: when run unattended, produce the six-step table with each step marked moved, steady or missing, one call, the three lists, and the readout, and never apply changes.

## Related

- [ads-audit.md](ads-audit.md), ad performance review, what counts as evidence.
- [ads-reading-data.md](ads-reading-data.md), change history, traps in the data itself.
- [ads-strategy.md](ads-strategy.md), ad reporting, where the weekly check fits.
- [../data-analysis/campaign-performance-report.md](../data-analysis/campaign-performance-report.md), stakeholder readout, fuller periodic reports.
- [loops-operating.md](loops-operating.md), weekly ad review, running it as a recurring job.
