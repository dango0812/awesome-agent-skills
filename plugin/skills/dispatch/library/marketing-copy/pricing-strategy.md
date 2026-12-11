# Pricing strategy and packaging

Choose how and how much to charge, covering the first price, pricing models and value metrics, value-based pricing, good better best tiers and persona packaging, freemium against trials, enterprise pricing, packaging anti-patterns, benchmarks and how to raise prices without burning customers.

Keywords: pricing strategy, pricing model, value metric, usage based pricing, per seat pricing, tiered pricing, good better best, packaging, freemium, enterprise pricing, price increase, grandfathering, upgrade trigger, 가격 전략, 가격 모델, 가치 지표, 사용량 기반 과금, 좌석 과금, 요금제 구성, 가격 인상, 패키징

Survey methods are in [pricing-research.md](pricing-research.md) and the page itself in [pricing-page.md](pricing-page.md). Discount approval on single deals is a deal desk job, not this one.

## First understand

Read the product marketing context doc first. Then ask: product type (software, marketplace, store, service); current plans, prices and billing; target market (small, mid-market, enterprise) and motion (self-serve, sales-led, hybrid); primary value and the alternatives buyers consider, with their prices; current conversion, average revenue per customer, churn and pricing feedback; cost to serve one customer a month; the goal (growth, revenue or profit, moving up or down market); constraints (grandfathered customers, contracts, partner margins); research already done; pricing personas.

Three modes: design from scratch, optimize existing pricing (low conversion, flat expansion, mispriced feel), or plan an increase.

Headless default: when nothing is known, recommend a model from the value metric, three tiers, a starting price bucket from the rule below and a test plan, with every number labelled assumed. Recommend a model and a range; the human picks the final number.

## The three axes

Packaging (what is in each tier), the value metric (what you charge for and how it scales) and the price point (the number). Most teams jump to the number; lock the metric first, then packaging, then test the number. Pricing is positioning as much as math: the right price sits between the next-best alternative's cost and the value customers believe they get. Decisions are joint, with commercial owning model and tier shape, product the features per tier, finance the discount envelope and legal the contract.

## The first price

On day one there is nothing to optimize, only a bet to place, so pick a price you can learn from and let buyers tell you if it is wrong.

- About 10 dollars a month for individuals and prosumers, high volume and low touch.
- About 100 a month for small business and team tools, the usual default.
- About 1,000 a month for mid-market, business-critical or sales-assisted products.

Choose the bucket by who the customer is and the value delivered, start near the round number and move within it as signal arrives. Avoid ultra-low prices like 9 dollars a month: they create false traction from people who would never pay a real price, and raising five to ten times later is much harder than starting higher. A well-known founder's advice to an early support software company was in effect to charge 50 dollars and see what happens; if people pay without flinching raise it, and if nobody bites you learned something in a week.

Charging too little is not safe. Operators and a large subscription pricing dataset report that underpriced customers churn more, since a low price signals low value and attracts the least committed buyers, and that customers who negotiate a discount churn at about twice the rate of full-price ones (unverified, from practitioner sources). When in doubt price higher. A common heuristic is a value-to-price ratio near 10 to 1; if you cannot state ten times value, fix the offer or positioning before the price.

## Pricing models

| Model | How it works | Best when | Watch for |
|---|---|---|---|
| Flat rate | One price for everyone | Simple product, one persona, cost to serve is flat | Heavy users subsidized, no expansion path |
| Usage based | Pay per unit consumed (calls, messages, storage, compute) | Value tracks a measurable unit and use varies widely | Bill shock, users capping their own use, hard forecasting |
| Tier based | Good, better, best packages | Distinct segments and budgets; default for self-serve | Customers clustering in one tier |
| Per seat | Price per user | Value rises with headcount (collaboration, sales tools) | Login sharing, one power user tools, contractors |
| Feature based | Price by capabilities unlocked | Clear feature tiers map to willingness to pay | Gating the core value |
| Credit based | Buy credits, spend on actions | Bursty use, prepaid commitment, AI actions with real cost | Opaque credit math |
| Outcome based | Pay per result (resolved ticket, completed run) | Outcome measurable and clearly attributable | Disputes over attribution |
| Hybrid | Platform fee plus usage, seats plus credits, tiers plus overage | One model misprices a real segment | Cognitive load, invoice disputes, hiding indecision |

Freemium is an acquisition strategy layered on any model. Seat variants include named seats, concurrent seats, creator and viewer splits (creators pay, viewers free, which spreads the product) and minimum seat counts. Usage variants include pure consumption, prepaid credits, committed use with overage and lower unit prices at higher volume; mature usage businesses often add a small platform fee for a revenue floor. Most mature products end up hybrid; choose the primary model from the value metric and add a second only when one model clearly misprices a segment.

