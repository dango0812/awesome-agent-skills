# Social media analytics

Measure social posts and campaigns honestly, from validated inputs through engagement, quality-adjusted replies, saves and cost metrics to return, with practitioner benchmarks to sanity-check against and a weekly review that turns numbers into changes.

Keywords: social media analytics, engagement rate, reach rate, save rate, virality rate, cost per engagement, social roi, social benchmarks, weekly social review, reply quality, posting time, 소셜 성과 분석, 참여율, 저장률, 도달률, 소셜 ROI, 주간 소셜 리뷰

## Metrics that matter

- Awareness. Impressions, reach, follower growth rate.
- Engagement. Engagement rate, relevant replies, shares, saves per 1,000 impressions.
- Conversion. Link clicks, profile visits, direct messages received, leads attributed.

Conversion metrics decide whether social is working. Engagement is a leading signal, not the goal.

## Validate the data first

Reach above zero for every post (otherwise rates are undefined), no negative counts, a valid date range, a recognized platform, and spend above zero if return is requested. Rates above 100 percent mean a data error. Missing access to a metric (saves, for example) is "unavailable", never zero.

## Formulas

| Metric | Formula |
|---|---|
| Engagement rate by reach | (likes + comments + shares + saves) divided by reach, times 100 |
| Engagement rate by followers | (likes + comments + shares) divided by followers, times 100 |
| Click-through rate | clicks divided by impressions, times 100 |
| Reach rate | reach divided by followers, times 100 |
| Virality rate | shares divided by impressions, times 100 |
| Save rate | saves divided by reach, times 100 |
| Saves per 1,000 impressions | saves divided by impressions, times 1,000 |
| Cost per engagement | spend divided by engagements |
| Cost per click | spend divided by clicks |
| `CPM` | spend divided by impressions, times 1,000 |
| `ROAS` | revenue divided by ad spend |
| `CAC` | spend divided by new customers |
| Return | (revenue minus cost) divided by cost, times 100 |

State which engagement definition you used, since platforms and tools differ. For a group of posts, divide summed counts by summed impressions or reach rather than averaging post rates. Impressions include repeat views, so these are not rates per unique person.

## Check engagement quality

Keep the platform's raw numbers and show your review separately, since replies can be inflated by spam, automation, self-replies or coordinated low-relevance exchanges.

- Reviewed replies are raw replies minus documented exclusions (clear spam, your own replies, evidenced coordinated filler), with counts and reasons recorded. Never call an account a bot from a generic compliment, account age or disagreement alone. Mark uncertain replies separately and state the sample size if you inspected only a sample.
- Reviewed replies per 1,000 impressions. With 80 replies, 40 documented exclusions and 10,000 impressions, that is 4 per 1,000, while the raw count stays 80. This is your analysis, not an official rate or a verified human count.
- Saves per 1,000 impressions. 25 saves on 10,000 impressions is 2.5. Treat saves as a usefulness signal and check qualified visits or leads before changing the plan, since no universal save-rate target proves sales impact.

Compare like with like (same platform, format, paid or organic, post age and window).

## Benchmarks (unverified, rough)

Practitioner compilations for 2024 to 2025 put average engagement by reach near 1.2 percent on Instagram, under 0.1 percent on Facebook and X, about 2 percent on LinkedIn and about 6 percent on TikTok, with "good" bands several times higher. Average organic click-through often sits under 1 percent. Paid cost per click often runs around $1 on Meta platforms and around $5 or more on LinkedIn, and `CPM` around $7 to $8 on Meta and over $30 on LinkedIn. Document carousels and native video tend to lead engagement on LinkedIn, and reels and carousels on Instagram. These figures vary widely by industry, account size and method, so use them only to flag something badly off and compare mainly with your own history. Paid benchmarks are covered further in [../data-analysis/campaign-metrics-and-benchmarks.md](../data-analysis/campaign-metrics-and-benchmarks.md).

A rating scale some teams use for engagement by reach is above 6 percent excellent (replicate and scale), 3 to 6 percent good, 1 to 3 percent average (test improvements), under 1 percent poor (analyze and pivot). Adjust per platform, since a good X rate looks poor on TikTok.

## Return on spend

1. Sum engagements, compute cost per engagement and cost per click.
2. Use real revenue or pipeline from tracked links or the `CRM` wherever possible ([../data-analysis/campaign-performance-report.md](../data-analysis/campaign-performance-report.md)).
3. Some teams assign nominal values to engagement (for example a like $0.50, comment $2, share $5, save $3, click $1.50, follow $10) to estimate return when revenue is not tracked. These values are arbitrary conventions, so label any such return as an estimate and never present it as revenue.
4. Read return roughly as above 500 percent scale significantly, 200 to 500 increase moderately, 100 to 200 optimize before scaling, 0 to 100 review targeting and creative, below zero pause and restructure.

## Weekly review

- The top three posts and why they worked, and the bottom three and what they teach.
- Follower growth and engagement rate trends.
- Reviewed replies and saves per 1,000 impressions.
- Best posting times from your own data (generic advice favors weekday mornings and lunchtimes for business platforms and evenings for TikTok, but your audience decides).

If engagement is low, test new hooks, times and formats and engage more with others. If reach is declining, keep external links out of the post body where the platform penalizes them, post more consistently, engage more in comments and test video or visual formats. Platform-specific detail is in [social-platforms.md](social-platforms.md) and LinkedIn analytics in [linkedin-analytics.md](linkedin-analytics.md).

## Related

- [social-strategy.md](social-strategy.md), social strategy, the plan these metrics review.
- [content-measurement.md](content-measurement.md), content metrics, the wider content reporting set.
- [linkedin-analytics.md](linkedin-analytics.md), linkedin analytics, LinkedIn-specific measurement.
- [../data-analysis/campaign-metrics-and-benchmarks.md](../data-analysis/campaign-metrics-and-benchmarks.md), benchmarks, paid and campaign benchmarks.
