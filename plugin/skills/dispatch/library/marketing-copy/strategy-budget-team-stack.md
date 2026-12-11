# Marketing budget, team and agencies

Set a marketing budget you can defend with unit economics, compute blended acquisition cost, and decide who does the work in house and what goes to contractors or agencies.

Keywords: marketing budget, budget planning, blended cac, customer acquisition cost, arr target, goal-based budget, percent of revenue, 3-3-2-2-2, first marketing hire, pi-shaped marketer, agency selection, contractor, outsourcing, team structure, 마케팅 예산, 예산 수립, 고객획득비용, 첫 마케팅 채용, 에이전시 선정, 외주, 마케팅 조직

## When to open this

- A plan needs a budget number and someone will ask "why this number".
- You need a cost per new customer and nobody has one, or the one you have counts ad spend only.
- The company is deciding its first marketing hire, or whether to use an agency or a contractor.
- Sections 3, 8, 9, 10, 11 and 13 of a plan (see [strategy-plan-template.md](strategy-plan-template.md)) need the math and the team picture.

## Two ways to set the budget

Pick one method per plan, not both. Say which one you used and show the math.

### Method 1. Share of revenue (budget first, goal second)

Start from what the company can comfortably spend, then estimate the revenue that spend can buy.

| Posture | Share of annual recurring revenue | Fits |
|---|---|---|
| Conservative, protect profit | about 5% | Bootstrapped or profit-distributing businesses |
| Standard growth | 15 to 25% | Most healthy subscription companies between seed and Series A |
| Aggressive, deploying a raise | up to 40% | Freshly funded, board accepts the burn |

Public software companies often report sales and marketing spend anywhere from about 20% to over 50% of revenue, so a 40% marketing line is not exotic for a funded company.

Worked example at $1M annual recurring revenue (`ARR`), blended `CAC` of $100, $50 a month per customer, and an illustrative 85% revenue retention on both the starting base and the new cohort, with no expansion.

| Line | 5% posture | 40% posture |
|---|---|---|
| Budget | $50,000 | $400,000 |
| New customers (budget / `CAC`) | 500 | 4,000 |
| New `ARR` added (customers x $600) | $300,000 | $2,400,000 |
| Retained starting `ARR` (85% of $1M) | $850,000 | $850,000 |
| Retained new `ARR` (85%) | $255,000 | $2,040,000 |
| Year-end `ARR` | $1,105,000 | $2,890,000 |

The point of the table is that a 5% budget and a promise to triple revenue cannot both be true. When the allocation and the ambition disagree, say so.

### Method 2. Goal first (budget derived from the target)

Start from the revenue target and work back through unit economics. Best for new companies with no cost history, companies about to raise (they must defend the ask), and companies using revenue-based financing.

```text
retained_base      = starting_ARR x existing_base_revenue_retention
needed_new_ARR     = max(0, target_ARR - retained_base)
value_per_customer = monthly_revenue_per_customer x 12 x new_cohort_retention
new_customers      = ceil(needed_new_ARR / value_per_customer)
acquisition_budget = new_customers x CAC
```

Rules that keep it honest.

- Use revenue retention, not logo retention, unless you explicitly assume every customer is worth the same.
- Existing-base retention may already include expansion and contraction. Do not add them again.
- New-cohort retention should reflect when in the year customers arrive. Someone who joins in month 11 has barely had time to churn, so a full-year rate is too harsh for them.
- If the retained base already reaches the target, the formula says zero new customers are needed. Report that instead of inventing a number.

Worked example, $1M to $2M, same assumptions as above.

1. Retained base. $1,000,000 x 0.85 = $850,000.
2. Gap. $2,000,000 - $850,000 = $1,150,000. New customers must replace the $150,000 lost and add the $1M growth.
3. Value per new customer by year end. $50 x 12 x 0.85 = $510.
4. Customers and budget. ceil(1,150,000 / 510) = 2,255 customers. 2,255 x $100 = $225,500.
5. Check. $850,000 + 2,255 x $510 = $2,000,050. Budgeting only for the $1M net growth would miss, because it ignores the customers the base loses.

Walk the reader through these steps when asked how you got the number. That is what makes it defensible.

### Always add an experiment buffer

Add 10 to 20% on top of either method. Acquisition cost is the main unknown, and if it comes in 50% higher than planned the revenue goal slips with it. Overestimating `CAC` is cheap, underestimating it is expensive. The buffer also pays for tests that find the next channel before the current one flattens (see [strategy-growth-stages.md](strategy-growth-stages.md)).

### Which method when

- Share of revenue when there is real cost history and the question is "given our posture, what goal is plausible".
- Goal first when there is a fixed goal (board, investor milestone, raise) and the question is "what budget does it need". Between seed and Series A this is usually the more useful one, because it forces the talk about whether the goal is funded.

