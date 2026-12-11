# Marketing attribution and incrementality

Work out which marketing really drives conversions and revenue: what attribution can and cannot say, picking a model, MTA against MMM against incrementality tests, reading a holdout, self-reported attribution, reconciling platform numbers that disagree, the blind spots, and the defaults for B2B and ecommerce.

Keywords: marketing attribution, incrementality, holdout test, geo lift, media mix modeling, mmm, multi-touch attribution, self-reported attribution, dark social, platform over-reporting, incremental cpa, how did you hear about us, 마케팅 기여도, 증분 효과, 홀드아웃 테스트, 미디어 믹스 모델링, 자기 보고 기여, 다크 소셜, 채널 성과 검증

The model math (first touch, last touch, linear, time decay, position based, data-driven) with code is in [../data-analysis/attribution-models.md](../data-analysis/attribution-models.md). Building attribution yourself on a site you control is in [measure-first-party-tracking.md](measure-first-party-tracking.md). Event tracking and UTMs come first ([measure-analytics-plan.md](measure-analytics-plan.md)); pixels and server-side conversions are in [tracking-conversion-setup.md](tracking-conversion-setup.md).

## Two jobs, know which one

1. Interpretation: choosing a model, picking a measurement approach and reconciling the numbers tools report. Anyone can do this, with no engineering.
2. Owning attribution: instrumenting and stitching it yourself when you control the site or app, including conversions that finish on a domain you do not own (a booking tool, a hosted checkout). See [measure-first-party-tracking.md](measure-first-party-tracking.md).

Most questions start with the first. Read the product context first: business type, sales cycle length and the main conversion drive almost every choice below.

## What attribution can and cannot tell you

- It is directional, not the truth. It is a model of cause built from incomplete data: cookies expire, sessions break, offline touches vanish, people research on one device and buy on another.
- Every model is an opinion. First touch says the first ad earned it all; last touch says the closing click did. Both are wrong in opposite directions. Say out loud whose story a model believes.
- The gap is normal. The sum of conversions each channel reports almost always exceeds the real count, because each platform claims the same sale under its own window and view-through rules. Count real conversions once against one source of truth and explain credit separately. The two will not tie out, and a modeled split never replaces the conversion ledger.

When someone wants one true number, reframe: you can give a defensible, consistent number and a read on which channels are trending up; a single objective truth does not exist, and here is what to decide with anyway.

## Choosing a model

| Model | Credit rule | Fits | How it misleads |
|---|---|---|---|
| First touch | All to the first known touch | Valuing demand creation, short cycles | Ignores what closed the deal |
| Last touch | All to the last touch | Direct response, quick ecommerce | Over-credits branded search, direct and retargeting |
| Last non-direct | Last touch, skipping direct | A cheap fix for direct pollution | Still single touch; moves the blind spot |
| Linear | Equal to every touch | Long journeys where every step matters | A throwaway visit counts like a demo |
| Time decay | More to recent touches | Longer cycles where recency matters | Shortchanges the top of the funnel |
| Position based | 40% first, 40% last, 20% spread over the middle | B2B with clear created and closed moments | The split is arbitrary |
| Data-driven | Modeled marginal contribution | High-volume accounts | A black box that needs volume and cannot see offline touches |

Rules of thumb:

- Google Ads and GA4 dropped first click, linear, time decay and position based as selectable reporting models in 2023; they offer data-driven and last click. Teach the full table as concepts, and compute the others on your own event paths, CRM or warehouse.
- Data-driven attribution needs volume. Google once required about 3,000 ad interactions and 300 conversions in 30 days; the hard minimum is gone and data-driven is the default, but with thin data it drifts toward last click. Check Google's current guidance before quoting a threshold (unverified here). When data is thin, accept last click on Google, and elsewhere show position based or first and last touch side by side.
- For a long sales cycle never report one model alone. Put first touch and last touch next to each other; the gap between them is the insight.
- Being consistent matters more than the model, plus one check from outside the model (self-reported answers, below).

## The three measurement approaches

Models split credit inside your tracked data. These approaches get closer to cause, each more rigorous and more costly.

