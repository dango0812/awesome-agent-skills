# Meta ads decision system

A kill, keep and scale engine for Meta ads where every threshold derives from one anchor, the target cost per qualified lead, covering the ad-count ceiling, testing and scaling campaigns, destination tests, delivery and quality checks, graduation, fatigue, swaps, creative math, scaling, cadence, lead forms, automated campaigns and benchmarks.

Keywords: meta ads, facebook ads, instagram ads, target cost per qualified lead, ad fatigue, frequency, kill or scale, testing campaign, cbo, lead forms, advantage plus, creative refresh, 메타 광고, 페이스북 광고, 인스타그램 광고, 광고 피로도, 빈도, 테스트 캠페인, 리드 양식, 광고 확장 기준

The creative side of Meta (broad targeting, creative volume, partnership ads, sequencing) is in [ads-meta-creative-era.md](ads-meta-creative-era.md). This file is the operating layer. All thresholds are practitioner starting points for business-to-business accounts; recalibrate on your first 30 days.

## The anchor, target cost per qualified lead

Qualified means it meets your buyer bar, not just a form fill. Set the target one of three ways.

1. From deal math, the best option. Target cost per demo times the qualified-lead-to-demo rate. 2,000 per demo times 0.28 gives 560 (lab-checked).
2. From history. The trailing 30-day cost per qualified lead times 0.8, since about 20 percent improvement usually comes from cleanup alone (killing ads with no qualified leads, graduating winners). With both methods available, use the tighter.
3. New account. Target acquisition cost times qualified-lead-to-customer rate, or a placeholder from your deal size tier, replaced by method 2 after 30 days.

Every rule below is a multiple of this number. Review it monthly. Headless default: if deal data is missing, use method 3, label it a placeholder, and set a review date.

## The ad-count ceiling

Running more ads than the budget can feed starves them all. Ceiling equals daily budget times 14, divided by twice the target, so each ad gets at least twice the target in spend over a 14-day window. At 1,000 a day and a 500 target the ceiling is 14 (lab-checked); run 6 to 10 (winners plus two or three test slots). At the ceiling, kill something before launching a new test.

## Testing and scaling campaigns

Run two budget-optimized campaigns over the same audience. Scaling gets about 80 percent and holds only graduated ads. Testing gets about 20 percent, protected, for new concepts and iterations. In one shared campaign proven ads always starve tests; forcing equal spend at the ad set level keeps paying for ads the platform has already deprioritized. The split protects budget; it is not audience segmentation.

Validate new concepts as static images first and only make video, carousel or creator versions after the static passes, unless the concept is inherently video (testimonial, demo, creator).

Destination tests. When the landing destination is the biggest unknown, run one campaign per persona with one ad set per destination type (product page, listicle or advertorial, quiz, demo page) carrying the same creatives, so any divergence is the destination. A losing funnel can hide winning creative, and personas convert through different funnel shapes. Practitioners report wide spreads between destinations and about 30 percent new reach from the variety (unverified, not a documented platform mechanic). Run it in the testing campaign, judge each ad set against the target, and graduate the winning creative and destination pair.

## Stage 1, delivery check at day 7

The platform pre-screens ads through how it spends.

- Fair share. Minimum expected spend is campaign daily budget divided by active ads, times 7, times 0.5. Below it, kill; zero spend, kill at once. For 1,000 a day across 10 ads that is 350 (lab-checked).
- Ongoing. If an ad has spent at least one target lifetime and averaged under about 10 a day over the last week, kill. The lifetime gate stops you killing ads the campaign has not explored yet.

When iterating a delivery kill, change only hook, visual or format, since nobody got far enough for copy to matter.

## Stage 2, quality evaluation weekly on rolling 14 days

Run in order and stop at the first action.

1. Data gate. Spend under three times the target, wait. At a true cost equal to target, three times the spend should produce about three qualified leads, and zero at that spend has about a 5 percent chance, so judging at three times gives about 95 percent confidence. At two times the false-negative chance is about 13 percent; five times overpays for certainty. Lab check: Poisson probability of zero with mean 3 is about 0.050 and with mean 2 about 0.135.
2. Zero pixel leads at three times the target. Swap and abandon the concept.
3. Quality, which the platform cannot see and needs your customer database. Pixel leads but no qualified ones, swap and keep the format but change the angle. Qualified rate under 40 percent, swap and add buyer-filtering language; at 40 percent the true cost per qualified lead is 2.5 times the cost you see, so two ads identical in the dashboard can differ by 60 percent or more in real cost. 40 to 60 percent, watch one more week. 60 percent or more, proceed.
4. Cost. At or under target, candidate winner. 1 to 1.5 times, normal variance, monitor. Over 1.5 times, swap.

Graduate to scaling only when all hold: at least five qualified leads, a qualified rate of 60 percent or more, cost at or under target, at least 14 days running and at least one qualified lead in the last week.

## Fatigue

