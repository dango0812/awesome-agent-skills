# Cancel flows and save offers

Design the path from "cancel" to confirmation so customers are heard, offered something that fits their reason and let go cleanly, covering the five stages, exit survey reasons, offer-to-reason mapping, discount, pause, downgrade and competitor patterns, flows by business type, billing interval and segment, the confirmation and post-cancel steps, an audit scorecard and tests.

Keywords: cancel flow, exit survey, save offer, cancellation reason, pause subscription, downgrade offer, discount ladder, retention offer, post cancel, reactivation, cancel flow audit, 해지 플로우, 해지 설문, 해지 방어 오퍼, 구독 일시정지, 다운그레이드, 재활성화, 해지 확인

Context is in [lifecycle-churn.md](lifecycle-churn.md). A cancel flow is a structured conversation, not a dark pattern: if they still want to cancel, let them.

## The five stages

1. Trigger. A clearly visible "cancel subscription" in account or billing settings that starts the flow, never a dead-end form or a support ticket. Works on touch screens.
2. Exit survey. One question, single choice, with optional free text. Collect it before showing an offer, because it picks the offer.
3. Save offer. One offer matched to the reason, plus at most one fallback, not a wall of options.
4. Confirmation. A plain summary of access end date, data and billing, and an explicit "yes, cancel my account" button. No pre-checked boxes or confusing wording.
5. Post-cancel. A confirmation email with cancel date, data retention and a reactivation link, then a light win-back sequence.

Before the survey, an optional intercept screen can carry a short value reminder and a "tell us why, we may have a fix you have not tried" line with a visible "continue to cancellation" button. Show it at most once per session, never as a wall of guilt, and keep it to one screen on a phone with no scrolling, since many cancellations happen on mobile.

## Exit survey

| Reason | What it tells you |
|---|---|
| Too expensive | Price sensitivity; discount or downgrade may work |
| Not using it enough | Adoption failure; pause or onboarding help |
| Missing a feature | Product gap; roadmap or workaround |
| Switching to a competitor | Competitive pressure; learn what they offer |
| Technical issues or bugs | Quality; escalate to support |
| Temporary or seasonal need, project ended | Usage pattern; pause |
| Too complicated | Friction; onboarding and human help |
| Business closed or changed | Unavoidable; let go gracefully |
| Just testing, never needed it | Wrong fit; no offer |
| Other | Free text |

Use five to eight options, most common first (review quarterly), each mapping to exactly one offer type. "Help us improve" framing works better than "why are you leaving?", and it should never feel like a guilt trip. Sources disagree on whether the question should be required: one makes it required for data quality (aiming for over 80 percent completion), the other keeps it light. A required single click is acceptable only if it cannot block cancelling; offer a "prefer not to say" option.

## Matching offers to reasons

| Reason | Primary offer | Fallback |
|---|---|---|
| Too expensive | 20 to 30 percent off for two or three months | Downgrade |
| Not using it enough | Pause for one to three months | Free onboarding session |
| Missing a feature | Roadmap preview with timing | Workaround guide; unlock it if a higher plan has it |
| Switching to a competitor | Comparison plus a price match | Feedback call |
| Technical issues | Immediate escalation to support | Credit plus a priority fix |
| Temporary or seasonal | Pause | Temporary downgrade |
| Too complicated | Onboarding help and a person | Extended trial of guidance |
| Business closed, wrong fit | No offer | None |

A discount will not save someone who does not use the product, and a roadmap will not save someone who cannot afford it. Do not spend support time on price objections, and do not offer pause for pure price objections. Show the specific amount saved ("save 21.75"), not just a percent, use the customer's name and account data, and keep "continue cancelling" visible. No countdown timers unless the offer truly expires; "this offer ends when you leave this page" is honest only if it is true.