| | MTA (multi-touch attribution) | MMM (media mix modeling) | Incrementality (experiments) |
|---|---|---|---|
| Approach | Stitch each person's touches and apply a model | Regress outcomes on spend and other factors over time | Withhold exposure from a group and compare |
| Answers | Which touches appear on converting journeys | Each channel's total contribution, offline and brand included | Did this channel cause lift you would not have had anyway |
| Detail | Per person, per touch | Per channel, per week | One channel or tactic per test |
| Needs | Clean cross-device person-level tracking | Two to three years of weekly data with real swings in spend | The ability to withhold and enough volume |
| Speed | Near real time | Weeks to quarters | One test cycle |
| Offline and brand | No | Yes | Yes, if exposure can be split |
| Survives privacy limits | Weak | Strong (aggregate) | Strong (aggregate) |
| Cost | Low to medium | High | Medium to high |

MTA is weakening structurally: browser cookie limits, app tracking consent on iOS, consent banners, ad blockers and ordinary cross-device behavior all cut person-level data. Click paths add a second bias: an impression with no click never enters the path, so MTA over-weights channels that capture demand (search, email, direct) and under-weights those that create it (social, video, display). It does not announce the gap. Treat MTA as incomplete and biased, not a safe lower bound (its retargeting and branded numbers are often too high), and never the only basis for a big reallocation.