Picking questions:

1. Does value scale with users? Linearly suggests per seat; not linearly suggests creator and viewer or role tiers.
2. Does value scale with usage? Measurably suggests usage based; hard to measure suggests feature tiers with usage caps.
3. A small business wanting simplicity suggests flat or two or three simple tiers.
4. Enterprise governance needs mean an enterprise tier, even if priced on request.
5. Developer products usually expect usage based pricing with a free tier.
6. Usage spread between the top tenth of customers and the median: a commonly cited practitioner rule is that over ten times favors usage, under three times favors subscription and in between suggests hybrid with overage (heuristic, unverified).
7. Value-based pricing needs an instrumented, attributable value driver (revenue lift, cost saved, time recovered), enough deal size to justify the sales motion and usually a modest account count; without measurement it collapses into "whatever they will pay".
8. Name the competitor's model and why yours is the same or different, since identical pricing reads as an identical value claim.

## The value metric

What makes a customer willing to pay more is the metric. It should scale with their success, be easy to understand and be hard to game. Red flags: per seat where one power user does the work; flat fees where some customers get ten times the value of others; per call billing where volume swings week to week, producing unpredictable bills and churn.

Value-based pricing places price between the next-best alternative (a competitor, a spreadsheet, a manual process, a hire) and the value delivered (time saved times the user's hourly cost, revenue gained or protected, error and risk avoided; ask good customers what they would lose if they stopped tomorrow). One source's rough heuristic is 10 to 20 percent of documented value, which fits the 10 to 1 ratio above; near half of value feels like overpaying, and below the next-best alternative signals you do not believe in the product.

Conversion as a signal (source rules of thumb, unverified): trial to paid above 40 percent suggests underpricing worth a test; 15 to 30 percent is healthy for most software; under 10 percent suggests price or funnel friction.

## Tiers and packaging

Two tiers suit a clean small versus enterprise split; three is standard (entry, recommended, premium); four or more serve a wide size range at the risk of paralysis.

- Good (entry). Removes barriers for small teams with core features and limited usage. Not free (free is freemium, a separate choice) and should at least cover cost to serve.
- Better (recommended). Where most customers should land, full features and reasonable limits, often two to three times the entry price, visually marked as recommended.
- Best (premium). Everything plus higher limits and governance (single sign-on, audit logs, user provisioning, service levels, dedicated support, custom contracts), often two to three times Better, or "starting at" for enterprise.

Differentiate by feature gating, usage limits, support level (email, priority, dedicated) and access and customization (interface access, single sign-on, branding). Gate the features that separate casual from serious users, never the one delivering core value. An example: Starter 29 dollars with 5 users, 10 projects, 5 GB, 3 integrations, basic analytics, email support; Pro 79 dollars with 20 users, unlimited projects, 50 GB, 10 integrations, advanced analytics, priority support and interface access; Business 199 dollars with unlimited users, 500 GB, unlimited integrations, custom analytics, dedicated support, single sign-on and audit logs.

Packaging for personas. Segment by company size, use case, sophistication and industry; define personas (for example freelancer at 19, small team at 49, growing company at 149, enterprise custom), map features to each (collaboration from the team tier, full integrations and interface access from growing, single sign-on, audit logs and custom contracts for enterprise), research willingness to pay per segment, and consider segment-specific landing pages.

Every Better and Best tier needs one named upgrade trigger, the moment of pain that forces the move ("you hit 10,000 calls", "you added a fifth seat", "you needed single sign-on").

Packaging anti-patterns:

1. A decoy that fools no one. The gap between tiers is cosmetic, which teaches buyers to doubt your pricing. One detection rule used is Best over twice Better's price with under 1.5 times the value. Widen the value gap or compress the prices.
2. Feature dump in Best. Every roadmap item lands in Best (three times the features for twice the price), so people buy Better and never move. Move one to three trigger features down and reprice.
3. No upgrade trigger. Better's features matter less to buyers than Good's. Move one or two pain-moment features into the gate.
4. Usage hidden inside a subscription ("includes 100,000 events, then x per thousand" with the overage buried). Commit to one model or run a transparent platform plus consumption hybrid.
5. Good as a loss leader, where cost to serve eats most of the price (one rule flags over 80 percent). Raise the floor or move a feature up.
6. Enterprise "call us" with no anchor, so budget-limited prospects disqualify themselves. Publish "starting at x".
7. A feature listed identically in all tiers. It is a base feature; drop it from the comparison or vary its scope (rate-limited, metered, unlimited).

Tier mix and price ratio priors used by one tool (unverified): about 50, 30 and 20 percent of customers across Good, Better and Best, and price steps of about 2.5 times then 2 times. Signals to raise: everyone on the middle tier (no upsell path), customers asking for features outside their tier, only one plan (no anchor).

## Freemium, trials and enterprise

Freemium fits viral or network-effect products, free users who add value (content, data, referrals), large markets, low marginal cost and clear upgrade limits. Risks: free users who never convert, a cheapened perception, support cost and harder price rises. One commonly quoted rule says 2 to 5 percent free to paid is viable at scale and 1 to 2 percent usually is not (unverified), and free-tier cost to serve should stay a small share of paid lifetime value. Enterprise sales plus freemium can blur positioning, and "free forever for ten users" cliffs get gamed.

Free trials fit products that need time or setup to show value, buying committees, higher prices and sticky configurations: 7 to 14 days for simple products and 14 to 30 for complex, full access, a clear countdown and reminders. Requiring a card raises trial-to-paid conversion and lowers volume; one source quotes 40 to 50 percent versus 15 to 25 (unverified, observational; judge on visitor to paid as in [cro-onboarding.md](cro-onboarding.md)). Hybrids: a free tier plus a trial of premium features, or a reverse trial that starts with full access and drops to the free tier afterwards.

Add "contact sales" when deals pass roughly 10,000 a year, custom contracts, implementation, security reviews or procurement appear. Table stakes are single sign-on, audit logs, admin controls, an uptime commitment and security certifications; value-adds are dedicated success, custom onboarding, training, custom integrations and roadmap input. Pricing shapes: volume seat discounts (for example 15 per user dropping to 10 past 100 users), platform fee plus usage (500 a month plus a cent per call), or value-based contracts (a share of transactions or revenue).

## Raising prices

Signs: competitors have raised; prospects do not flinch or call it cheap; very high conversion (over about 40 percent) or very low churn (under about 3 percent monthly); strong unit economics; much value added since the last change; a price unchanged for two or more years. If monthly churn is above about 5 percent, fix retention first, because increases accelerate churners ([lifecycle-churn.md](lifecycle-churn.md)).

| Strategy | Use when | Risk |
|---|---|---|
| New customers only | Strong pushback expected | Low |
| Grandfather with a delay | Loyal base, contract risk | Medium |
| Tied to new value | Clear new features | Low |
| Plan restructure | Major packaging change | Medium |
| Uniform increase | Clearly below market and confident | Medium to high |

Rollout:

1. Test on new signups first, since they have no anchor, and watch conversion.
2. Grandfather as a transition, not forever. A customer at 50 a month who should be at 250 is a 2,400 a year gap per account.
3. Model revenue at 100, 80 and 70 percent retention of existing customers, and segment by risk (annual contracts, champions versus detractors, usage-based accounts at risk).
4. Move 5 to 10 percent of existing customers first, watch churn and support for a cycle, then expand in waves.
5. Give 60 to 90 days notice (30 at minimum, and honor contract and billing dates), explain the specific reason, and offer a path such as locking the old price with an annual commitment, a grace window or a one-time credit. Emails are in [lifecycle-email-sequences.md](lifecycle-email-sequences.md).
6. Arm support and success with an FAQ, talking points and approved offers, then watch churn, downgrades and tickets for 60 days.

One source expects 5 to 15 percent churn from a 20 to 30 percent increase (unverified); proceed if net revenue rises. Those who leave over a justified increase are often the least profitable, most price-sensitive accounts.

Benchmarks from one source (unverified): trial to paid 15 to 25 percent early, 20 to 35 at growth, 25 to 40 at scale; annual mix 30 to 50, 40 to 60 and 50 to 70 percent; expansion 0 to 10, 10 to 20 and 20 to 40 percent of monthly revenue; monthly churn 2 to 8, 1 to 4 and 0.5 to 2 percent; lifetime value at least three times acquisition cost ([../data-analysis/saas-metrics.md](../data-analysis/saas-metrics.md)).

## Output

Design: three tiers with value metric, feature grid, prices and rationale. Audit: a scorecard, conversion benchmarks, gaps and quick wins. Increase: strategy choice, messages, a risk model and a 90-day rollout. Lead with the recommendation, give what, why and how with owners and dates, and tag numbers as verified, estimated or assumed.

## Related

- [pricing-research.md](pricing-research.md), willingness to pay, surveys behind the number.
- [pricing-page.md](pricing-page.md), pricing page, presenting the tiers.
- [offers-design.md](offers-design.md), offer, value framing beyond price.
- [cro-paywalls.md](cro-paywalls.md), upgrade, in-product upgrade moments.
- [../data-analysis/saas-metrics.md](../data-analysis/saas-metrics.md), unit economics, churn and lifetime value math.
