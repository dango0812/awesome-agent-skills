# Google search ads

Run search ads intent first, covering the intent ladder, brand bidding and its pause test, account structure, match types and the AI matching gate, negatives, the weekly search terms ritual, bidding by volume, offline conversions, quality score, automated campaign guardrails and a weekly scorecard.

Keywords: google ads, search ads, ppc, sem, match types, negative keywords, search terms report, brand bidding, smart bidding, target cpa, quality score, performance max, impression share, 구글 광고, 검색 광고, 키워드 광고, 일치 유형, 제외 키워드, 검색어 보고서, 품질 평가 점수

Copy rules for responsive search ads are in [ads-copy-templates.md](ads-copy-templates.md). Benchmarks are practitioner-reported for business software; anchor to your own first 30 days.

## The intent ladder

Spend opens rung by rung, each only after the one below proves it turns into pipeline.

1. Brand. People who want you (your name, your name plus pricing or login). Cheapest clicks, highest conversion, always on.
2. High-intent non-brand. Ready to buy ("cold email software", "best customer database for agencies"). The profit center where most budget lives.
3. Competitor. Evaluating alternatives ("x alternative", "x vs y"). Higher cost, lower conversion; run selectively with dedicated comparison pages ([competitors-comparison-pages.md](competitors-comparison-pages.md)).
4. Problem aware. Has the problem, not shopping ("how to scale outbound"). Longer payback; only after rungs 1 and 2 work.
5. Demand generation and awareness. Broad, display, video. Last, with spare budget.

Do not skip rungs. Broad spend before high-intent proof is how accounts burn budgets with nothing in the customer database.

Brand bidding. Bid on your name by default, or competitors will and you pay in lost deals. The exception is when you are the only bidder and organic owns the whole results page; then test pausing brand and watch total brand conversions, paid plus organic. If the total holds, you were cannibalizing yourself; if it drops, switch back on. Cap the brand budget.

Capture before you create. Search harvests existing demand and cannot create it. If your category has almost no search volume, say so and move budget upstream to social and video.

## Account structure

Give each of these its own budget: brand (never shared), non-brand high intent (one campaign with ad groups themed by solution), competitor (its economics differ), and remarketing (separate from search). In a shared budget the cheapest, best-converting campaign, always brand, starves the ones you need data from.

- Themed ad groups rather than one keyword per group. Five to fifteen closely related keywords sharing one intent and answered by one promise; split when two keywords need different pages. Two or three responsive ads per group.
- Consolidate any campaign that cannot reach about 15 to 30 conversions a month, since it cannot feed automated bidding.
- On every new search campaign switch off search partners and the display network until proven, set location to presence (people physically in the area, not merely interested in it), and remember language targeting follows the user's interface language, not the query.
- Do not compete with yourself. The same keyword and match type in several groups splits data and bids against itself; use negatives so each query has one home.

## Keywords and match types

Source keywords from how buyers describe the problem (sales calls, your search terms report, competitor ads), not how you describe the product. Fifty monthly searches with clear intent beat 5,000 with mixed intent. Tag every keyword by rung.

1. Start high-intent terms on phrase and exact (exact still matches close variants; phrase is the business workhorse), with manual bids or maximize conversions while volume is low.
2. Mine search terms weekly.
3. Add broad only when the campaign has 30 or more conversions a month, automated bidding is live, and a tight negative list exists. Broad without all three is a donation.

The newer AI matching option for search uses the same gate. It matches beyond your keyword list, can rewrite ad text to fit the query, and can send clicks to other pages on your site. It suits longer, specific questions, but can land a buyer on a careers page or blog. If you test it, exclude pages that should not receive ads, review the chosen queries and pages weekly, and compare with a campaign that does not use it.

## Negative keywords

Starter lists at build time.

- Junk: free, cheap, jobs, salary, hiring, career, intern, student, course, tutorial, training, certification, pdf, template, reddit, wiki, and login outside brand campaigns.
- Research intent: "what is", "how to", "examples", "meaning", "definition".
- Category collisions, terms shared with an unrelated category (a sales engagement product negatives "employee engagement").
- Your brand as a negative in non-brand campaigns, so brand traffic lands in the brand campaign.

Mechanics trap. A negative broad term needs all its words present in any order, so negative broad "free trial" does not block "free" alone. Negative phrase blocks the words in order; negative exact blocks only that query. Most accidental over- and under-blocking traces here. Do not over-negative; cut the clearly wrong, and give ambiguous terms more data.