MMM works on aggregate spend and outcomes, so privacy changes do not touch it, and it alone sees TV, podcasts, outdoor, PR and organic, plus saturation curves (where the next dollar stops paying). It needs real budget variation (if Meta spend never moves, the model cannot learn Meta's effect), it is correlational and slow, and bad controls give bad coefficients. Open-source options exist from the large ad platforms. Validate its coefficients with incrementality tests.

Incrementality is the only approach that measures cause directly. Designs:

- Geo holdout: run the channel in some regions and hold it out of comparable ones. The workhorse for channels you cannot split per person.
- PSA test: the control group sees a public-service ad in your slot, so both groups are equally targeted. Isolates the ad from audience quality.
- Ghost ads: the platform runs the auction but withholds your ad from the control group and logs where it would have served. Cheaper than PSA tests, and the usual default where supported.
- Holdout audience: withhold a random share from a retargeting or email program; the difference is its true lift.
- On and off (pulse) test: switch a channel off for a window. A plain before and after is confounded by season, demand and other campaigns; use randomized regions or time blocks where you can, and allow for carryover and spillover.
- Analyze by assigned group (intent to treat), whether or not each person actually saw an ad; that keeps the randomized comparison honest.

### Reading a test

1. Lift is the exposed rate minus the control rate. Exposed regions at 4.2% and control at 3.6% means about 0.6 points of lift (about 17% relative); the rest of the 4.2% would have converted anyway. That is why last-click return is almost always overstated: it counts the whole 4.2%.
2. Check the interval. "5% lift, interval minus 2% to plus 12%" includes zero and losses; you cannot claim a win. Compare the interval with the smallest lift that would change the decision.
3. Look for contamination: control users reached anyway (cross-device, spillover between regions) shrink the gap. "No lift" can be a leaky test, not a dead channel.
4. Turn it into a decision with incremental CPA, spend divided by incremental conversions. Example: 30,000 spend on 50,000 exposed people at 4.2% gives 2,100 conversions, a reported CPA of about 14.29. The control rate says 1,800 would have happened anyway, so 300 are incremental and the incremental CPA is 100. The budget should follow the 100.

Spend tests on the expensive questions: does retargeting do anything, is paid branded search buying clicks you would get free, which of the two biggest channels drives growth.

### Choosing by size

- Small budget, short cycle: good UTMs, last non-direct and a self-reported question beat a fancy model, plus the odd on and off test.
- Mid budget, several channels: MTA for weekly work plus incrementality tests on the biggest line items.
- Large budget with offline and brand spend: MMM for the portfolio, allocating on marginal return and saturation curves rather than average platform return, with incrementality to check MMM.
- Incrementality is the tiebreaker whenever two channels claim the same conversions. Match the rigor to the size of the decision.

## Self-reported attribution

A "How did you hear about us?" question after conversion catches what tracking cannot: podcasts, word of mouth, communities, a founder's post, a friend.

- It beats tracking for long cycles, word-of-mouth and community-led brands, and heavy dark social. A big direct share is a hole shaped like this question.
- Ask at conversion (signup, first purchase, demo request), when recall is best.
- Open text ("How did you first hear about us?") lets a buyer name a person, a podcast or a community. A short pick list is easier to count but steers answers; keep free text and an "other" option if you use one.
- Treat it as one input to compare, not the verdict. People credit the memorable touch, not the first. 22% naming YouTube is evidence of awareness, not proof YouTube earned 22% of conversions; discount it and pair it with incrementality or platform gaps before writing an allocation rule.
- Store it as a field on the person in the CRM or analytics tool, with the original text.

### B2B demo forms

- One open-text field, "How did you first hear about us?", not a dropdown of your channel names.
- Optional or required is a trade: optional adds less friction but missing answers may bias the sample; required gives coverage but more abandonment and filler ("Google", "N/A"). Start optional when form completion is fragile. If you test required, compare completed demos and qualified pipeline per visitor, answer quality and missing answers; a higher answer rate alone does not justify lost requests.
- Save the original text, date and contact and account link; keep any normalized channel in a separate field with an explicit unknown value. Keep tracked first and last touch, UTMs and the self-reported answer separate; never overwrite one with another.
- On the first call the rep asks "What changed that made you look for a solution now?" That is the buying trigger, which can differ from discovery. One neutral clarifying question at most ("Which podcast?"); never suggest a channel. Log it in a separate dated "why now" field. Do not copy one person's answer onto every contact in the buying group.
- Compare with tracked sources on one dated, deduplicated cohort; show answer coverage and the unknown bucket, then follow it into qualified pipeline and revenue ([revops-lifecycle-and-scoring.md](revops-lifecycle-and-scoring.md)). Never compare a share of pipeline value with a share of respondents as if they had the same denominator. Example to investigate, not a benchmark: a dashboard puts 82% of pipeline under direct or organic, yet none of 120 answers names organic search. Look at coverage, branded against non-branded search and the channels people name; search may have closed visits that started elsewhere.

## Reconciling sources that disagree

"Google says 50, Meta 40, GA 60, the CRM 35. Who is right?" Nobody. Each is biased in a known way:

| Source | Biased toward | Because |
|---|---|---|
| Ad platforms | Itself | Counts clicks and views in its own window; every platform claims the same sale |
| Web analytics | Last non-direct click | Loses cross-device and blocked users, dumps the unknown into direct |
| CRM | Whatever the rep typed or the form captured | Manual entry, overwritten lead source, offline deals with no digital trail |
| Self-reported | The memorable touch | Recall bias; misses dull but real touches such as retargeting |

How to triangulate:

1. Pick one source of truth for the count, usually the CRM or backend where the money is real. Other sources explain where conversions came from; they do not change how many there were.
2. Never add platforms together. Google and Meta both claiming a sale is one sale with two claimants.
3. Read direction, not exact match. If every source says paid search is up and organic down this quarter, trust the trend.
4. Use self-reported answers as the tiebreaker, and incrementality when the stakes justify a test. Do not turn a platform gap into a multiplier ("Meta claims twice what GA shows, so double Meta"); look at windows and view-through, then ground any change in a test.
5. Budget for the gap and say it plainly: platforms claim N, we can verify M, the difference is over-claiming, view-through and untracked touches, and here is our best split.
6. Once you have a holdout result or a trusted survey range for a channel, write it down as a bounded rule rather than trusting raw MTA. The simple form shifts a limited share of conversions from direct or branded search to the under-credited channel, only for the dated window the evidence covers, in the reporting layer; keep the raw table untouched. A harder form adds evidence-backed touches to journeys before scoring (needs engineering). Start with one channel, a conservative slice of the measured lift, and expand only once people trust it.

The output is an honest split with confidence levels, not a false match to the decimal.

## The blind spots

- Direct: bookmarks and typed URLs, but also stripped referrers, app-to-web jumps, dark social and anything tracking dropped. Look at what is inside before calling it a defect.
- Branded search: people who discovered you elsewhere and searched your name. Last touch credits the search; the driver was whatever made them search. Split branded from non-branded or you will cut the top of the funnel.
- Dark social: DMs, team chat, podcasts, newsletters and screenshots carry no referrer. Only the self-reported question sees them.
- AI assistants: they shape choices, then send buyers through branded search or direct, so the touch is invisible ([../seo/ai-referral-attribution.md](../seo/ai-referral-attribution.md)).

When direct and branded search dominate, the usual explanation is a working top of funnel hidden by attribution. Confirm before concluding: rule out existing customers, lost referrers and offline discovery, then check self-reported answers or run a test, and say which way the evidence points.

## Defaults by business type

B2B SaaS, long and sales-assisted:

1. The CRM is the source of truth (closed-won, ARR); pipeline and revenue reporting lives in revops.
2. Show first touch and position based together; leading with last touch defunds the top of the funnel.
3. Self-reported answers on the demo or signup form, and again on calls, are the strongest signal. Weight them heavily.
4. Attribute to stages, not the form fill: qualified pipeline and closed revenue by first-touch channel. A channel that fills forms but never closes is a trap.
5. Low volume makes data-driven models and geo tests weak; use on and off tests for big programs.
6. Roll touches up to the account; one company is several people with mixed work and personal emails. Match on email domain but exclude free mail domains, and use enrichment or the CRM link for personal addresses.
7. Name the trap: branded search and direct look like the best channels because that is where researched buyers convert. They are where demand created elsewhere cashes out.

Ecommerce and DTC, short and self-serve:

1. The store or payment backend is the source of truth. Deduplicate platform claims against it; never add them up. Meta claiming 100 and Google 80 with 120 real orders is 120 orders with overlapping claims.
2. Distrust platform return by default; since iOS app tracking consent, platforms model conversions, count view-through and use generous windows. Fine for the algorithm, not for cross-channel budget.
3. Last touch is defensible for quick, low-price buys and grows dangerous as consideration lengthens.
4. Bring in MMM once blended spend is material across paid social, search and offline. The source puts the line near six figures a month (a rule of thumb, unverified); below it, UTMs and a survey do more.
5. Run incrementality tests on the channels platform reports flatter most: retargeting, branded search and paid social prospecting.
6. A one-question post-purchase survey on the confirmation page routinely shows podcasts, organic short video and word of mouth driving far more than pixels credit.

Blended product-led with sales: run the ecommerce approach on the self-serve funnel and the B2B approach on the sales-assisted one, link identities so a self-serve signup who later expands keeps one journey, and report the two separately. One number mixing a 50 signup and a 50,000 deal hides both.

## Deliverable: the attribution readout

```markdown
# Attribution readout, [date]
## The question
[The decision this informs, e.g. where next quarter's budget goes]
## Source of truth
[Which system defines the count, and why]
## What each source says
| Channel | Platform reported | Web analytics | CRM | Self-reported | Our read |
[Deduplicated against the source of truth, never summed]
## Model comparison (long cycles)
[First touch against last touch; the gap is the insight]
## Confidence and gaps
[The attribution gap, blind spots, what we cannot see]
## Recommendation
[Allocation with confidence levels; the tiebreaker test worth running]
```

## Related

- [../data-analysis/attribution-models.md](../data-analysis/attribution-models.md), model math and code.
- [measure-first-party-tracking.md](measure-first-party-tracking.md), identity stitching, CRM source fields.
- [measure-analytics-plan.md](measure-analytics-plan.md), tracking plan, UTMs.
- [tracking-discrepancies-and-audit.md](tracking-discrepancies-and-audit.md), platform against analytics counts.
- [measure-ab-testing.md](measure-ab-testing.md), on-site experiments.
- [../data-analysis/hypothesis-tests-and-power.md](../data-analysis/hypothesis-tests-and-power.md), intervals and power for holdouts.
- [../data-analysis/campaign-performance-report.md](../data-analysis/campaign-performance-report.md), channel reporting.
- [revops-lifecycle-and-scoring.md](revops-lifecycle-and-scoring.md), pipeline stages that attribution feeds.
