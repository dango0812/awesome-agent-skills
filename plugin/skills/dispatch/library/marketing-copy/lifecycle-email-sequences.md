# Email sequences

Ready-made email sequences with timing and the job of each email (welcome, lead nurture, onboarding, re-engagement, win-back, launch, event follow-up, upgrade, educational drip), the logic that controls them (branches, exits, re-entry, suppression), benchmarks by type, and the existing-customer price change sequence.

Keywords: email sequence, drip campaign, welcome sequence, nurture sequence, onboarding emails, re-engagement, win back, launch emails, branching logic, exit conditions, suppression, price change email, 이메일 시퀀스, 드립 캠페인, 웰컴 메일, 너처링, 온보딩 메일, 재참여, 이탈 고객 복귀, 가격 변경 안내

Principles, copy and metrics are in [lifecycle-email-strategy.md](lifecycle-email-strategy.md). Day numbers below are counted from the trigger unless noted.

## Welcome, after signup

Five to seven emails over 12 to 14 days, aiming to activate, build trust and convert.

1. Immediately. "Welcome to the product, here is your first step." Deliver what was promised, one next action, set expectations for future emails.
2. Day 1 to 2, quick win. "Get your first result in 10 minutes." A small success and a helpful resource.
3. Day 3 to 4, story. "Why we built this." Origin or mission, showing you understand their problem.
4. Day 5 to 6, proof. "How a customer achieved a result." A relatable case, soft call to explore.
5. Day 7 to 8, objection. "'I don't have time for x.' Sound familiar?" Reframe the obstacle and show the easy path.
6. Day 9 to 11, core feature. "Have you tried x yet?" An underused capability and a direct call to try it.
7. Day 12 to 14, conversion. "Ready to upgrade?" Summarize value, a clear offer, real urgency only, risk reversal (guarantee or trial).

## Lead nurture, before sale

Six to eight emails over two to three weeks (a shorter variant is four to six over three to four weeks).

1. Immediately: deliver the lead magnet, a short introduction, a preview of what is coming.
2. Day 2 to 3: a related insight that shows expertise, light call to content.
3. Day 4 to 5: the problem in depth, showing you understand and hinting at a solution.
4. Day 6 to 8: your method, educational not salesy.
5. Day 9 to 11: a specific, relatable case study with real results.
6. Day 12 to 14: why your approach differs, addressing alternatives.
7. Day 15 to 18: an objection handled (FAQ or myth-busting).
8. Day 19 to 21: the direct offer, strong value, specific action, urgency only if real.

## Onboarding, product users

Five to seven emails over 14 days (up to 21), aiming at activation and the first value moment. Email supports in-app onboarding and never duplicates it ([cro-onboarding.md](cro-onboarding.md)).

1. Immediately: confirm signup, one critical action with a direct link.
2. Day 1: getting-started help, only if step one is not done, with a tip or short video and a support option.
3. Day 2 to 3: a key feature with a specific use case and an in-app link.
4. Day 4 to 5: a relatable success story.
5. Day 7: a check-in asking how it is going and offering help.
6. Day 10 to 12: an advanced tip for engaged users.
7. Day 14 and later: trial users get a conversion push, free users an upgrade prompt, paid users an expansion idea.

## Re-engagement

Three or four emails over 10 to 14 days, triggered by 30 to 60 days of inactivity, to win back or clean the list.

1. Check-in with genuine concern ("is everything okay?"), asking what happened, with one easy win.
2. Two to three days later, value reminder ("remember when you achieved x?") and what is new.
3. Five to seven days later, an incentive if appropriate, with a real time limit.
4. Ten to fourteen days later, "should we stop emailing you?", one click to stay or go, then remove non-responders.

## Win-back

Three to five emails over about 30 days: a friendly check-in asking what went wrong, what is new since they left, a special offer to return, a feedback request even if they stay away, and a goodbye with the door open. Cancelled customer and expired trial variants are in [lifecycle-email-types.md](lifecycle-email-types.md).

## Other types

- Product launch, four to six over two to three weeks: teaser, launch announcement with full details, feature spotlight or use case, proof and early results, a limited bonus, last reminder ([launch-strategy.md](launch-strategy.md)).
- Event follow-up, three or four over 7 to 10 days: thanks with takeaways or recordings, resource roundup, a related next step, a feedback survey ([events-webinars.md](events-webinars.md)).
- Upgrade or upsell, three to five over two to three weeks: a usage milestone, the limit they are hitting, upgrade benefits with proof, a limited incentive, a plan comparison.
- Educational drip, five to eight over four to six weeks: introduction, lessons on foundational, intermediate and advanced ideas, a practical exercise, a resource roundup, graduation and next steps.

## Sequence logic

