# Growth pulse

Answers whether a small business's growth engine is working by combining channel trend, funnel conversion, campaign return, product performance and customer sentiment into one story and exactly three ranked actions.

Keywords: growth pulse, growth check, is my marketing working, channel trend, lead source, win rate, response time, campaign return, cost per lead, saturation, product mix, concentration, customer sentiment, reviews, disputes, chargebacks, repeat purchase rate, three actions, 성장 점검, 마케팅 효과, 채널 추이, 리드 소스, 수주율, 응답 시간, 광고 수익, 리드당 비용, 상품 집중도, 고객 평판

## When to open this

- An owner asks if marketing or sales is working, whether a campaign paid off, where leads come from, why the pipeline stalls, which products move, or where to put money next month.
- A single channel question also fits, as a narrow cut.

The finance side is [business-pulse.md](business-pulse.md). A full marketing report for a team is [campaign-performance-report.md](campaign-performance-report.md).

## Procedure

1. Pull every source in one parallel batch. CRM (deals by stage with dates, new contacts with source, win rate, cycle time, stalled deals, response times), the ledger (realized revenue), payment processors and storefront (revenue trend, transactions, refunds, product revenue, repeat purchase rate), ad platforms (spend, impressions, clicks, results, cost per result per campaign, last 7 days against prior 7), email platform (campaign results, attributed revenue, audience growth), mail (inquiry volume, response times, complaints), public reviews (recent ratings and text). Record failures and move on.
2. Zero connectors is a supported path. Ask for exports in plain words. "Export your deals from the CRM", "export the month's sales report", "download the campaign results file from your ads account", "paste your recent reviews". Read the headers, map the columns, and name any missing column instead of dropping a view quietly ("there is no source column, so leads cannot be split by channel").
3. Do not ask permission to pull data the owner asked about.
4. Compute the five views and give each a status.
5. Find the story that connects them.
6. Write exactly three actions, or say honestly that nothing needs to change.
7. Compose in the template, deliver, and offer once to save or share. Posting to a shared channel needs an explicit yes.

## The five views

1. Channel trend. Revenue by channel this period against last, and against the same period last year where available.
2. Funnel conversion. Leads in, qualified, opportunities, won. The rate between each step and where the biggest drop sits. Win rate is deals won divided by deals resolved (won plus lost). Cycle time is the median days from create to close for won deals. Response speed is time from contact creation to first logged activity.
3. Campaign return. Spend against attributed revenue per campaign, and cost per lead with its trend.
4. Product performance. Top three and bottom three by revenue and by growth rate.
5. Customer sentiment. Recent review scores and themes, disputes, refund and cancellation asks, repeat purchase rate.

A view with no data is marked "n/a" and named in the appendix. It never vanishes.

## Thresholds

Small business defaults. Tune them to the owner's targets, and note any untuned default at the top of the first pulse. Thresholds pick what deserves attention. They do not write the finding. "Win rate is yellow" is useless. "Win rate fell to 14 percent from 22, and the drop is all in leads from the trade show list" is useful.

| View | Measure | Green | Yellow | Red |
|---|---|---|---|---|
| Channel | Revenue vs prior period | Flat or up | Down 0 to 10 percent | Down over 10 percent |
| Channel | Revenue vs same period last year | Up 10 percent or more | Down 5 to up 10 percent | Down over 5 percent |
| Channel | Largest channel's share of revenue | Under 60 percent | 60 to 80 percent | Over 80 percent, fragile even when growing |
| Funnel | Lead volume vs prior period | Flat or up | Down 0 to 20 percent | Down over 20 percent |
| Funnel | Win rate (varies hugely by industry, confirm with owner) | 20 percent or more | 10 to 20 percent | Under 10 percent |
| Funnel | Largest single-stage loss | No stage loses over 50 percent | One loses 50 to 70 percent | One loses over 70 percent, usually the top finding |
| Funnel | Median first response to a lead | Under 1 hour | 1 to 24 hours | Over 24 hours |
| Campaign | Return on ad spend | 3x or more | 1.5x to 3x | Under 1.5x |
| Campaign | Cost per lead trend | Flat or falling | Rising 0 to 25 percent | Rising over 25 percent |
| Product | Top product's share of revenue | Under 30 percent | 30 to 50 percent | Over 50 percent, name it |
| Product | Any product moving more than 25 percent either way | | Flag it | |
| Sentiment | Average review, trailing 90 days | 4.3 or higher | 3.8 to 4.3 | Under 3.8 |
| Sentiment | Review score trend | Flat or up | Down up to 0.3 | Down over 0.3 |
| Sentiment | Disputes and chargebacks, share of transactions | Under 0.5 percent | 0.5 to 1 percent | Over 1 percent |
| Sentiment | Repeat purchase rate | Flat or up | | Down over 10 percent |

Response speed deserves more attention than its size suggests. Inbound leads cool fast, and it is the cheapest item here to fix. The return thresholds assume healthy margins. Check them against breakeven return, see [campaign-metrics-and-benchmarks.md](campaign-metrics-and-benchmarks.md).

## Finding the story

Five views are still a dashboard. Connect them and find the one sentence that explains the period. The links that matter most:

- Spend rising while cost per lead rises means the channel is saturating, not scaling.
- Strong lead volume with a falling win rate points at lead quality or response speed, not at marketing reach.
- One product carrying the whole trend means growth is more fragile than the total suggests. Check whether the trend survives removing the top mover.
- Sentiment falling while revenue holds is an early warning that reaches revenue a couple of months later.
- A stage that loses most of what enters it is usually worth more than any new campaign. If one stage loses more than 70 percent, that is the headline, whatever revenue did.