## Blended acquisition cost

`CAC` must be blended. Count everything spent to win new customers in the period, then divide by the new customers won in that period.

- Fully loaded marketing salaries (not just base pay).
- Ad spend.
- Marketing tools and software.
- Content production (writers, designers, editors).
- Agency and contractor fees.
- Sales development salaries if outbound is part of acquisition.
- Shared tools such as the `CRM`, automation and analytics.

The classic mistake is paid-only `CAC`. A company that "runs no ads" still has an acquisition cost, hidden in the content team, the founder's hours, the search contractor and the conference booth.

With no history, use a starting baseline of one year of revenue from the cheapest paid plan. Spend, measure the real figure, and replace the baseline next cycle.

## Growth benchmark for funded companies

After about $1M `ARR` and a Series A, investors often carry an informal path called 3-3-2-2-2. Triple, triple, then double each year.

| Year | Multiple | `ARR` from a $1M start |
|---|---|---|
| 0 | | $1M |
| 1 | 3x | $3M |
| 2 | 3x | $9M |
| 3 | 2x | $18M |
| 4 | 2x | $36M |
| 5 | 2x | $72M |

Use it to anchor a 12-month or 36-month outlook against what the board expects. Most companies miss it, and that is fine. The value is a clear reason to either aim for it or to say plainly that the plan does not.

## Forecast honesty

The method gives a defensible budget and a defensible annual goal. It does not give a month by month forecast accurate to the dollar. Outside public companies, forecasts are educated guesses, and young companies rarely hit monthly numbers.

- The annual goal is a direction.
- The budget is the commitment that makes the goal plausible.
- The 90-day roadmap is what can be acted on now.
- Monthly variance is normal. Adjust at the quarterly review.

Say in the plan that the budget and goal are honest and the monthly projection is illustrative. Teams that over-engineer a forecast spend the year explaining variance instead of executing.

## Where the numbers go in a plan

| Plan section | What to include |
|---|---|
| Current state | Current monthly spend by line (paid, tools, content, people, retainers) and the current share of `ARR` |
| Revenue | The unit economics table (`CAC`, revenue per customer, churn) behind the method |
| 12-month outlook | The method applied, the budget, the goal, and the 3-3-2-2-2 anchor if funded |
| Operations stack | How the budget splits across funnel stages, and which lines grow when the next funding tier arrives |
| Open decisions | If `CAC` is unknown or disputed, it is the top open decision, since every other number hangs on it |

## Who does the work

### The principle

Keep strategy in house. Execution can, and often should, go outside.

Two common failures.

1. Hiring a junior doer first. After a raise the founder hires someone to "do marketing" (ads, posts, blogs). Six months later there are scattered tactics, no strategy and weak results.
2. Paying an expensive agency for strategy. Cash burns while the internal team cannot execute recommendations it does not understand.

Full-time hires take months to ramp. Good contractors and agencies deliver from week one and bring patterns from many clients. So the old rule "hire full time for advantages, outsource commodity work" needs this update.

### What stays inside

- Strategic direction, the reason behind each move.
- Customer and market understanding, which only comes from daily contact.
- Positioning and deep market knowledge.
- The core product and service.
- Long-term memory of what was tried.

An outside partner can sharpen how positioning is said. The conviction behind it must come from the team.

### What can go outside

- Specialist execution at a high level (paid media buying, technical search work, video production, design).
- Burst capacity for launches, campaigns and one-off production.
- Work with a clear scope, deliverables and success measure.
- Fresh eyes on a problem the team is too close to.

A vague brief ("help us with marketing") gets vague work. A specific brief ("20 responsive search ads across 4 ad groups by month end, with these click-rate targets") gets shippable work.

### Three functions every team covers

| Function | What it does | Measured by |
|---|---|---|
| Growth marketing, the demand engine | Runs campaigns, funnel, channels, the marketing stack, constant tests | Leads, signups, paid traffic, conversion rate, `CAC` |
| Product marketing, the story engine | Turns product into messages, runs launches, equips sales, explains pricing and packaging | Positioning quality, message fit, launch impact, sales enablement |
| Content marketing, the trust engine | Keeps the voice, runs the calendar, teaches the audience, customer stories, thought leadership, closing content for sales | Organic traffic, brand affinity, trust signals |

Growth without story is spend with no position. Story without distribution is a good pitch nobody hears. Trust without demand capture never turns into revenue. One person may own several functions, but all three must be covered.

### The engine picture

- Fuel is strategy. Positioning from product marketing, stories from content, identity from brand. Poor fuel wastes effort however good the execution.
- The engine is execution. Distribution from growth, opportunities from demand generation, systems from operations.
- The dashboard is analytics. Metrics, attribution and evidence, with both leading and lagging indicators.