Sources differ on the number of offers per attempt: one allows a primary offer plus one fallback, the other shows exactly one and goes straight to confirmation on a decline. Default to one offer plus at most one fallback for self-serve, because a downgrade fallback often saves price-driven cancellers, and never more. Do not re-show the same offer to someone who comes back to cancel within 30 days. Record for every attempt the reason, the offer shown and whether it was accepted, against the customer record. With homegrown billing, build the flow as its own route rather than inline in settings, store fields such as cancel_reason, save_offer_shown and save_offer_accepted, and run payment retries as a background job with a delay queue.

Offer copy that works keeps the amount concrete. For price: "Keep the product for less. Take 30 percent off your next three months, that is 26 dollars back in your pocket, and the plan goes back to its normal price after that." Buttons read "Claim my discount" and "No thanks, continue cancelling". For low use: "Put your account on hold for up to 60 days. Nothing is charged, your data stays, and you can resume any time." Skip the offer entirely for "just testing" and for a competitor switch when the decision is plainly made.

## Offer patterns

Discount. Two or three months at 20 to 30 percent then full price. Avoid 50 percent or more. A ladder (15 percent, then 25 if still cancelling, then let go) allows at most two offers per session and never above 30 percent. Track who accepted; if they cancel again at full price, do not re-offer.

Pause. Often better than a discount because it does not devalue the product. Offer one, two or three months with the shortest as default, three as the maximum, data kept but access removed, automatic reactivation with notice, and one pause per 12 months. The source says 60 to 80 percent of pausers return (unverified). Reactivation emails: seven days before ("your pause ends soon, here is what is new"), the day before, and the day of return with a short tour.

Downgrade. Often the strongest save in multi-plan products. Frame it as "right-size your plan", show exactly what they keep and lose with checks and crosses (for example Pro at 49 to Starter at 19, keeping projects and integrations, losing advanced analytics and team features), keep their data, make the way back up easy, and show no upgrade prompts for at least 30 days.

Feature unlock or extension. Unlock a premium feature they have not tried or extend a higher-tier trial, for "not getting enough value".

Competitor switch. Ask which competitor (optional), show a comparison if you have one ([competitors-comparison-pages.md](competitors-comparison-pages.md)), offer a migration credit or price match for three months, and ask for a 15-minute feedback call. The answers are valuable for product and marketing.

Personal outreach. For the top 10 to 20 percent of accounts by revenue route to customer success; for small companies a founder email.

## Flows by business

Consumer and self-serve: fully automated, two or three screens, one offer and a fallback, mobile-first, "continue cancelling" everywhere. Example for a 29 a month app: six reasons; "too expensive" leads to 25 percent off for three months (saving 21.75, lab-checked as 29 times 0.25 times 3); declined leads to the 12 a month Starter plan; declined leads to "sorry to see you go, your access continues until the date". The source quotes 20 to 30 percent save rates (unverified).

Business and team plans: show team impact ("your 8 team members will lose access"), allow "schedule a call" as a save option, offer admin-to-admin calls for enterprise, and require the account owner or admin to cancel. The source quotes 30 to 45 percent saves (unverified). Route by monthly revenue: under 100 automated; 100 to 500 automated and flagged for follow-up; 500 to 2,000 routed to customer success before the cancel completes; over 2,000 the source suggests blocking self-serve cancel for a call. Only do the last where the contract allows and never for consumers, where easy online cancellation may be legally required; offering a call is fine, forcing one is not.

Freemium: lead with "switch to free?" (they are downgrading, not leaving), show what free keeps and loses, then the survey if they continue, and track free users for later upgrade campaigns.

By billing interval. Monthly subscribers are price-sensitive: discount if price, pause if not using or temporary, annual switch if engaged but price-sensitive. Annual subscribers usually cancel for stronger reasons and have paid already: pause the rest of the term if temporary, adjust the plan with a renewal credit, personal outreach, or a partial refund plus downgrade rather than full refund and cancel. Offer a prorated refund when significant time remains, "pause until renewal" when under three months remain, and be generous, since bad refund experiences create vocal detractors.

