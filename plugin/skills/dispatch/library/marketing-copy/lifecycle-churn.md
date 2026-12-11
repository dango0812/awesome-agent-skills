# Churn prevention

Reduce subscription churn, covering the voluntary and involuntary split, what to ask first, risk signals, a health score that handles missing data, proactive interventions, churn metrics and cohorts, the rollout phases, common mistakes and the rules on easy cancellation and data.

Keywords: churn prevention, customer retention, voluntary churn, involuntary churn, health score, churn signals, proactive retention, save rate, revenue churn, churn cohort, click to cancel, win back, 이탈 방지, 고객 유지, 자발적 이탈, 비자발적 이탈, 헬스 스코어, 이탈 신호, 해지 방어

The cancel flow is in [lifecycle-cancel-flows.md](lifecycle-cancel-flows.md), failed payment recovery in [lifecycle-dunning.md](lifecycle-dunning.md) and win-back of lapsed customers in [lifecycle-winback.md](lifecycle-winback.md).

## Two kinds of churn

| Type | Cause | Fix |
|---|---|---|
| Voluntary | The customer decides to cancel | Cancel flows, save offers, exit surveys, proactive help |
| Involuntary | A payment fails | Pre-dunning, smart retries, card updaters, dunning emails |

Sources disagree on the split: one puts voluntary at 50 to 70 percent and involuntary at 30 to 50, another puts involuntary at 20 to 40 (both unverified). Either way involuntary churn is usually the easier fix, so check it first. One source's framing: a 20 percent save rate on cancellers and a 30 percent recovery rate on failed payments can recover 5 to 8 percent of lost monthly revenue (unverified). Above about 5 percent monthly churn the business may be shrinking, and retention work alone will not fix it; review product fit and the ideal customer too.

## First understand

Read the product marketing context doc. Then ask: monthly churn and its voluntary and involuntary split; active subscribers and average monthly revenue per customer; whether a cancel flow exists or cancel is instant or by ticket; the billing provider and intervals; whether pause and downgrade are supported and any retention tooling; whether feature usage is tracked per user and engagement drops can be seen; past cancellation reasons; the activation metric (what retained users do that churned ones do not, see [cro-onboarding.md](cro-onboarding.md)); business or consumer; any legal need for self-serve cancellation; the save-offer budget; brand tone for offboarding.

Three modes: build a cancel flow, optimize an existing one, or set up dunning.

Headless default: with no data, recommend the phase 1 checklist below, a survey with six or seven reasons mapped one to one to offers, card expiry emails and smart retries, and state assumed churn figures as assumptions.

## Risk signals

| Signal | Risk | Typical lead time before cancel |
|---|---|---|
| Logins down 50 percent or more | High | 2 to 4 weeks |
| Key feature use stops | High | 1 to 3 weeks |
| Support tickets spike then stop | High | 1 to 2 weeks |
| Email engagement declines | Medium | 2 to 6 weeks |
| More billing page visits | High | Days |
| Team seats removed | High | 1 to 2 weeks |
| Data export started | Critical | Days |
| A 0 to 6 likelihood-to-recommend answer | Medium | 1 to 3 months |

Lead times are the source's estimates (unverified); measure your own. Email engagement is weak evidence because opens are unreliable.

## Health score

A simple 0 to 100 score from weighted signals. Put every component on the same 0 to 100 scale, higher meaning healthier, with documented product-specific mappings before weighting; never add raw login counts, a 1 to 5 sentiment rating and a percentage together. An illustrative complete-data model: login frequency 0.30, feature usage 0.25, support sentiment 0.15, billing health 0.15, engagement 0.15. These weights are a starting point, not validated predictors.

Missing or stale signals are unavailable, not healthy and not zero. Set freshness windows and a minimum coverage policy first. If a partial score is allowed, compute the sum of weight times observed score divided by the sum of observed weights, and report coverage beside it; otherwise return "insufficient data", and with nothing observed return no score. Example: only login (80) and feature use (60) give (0.30 times 80 plus 0.25 times 60) divided by 0.55, which is 70.91, at 55 percent coverage (lab-checked). Do not act on a partial score as "healthy" unless coverage meets policy. Customer success tools redistribute weight for unavailable measures in the same way.

Illustrative tiers: 80 to 100 healthy (upsell chances), 60 to 79 needs attention (proactive check-in), 40 to 59 at risk (intervention campaign), 0 to 39 critical (personal outreach). Validate mappings and thresholds against later renewals and churn before using them. An individual 0 to 6 answer is a detractor; the aggregate loyalty score (minus 100 to 100) is a different measure. Account health for sales teams is also in [customers-health-and-renewal.md](customers-health-and-renewal.md).

