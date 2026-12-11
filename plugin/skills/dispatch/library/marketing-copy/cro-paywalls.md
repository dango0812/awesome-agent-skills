# In-app paywalls and upgrade moments

Convert free or trial users to paid, or move paid users up a tier, at the moment they have seen enough value, covering trigger points, screen components, three paywall templates, timing and frequency, the upgrade flow, consumer mobile subscription paywalls, dark patterns and experiments.

Keywords: paywall, upgrade screen, upsell modal, feature gate, usage limit, trial expiration, freemium conversion, free to paid, aha moment, mobile subscription paywall, hard paywall, store fees, revenue per download, 페이월, 업그레이드 화면, 기능 잠금, 사용량 한도, 체험 종료, 무료에서 유료 전환, 구독 앱 페이월

Public pricing pages belong to [pricing-page.md](pricing-page.md); pricing decisions to [pricing-strategy.md](pricing-strategy.md); getting users to their first value to [cro-onboarding.md](cro-onboarding.md).

## First understand

The upgrade context (free to paid, trial to paid, tier upgrade, feature upsell, usage limit), the product model (what is free, what is paid, what triggers prompts, current conversion), and the journey (when the prompt appears, what the user has experienced, what they are trying to do). Ask about the moment users first get real value, the pricing model (per seat, usage, flat) and whether this is mobile, web or both.

Headless default: if the value moment is unknown, recommend no prompts during onboarding, a soft feature gate and a usage-limit prompt with a dismiss rest of several days, and flag the value moment as missing.

## Principles

1. Value before the ask. The user should have felt real value, so upgrading feels like the natural next step after the value moment, not before it.
2. Show, do not just tell. Preview what paid features do and what they are missing so the upgrade feels concrete.
3. Make paying easy. No hunting for prices.
4. Respect the no. No traps or pressure; continuing free is easy, which keeps trust for later.

When free users hit limits and then leave, tell apart frustration with timing or wording (fix the prompt) from the wrong customer (fix acquisition).

## Trigger points

- Feature gate, when a user clicks a paid feature. Explain why it is paid, show what it does, give a quick path to unlock and a way to continue without.
- Usage limit. Show clearly that the limit is reached and what upgrading gives, without blocking abruptly.
- Trial end. Warn early (seven, three and one day before), say exactly what happens at expiry, and summarize the value received ([lifecycle-email-sequences.md](lifecycle-email-sequences.md)).
- Time-based. After some days of free use, a gentle easy-to-dismiss reminder highlighting unused paid features.

## Screen components

1. Headline about what they get ("unlock x to do y").
2. A value demonstration (preview, before and after, "with the paid plan you could").
3. A comparison highlighting key differences with the current plan marked.
4. Simple pricing with annual and monthly options.
5. Proof (customer quotes, "x teams use this").
6. A specific button ("start getting x").
7. An escape hatch: "not now", or "continue with free" when a free plan exists; paid-only products still need a visible way back.

Deliver complete screen copy for each paywall: headline, value statement, feature list, button and escape text.

## Three templates

- Feature lock. A lock icon and "this feature is on the paid plan", a preview, "this feature helps you do x" with two capabilities, an upgrade button with the monthly price, and "maybe later".
- Usage limit. "You have reached your free limit", a full progress bar, "free, 3 projects; paid, unlimited", and two buttons, upgrade or delete a project.
- Trial ending. "Your trial ends in 3 days", what they will lose (features used, data created), what they achieved ("created x projects"), continue on the paid plan, remind me later, or downgrade.

## Timing and frequency

Show after a value moment and before frustration, after activation, and at genuine limits. Never during onboarding, in the middle of a task, or repeatedly after dismissal. Cap prompts per session, rest for days rather than hours after a dismissal, and watch for annoyance signals.

## Upgrade flow

From paywall to payment use the fewest steps, stay in context where possible and prefill known details. After upgrading give immediate access, a confirmation and receipt, and a guide to the new features.

## Consumer mobile subscription apps

Fitness, learning, focus, faith and scanner apps work differently: billing goes through the app stores, the paywall usually sits inside onboarding, and most revenue comes from a yearly plan sold on day one.

