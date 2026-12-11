# Market sizing for a marketing plan

Answer "is this market big enough to plan around" with a defensible range from at least two methods, a confidence label, and an attractiveness score that turns into a plan decision.

Keywords: market sizing, tam, sam, som, total addressable market, bottom-up sizing, search-led sizing, competitor revenue, channel-led sizing, triangulation, market attractiveness, market entry, 시장 규모, 시장규모 추정, 탐 샘 솜, 바텀업, 시장 매력도, 시장 진입

## When to open this

- The market-quality gate in [strategy-marketing-plan.md](strategy-marketing-plan.md) asks whether the market is big enough.
- Someone asks how big a market is, or whether to enter a segment or country.
- A revenue target in a plan needs a ceiling.

For survey-based sizing, segmentation tests and five forces, see [../research/market-sizing-and-segmentation.md](../research/market-sizing-and-segmentation.md). This file is the marketing plan view, where the number must support a decision to enter, narrow, validate or avoid.

## Define the market first

A vague category ("healthcare", "software") gives a meaningless number. Write one sentence that names geography, buyer, use case and price model, then list what is out of scope.

> Shift scheduling software for independent dental clinics in the United States and Canada with 3 to 20 staff, sold as a monthly subscription per location. Out of scope: hospital groups, other countries, payroll.

## The three layers

| Layer | Plain meaning | Narrowed by |
|---|---|---|
| `TAM`, total addressable market | Yearly spend if every possible buyer of the category bought | The category definition only |
| `SAM`, serviceable addressable market | The slice you can serve with the product as it is today | Geography, segment, use case, language, price band, integrations |
| `SOM`, serviceable obtainable market | What you can realistically win in the next one to three years | Channels, budget, sales capacity, conversion rates, competition |

`SOM` is the number a marketing plan needs. `TAM` mostly serves fundraising stories, and a big `TAM` proves nothing about demand. Size it only when someone needs it.

## Four methods

No method is reliable alone. Run at least two and compare. The examples use one invented product (the clinic scheduler above) with made-up numbers to show the math.

### 1. Bottom-up

`reachable buyers x yearly spend per buyer x realistic capture rate`

Best where buyers can be counted, such as local services, business niches, agencies and marketplaces.

- About 14,000 clinics in range (from a business directory export).
- $90 a month per location, so $1,080 a year.
- `SAM` about 14,000 x $1,080 = about $15M a year.
- `SOM` at 2 to 4% capture by the end of year one, about $0.3M to $0.6M `ARR`.

The location count and capture rate are assumptions. Label them.

### 2. Search-led

Estimate demand from high-intent search clusters, then apply click and conversion rates.

- High-intent cluster ("dental staff scheduling software", "dental shift planner", a competitor name plus "alternative"), about 3,000 searches a month across 30 terms.
- Click share at page-one positions, 10 to 20%, so 300 to 600 visits a month.
- Visit to trial 5%, trial to paid 25%, so about 4 to 8 new clinics a month.
- At $1,080 a year each, about $0.05M to $0.1M new `ARR` a year from search alone.

Search volume measures people actively looking. It undercounts latent demand and categories people do not search for by name. Cost per click and the number of competitors bidding show how much others pay for that intent. Keyword research itself belongs to `seo`.

### 3. Competitor-led

Infer size and maturity from what competitors visibly earn.

- Five direct competitors. One reports revenue in the press (about $6M). Four are estimated from headcount (15 to 40 staff each at roughly $150,000 revenue per employee, so about $2M to $6M each).
- Combined visible revenue, about $15M to $30M.
- Cross-check with review counts, pricing pages, hiring pace and ad activity.

If competitors together earn more than your `SAM`, your `SAM` is too narrow or they sell to segments you excluded (here, likely larger clinic groups). If they earn very little, the category is early or demand is weaker than it looks.

### 4. Channel-led

Size what you can reach through specific channels with today's budget. Often the most useful number for an early plan, because it includes execution limits.

- Paid social, $5,000 a month at about $60 per lead, about 80 leads, 15% to paid, about 12 clinics a month.
- One sales rep calling 600 clinics a month, 3% to meeting, 30% close, about 5 clinics a month.
- Combined about 17 clinics a month, about $0.2M new `ARR` a year, capped by budget and headcount.

## Triangulate

Put the results side by side for the same layer.

| Method | `SOM` estimate, year one | Key assumption | Confidence |
|---|---|---|---|
| Bottom-up | $0.3M to $0.6M | 2 to 4% capture | Medium |
| Search-led | $0.05M to $0.1M (search only) | 10 to 20% click share | Medium |
| Channel-led | about $0.2M | $60 per lead holds at scale | Low |

How to read it.