Before drafting, define the narrative arc across emails, which journey stage each email serves (awareness, consideration, decision, activation, expansion), how intensity or value escalates, and the action that means the sequence has done its job.

- Branches. Branch on clicks and product actions, for example "clicked the main action in email 1, skip email 2"; "clicked but did not convert, send a softer re-ask". Avoid "opened but did not click" branches, since privacy features make opens unreliable.
- Exits. Remove people the moment they convert, and define conversion precisely.
- Re-entry. State whether and when someone can re-enter, for example a customer who churns again after 90 days re-enters win-back.
- Suppression. Do not send to people already in another active sequence, who unsubscribed from marketing, or who contacted support in the last 48 hours.

A text flow diagram works well: trigger, email 1 on day 0; if the call to action was clicked, exit as converted; otherwise email 2 on day 3, then email 3 on day 7 and email 4 on day 10, then exit as complete.

## Benchmarks by type

From one source, as starting targets only (unverified; adjust for industry and audience):

| Metric | Onboarding | Nurture | Re-engagement | Win-back |
|---|---|---|---|---|
| Open rate | 50 to 70 percent | 20 to 30 | 15 to 25 | 15 to 20 |
| Click rate | 10 to 20 percent | 3 to 7 | 2 to 5 | 2 to 4 |
| Conversion | 15 to 30 percent | 2 to 5 | 3 to 8 | 1 to 3 |
| Unsubscribe | under 0.5 percent | under 0.5 | 1 to 2 | 1 to 3 |

Open rates are inflated by privacy features, so compare them only within your own list over time.

## Existing-customer price change

Use only after the owner approves the pricing policy ([pricing-strategy.md](pricing-strategy.md)). These templates communicate a decision; they do not set prices, change subscriptions or authorize sending. Replace every placeholder with verified account data.

Prepare the facts per account: affected plans, currency, billing interval, seat and usage rules, taxes, discounts, notice requirements and whether the change applies at renewal or mid-term, taken from the real contract rather than a universal notice period. Store old and new price, the policy date, the first invoice date at the new rate and any grandfathering end date (annual prepaid terms may bill on a different date). Give a concrete, true reason; never invent features, savings or praise. Link a signed-in billing page and a support contact, check that downgrade, pause, cancel and any offer work as described, and never imply a save offer is required to cancel. Send per account and billing contact, not to every member, and re-check eligibility before each send, suppressing reminders after cancellations, plan changes or exceptions.

Grandfathering branch:

- None: "Your plan price changes from old to new. Your first invoice at this rate is on date." All three emails, timed to the account's billing dates.
- Temporary: "Your current rate stays until date. Your first invoice at the new price is on date." Heads-up now, then reminder and confirmation when the account actually changes.
- Permanent: "Public pricing changes on date. Your rate stays the same under these exact conditions." A heads-up only if useful; never send higher-price reminders to an unaffected account.

If the customer must choose a new plan, say what happens if they do nothing. Do not invent deadlines or promise a permanent rate beyond the approved terms.

1. Heads-up, early enough for the notice requirement and a real decision window. Subject: "An upcoming change to your product price." The account-specific price and first-invoice sentence; the specific, factual reason; one line on what they receive; a billing link with plan options; an optional line on a cheaper plan or pause, and that they can cancel before the real cutoff; reply for help.
2. Reminder, before the first higher invoice with time to act (seven days is an example interval, not a substitute for required notice). Subject: "Reminder: your price changes on date." Repeat old to new and the first invoice date, any end of protection, a verified sentence on what happens without action, the billing link.
3. Effective-date confirmation, when the new price actually takes effect, after checking the billing system (a scheduled date does not prove it happened). Subject: "Your pricing update is now in effect." The new price, the verified next invoice date or the actual invoice, the billing link, and "reply if anything looks different from our notice".

Preview every branch with monthly, annual, discounted, exempt, cancelled and recently changed accounts and confirm amounts, dates, links, replies and that no placeholders remain. Keep required billing notices separate from promotional content. Measure delivery failures, support contacts, downgrades, cancellations, retained revenue and realized price changes by cohort and renewal date, comparing mature renewal cohorts; customers who have not reached the new invoice do not count as retained at the new price.

## Related

- [lifecycle-email-strategy.md](lifecycle-email-strategy.md), email copy, principles and metrics.
- [lifecycle-email-types.md](lifecycle-email-types.md), lifecycle email, every type and its trigger.
- [cro-onboarding.md](cro-onboarding.md), onboarding, the in-app side.
- [lifecycle-dunning.md](lifecycle-dunning.md), failed payment, billing recovery emails.
- [pricing-strategy.md](pricing-strategy.md), price change, the rollout behind the emails.