By segment. New customers under 30 days have not activated, so offer onboarding (a call, setup help, extended trial) and ask what they hoped to achieve. Engaged customers on price have high save potential: discount, annual switch or downgrade. Dormant customers (no login for 30 days) will not return for a discount: offer pause and ask what changed. Power users moving to a competitor: price match, feedback call, roadmap. Long-tenure customers can get more generous offers; repeat cancellers should not get the same discount again.

## Confirmation and after

Confirmation page: a specific access end date (a date, not "end of billing period"), how long data is kept and when it is deleted, a support contact, a clear confirm button and a go-back button. For example "your subscription has been cancelled has been cancelled; access continues until the end date; data is kept for 90 days; reactivate anytime from settings", a reactivate button and a short thank-you. Never require extra steps to finish.

After cancel: confirmation email at once with the access end date; nothing on day 1 (do not look desperate); a short experience survey on day 7, or a re-engagement email with one reactivation link (one source calls the first week the best win-back moment); what is new on day 30; their specific reason addressed on day 60 if fixed; a final offer on day 90 ([lifecycle-winback.md](lifecycle-winback.md)).

The confirmation email repeats the same three facts (access until a date, data saved until a date, the reactivation link) and invites a reply if it was a mistake. The day 7 note says the account and data are still there and reactivation takes one click with no setup. The day 30 note goes out only when something relevant shipped, naming the change that answers their cancel reason.

## Audit scorecard

Score each dimension 0, 5 or 10 (maximum 70).

- Accessibility: support ticket needed (0), in settings but buried (5), clearly visible in billing settings (10).
- Survey: none (0), optional with several questions (5), one quick question mapping to offers (10).
- Offers: none or one generic discount (0), offers not mapped (5), matched to reasons (10).
- Confirmation: confusing (0), mentions end date (5), clear date, data policy and reactivation path (10).
- Post-cancel: nothing (0), one generic email (5), immediate confirmation plus first-week re-engagement (10).
- Dunning: none (0), retries only (5), retries, emails and card updater (10).
- Analytics: none (0), a cancel count (5), reasons, save rate and recovery rate (10).

60 to 70 is solid (fix the low dimensions), 40 to 59 is leaking revenue (start with survey and mapping), under 40 means build it properly.

## Tests

One variable at a time: discount size (20 against 30 percent, judged on save rate and later revenue), pause length (one against three months, reactivation), survey before or after the offer, modal against full page, empathetic against direct copy. Split users server-side with feature flags and track each step (survey, offer, accept or decline, confirm) as a funnel ([../data-analysis/ab-test-design.md](../data-analysis/ab-test-design.md)).

## What to deliver

| Request | Deliverable |
|---|---|
| Design a cancel flow | The five stages in text with copy for each, the reason-to-offer map and the confirmation email |
| Audit a cancel flow | The scorecard with gaps, save rate against your baseline and a ranked fix list |
| Set up dunning | Retry schedule, the email sequence with subjects and bodies, a card updater checklist ([lifecycle-dunning.md](lifecycle-dunning.md)) |
| Design an exit survey | Six to eight reasons with the offer map |
| Model churn impact | The value method in [lifecycle-churn.md](lifecycle-churn.md), monthly revenue saved and annual impact |
| Write win-back emails | A day 7 and day 30 pair with subject lines |

Lead with the bottom line (estimated save or recovery potential), give each recommendation what, why and how with an owner and a date, and tag each number as measured, estimated or assumed.

## Related

- [lifecycle-churn.md](lifecycle-churn.md), churn prevention, the wider program and rules.
- [lifecycle-dunning.md](lifecycle-dunning.md), involuntary churn, the other half.
- [lifecycle-winback.md](lifecycle-winback.md), post cancel, bringing people back later.
- [pricing-strategy.md](pricing-strategy.md), downgrade, plan structure behind the offers.