### The first marketing hire

Hire a strategist first, not a tactician, even when tactical work is piling up.

Look for a pi-shaped person (two deep skills plus broad basics), not only T-shaped (one depth). The two depths create leverage together.

| Combination | Strength | Best for |
|---|---|---|
| Product marketing plus growth | Owns the message and gets it to market, no gap between plan and doing | Technical products, complex sales |
| Product marketing plus content | Turns product into stories, owns voice and positioning together | Thought leadership or education-led markets |
| Growth plus content | Builds demand and the content that feeds it, closes the loop from distribution to conversion | Content-led growth |

Wrong first hire. A deep specialist alone in paid media, search or design. Those depths need a strategic owner above them.

Titles. Do not make the first hire a chief marketing officer or VP. It leaves no headroom when the team grows.

| Title | Scope |
|---|---|
| Manager | Individual contributor, co-manages freelancers |
| Lead | Senior individual contributor, manages freelancers and agencies |
| Director or Head | Manages individual contributors and vendors |
| VP | Manages directors |
| Chief marketing officer | Manages VPs |

The first hire is usually a Marketing Manager or Marketing Lead who can define positioning (why it matters, not just what it is), pick channels from data, build the messaging framework, build systems that outlast them, and get the most from outside partners. Strategic and hands-on, and above all a builder.

### Choosing outside help

Ranked from best fit for early stage to worst.

| Type | Strengths | Best for |
|---|---|---|
| Individual contractor | Most flexible, direct relationship, often cheapest per unit of expertise | One specific skill. The right answer for most outsourced work before Series A |
| Small niche agency | Deep in one area, senior attention, often founder-led | A specialized program with some complexity (full search program, lifecycle email, brand identity) |
| Small generalist agency | Several capabilities, a team | Broad support from fewer relationships, at a higher price |
| Large agency | Scale | Rarely right for startups. Long contracts, high minimums, junior teams. Only when spend is big enough to get senior attention |

Set the relationship up to work.

- Before starting, agree objectives, realistic timelines, communication channels, success metrics and how you work together, in writing.
- During the work, run a weekly tactical check-in and a monthly strategic one, give feedback both ways, share the data they need, and review against the agreed metrics.
- Watch for scope creep beyond their expertise, staff turnover on your account, missed deadlines, no proactive updates, and reports that cannot show value.

### How the mix changes by stage

| Stage | Mode | Inside | Outside |
|---|---|---|---|
| Before product-market fit | Discovery | Founder plus one or two strategic people | Contractors per project, no long commitments, test before investing |
| After fit, scaling | Optimization | Small core team that owns direction | Mix of contractors and agencies chosen per skill, longer partnerships |
| Multi-channel, multi-segment | Coordination | Larger strategic team that coordinates, not executes | Specialist agencies per area plus a contractor bench |

### Team guardrails

- Do not inflate the first hire's title.
- Do not outsource positioning.
- Do not hire full time for a six-month sprint. Use a contractor.
- Do not hire an agency to postpone a strategy conversation. If the team cannot tell the agency what to do, the agency cannot help.
- Measure output, not headcount. A small team with the right lead and good partners beats a large team without clarity.

### Where the team picture goes in a plan

| Plan section | What to include |
|---|---|
| Current state | Everyone who touches marketing and what they own, their shape (pi, T, tactical only), and the gaps |
| 90-day roadmap | No strategic owner means the first move is the first hire. Strategy but no hands means the first move is a contractor or niche agency |
| 12-month outlook | When the second hire comes and when an agency deepens, tied to funding stages |
| Operations stack | Owner (internal strategic role) and executor (employee, contractor or agency) per move |
| Open decisions | An open first hire is a top-three decision. An open in-house versus agency choice gets the tradeoff written out |

## Related

- [strategy-marketing-plan.md](strategy-marketing-plan.md), marketing plan, the method these numbers feed.
- [strategy-plan-template.md](strategy-plan-template.md), plan sections, where each number and team note goes.
- [strategy-growth-stages.md](strategy-growth-stages.md), funding stages, what each tier unlocks in budget and hires.
- [strategy-aarrr-and-measurement.md](strategy-aarrr-and-measurement.md), acquisition cost, measuring the plan and payback.
- [strategy-marketing-operations.md](strategy-marketing-operations.md), operations stack, who executes each move.
- [ads-payback-and-budget.md](ads-payback-and-budget.md), payback period, paid budget and payback math.
- [../data-analysis/campaign-metrics-and-benchmarks.md](../data-analysis/campaign-metrics-and-benchmarks.md), cac, the formulas for cost and return metrics.
