# LinkedIn analytics without fooling yourself

Read your own LinkedIn export honestly, with robust summaries, a four-gate test for patterns you think you see, sizing for a real posting experiment, three tiers of metrics with the outcome tier kept by hand, and a quarterly review.

Keywords: linkedin analytics, post performance, impressions, engagement rate, comment share, median, permutation test, posting experiment, sample size, outcome metrics, measurement log, 링크드인 분석, 게시물 성과, 노출수, 참여율, 댓글 비율, 성과 측정 로그

## The trap

The typical claim is "carousels do three times better for me", built on four posts. Engagement is so heavy-tailed that four posts will show a threefold gap between almost any two groups, even groups defined by the first letter of the first word. This file exists to stop that sentence becoming a strategy. Use only the user's own data. Scraping post or profile data breaks the user agreement and is not needed.

## Get the data

Export per-post performance from the analytics section (post impressions export), or request a copy of your data from the privacy settings for a fuller archive. Spreadsheet or JSON both work.

## What each number is

- Impressions. Times a post was rendered, not unique people, and the counting rules have changed more than once without notice. Compare posts from the same period, not across years.
- Members reached. Closer to unique people and a better denominator where shown.
- Reactions, comments and reposts (plain reposts and reposts with thoughts behave differently).
- Engagement rate. No single published definition. Use `(reactions + comments + reposts) / impressions` and say so, since other definitions (adding clicks or follows, dividing by followers) differ by three to five times. Any benchmark elsewhere is on an unknown denominator.
- Profile views. Lagged and weakly attributable, useful only as a weekly trend.
- Followers gained. The number people chase and should not, since one post reaching an adjacent audience adds followers who never engage again.

## Three tiers to track

1. Outcomes, counted by hand. Inbound conversations, specific references ("I saw your post on X"), invitations (podcast, panel, guest post, talk), unasked referrals and introductions, qualified enquiries (they named budget, timeline or a scoped problem). The only numbers tied to the objective.
2. Behavioral proxies, weekly. Median comments per post and comment share (comments divided by all interactions). A comment costs a reader thirty seconds and some exposure, a reaction a tap, so comment share is the cleanest proxy for landing with people who care.
3. Reach, monthly, only to notice big changes. Median impressions, median engagement rate, followers. Never make weekly decisions on these.

## Describe with robust statistics

Use the median and the median absolute deviation (`MAD`) rather than mean and standard deviation, since one breakout post drags a mean to a value describing none of your posts. Report the quartiles and a breakout fence at Q3 plus 1.5 times the interquartile range, so "this did well" has a threshold. The coefficient of variation for planning is `CV = 1.4826 x MAD / median`.

Worked check. Impressions of 800, 950, 1,000, 1,100, 1,200, 1,300, 1,400, 1,500, 2,000 and 7,000 have a median of 1,250, a `MAD` of 250, and a `CV` of about 0.30.

Under 10 posts, describe and do not conclude, and say so plainly.

## Four gates for a pattern

1. Group size. At least five posts in each group, or report "not tested" with the counts.
2. Effect size. At least a 15 percent relative difference in medians, the level at which you would actually change what you write.
3. Permutation test. Shuffle the labels about 2,000 times with a fixed seed, recompute the difference of medians each time, and require the observed difference to beat at least 90 percent of shuffles. It makes no assumption about distribution shape, which suits engagement data, and a fixed seed gives the same verdict on rerun.
4. Multiple comparisons. Count every candidate tested. At a 10 percent threshold, testing twenty patterns lets about two pass on noise alone, so report how many passed against how many chance predicts. Declare the cuts in advance from a fixed attribute list, since an analyst who would have tested a different cut had the data looked different is effectively testing many hypotheses. Count mirrored splits once ("carousel against the rest" equals "text against the rest" for a two-value attribute).

"Nothing survived" is the most common honest answer and a real finding. Report it as one. Run the check in a spreadsheet or short script and show the numbers.

## A pattern is a hypothesis

Past posts are confounded. Carousels were probably made when you had structured material, on topics you knew best, in weeks with time. No statistics on the same data removes that. A finding needs a deliberate test. Fix the variable in advance, alternate the arms, hold confounds constant, write the condition that would prove it wrong before the first post, and run the window.

Sizing. Posts needed per arm for 80 percent power at a 5 percent two-sided threshold is about `2 x (1.96 + 0.84)^2 x (CV / effect)^2`. For a 30 percent effect that is about 22 posts per arm at `CV` 0.35, 36 at 0.45 and 63 at 0.6, so at two posts a week a test takes months. Most tests people describe cannot run at their real volume. The honest options are to test only variables with an expected large effect, accept and state a large minimum detectable effect, or stop testing and write what you would rather write. More on test design in [measure-sample-size.md](measure-sample-size.md).

## Not evidence

- One post that did well, the most common cause of a strategy change and the least informative event.
- This month against last month, confounded by season, news, audience growth and platform changes.
- Someone else's benchmark (different denominator and audience, often a vendor's sample).
- A pattern found after going looking for one.

Label confidence when reporting. Platform documentation is high, third-party studies medium, folklore low.

## Measurement log and quarterly review

Five minutes a week. Log outcomes as they happen (date, what happened, what it traces to such as a post, comment, profile or referral, and whether it advanced the objective), recording what people said rather than what you infer. Keep weekly proxy rows and monthly reach rows.

Each quarter, check the 90-day criteria in the positioning brief ([linkedin-strategy.md](linkedin-strategy.md)), then ask which pillar produced outcomes as opposed to engagement, whether the experimental pillar earned promotion or should be replaced, and whether the audience description has drifted broader (it always does, so drag it back). Rerun the pattern check about every six weeks and expect "nothing survived" most of the time. The compounding comes from consistency, not optimization.

## Related

- [social-analytics.md](social-analytics.md), engagement rate, cross-platform social measurement.
- [linkedin-strategy.md](linkedin-strategy.md), positioning brief, the criteria this reviews against.
- [measure-sample-size.md](measure-sample-size.md), sample size, test sizing in general.
- [../data-analysis/ab-test-design.md](../data-analysis/ab-test-design.md), experiment design, designing tests properly.