## The weekly search terms ritual

Per campaign, three passes.

1. Waste. Terms with three or more clicks and no conversions; negative the irrelevant ones, after checking break-even conversion rate ([ads-reading-data.md](ads-reading-data.md)).
2. Winners. Converting terms that are not yet keywords; add them as exact or phrase in the right group.
3. Drift. Looser matches pulling adjacent but wrong meanings; tighten the match or negative the drift.

## Bidding by volume

| Conversions per month per campaign | Strategy |
|---|---|
| 0 to 15 | Manual bids or maximize conversions with no target |
| 15 to 30 | Maximize conversions |
| 30 or more, stable | Target cost per acquisition at or slightly above the trailing 30-day actual |
| Real revenue values flowing back | Target return on ad spend |

Automated bidding needs about 30 conversions in 30 days to learn. An aggressively low target chokes delivery. Move targets in 10 to 15 percent steps and wait one to two weeks; each change restarts learning. A campaign can spend up to twice its daily budget in a day, balanced over the month, so a single-day overspend is normal. A budget-capped campaign that converts often gets cheaper per acquisition when you raise its budget.

## Offline conversions

The highest-impact move in a business account is importing customer database outcomes (sales qualified, opportunity, won) back to the platform through the click ID import or a native integration, with real deal values. Until then automated bidding optimizes to form fills and buys junk ([ads-b2b-playbook.md](ads-b2b-playbook.md)). Business clicks close over 60 to 180 days, so platform counts alone never tell the truth. Reconcile monthly; the database wins. Setup is in [tracking-server-side.md](tracking-server-side.md).

## Quality score and landing pages

Quality score, 1 to 10 per keyword, combines expected click rate, ad relevance and landing page experience. Low scores mean paying more for the same position, so fix the weak component before raising bids. Page rules that move it are message match (the headline echoes the ad and the query, not a generic homepage), one job and one call to action per page, speed, and proof above the fold. Form length is an intent gate: short forms buy volume at lower quality, longer qualifying forms buy fewer, better leads. Match it to what you feed back as the conversion ([cro-forms.md](cro-forms.md)).

## Automated all-channel campaigns

Rank of value: brand search, high-intent non-brand search, remarketing, then the automated all-channel campaign type, then broad demand generation. It earns budget only after the cheaper, clearer wins are maxed. Never run it first, on weak tracking or on tiny budgets.

Guardrails: account-level brand exclusions (or it cannibalizes brand search and takes the credit), audience signals from first-party data, negatives from day one, offline conversions imported before scaling, and a check of lead quality by campaign in the customer database (if its leads reach pipeline at half the rate of search leads, it only looks cheap). The platform generates a poor video if you do not supply one.

Check overlap with search routinely. A tool vendor's February 2025 study of 503 accounts it manages found 91 percent had exact keyword overlap between search and this campaign type, touching 56 percent of 5,768 search campaigns. That measures how common overlap is, not its cost. To size it, compare the campaign's search term insights with your keywords and look for brand and high-intent terms that search would win more cheaply.

## Benchmarks and weekly scorecard

Wide on purpose. Brand: click rate 8 to 20 percent, conversion 15 to 40. Non-brand high intent: click rate 2 to 6 percent, conversion 3 to 10, cost per click 8 to 40 dollars or more, cost per lead 80 to 400 or more. Competitor terms cost more and convert less than non-brand.

Weekly scorecard of exactly eight numbers: spend, leads, cost per lead, lead to sales-qualified rate from the database, sales-qualified leads, cost per sales-qualified lead, search impression share, and top wasted terms. Impression share lost to budget versus lost to rank tells you whether money or ad rank caps you, which are different fixes.

Headless default: for a new account, build brand plus one high-intent non-brand campaign with separate budgets, phrase and exact only, the starter negative lists, and maximize conversions; mark competitor and broad as later rungs.

## Related

- [ads-strategy.md](ads-strategy.md), ppc, how search fits the paid plan.
- [ads-copy-templates.md](ads-copy-templates.md), search ads, responsive ad copy rules.
- [ads-reading-data.md](ads-reading-data.md), search terms report, reading the data honestly.
- [ads-google-audit-checklist.md](ads-google-audit-checklist.md), performance max, itemized account audit.
- [competitors-comparison-pages.md](competitors-comparison-pages.md), brand bidding, pages for competitor terms.
