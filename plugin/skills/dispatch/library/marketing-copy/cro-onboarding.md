# Onboarding and activation

Get new users to their first real value fast and keep them coming back, covering time to value and the minimum path to value, the psychology behind progress, the onboarding toolkit, choosing an activation model, finding the activation moment with honest cohorts, first-run flows, checklists, empty states, tours, email coordination, stalled users, measurement and experiments.

Keywords: user onboarding, activation, aha moment, time to value, minimum path to value, first run experience, onboarding checklist, empty state, product tour, activation rate, free trial model, stalled users, 사용자 온보딩, 활성화, 아하 모먼트, 가치 도달 시간, 온보딩 체크리스트, 빈 상태 화면, 제품 투어

The signup flow itself is in [cro-signup.md](cro-signup.md), onboarding emails in [lifecycle-email-sequences.md](lifecycle-email-sequences.md) and upgrade prompts in [cro-paywalls.md](cro-paywalls.md).

## First understand

The product (type, business or consumer, core value), the activation definition (which action shows a user "gets it", within what window) and the current state (what happens right after signup, where people drop). Ask for the activation rate target and any cohort comparison of retained versus churned users.

Count users at each step (signup, each setup step, activation, retention), compute the drop between steps and start where the loss is biggest. For example 100, 80, 60, 40 and 25 percent point first at the 20-point drops in the middle steps; confirm with the actual counts.

Headless default: if the activation event is unknown, propose a candidate tied to the core value (for example first project created and a teammate invited), label it a hypothesis, and recommend the cohort check below before building around it.

## Principles

1. Time to value is everything. Remove every step between signup and core value, designing the minimum path to value: the fewest steps to experience enough value to decide with confidence, not the fastest path to any value and not a full feature tour.
2. One goal per first session; advanced features wait.
3. Do, do not show. Doing the thing beats learning about it. Default to no product tour: use an actionable empty state, one dismissible in-context prompt for the next useful action, and a short checklist tied to activation.
4. Progress creates motivation. Show advancement, celebrate completions, keep the path visible.

## The minimum path to value

