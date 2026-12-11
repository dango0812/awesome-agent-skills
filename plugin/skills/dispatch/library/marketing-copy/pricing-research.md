# Pricing research

Find what buyers will pay and which features carry value, covering the pricing brief, the price sensitivity meter with correct curve directions and intersections, best-worst feature scaling, direct and laddered willingness to pay questions, choice studies, usage-value analysis and competitor benchmarking.

Keywords: pricing research, willingness to pay, price sensitivity meter, van westendorp, acceptable price range, maxdiff, conjoint, gabor granger, usage value correlation, competitor pricing benchmark, pricing brief, 가격 조사, 지불 의향, 가격 민감도, 반 웨스텐도르프, 최대차이 척도, 컨조인트, 경쟁사 가격 비교

## The pricing brief

Fill it in before choosing a model (about 20 minutes); write "unknown" rather than guess.

1. Product: what is priced, its customer-facing name, a one-line value proposition, the stage (new launch, repricing, adding a tier, expansion).
2. Customer: industry, ideal customer in one sentence, average annual deal size, customer count, geography.
3. Value drivers: the top three, specific ("cuts lead research by six hours per rep per week", not "saves time"), each marked measurable, partly or not.
4. Adoption: top-down enterprise, bottom-up, champion-led hybrid or viral.
5. Consumption pattern: weight 0 to 1 for how value scales with seats, usage, measurable outcome or several drivers.
6. Three to five competitors with their model and notable mechanics.
7. Constraints: gross margin floor, maximum discount, sales motion, contractual or regulatory limits.
8. Anti-goals: outcomes that would count as failure even with good retention numbers.

Then take the top one or two models to a short product and finance review, survey willingness to pay, draft tiers ([pricing-strategy.md](pricing-strategy.md)) and pressure-test in a pricing committee. Research output is one input, not the decision.

## Price sensitivity meter

Ask each respondent four thresholds for a realistic product description:

1. Too expensive: so expensive you would not consider buying.
2. Too cheap: so low you would doubt the quality.
3. Expensive: starting to get expensive but still worth considering.
4. Cheap or bargain: a great buy for the money.

Analysis:

1. Validate answers in one currency, billing period and product description. Flag missing, non-numeric or out-of-order answers (the order should be too cheap, then cheap, then expensive, then too expensive) and document exclusions rather than silently editing answers.
2. At each candidate price p, plot the share of respondents whose too-cheap threshold is at or above p (falls as price rises), whose cheap threshold is at or above p (falls), whose expensive threshold is at or below p (rises) and whose too-expensive threshold is at or below p (rises). Record the tie convention. Do not use a rising cumulative curve for all four; that reverses the meaning of the cheap curves.
3. Read the intersections:
   - Point of marginal cheapness, where too cheap crosses expensive: the lower bound.
   - Point of marginal expensiveness, where too expensive crosses cheap: the upper bound.
   - Optimal price point, where too cheap crosses too expensive: equal resistance from both sides, not a profit-maximizing price.
   - Indifference price point, where cheap crosses expensive: roughly the typical respondent's fair price.

The acceptable range runs from marginal cheapness to marginal expensiveness. The optimal and indifference points help shortlist test prices. Lab check on six synthetic respondents with the directions above gave marginal cheapness 20.5, optimal 20.5, indifference 35 and marginal expensiveness 35.5, in the expected order. Note that one source pairs the curves wrongly (too cheap with too expensive as the range, bargain with expensive as the optimum); use the pairings here.

Example output: marginal cheapness 29 a month, optimal 49, indifference 59, marginal expensiveness 79; candidate test prices 49 and 59 against a current 39, which are increases of 25.6 and 51.3 percent (lab-checked). Demand, conversion and churn effects are not measured by these questions, so validate purchase behavior and unit economics before rollout.

Sample size. Under 30 respondents per segment is directional only; 30 to 99 is fine for hypotheses with noisy intersections; 100 or more is preferred, and consumer studies often use 200 to 400. Run it separately per segment (ideal versus non-ideal customers, buying roles), because pooled results hide structure, and survey the real target buyer, not a random panel.

Limits. The questions measure stated perceptions, not purchase probability. The method was built for consumer goods and breaks where buyers cannot form a reference price (new categories); there, add purchase likelihood at each price (the Newton, Miller and Smith extension, stating its assumptions) or use a choice study. Classic intersections can be biased estimators, so bootstrap intervals help. A higher upper bound does not mean demand stays the same; confirm with a real price test, a choice study or a sales-priced cohort and compare revenue, margin and retention before anchoring near the top.

## Best-worst feature scaling

Ranks feature importance for packaging.

1. List 8 to 15 candidate features.
2. Show sets of four or five at a time and ask which is most and which least important.
3. Repeat across sets until every feature is compared; statistical analysis gives importance scores.

Use the ranking: the top 20 percent go in every tier (table stakes), 20 to 50 percent separate tiers, 50 to 80 percent go in higher tiers only, and the bottom 20 percent are premium add-ons or cuts.

## Willingness to pay

- Direct ("how much would you pay?") is simple but biased.
- Laddered price questions (Gabor and Granger): "would you buy at x?" yes or no, varying the price across respondents to build a demand curve.
- Choice studies (conjoint): respondents pick between bundles at different prices, revealing sensitivity per feature; aim for 100 or more respondents.

A practical sequence: the sensitivity meter for the category baseline, conjoint for feature-level value, direct questions for confirmation.

## Usage-value analysis

1. Instrument feature frequency, volume (users, records, calls) and outcomes (revenue generated, time saved).
2. Correlate with retention, expansion and who pays most.
3. Find thresholds: the usage level where customers get it, where they expand and where price should step up.

Example: high-value accounts (over 10,000 a year) average 15 monthly active users, 8 projects and 4 integrations; churned accounts average 3 users, 2 projects and no integrations. Value tracks team adoption and depth, so price per user and gate integrations higher. Correlation suggests the metric; test before committing.

## Competitor benchmarking

1. List direct competitors and alternatives buyers consider.
2. Record published plan names, prices and value metrics.
3. Note what each price includes.
4. Mark where you over- and under-deliver against each.
5. Price relative to positioning; one source suggests premium players sit 20 to 40 percent above market and value players at or below (heuristic).

Do not copy competitor prices, which reflect their costs and positioning. Competitive context is in [../research/competitive-analysis.md](../research/competitive-analysis.md).

## Related

- [pricing-strategy.md](pricing-strategy.md), pricing model, turning research into tiers and prices.
- [pricing-page.md](pricing-page.md), price display, testing the page after the price.
- [research-interviews-surveys.md](research-interviews-surveys.md), survey design, asking pricing questions well.
- [../research/survey-design-and-sample-size.md](../research/survey-design-and-sample-size.md), sample size, respondents per segment.
- [../research/competitive-analysis.md](../research/competitive-analysis.md), competitor pricing, the wider comparison.
