# Small business: is the ad spend worth it, and what to change

Turn an owner's ad account into a two-minute decision: get the data from a connector or a CSV export, read it against the account's own history with minimum volumes, report platform and CRM numbers side by side, recommend ranked changes in absolute money, draft three-way copy tests and creative briefs, and execute one approved change at a time.

Keywords: small business ads, ad spend review, cost per result, cost per closed job, ad account read, minimum data, creative fatigue, frequency, budget change approval, ad copy variants, creative brief, csv export, 소상공인 광고, 광고비 점검, 결과당 비용, 계약당 비용, 광고 피로도, 예산 변경 승인, 광고 문구 테스트, 크리에이티브 브리프

Deeper audits and platform specifics are in [ads-audit.md](ads-audit.md), [ads-reading-data.md](ads-reading-data.md) and [ads-operating-check.md](ads-operating-check.md); reconciling platform and CRM numbers in depth in [tracking-discrepancies-and-audit.md](tracking-discrepancies-and-audit.md).

## Get the data

Use a connected ad platform where there is one; otherwise the CSV export is the main road, not a fallback. Ask for it in the words the owner sees ("in your ads platform's reports, set the last 30 days and download CSV"); ask for 90 days too when the question is about trend. Pull closed deals and revenue from the CRM or accounting tool to check platform claims against money. Say once which path is running and never stall waiting for a connector.

Exports differ: map columns rather than assuming (spend may be "amount spent" or "cost"; results may be "results", "conversions" or "leads"). Check the result type per row, since one campaign's result may be a lead form and another's a page view. The date range often sits in a header row. If a needed column is missing, say what the file can and cannot answer.

## Read it honestly

Work down account, campaign, ad set, creative. Most accounts have one or two campaigns carrying everything and a tail quietly eating budget. For each campaign: cost, results, cost per result, and the trend.

Minimum data before a conclusion (heuristics; the point is not to read noise):

| Decision | Wait for |
|---|---|
| Pause a campaign | About 30 days or 50 results, whichever comes first |
| Name a winning creative | About 1,000 impressions and 15 results per variant |
| Call a cost trend real | Three consecutive weeks in the same direction |
| Judge a new campaign | At least 7 days of learning |
| Shift budget between campaigns | About 30 days of both running |

Compare with the same weeks last year where seasonality matters, and say when that data does not exist.

Status, against the account's own trailing 90-day average rather than internet benchmarks:

| Status | Rule |
|---|---|
| Working | Cost per result within about 15% of the average or better, volume steady or rising |
| Watch | 15% to 40% worse, or frequency above 3, or volume falling two weeks running |
| Problem | More than 40% worse, or spending with zero results for 14+ days |
| No verdict | No conversion tracking, or below the minimum volumes |

"No verdict" is a real answer. Clicks are not results; offer to fix tracking first.

Signals worth reading:

- Rising spend with rising cost per result: the audience is running out; more budget buys worse results.
- Frequency climbing while click-through falls: creative fatigue; new creative, not more money.
- Strong click-through, weak conversion: the page or offer is the problem; leave the ad alone.
- One campaign producing most results (say above 70%): fragile account.
- Steady results with slowly rising cost: usually auction pressure, a pricing conversation rather than a broken campaign.
- Dashboard fine but the phone is quiet: trust the phone; check the form, the inbox leads go to, and double-counting.

Lead with cost per closed job when the CRM can supply it, cost per result otherwise, never impressions. Return on spend only applies where purchase tracking is reliable.

Example read, 30 days: account 3,100 spent for 41 leads (about 76 each) against a 90-day average of 58, about 31% worse, so "watch". Within it: one campaign at 1,840 for 34 leads (about 54, frequency 2.1, working); one at 860 for 7 leads (about 123, frequency 4.6, problem: the audience is used up, not the offer); and 400 on an awareness campaign with no conversion event (no verdict). One sentence: the account looks 31% worse, almost all from one saturated campaign, plus 400 a month nobody measures.

