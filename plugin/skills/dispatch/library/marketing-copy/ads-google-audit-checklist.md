# Google ads audit checklist for shops

An itemized audit of a live search and shopping account with its product feed, 34 checks across tracking, targeting, structure, feed quality, shopping, bidding, search, automated campaigns, landing pages and video and discovery campaigns, plus deep dives on conversion signals and wasted spend.

Keywords: google ads audit, shopping ads, merchant center, product feed, performance max, demand gen, conversion signal audit, wasted spend, negative keywords, brand campaign, feed titles, ecommerce ppc, 구글 광고 감사, 쇼핑 광고, 머천트 센터, 상품 피드, 전환 신호 점검, 낭비 지출, 이커머스 광고

Read [ads-audit.md](ads-audit.md) first; it governs scoring. Every item resolves to pass, fail, unknown or not applicable. Unknown lowers coverage, never health. Do not grade what you could not see, do not invent negatives, and draft every change. For each item record the result, the evidence or the missing source, and on a fail a draft fix.

## Tracking

1. Conversion tracking. One source of truth for purchases. Two systems counting the same order (an analytics import plus the native tag, or a duplicate tag) inflate conversions and train bidding on phantom volume. Fail on double counting or missing purchase value; pass on a verified test conversion with correct value and currency ([tracking-discrepancies-and-audit.md](tracking-discrepancies-and-audit.md)).

## Targeting

2. Customer list. A hashed customer email list uploaded and actually used, as a signal or lookalike source for prospecting and as an exclusion where right. Uploaded but unused is a fail.
3. Negative lists on search and shopping. Review shared and campaign negatives for irrelevant, out-of-market or unprofitable queries. No search terms report means unknown, not fail. Never name candidates from imagination.

## Structure

4. Brand split. Brand traffic in its own campaign. Brand terms buried in catch-all campaigns inflate blended return and hide non-brand waste.

## Product feed and merchant account

5. Shipping. Configured speeds and costs match real fulfillment; understated speed loses auctions, overstated risks disapproval; free shipping thresholds are reflected.
6. Promotions. Live sales and evergreen offers set up as feed promotions so they show as promotion links. Missing ones leave clicks on the table.
7. Titles. The first roughly 70 characters do the ranking and clicking, so put the highest-intent keyword and then the key feature before truncation. Brand-first titles waste space unless the brand is the query.
8. Images. They stand out in the shopping carousel, clean and on white where required yet distinct from competitors.
9. Store diagnostics. Disapprovals, missing or invalid attributes (product codes, availability, price mismatches) and feed warnings. Disapproved products are a silent revenue leak.
10. Product ratings. Ratings sync from the review source and show as stars. Configured but not showing is a fail worth chasing.
11. Impressions on eligible products. The whole catalog is served, not just a few hero products. Eligible products with zero impressions are untested inventory.

## Shopping

12. Segmentation. Each segment has enough conversions (about 30 to 50 or more a month) for bidding to learn. Over-segmentation starves every bucket.
13. Budget across products. Spend flows to products with positive return; losers eating budget while winners are capped is a reallocation fail. Draft the shift and do not restructure a learning campaign as a reflex.

## Bidding and budget

14. Brand bidding. Brand clicks are cheap and near certain; loose value or conversion maximizing can overpay for what you would win anyway. Prefer manual or portfolio control or a tight target.
15. Targets. Each return or cost target fits its campaign type (brand or not, hero or long tail). One blanket target across different economics fails.
16. Non-brand leakage into brand. Generic queries in the brand campaign's terms prop up brand return with prospecting spend; move them.
17. Non-brand strategy. Match strategy to volume; value bidding needs conversion data, and thin campaigns may need manual or cost targets first or they never leave learning.

## Search

18. Expansion terms. Converting queries not yet targeted become keywords and feed product titles and content. Pull the report once for items 3 and 18.
19. Ad copy. Click rate against impressions, ad strength, and refresh of underperformers. Weak copy raises costs through quality score first.
20. Brand match types. Brand protection keywords run exact or phrase only.
21. Brand copy. Consistent formatting, selling points first, and copy that tracks the promotional calendar.
22. Quality score. A diagnostic of its three components, not a number to game ([ads-google-search.md](ads-google-search.md)).

## Automated all-channel campaigns

23. Signals. Asset groups carry search themes and the customer list rather than empty signal fields.
24. Shopping share. A meaningful share of spend lands on shopping placements rather than low-intent display and video.

## Landing pages

