# Lifecycle email catalog

Every lifecycle and campaign email a product typically needs, with trigger, goal, format and approach (onboarding, retention, billing, usage, win-back and campaigns), plus the audit checklist for finding gaps.

Keywords: lifecycle email, email types, trigger email, upgrade email, review request, usage report, nps survey, switch to annual, renewal reminder, expired trial, cancelled customer, newsletter, email audit, 라이프사이클 이메일, 트리거 메일, 업그레이드 메일, 리뷰 요청, 사용 리포트, 갱신 안내, 이메일 점검

Copy rules are in [lifecycle-email-strategy.md](lifecycle-email-strategy.md) and full sequences in [lifecycle-email-sequences.md](lifecycle-email-sequences.md).

## Onboarding

- New users. Trigger: free or trial signup. Five to seven emails over 14 days: welcome and one next step (immediately), quick win (day 1), key feature (day 3), success story (day 5), check-in with help (day 7), advanced tip (day 10), upgrade or next milestone (day 14). Measure activation and feature adoption.
- New customers. Trigger: conversion to paid. Three to five over 14 days: thanks and what is next (immediately), a setup checklist for full value (day 2), tips for paid features (day 5), a similar customer's story (day 7), a check-in introducing support resources (day 14). They have committed, so reinforce and expand rather than sell.
- Key step reminder. Trigger: a critical step not done after a set time (no integration after 48 hours, no teammate after three days, no profile after 24 hours). One email or a mini-series of two or three: remind them what they started, why the step matters, a direct link, an offer of help.
- Invite. Trigger: a user invites a teammate; sent to the invitee. Invitation at once, reminder on day 2, final reminder on day 5, using the inviter's name, explaining what they are joining, one button to accept.

## Retention

- Upgrade to paid. Trigger: trial ending (for example days 10, 12 and 14), a usage limit hit, a premium feature tried or a highly active free user. Three to five emails: what they accomplished, what they are missing, who else upgraded, real urgency, a last easy path ([cro-paywalls.md](cro-paywalls.md)).
- Upgrade to a higher plan. Trigger: near limits (80 percent of seats, 90 percent of storage or usage), a higher-tier feature tried, power-user patterns. Celebrate their growth, show what the next tier unlocks, quantify value against cost, make upgrading easy.
- Review request. Trigger: a milestone (30, 60 or 90 days, a measurable result), a positive support resolution or a renewal; never after billing problems or bugs. Short: thanks, a specific milestone, why reviews help others decide, a direct link ([lifecycle-reviews.md](lifecycle-reviews.md)).
- Proactive support. Trigger: struggle signals (usage down sharply week on week, repeated failed actions, repeated help-doc visits, stuck at one onboarding step). Genuine concern, "I noticed you..." where data allows, direct help rather than a docs link, from a person, no pitch ([lifecycle-churn.md](lifecycle-churn.md)).
- Usage report. Weekly, monthly or quarterly: key activity, comparison with the last period, achievements, suggestions, a light call to explore ("you saved x hours this month", "your team finished x projects", "you are in the top x percent"). The point is to remind them of value.
- Loyalty survey. Quarterly or after milestones: the single 0 to 10 likelihood-to-recommend question first, a follow-up asking why, from a personal sender, saying how feedback will be used. Then thank promoters (9 to 10) and ask for a review or referral, ask passives (7 to 8) what would make it a 10, and reach out personally to detractors (0 to 6).
- Referral. Trigger: a milestone, a promoter score, a result, a renewal or a seasonal campaign. Remind them of their success, explain the offer for both sides, give a unique link ([lifecycle-referrals.md](lifecycle-referrals.md)).

## Billing

- Switch to annual. Trigger: around monthly renewal, year end, after three to six loyal months, or alongside a price increase (lock in the old rate). Exact savings, any extra benefits, one-click switching.
- Failed payment. Three or four emails over 7 to 14 days: a friendly notice with an update link (day 0), a reminder that service may pause (day 3), urgent suspension notice (day 7), final notice listing what they will lose (day 10 to 14). Assume an accident, no guilt, one action. Measure recovery rate and time to recovery. The full playbook is in [lifecycle-dunning.md](lifecycle-dunning.md).
- Cancellation survey. In-app at cancellation gets better completion; email if skipped; personal outreach for high-value accounts. Ask the main reason, what could have been better, whether anything would change their mind and whether you can help with the transition; then offer a targeted save (pause, downgrade, training, discount) by reason ([lifecycle-cancel-flows.md](lifecycle-cancel-flows.md)).
- Renewal reminder. Usually 14 or 30 days before; required for annual plans and large contracts and often by law for automatic renewals. Date and amount, what is included, how to update payment or plan, any price or feature changes, an optional upsell.

## Usage

- Summaries. Daily for high-engagement products (notifications, quick stats), weekly (activity, highlights, suggestions), monthly (a full report, achievements, return on investment where calculable). Key metrics at a glance, notable achievements, a breakdown, what to try next. They must reflect real use; an empty report is worse than none.
- Milestones. A first action, the 10th or 100th item, a goal reached, a team milestone, a streak. Celebrate the specific achievement, give context (against before or others) and the next milestone.

## Win-back

- Expired trials. Three or four over 30 days: what they are missing (day 1 after expiry), what held you back (day 7), an incentive such as an extended trial (day 14), a final open door (day 30). Highly engaged triallists need friction removed, low-engagement ones a fresh start with more help, and non-users a "what happened" with a demo offer.
- Cancelled customers. Two or three over 90 days: what is new (day 30), "we fixed the common reason" (day 60), a return offer (day 90). No guilt or desperation, personalized by cancellation reason; they return more often when their reason was addressed.

## Campaigns

- Newsletter or monthly roundup. Product updates and tips, customer stories, education, company and industry news; a consistent day and time, scannable, one main focus. Unsubscribes keep the list healthy.
- Seasonal promotions. New year, fiscal year end, the late-November shopping weekend, industry seasons, back to school or work. A burst of two to four: announcement, midway reminder, final hours (real ones).
- Product updates. One per major release: what is new, why it matters, how to use it with a direct link, credit to those who asked. Target those who benefit, who requested it, or power users first.
- Industry roundup. Weekly or monthly curated links with your take and what it means, best for business audiences who follow their field.
- Pricing update. Announce 30 to 60 days ahead (or as contracts and law require), remind at 14 and 7 days; clear reason, grandfather if possible, offer annual lock-in or downgrade. Use the sequence in [lifecycle-email-sequences.md](lifecycle-email-sequences.md).

## Audit checklist

Tick what exists and is working:

- Onboarding: new users series; new customers series; key step reminders; invite sequence.
- Retention: upgrade to paid; higher-plan triggers; well-timed review requests; proactive support; usage reports; loyalty survey; referral emails.
- Billing: switch to annual; failed payment recovery; cancellation survey; renewal reminders.
- Usage: summaries; key event notifications; milestone celebrations.
- Win-back: expired trials; cancelled customers.
- Campaigns: newsletter; seasonal calendar; product update announcements; pricing communications.

Prioritize missing items by revenue at stake: failed payment recovery, trial-ending and upgrade emails usually come first.

## Related

- [lifecycle-email-sequences.md](lifecycle-email-sequences.md), email sequence, full templates and logic.
- [lifecycle-churn.md](lifecycle-churn.md), retention, the wider churn program.
- [lifecycle-dunning.md](lifecycle-dunning.md), failed payment, recovery in depth.
- [lifecycle-referrals.md](lifecycle-referrals.md), referral email, the program behind it.
- [lifecycle-reviews.md](lifecycle-reviews.md), review request, collecting reviews well.