## Platform and CRM numbers

They never match, and the gap is information. Platforms count more: view-through conversions, cross-device matches, attribution windows (often 7 days after a click and 1 after a view), and several platforms claiming the same customer. The CRM counts fewer: blank source fields on hand-entered records, phone calls and walk-ins with no digital source, form fills that never became records. Report both, name the gap in one sentence, and steer by the CRM figure (usually cost per closed job), showing the platform figure as the optimistic bound. Never blend them into one invented ROI number.

## Recommend, with money attached

A short ranked list, biggest impact first. Each item: what to change (named as in the account), why (the number), the monthly change in absolute money, and what to watch within a week. A percentage may appear beside the money, never instead of it; convert daily budgets to monthly.

- Increase budget only when cost per result is stable or improving, frequency is under 3 and there are 30+ days of history, and by about 20% to 30% at a time; larger jumps tend to restart the platform's learning.
- Decrease when cost per result is 40%+ worse than average, or frequency is above 4 with falling click-through.
- Most weeks, below the minimum volumes, the right answer is no change.
- Never recommend more spend on a channel whose cost per result is climbing; that is saturation, not scale.
- Never pause the only campaign producing results without saying plainly that it is the only one working. A restarted campaign re-enters learning and performs worse for several days.
- Targeting worth changing: narrow geography to the real service area (spend far outside it is a common local leak), exclude existing customers from acquisition, widen an exhausted audience. Stacking narrow interest filters rarely helps.

## Copy and creative

Learn the owner's voice first (see [smallbiz-leads-and-follow-up.md](smallbiz-leads-and-follow-up.md)). Draft three variants per slot, each testing one thing, and say what: A the offer, B the angle (a different pain), C the format (question against statement, shorter against specific). Three headlines differing by a word teach nothing.

For local services: say who it is for in their words ("homeowners in [area]"), name the actual problem ("AC quit in a heat wave"), say what happens next, one call to action, body under about 40 words.

Rules: never invent a price, guarantee, discount, credential or response time; avoid superlatives the owner cannot back; match the ad to the landing page (an ad promising a price that lands on a page with none wastes budget); respect platform restrictions on personal attributes, health claims and before-and-after images.

Creative brief when no design tool is connected: message, formats and sizes (square 1080 x 1080 and vertical 1080 x 1920 at minimum, portrait 1080 x 1350 for feeds, 1200 x 628 for some placements; check current platform specs), visual direction (real work, not stock polish), text on the image and its placement, brand colors and logo confirmed from what the owner actually uses, what to avoid, deliverables.

## Execute one change at a time

Every change spends, stops or redirects money and needs its own fresh yes. Never bundle; a yes expires if the conversation moves on.

```
Change:      Increase daily budget on "Spring tune-up" from 60 to 75
Costs today: about 1,840 a month
After:       about 2,300 a month
Net:         +460 a month; at 54 per lead about 8 more leads, if efficiency holds
Reversible:  Yes, immediately
Proceed?
```

State the expected loss as well as the saving ("saves 1,400 a month, stops roughly 12 leads a month"). Publishing a new ad is the highest-risk action: show the complete ad (headline, body, image or brief, destination, call to action, audience, budget) and check that the link works, every claim is true, and nothing was added that the owner never said. In CSV mode, the same block ends with a click path instead of "Proceed?".

After each change, set a check-back date and say what would make it a mistake.

## Related

- [ads-audit.md](ads-audit.md), a full account audit.
- [ads-reading-data.md](ads-reading-data.md), report traps.
- [tracking-discrepancies-and-audit.md](tracking-discrepancies-and-audit.md), why numbers disagree.
- [ads-copy-templates.md](ads-copy-templates.md), more ad copy patterns.
- [smallbiz-leads-and-follow-up.md](smallbiz-leads-and-follow-up.md), the owner's voice and inquiry handling.
