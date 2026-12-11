# Channel economics, direct against partner

Find out whether each sales channel pays for itself by loading its full cost to serve, reading return through three lenses, choosing a channel mix under constraints, and catching the accounting habits that make partner channels look better than they are.

Keywords: channel economics, cost to serve, channel roi, channel mix, direct vs partner, partner margin, loaded cost, marginal roi, ltv cac by channel, mdf ratio, channel manager cost, overhead allocation, 채널 경제성, 서비스 원가, 채널 수익성, 직판 대 파트너, 채널 믹스, 파트너 마진, 한계 수익률

Partner tiers and deal structure are in [partners-programs.md](partners-programs.md). Funnel routing and scoring are in [revops-lifecycle-and-scoring.md](revops-lifecycle-and-scoring.md). Historical channel profit and loss for the books is finance work, not this. This is forward-looking support for a quarterly channel decision; the numbers recommend, people decide.

## Ask these first

Settle the first three before the rest.

1. What is the fully loaded cost to serve each channel, including channel manager headcount, development funds, partner enablement time and overhead? Teams usually load the partner discount and forget the rest.
2. What is the retention gap between direct-sourced and partner-sourced customers? Measure retention per channel before any return figure.
3. How much "partner-sourced" pipeline did your own team actually originate? If your seller already had the account, it was partner-influenced.
4. What does the next dollar earn in each channel, not the average dollar?
5. What is the ratio of attributable pipeline to development funds over the last four quarters?
6. Is a slogan ("we are partner-first", "we never sell direct in small business") blocking a profitable segment?
7. Is overhead allocated the same way, with the same base, across channels?

A channel here means a coherent selling motion (direct, partner-led, marketplace, reseller, OEM), not a marketing source.

## Step 1, gather the data

Per channel, over the trailing twelve months: closed deals, annual revenue closed, average deal size, gross margin, acquisition cost, sales cycle in days, retention and expansion rates, partner discount, and every attributable cost. Leave unknowns as unknown and say so; never fill them with a guess.

Cost lines that teams forget, in rough order of impact: technical sales time (engineers co-selling with partners), channel manager headcount, your team's partner enablement time, certification and training, and time spent resolving channel conflicts.

## Step 2, cost to serve

Split direct costs (incurred because of this channel: channel managers, development funds, partner discount, certification) from allocated overhead (shared costs apportioned by a driver such as revenue, deal count or tracked time), and report them separately.

Cost lines per channel: sales development, account executives, sales engineers, channel managers, customer success, support, marketing, partner discount, development funds, enablement time, certification, conflict overhead, tooling, then overhead as a percentage of the channel's revenue. Divide the total by deals and by revenue.

Worked example with assumed numbers for a partner channel closing 80 deals and 4,000,000 of annual revenue: direct lines add to 1,590,000, overhead at 15 percent adds 600,000, so the loaded cost is 2,190,000, about 27,375 per deal and about 0.55 per dollar of revenue (lab-checked). The "true gross margin" after this load is what the next steps use.

Allocate overhead with the same method and base in every channel. Charging direct deals 25 percent and partner deals 5 percent "because the partner handles overhead" is false: the channel team, program, funds and certification all sit in your costs. Flag any partner channel carrying less than half the direct channel's overhead rate. Refresh allocations at least quarterly, at the same pace as channel investment decisions, using a rolling four quarters. Cost to serve varies a lot between customers inside one channel, so look at the top accounts separately.

## Step 3, return through three lenses

- Cash return in year one: (new revenue plus expansion from the channel minus the channel's investment) over investment. Example with assumed numbers: a direct channel investing 1,940,000 to get 4,700,000 returns about 1.42; a partner channel investing 1,020,000 to get 1,600,000 returns about 0.57 (lab-checked).
- Lifetime-value-adjusted return, using per-channel retention. Lifetime value is average revenue per account times gross margin over churn. A 20,000 account at 80 percent margin is worth 200,000 at 8 percent annual churn but about 123,000 at 13 percent, 38 percent less (lab-checked). Pooled retention hides this.
- Marginal return: what the next dollar earns. Returns fall as spend grows, so a channel averaging two dollars back per dollar may earn thirty cents on the next one. Find the point where the curve bends.

Common anchors (rules of thumb, not standards): lifetime value at least three times acquisition cost, and payback within about 12 months for software sold to mid-size companies and about 18 for enterprise.

Verdicts per channel: double down, maintain, defund or exit. Show the logic behind each so a person can override it.

## Step 4, the mix

Pick the mix that maximizes effective revenue under the constraints you set, such as a minimum direct share and a maximum dependence on any one partner. Concentration on one partner is a risk in itself; flag it as the partner share grows large. Then test sensitivity: what if direct acquisition cost rises 20 percent, or the partner discount widens five points? A mix that flips under small changes is not a decision yet.

## Habits that distort the answer

- Partner deals from your own pipeline. Your seller found and qualified the account, a partner attached at contract and took the margin. You paid direct cost and gave away margin. Require first-touch attribution and flag deals where the first touch was internal but the deal closed as partner-sourced.
- Inconsistent overhead, which inflates partner margin by several points.
- Enablement time left out. Every hour your sellers and engineers spend co-selling is partner-channel cost.
- Development funds without accountability. Commit funds to a named program with expected pipeline before paying, and reconcile quarterly. A common target is at least five dollars of attributable pipeline per dollar of funds within two quarters.
- Channel manager cost hidden in general overhead. A 200,000 manager running 4,000,000 of partner revenue costs 50 per 1,000 of revenue (lab-checked), which matters to the verdict.
- No retention gap in the model, which overstates partner lifetime value.
- Slogans over math. Ask out loud which segment you refuse to sell into and why.
- "We will sort out attribution later." Write the attribution model before the program starts; retrofitted attribution is always disputed.

## Related

- [partners-programs.md](partners-programs.md), channel partners, tiers and revenue share.
- [ads-payback-and-budget.md](ads-payback-and-budget.md), ltv cac by channel, payback math for paid channels.
- [../data-analysis/saas-metrics.md](../data-analysis/saas-metrics.md), cost to serve, lifetime value and churn math.
- [strategy-budget-team-stack.md](strategy-budget-team-stack.md), channel mix, budget allocation across channels.