Every step, field and option is another decision, and decision time grows with the number of choices (Hick's law). The source reports that 40 to 60 percent of free trial signups leave after one session and 75 to 80 percent of trial abandonment happens on day one (unverified), so the margin is about one session.

1. Inventory every step between signup and value (screens, fields, clicks, confirmations, permission prompts, empty states). Teams often undercount by half.
2. Remove the nonessential. If the user does not have to do it to reach value now, cut, defer, prefill or make it skippable. Configuration, profile completeness, advanced settings and nice-to-know education are almost never essential.
3. Reconstruct in value-first order, then measure step completion and time to value and cut again. The first rebuild is a hypothesis.

Patterns often cited: a payments platform where a real charge works after a few lines of code, a scheduling tool with three steps to a shareable booking link, and a workspace tool that starts nearly empty and reveals features as needed. All reach a usable outcome fast and hide complexity until asked.

## Psychology behind progress

- Endowed progress. People finish faster when progress is already started for them, so open a checklist with a step completed on their behalf. The source claims about 40 percent better completion (unverified; the classic loyalty card study showed a large effect).
- Peak and end. People remember the most intense moment and the ending, so engineer a clear high point and end sessions positively.
- Just-right difficulty. Motivation peaks when tasks sit at the edge of ability, achievable but not trivial.
- Motivation, ability and prompt must meet at the same moment for a behavior to happen (a well-known behavior model). If a step is not happening, raise motivation, make it easier or time the prompt better.
- Boosters and blockers. Treat onboarding like a race track: add boosters (prefilled data, templates, quick wins, celebrations) and remove blockers (required fields, dead ends, confusing empty states). More in [psychology-principles.md](psychology-principles.md).

## The toolkit

Use the fewest components that reach value: short welcome forms capturing role or goal; first-run screens pointing to one action; drip emails with one idea each; skippable tutorials; videos for complex workflows; help docs; onboarding calls for complex or high-value accounts; getting the user's real data in so value feels real; checklists; and empty states that guide the first action.

## Choosing an activation model

Pick how users experience value before paying before designing the flow, and judge activation by lead-to-customer conversion and 90-day retention, not signup volume.

1. Freemium. A free tier that never expires, best when it delivers real value and naturally hits limits; the risk is giving away so much nobody needs to pay.
2. Free trial of 3, 7, 14 or 30 days. Short trials force fast value; longer ones suit complex setup. Requiring a card is a trade-off to test: it adds friction and changes who enters. A revenue analytics vendor's 2026 report on 200 business products found card-required trials converting about 30 percent of trials to paid, over five times no-card trials, but on fewer signups and observationally (unverified). Decide on visitor to paid: 10 percent signup times 10 percent trial conversion is 1 percent, while 3 percent signup times 25 percent is 0.75 percent despite the higher trial rate (lab-checked, illustrative). Include refunds, early churn, support cost and net contribution, and where practical randomize disclosed trial terms and wait for complete follow-up.
3. Paid trial, often 7 to 10 dollars for seven days, filtering out tire-kickers and collecting payment details.
4. Money-back guarantee at full price, which works when value arrives before the refund window closes.
5. Consultation or white-glove, where a demo, call or hands-on setup gates access; expensive but strong for high-price, complex products.

Your market chooses the model more than you do: price, buyer sophistication, sales complexity, time to value and competitor norms constrain it. A cautionary contrast: one note-taking product gave away so much free that free became a destination, while a workspace product let users feel value and then hit meaningful limits on blocks, members and features. The free experience should hook, not satisfy. Pricing choices are in [pricing-strategy.md](pricing-strategy.md).

## Finding the activation moment

1. Set signup as time zero, an early activation window and a separate later retention outcome (for example actions in the first seven days and return activity in week four), sized to the product's cadence.
2. Include every eligible signup with full follow-up through the retention window. Show recent immature cohorts separately; never count them as churned, and never restrict the denominator to users who already activated.
3. Compare only actions inside the early window. A week-four return cannot also predict week-four retention.
4. Treat strongly correlated actions and frequency thresholds as hypotheses. Report counts, uncertainty and segments by acquisition source and product, and confirm on a later mature cohort.
5. Test whether an intervention that drives the action improves later retention or conversion, since correlation does not prove forcing the action causes retention ([../data-analysis/funnel-analysis.md](../data-analysis/funnel-analysis.md)).

Examples: project tools, create a project and add a teammate; analytics, install tracking and see a first report; design tools, create and export or share; marketplaces, complete a first transaction. Measure the share reaching activation, time and steps to it, and activation by cohort and source.

## First-run flow

| Approach | Best for | Risk |
|---|---|---|
| Product first | Simple, consumer and mobile products | A blank, overwhelming start |
| Guided setup | Products needing personalization | Friction before value |
| Value first with sample data | Products that can show demo data | May not feel real |

Whichever you choose, give one clear next action, no dead ends, and progress for multi-step setups.

Checklists suit several required setup steps and self-serve business products. Use three to seven items ordered by value with quick wins first, mark progress only from completed product actions (reading tour slides is not activation), show a progress bar, celebrate completion and allow dismissal.

Empty states should explain what the area is for, show what it looks like with data, offer one clear action to add the first item, and optionally prefill example data.

Tours. Skip an automatic modal tour by default; complexity alone is not evidence one is needed. Start with the empty state and one in-context prompt, revealing the next prompt after each action rather than stacking overlays. Break the default only when usability sessions, support patterns or funnel data show a concrete step people cannot complete, then test a short optional tour against the simpler flow and keep it only if it improves activation or time to value without hurting later retention (tour completion alone is not a win). Keep tours to three to five steps, dismissible, shown at the obstacle or on request, never blocking the first useful action, and not repeated for returning users.

## Email and stalled users

Trigger emails: a welcome at once, incomplete onboarding at 24 and 72 hours, a celebration with the next step on activation, and feature discovery around days 3, 7 and 14. Emails reinforce in-app actions rather than duplicate them, drive back with one specific action and use what the user has done.

Define "stalled" (days inactive, incomplete setup) and recover with an email sequence reminding value and offering help, an in-app welcome back that picks up where they left off, and personal outreach for high-value accounts ([lifecycle-churn.md](lifecycle-churn.md)).

## Measurement and output

Track activation rate, time to activation, onboarding completion, retention at days 1, 7 and 30, step completion, drop-off points, feature adoption and support requests during onboarding.

Audit output lists each finding with impact, recommendation and priority, led by the biggest drop step. A flow design gives the activation goal, the step-by-step flow, checklist items, empty state copy, email triggers and a measurement plan. Common shapes: business software runs setup wizard, first value action, team invite, deeper setup; marketplaces run profile, browse, first transaction, repeat; mobile apps run permissions, quick win, notification setup, habit loop; content platforms run follow or customize, consume, create, engage.

## Experiments

- Friction. Verification during versus after onboarding; empty states versus sample data; templates; faster account linking; fewer required steps; optional fields; skip options.
- Sequencing. Different orders; highest value first; hard steps later; one path versus branching; quick start versus full setup.
- Progress. Progress bars; three to five versus five to seven checklist items; badges and rewards; completion messages; starting at 20 versus 0 percent; celebrations.
- Guidance. Interactive versus video tours; tooltip versus modal; self-paced versus guided; tour length; automatic versus user-started; button text, placement, contrast and stickiness; hotspots, coachmarks, feature announcements, contextual help and search.
- Personalization. Paths by role, goal, industry or experience level; role dashboards; a use-case question; personalized welcome, examples, recommendations, templates, highlighted features and benchmarks.
- Quick wins and motivation. "Complete your first x"; success messages; milestones; next-step suggestions; showing what they achieved; previewing success; streaks, leaderboards where fitting, rewards and progressive unlocks.
- Support. Free onboarding calls; contextual help; chat; proactive outreach to stuck users; self-serve resources; early community access.
- Email. Founder welcome versus generic; behavior triggers; timing and frequency; short tips; video; subject lines; personalization depth; one clear action; proof; trial reminders; plain versus designed. Feedback: when to ask a loyalty score, a "what is stopping you" question, thumbs up or down on features, survey timing and incentives.
- Re-engagement. Timing, human versus automated outreach, a shorter path for returners, a discount or extended trial, asking what blocks them, a live walkthrough; a welcome-back message, resume progress, what changed while away, a fresh start option, trial time remaining.
- Technical. Load speed, progressive loading, offline use, graceful errors; touch targets, swipe navigation, fewer screens, mobile inputs, timing of permission requests; screen reader support, keyboard navigation, contrast and font size.

## Related

- [cro-signup.md](cro-signup.md), first run experience, the step before onboarding.
- [cro-paywalls.md](cro-paywalls.md), activation, asking for payment after value.
- [lifecycle-email-sequences.md](lifecycle-email-sequences.md), stalled users, onboarding email series.
- [../data-analysis/funnel-analysis.md](../data-analysis/funnel-analysis.md), activation rate, funnel and cohort analysis.
- [psychology-principles.md](psychology-principles.md), aha moment, behavior principles behind the design.