- Compare like with like. Search covers one channel, so it is a floor for `SOM`, not a rival estimate.
- Where estimates overlap, the overlap is the working range.
- If two estimates differ by more than about 3x, an assumption is broken. Find it before you present any number.
- Bottom-up far above channel-led means demand exists but the plan cannot reach it yet. That is a budget or channel limit and belongs in the funding-stage section of the plan (see [strategy-growth-stages.md](strategy-growth-stages.md)).
- Channel-led far above bottom-up means the buyer count is too low or the channel assumptions are too rosy.

Analyst reports can sanity-check `TAM`. Do not use them as the main method for a local or niche market, since global category figures rarely transfer.

## Evidence and confidence

Label every estimate and every major input.

| Label | Use when |
|---|---|
| High | Two or more independent kinds of evidence agree, or first-party data supports it |
| Medium | Credible but incomplete, for example competitor revenue is estimated |
| Low | Plausible inference with thin support |
| Unknown | Missing or contradictory. Turn it into a validation task |

Rank evidence by how close it sits to real buying.

1. First-party commercial data (sales notes, `CRM`, conversion rates, churn reasons).
2. Observed market behavior (competitor ads, pricing pages, review volume, job posts).
3. Search and demand proxies (volume, cost per click, autocomplete).
4. Third-party reports (analyst, government, platform data).
5. Expert opinion (founder interviews, practitioner posts).
6. Weak proxies (uncited market-size claims, trend articles, AI summaries).

## How to present it

Never give one precise number without sources. Always show a range, the assumptions apart from the observed facts, the methods and whether they agree, a confidence label, and the one assumption that would most change the answer with how to test it.

- Weak. "The market is $4.27B."
- Strong. "`SAM` is about $12M to $18M a year (medium confidence), from location counts and competitor revenue. The biggest swing factor is price per location. Ten clinic calls would tighten it."

## Attractiveness scorecard

Size alone does not make a market worth entering. Score each factor 1 to 5, total out of 50.

| Factor | 1 | 3 | 5 |
|---|---|---|---|
| Demand clarity | Pain unclear | Pain exists, mixed intent | Clear repeated buying or searching |
| Budget | No clear payer | Payer exists, value uncertain | Clear budget owner and past spend |
| Competitive weakness | Strong incumbents everywhere | Some gaps | Obvious gaps buyers care about |
| Reachability | Hard to target | Reachable with work | Easy through known channels |
| Channel feasibility | Channels costly or unclear | Some testable channels | Clear low-risk validation path |
| Urgency | Nice to have | Periodic need | Triggered, painful, time-bound |
| Proof | Results hard to prove | Some proof can be built | Strong proof is easy to show |
| Execution risk | Heavy regulatory or operational risk | Manageable | Low |
| Speed to signal | Months | 2 to 6 weeks | 7 to 14 days |
| Strategic fit | Weak fit with team and assets | Partial | Strong |

| Total | Reading | Plan implication |
|---|---|---|
| 40 to 50 | Enter now | Plan around the full `SOM` range |
| 30 to 39 | Enter narrowly | Pick one segment or wedge and size `SOM` for it only |
| 20 to 29 | Validate first | Make the first 90 days a validation sprint with kill criteria |
| Below 20 | Avoid for now | Put it in open decisions unless the team has a unique edge |

Use the scorecard together with the problem size and frequency gate. A large `SOM` in the weak quadrant (small, infrequent problem) still limits acquisition cost and channel mix.

## Where it goes in the plan

- Strategic frame. Market definition, quadrant, attractiveness score.
- Revenue and 12-month outlook. The `SOM` range as the ceiling for targets.
- Open decisions. Low-confidence and unknown inputs, each with a validation task.

## Common mistakes

- Treating `TAM` as proof of demand.
- Using a global report for a local decision.
- Reading search volume as market size.
- Presenting one method with no cross-check.
- Ignoring substitutes and the status quo (spreadsheets, agencies, doing nothing), which compete for the same budget.

## Related

- [../research/market-sizing-and-segmentation.md](../research/market-sizing-and-segmentation.md), market sizing, survey-based sizing and segmentation tests.
- [strategy-marketing-plan.md](strategy-marketing-plan.md), market-quality gate, where this check sits in the plan.
- [strategy-growth-stages.md](strategy-growth-stages.md), international expansion, sizing each new market on its own.
- [positioning-international-gtm.md](positioning-international-gtm.md), market entry, deciding the order of new countries.
- [positioning-product-marketing.md](positioning-product-marketing.md), market category, the segment you chose to size.
- [../seo/keyword-research-and-clustering.md](../seo/keyword-research-and-clustering.md), search demand, building the keyword cluster for the search-led method.