## The three actions

Each action needs three parts or it is not an action.
- What to do, specific enough to start today.
- Why, the number from this pulse that justifies it.
- What it is worth, the rough size of the gain or risk.

Rank by size of impact, not ease. The owner can judge ease. Only the analysis can show what is big. If nothing needs to change, say so. A pulse that invents three urgent actions every week teaches the owner to ignore them. "Hold spend where it is for one more month to see if cost per lead holds at higher volume" is a real action.

## Gotchas that cost real money

| Mistake | Wrong | Right |
|---|---|---|
| Recommending more budget on a saturating channel | "Paid social drove 47 leads, up from 29. Increase budget 50 percent." while spend went from 900 to 3,200 and cost per lead from 31 to 68 | "Volume is up but cost per lead rose from 31 to 68 as spend tripled. That is saturation. Hold budget and fix creative first." |
| CRM deal value reported as revenue | "Revenue 214,000" where 128,000 is open pipeline | "Revenue 86,400 invoiced. Pipeline 128,000 open, 41,000 weighted, a forecast, not booked." |
| Invented attribution | "Paid social return 3.4x", from assuming every new customer came from it | "Spend 3,200, 47 leads at 18 each. Revenue attribution unavailable because the CRM does not capture source on closed deals. Turning that on answers it next month." |
| Picking the flattering number | Reporting the ad platform's 60 conversions | "The platform reports 60 conversions. The CRM received 41 leads from it. The gap is normal attribution difference. Using 41, the leads the team worked." |
| One product hiding behind the total | "Revenue up 12 percent, engine healthy" | "Revenue up 12 percent, all from the summer bundle (up 9,800). Every other product is flat or down." |
| Burying the funnel drop | Stage loss in a bullet halfway down | The stage loss is the headline when it is over 70 percent |
| Three filler actions | "Consider a new channel. Review pricing. Think about referrals." | "Nothing urgent. Referral share has grown three months running with no effort, worth a deliberate test next month." |
| Jargon the owner does not use | "Top-of-funnel velocity improved while lead qualification conversion degraded" | "More new leads came in than last month, but fewer turned into real opportunities." |

Revenue rules shared with the business pulse. One revenue source per pulse, named (the ledger first, then processors, then the storefront). A storefront order settled through a processor is one sale. Drop subtotal rows before ranking customers. Platform-attributed revenue from ad and email tools is each tool's own claim. Report it per channel and never fold the claims into one blended figure.

## Template

```markdown
## Growth pulse, [period]

[One sentence on what this period says about the growth engine.]

### The numbers
Revenue: [value], [delta]. [channel split in one line]
Leads: [count], [delta]. [top source]
Win rate: [percent], [delta]
Ad return: [multiple] on [spend]. Cost per lead [value], [trend]
Sentiment: [score], [delta]. [dispute or churn signal]

### What is working
- [specific, with the number]

### What is not
- [specific, with the number and likely cause]

### Do these three things
1. [Action]. [Why, with the number]. [What it is worth]
2. ...
3. ...

Sources unavailable this run: [source, reason, and what would fix it]
```

Worked example, in short. July. Lead volume best of the year, but the funnel loses them at the quote stage. Revenue 86,400, up 4 percent. Leads 112, up 38 percent, paid social top with 47. Win rate 11 percent, down from 19. Ad return 2.1x on 3,200, cost per lead 18, down from 31. Sentiment 4.4, flat. What is not working. 38 percent more leads made 4 percent more revenue, 68 leads reached a quote and 12 closed, and median first response is 31 hours. Actions. First, fix quote follow-up, since recovering a quarter of 56 lost quotes at an average deal of 740 is about 10,000. Second, answer inbound the same day. Third, hold paid social spend for a month to see if 18 per lead holds at higher volume. The headline names the problem and the actions are ranked by money.

A quiet month reads quiet. "Nothing moved much. Revenue, leads and win rate are within a few points of June."

## Narrow cuts

| Owner asks | Give |
|---|---|
| "How did the campaign do" | Campaign return and the sentiment check |
| "How is the pipeline" | Funnel conversion and stalled deals (no activity 14 days, or close date passed) |
| "What is selling" | Product performance |
| "Are we getting reviews" | Sentiment |
| "Where should I spend next month" | Channel trend and campaign return, with actions weighted to budget |

## Cases to cover

- An auth failure on a source is a connection problem, not missing data. Say "reconnect and rerun", then continue without it.
- No source column in the CRM. Say channel split is unavailable and how to start capturing it.
- Very small numbers (a handful of leads). Show counts, avoid percentages.
- Seasonal business. Lead with the same period last year.

## Check

- Exactly three actions, each with what, why with a number, and worth, ranked by size, or an honest "nothing urgent".
- No forecast shown as revenue, no guessed attribution, one named revenue source.
- Cost per lead was checked against spend before any budget advice.
- Every view either has data or is named as unavailable.

## Related

- [business-pulse.md](business-pulse.md) shares "pulse". The finance-side snapshot.
- [campaign-performance-report.md](campaign-performance-report.md) shares "saturation" and "budget". The team version of this analysis.
- [attribution-models.md](attribution-models.md) shares "attribution". Why platform and CRM numbers differ.
- [funnel-analysis.md](funnel-analysis.md) shares "stage drop-off". Diagnosing the leaking stage.
- [campaign-metrics-and-benchmarks.md](campaign-metrics-and-benchmarks.md) shares "cost per lead" and "roas". Definitions and breakeven.
- [sales-pipeline-forecast.md](sales-pipeline-forecast.md) shares "win rate". Pipeline in depth.