| Campaign type | Safe frequency | Warning | Critical |
|---|---|---|---|
| Cold prospecting | 1.0 to 2.5 | 2.5 to 4.0 | Over 4.0 |
| Retargeting | 2.0 to 4.0 | 4.0 to 6.0 | Over 6.0 |
| Named accounts, small audiences | 2.0 to 5.0 | 5.0 to 8.0 | Over 8.0 |

Other signals by urgency: click rate down 20 percent or more over a week, cost per thousand up 30 percent or more over two weeks (moves before click rate), relevance rankings below average, acquisition cost rising with stable targeting.

Scaling ads carry most spend, so use a stricter bar. Warning at frequency 3.0 to 3.5 or cost up 20 percent, start two iterations now since they take about 14 days. Swap above 3.5, at cost up 40 percent, or above 1.5 times target for two weeks.

Lifespans in business accounts: statics 14 to 28 days, short video and carousels 21 to 35, creator and testimonial 28 to 42. Small audiences build frequency fast, so plan refreshes every 14 to 21 days. Retire rather than iterate when click rate falls 30 percent from peak or frequency crosses the critical band; the concept is spent. Never edit creative inside a performing ad, which resets learning; launch new ads beside it or a new ad set with the same targeting. Pausing does not reset; editing does.

## Swap rules

Never pause without a replacement. Keep two or three iterations staged, live within seven days, at once for critical fatigue. With nothing staged, move budget to proven ads rather than leave a zombie running. What to change depends on cause: delivery kill, hook and visual; quality kill, angle and buyer language; cost kill, offer and audience; fatigue, a fresh execution of the same concept.

## Creative production math

- Tests per month is about monthly budget times 0.2 divided by three times the target; delivery kills free budget early, so real throughput runs about 1.5 to 2 times that.
- Win rates reported are about 25 percent for iterations on winners, 10 percent for new concepts, about 1 in 6 blended, so plan about six tests per winner wanted.
- Minimum proven ads is about monthly budget divided by 5,000, since each proven business ad absorbs roughly 5,000 a month before fatiguing. You cannot scale budget ahead of creative supply.
- When refreshing a winner, change in order of impact: hook, visual treatment, format, body copy and call to action.

## Scaling

Scale only when proven ads meet the next level's minimum, account frequency is under 3.0, cost has been at or under target for two weeks, and three or more replacements are staged. Raise 20 percent every five days, never 30 percent or more at once. If cost exceeds 1.5 times target after a step, cut 20 to 30 percent at once, stabilize two weeks, then resume at 10 percent a week. When account-wide frequency passes 3.5, widen lookalikes from 1 to 2 or 3 percent, add seed audiences (largely partnership ads), test broad, activate cross-channel audiences ([ads-abm.md](ads-abm.md)) and reopen remarketing.

## Weekly cadence

Monday decides (rolling 14-day data, stage 2 on tests, fatigue check on scaling ads). Wednesday launches into freed slots and runs stage 1 on day-7 ads. Friday applies scale steps or rollbacks. Monthly, audit the creative library and review the target.

## Lead forms and forgetful leads

The biggest business lead-quality problem on Meta is auto-filled forms producing people who do not remember converting. Deliberate friction creates awareness and quality.

- Use the higher-intent form type with a review step.
- Require a work email, which cannot auto-fill from the profile; the single biggest quality lever.
- Add one to three multiple-choice qualifying questions, easiest first (four or more spikes abandonment).
- Use the confirmation message to set expectations for what happens next.

Use the landing page if it converts at 5 percent or more, a form if the page is under about 2 percent; demos and trials go to a page, content and webinars to a form.

## Moving to the automated campaign type

Manual is where you learn; automation is where you earn. Move only with a proven offer, a validated audience and about 50 conversions a week on the optimization event, the bar for leaving learning. Daily budget needed is about target acquisition cost times 50 divided by 7 (at a 70 target, 500 a day). If you cannot reach 50 a week, optimize an earlier, more frequent event and retarget converters. Automated campaigns cannot be locked to a named list, so they conflict with strict account targeting. Read the platform's campaign score directionally (70 or more healthy, under 50 fighting the algorithm) and never trade lead quality for it.

## Benchmarks and seasonality

Practitioner-reported business software ranges: click rate 1.0 to 1.5 percent (flag under 0.8), cost per thousand 10 to 20 dollars (flag over 25), form cost per lead 20 to 50 (flag over 75), landing page conversion 8 to 12 percent. First-quarter costs per thousand are the year's lowest, so scale then; the fourth quarter runs 60 to 80 percent higher, so consider trimming business spend and banking budget for January.

## Related

- [ads-meta-creative-era.md](ads-meta-creative-era.md), creative refresh, creative as targeting and partnership ads.
- [ads-b2b-playbook.md](ads-b2b-playbook.md), kill or scale, cross-platform kill rules and lead quality.
- [adcreative-video-ads.md](adcreative-video-ads.md), meta ads, creative formats on the platform.
- [ads-abm.md](ads-abm.md), frequency, small named-account audiences.
- [measure-sample-size.md](measure-sample-size.md), testing campaign, why the data gate sits where it does.
