# Launch week and launch-day run sheet

Decide whether several releases deserve a themed launch week, build its single hub page and daily drops, and run each public drop with an evidence-backed checklist for product, status, support, recovery, approved proof and publishing.

Keywords: launch week, launch day, launch day checklist, daily drops, launch hub, go no go, stop condition, rollback plan, support coverage, status page, social proof queue, release day, 런칭 위크, 출시일, 출시 당일 체크리스트, 롤백 계획, 고객 지원 대기, 출시 허브

The overall plan is in [launch-strategy.md](launch-strategy.md).

## When a launch week fits

Use one when several improvements are truly ready and serve one audience and one story. One useful release gets one launch day. Do not stretch it into five thin announcements, and never hold back a needed fix to fit a marketing calendar. Some developer platforms run launch weeks well: daily coordinated drops that all lead back to one page. Treat that as a pattern to adapt, not a promise of their results.

## One hub page

Give the week a stable address that holds the theme, the dated schedule with its time zone, the current availability of each item, links to every live announcement, demo and docs page, and one next step for the intended buyer.

- Label each item honestly as beta, waitlist, limited rollout or generally available. Never present an unshipped feature as usable today.
- Link every daily post, email, partner mention and demo back to the hub. Update it as each drop goes live, and keep the recap and working links after the week ends.
- Use consistent campaign tags, and define the conversion event before the first post ([tracking-conversion-setup.md](tracking-conversion-setup.md)).

## Daily drops

An example five-day shape, not a required cadence:

| Day | Theme | Evidence and next step |
|---|---|---|
| 1 | The main customer problem and the core release | A working demo; try the main workflow |
| 2 | A deeper workflow | Walkthrough and docs; finish the next useful task |
| 3 | An integration or ecosystem change | Real setup steps; connect or test it |
| 4 | Customer use or practical proof | A permissioned example; reproduce the result |
| 5 | Recap, questions and next steps | Every shipped link; pick the right starting point |

For each drop name an owner and a backup, the readiness evidence, the public asset, channel drafts, the support window and the stop condition. Fit the schedule to what is actually ready. Fewer days, or a single announcement, is better when it tells a clearer story.

## Launch-day checklist

Run it for the main launch and for each daily drop. A ticked box needs evidence and an owner. An unknown on a critical path is a go or no-go decision, not an assumed pass.

### Before announcing

- Product and links. Walk the promised workflow, signup, checkout where it applies, docs, pricing and the phone experience. State eligibility, rollout limits and known restrictions in the announcement itself.
- Status. The status page address works and someone can update it. The team can see errors and the launch's critical user actions. The escalation route is tested and an incident owner is named ([../ship-it/incident-response.md](../ship-it/incident-response.md)).
- Support. Primary and backup responders with time zones, staffed hours, access to the inbox and community, an FAQ and a handoff plan. Tell users when to expect a reply.
- Recovery. Engineering confirms a tested rollback or recovery path, the last good release and who can act. Check data and migration compatibility, since rolling back code does not undo database changes. Agree the error or business-impact conditions that stop the rollout ([../ship-it/canary-and-rollback.md](../ship-it/canary-and-rollback.md)).
- Proof queue. Approved customer quotes, demos, case links and answers to likely questions. Keep source, permission, attribution and verified numbers with each item. Mark drafts as drafts. Never invent praise, imply permission or reveal private customer details.
- Publishing. Review scheduled posts and emails, owners, time zones, tracking links and the ability to pause the queue. Confirm authorization for each public channel and any spend. A checklist is not permission to publish.

### During

- Check that the release and the hub are live before each announcement goes out.
- Watch errors, key funnel events, support volume and public questions against a pre-launch baseline.
- If the stop condition is met, pause the next drop and queued promotion, route recovery to its owner and publish accurate status through the agreed incident process.
- Answer relevant questions from the approved proof queue. Keep answers tied to what is available now, and log repeated confusion for the docs or product owner.

### Closing the day

- Hand off open incidents and support threads with an owner and the next update time. Confirm tomorrow's readiness before leaving its promotion scheduled.
- Update the hub and docs for actual availability, known issues and working links.
- Record qualified signups, activation, sales or pipeline and feedback by source, next to reach. Treat recent revenue and retention cohorts as pending until their windows close ([../data-analysis/campaign-performance-report.md](../data-analysis/campaign-performance-report.md)).

Headless default: when nobody can confirm recovery, support or publishing permission, deliver the run sheet with those lines marked unconfirmed and the drafts unsent.

## Related

- [launch-strategy.md](launch-strategy.md), launch plan, phases and channels.
- [launch-site-qa.md](launch-site-qa.md), launch day, site checks at the switch.
- [social-build-in-public.md](social-build-in-public.md), launch, sharing progress in public.
- [../ship-it/launch-checklist.md](../ship-it/launch-checklist.md), rollback plan, the engineering go and no-go.
- [../ship-it/feature-flags-and-rollout.md](../ship-it/feature-flags-and-rollout.md), limited rollout, staged availability.