## Proactive interventions

| Trigger | Intervention |
|---|---|
| Usage down over 50 percent for two weeks | "We noticed you have not used x, need help?" from a person |
| Near a plan limit | An upgrade nudge, not a wall ([cro-paywalls.md](cro-paywalls.md)) |
| No login for 14 days | Re-engagement with recent updates |
| A detractor answer | Personal follow-up within 24 hours |
| Ticket unresolved over 48 hours | Escalate and send a status update |
| Annual renewal in 30 days | A value recap and renewal confirmation |

The best save happens before the cancel click. Emails for these are in [lifecycle-email-types.md](lifecycle-email-types.md).

## Metrics

| Metric | Formula | Source target (unverified) |
|---|---|---|
| Monthly customer churn | Churned in month over customers at start | Under 5 percent consumer, under 2 business |
| Net revenue churn | (Lost minus expansion monthly revenue) over starting revenue | Negative, meaning net expansion |
| Save rate | Saved over cancel sessions | One source 25 to 35 percent, another 10 to 15 good and 20 plus excellent |
| Offer acceptance | Accepted over shown | 15 to 25 percent |
| Pause reactivation | Reactivated over paused | 60 to 80 percent |
| Payment recovery | Recovered over failed | One source 50 to 60 percent, another 25 to 40 |
| Win-back | Reactivations within 90 days of cancel | 5 to 10 percent |
| Exit survey completion | Completed over cancel attempts | Over 80 percent |
| Time to cancel | Days from first signal to cancel | Track the trend |

The sources disagree widely, so set targets from your own baseline. A saved customer who leaves 30 days later was not saved: track saved customers' later revenue. Churn math detail is in [../data-analysis/saas-metrics.md](../data-analysis/saas-metrics.md).

Segment churn by acquisition channel, plan, tenure (when do most cancel, at 30, 60 or 90 days), cancel reason (which are growing) and offer type. Cohort method is in [../data-analysis/funnel-analysis.md](../data-analysis/funnel-analysis.md).

Red flags: save rate under 5 percent (offers do not match reasons), survey completion under 70 percent (too long or optional), recovery under 20 percent (retries or emails need work). Raise unprompted: instant cancellation, one generic offer for every reason, no dunning, an optional survey, no reactivation email in the first week after cancel.

To value an improvement (restoring one source's calculator as a method): monthly revenue saved equals cancelling revenue times the change in save rate plus failed revenue times the change in recovery rate; multiply by expected months retained for the annual impact, and subtract offer costs (discounts given).

## Rollout

1. Week 1: a cancel flow with a survey, one offer per reason and a confirmation; track reasons and save rate; turn on card expiry emails.
2. Weeks 2 to 4: fallback offers, a pause option, a four-email dunning sequence, smart retries, revenue-based routing for big accounts.
3. Month 2 onward: a health score, proactive triggers, tests of discount size and offer type, flows by plan, tenure and usage, a post-cancel win-back sequence, churn cohorts.

## Common mistakes

- No cancel flow; the source says even a survey and one offer saves 10 to 15 percent (unverified).
- Hiding the cancel button, which breeds resentment, bad reviews and legal risk.
- The same offer for every reason; a discount does not fix "not using it".
- Discounts of 50 percent or more, which teach cancel-and-return for deals.
- Ignoring involuntary churn or letting failed payments cancel silently.
- Guilt-trip copy ("are you sure you want to abandon us?").
- Not tracking later revenue from saved customers.
- Pauses over three months, which rarely return.
- No path back after cancel.

## Cancellation and data rules

- Make cancellation as easy as signup: no phone call required if signup was online, no excessive steps, a clear "continue cancelling" at every step even with save offers, process the cancel even if the save flow errors, confirm by email. A broad US federal rule along these lines was struck down by a federal appeals court in July 2025, but several US states and many other countries require easy online cancellation and renewal notices for consumer subscriptions; check current law where you sell (verify, rules are changing).
- In the EU and UK, tell users how long data is kept after cancel, offer export before deletion, honor deletion requests without undue delay (generally within one month) and do not use post-cancel data for marketing without a lawful basis.

## Related

- [lifecycle-cancel-flows.md](lifecycle-cancel-flows.md), cancel flow, survey, offers and confirmation.
- [lifecycle-dunning.md](lifecycle-dunning.md), failed payment, involuntary churn recovery.
- [lifecycle-winback.md](lifecycle-winback.md), win back, lapsed customer reactivation.
- [cro-onboarding.md](cro-onboarding.md), activation, preventing early churn.
- [../data-analysis/saas-metrics.md](../data-analysis/saas-metrics.md), churn rate, revenue churn math.