25. Comparison funnel. A listicle-style review page on an independent domain positioning the brand first, a proven cold-traffic funnel.
26. Head-to-head pages capturing comparison demand; absence is an opportunity, not a defect ([competitors-comparison-pages.md](competitors-comparison-pages.md)).
27. Advertorials. Cold traffic meets story-led editorial pages, not only a raw product page.
28. Message match. The ad's offer, price and hero product appear clearly above the fold; mismatch wastes the click regardless of bid ([cro-page.md](cro-page.md)).

## Video and discovery campaigns

29. Results by format. Segment by network (short video, in-stream, in-feed and discovery, email inbox, display) to find the winner and the drain.
30. Quiz funnel for cold traffic. Absence is a prospecting gap to flag.
31. Demographics. Performance by age, gender, parental status and income band to catch misserving and inform exclusions.
32. Top-of-funnel. Something reaches cold audiences with a conversion goal; accounts that are all bottom funnel cap out at existing demand.

## Dated platform change checks

The source checked these on 6 December 2026; they are not verified here, so recheck the official notices before acting and record the account's real settings.

33. Landing page image extraction. Reported as defaulting on for newly created all-channel campaigns from 4 December 2026, across the interface, desktop editor and programming interface, even with account-level dynamic images off; existing campaigns keep their settings. Audit new-campaign templates, real settings, image rights on landing pages and outdated offers, and record the owner's intended choice; enabled automation is not automatically a failure. Opt out per campaign under asset optimization settings, and when using the programming interface remember that updating the automation settings list replaces the whole list, so preserve the other entries. Do not infer an opt-out from the account toggle.
34. Italy shopping disruption. Reported as a temporary removal of merchant, comparison shopping and local inventory ads on search, image search and visual search in Italy from the morning of 16 December 2026, Italy time. Find Italy-targeted feeds, exposure, budgets and forecasts, and draft any response for approval. Free listings and other markets are reported unaffected. Keep feeds maintained, do not delete Italy products or stop shopping globally, and recheck availability rather than promise a reopening date.

## Deep dive, conversion signals (item 1)

Item 1 asks whether conversions are counted correctly; this asks whether bidding learns from the right actions. Automated bidding optimizes toward whatever sits in the main conversions column, so a cheap action there trains the account to buy more of it. List every active action with category, count setting (one or every), value (static or dynamic), primary or secondary status and recent volume, then check:

1. Low-intent actions feeding bidding (newsletter signups, page views, scroll depth, add to cart on a lead account, form fills sales would not call leads).
2. Double counting (the same event tracked twice, or a lead action counting every submission when one person can submit twice).
3. Value mismatches (a static value where real value varies, or values ignoring margin or close rate).
4. Primary versus secondary. Only actions tracking revenue or qualified pipeline should be primary; keep the rest as secondary for reporting.
5. Lead quality. Join a sample of recent conversions to database outcomes; an action whose leads rarely become opportunities should not teach bidding.

End with the single change most likely to improve quality and what to verify first. Changing primary actions resets learning on every campaign using them, so draft it and time it outside peak periods.

## Deep dive, wasted spend and negatives (item 3)

With the search terms report (and placement report for display, all-channel or discovery campaigns) for the last 30 to 60 days:

1. Flag terms and placements with spend above target cost per acquisition and zero conversions, after the break-even conversion rate check in [ads-reading-data.md](ads-reading-data.md).
2. Group them by reason (irrelevant intent, wrong geography, junk placements, unwanted competitor terms, job seekers).
3. Split into safe to add now (clearly irrelevant) and check before excluding (brand-adjacent terms, upper-funnel research, anything that may assist later conversions), which need a person's call.
4. Total what each list would have saved last period; that number gets the list reviewed.

Negatives stay a draft. Run the overblocking review on every candidate and mind match mechanics (a negative broad needs all its words).

## Rolling it up

Score only verified items. Present health and coverage as two separate numbers. Under 60 percent coverage, report findings and unknowns without a health score. List every unknown with the exact evidence needed (usually the search terms report, merchant account access, conversion action settings, or campaign-level reports). Deliver fails as drafts of current state, change, expected effect and rollback, applied only with approval.

## Related

- [ads-audit.md](ads-audit.md), google ads audit, the scoring rules.
- [ads-reading-data.md](ads-reading-data.md), wasted spend, break-even math and sample limits.
- [ads-google-search.md](ads-google-search.md), performance max, guardrails for automated campaigns.
- [tracking-discrepancies-and-audit.md](tracking-discrepancies-and-audit.md), conversion signal audit, tracking deep dive.
- [cro-page.md](cro-page.md), ecommerce ppc, the post-click page.