- Placement. Onboarding asks a few questions about the user's goal, the app shows something built for them (a plan, a score, a first analysis), and the paywall follows while that result is on screen. A paywall on first launch has nothing to point at.
- Hard paywall or freemium. Both are legitimate. A subscription analytics vendor's 2026 report found hard-paywall apps converting roughly five times as many users to paid in the first 35 days, with similar one-year retention of yearly subscribers (about 27 versus 28 percent) (vendor data, unverified here). Freemium fits when the free tier drives sharing; if you keep one, cap it daily so the limit is felt within the habit.
- Plans. Lead with yearly and show the weekly or monthly equivalent as support ("0.58 a week, billed 29.99 yearly", lab-checked as 29.99 divided by 52), keeping the billed amount and period clear. Offer at most one shorter plan for comparison, localize prices per storefront, and test price, plan mix, trial length and design remotely without app releases using a paywall platform that fits your stack.
- Trials. Put a free trial on the yearly plan and schedule a reminder before it ends, since surprise renewals cause refunds, one-star reviews and chargebacks. Trial length is a test; the same vendor reports longer trials (17 days or more) converting at a higher median than trials of four days or less, at the cost of slower revenue.
- One abandon offer. When someone closes without starting a trial, a single discounted yearly offer is standard. Show it once, never on every close, with no fake countdowns.
- Store fees, as a snapshot reported in October 2026 that must be rechecked: Apple charges 15 percent on subscriptions for small developers under a million in yearly proceeds, otherwise 30 percent in a subscriber's first year and 15 after; Google Play in the United States, United Kingdom and European Economic Area from 30 June 2026 reportedly charges a 10 percent service fee plus a 5 percent billing fee when its billing is used, with the 10 percent still applying to alternative billers and web links; United States iOS link-outs to web checkout are allowed while Apple's commission on them is still being settled in court, so model a range of rates rather than zero.
- Web-to-app funnel. Ad, web onboarding quiz, web paywall, download link. It moves payment off the store and allows testing without app releases, but adds a step; check each storefront's link-out rules.
- Revenue per download equals trial start rate times trial-to-paid rate times yearly price times one minus the store fee. One founder's working estimate of 30 percent starting a trial and 30 percent paying about 30 a year gives about 2.70 per download before fees (lab-checked). Replace it with your own numbers within weeks; it tells you what you can pay per install ([ads-payback-and-budget.md](ads-payback-and-budget.md)).
- Store review checklist. Price, billing period, trial length and auto-renewal shown on the paywall; links to terms and privacy policy; restore purchases; a visible close button with no dark patterns; a trial-ending reminder; and paywall viewed, trial started and subscription started events carrying the paywall variant ID.

## Dark patterns and conversion killers

Never hide the close button, confuse plan selection, guilt-trip, or show fake countdowns or "limited" offers without a real deadline. Asking before value, prompting too often, blocking critical flows and complicated upgrades all kill conversion. Audit existing trial-end screens for these, for missing escape hatches and for unclear value summaries ([psychology-principles.md](psychology-principles.md)).

## Measurement

Track paywall impression rate, click-through to upgrade, completion, revenue per user and churn after upgrade ([lifecycle-churn.md](lifecycle-churn.md)).

## Experiments

- Trigger and timing. After the value moment versus at the feature attempt; a seven-day versus one-day trial reminder; after some actions versus some days; usage-based versus time-based; hard versus soft gate; feature lock versus usage limit; in-context modal versus an upgrade page; banner versus modal.
- Design. Full screen versus modal; minimal versus feature-rich; one plan versus comparison; preview images; loss framing (what they will lose) versus gain; a personalized value summary; before and after; a value calculator; screenshots or short video; progress visualization.
- Pricing display. Monthly, annual or a toggle; annual savings in money versus percent; per-day framing; price after trial versus "start free"; one recommended plan versus tiers; a popular badge; two versus three plans; an enterprise tier shown or hidden; a one-time purchase beside subscriptions.
- Offers, used to reward commitment or a real moment rather than as a standing price cut ([offers-design.md](offers-design.md)): annual commitment pricing, a time-bound offer tied to a real window, loyalty pricing for long free use, a discount for paid users moving up, a referral discount, and risk reversal (guarantee, extended trial) versus a discount.
- Copy. Benefit versus feature headlines; question versus statement; urgency ("do not lose your work") versus value; personalized with name or usage; proof headlines; button variants including first versus second person and price in the button; guarantee, "cancel any time", a short question list, objection handling per gated feature, and a chat option.
- Trial and upgrade path. 7, 14 or 30 days; card required or not; full versus limited access; extensions for engaged users; a second trial for lapsed users; countdown visibility; reminder emails; a grace period versus immediate downgrade; a pause option; one-click upgrade; prefilled payment; several payment methods; a quarterly plan; a team invite flow for solo-to-team.
- Personalization. Copy by features used, highlighting most-used paid features, usage stats ("you have created 50 projects"), plan recommendation by behavior, and variants by power versus casual users, business versus consumer, industry, role and traffic source.
- Frequency and dismissal. Prompts per session, rest after dismissal, escalating versus consistent messaging, per-feature versus consolidated prompts, decline wording ("maybe later", "no thanks", "remind me tomorrow"), asking why they declined, offering an alternative (lower tier, annual price) and a short exit survey.

## Related

- [cro-onboarding.md](cro-onboarding.md), aha moment, reaching value before the ask.
- [pricing-strategy.md](pricing-strategy.md), freemium conversion, what is free and what is paid.
- [lifecycle-churn.md](lifecycle-churn.md), free to paid, keeping upgraded users.
- [aso-strategy.md](aso-strategy.md), mobile subscription paywall, the app store side.
- [offers-design.md](offers-design.md), upsell modal, discounts that do not backfire.
