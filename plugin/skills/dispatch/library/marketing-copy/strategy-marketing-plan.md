# Marketing plan: the method

How to build a full 12-month marketing or go-to-market plan for a client, an advised company or your own product, from intake to a checked, shareable document.

Keywords: marketing plan, growth plan, go-to-market plan, gtm plan, 12-month roadmap, 90-day plan, annual marketing plan, fractional cmo, marketing strategy, plan intake, open decisions, marketing as investing, prioritize initiatives, 마케팅 계획, 마케팅 플랜, 마케팅 전략, 연간 마케팅 계획, 그로스 플랜, 시장 진출 전략, 90일 로드맵, 마케팅 로드맵, 마케팅 기획서

## When to use this

- Someone asks for a marketing plan, growth plan, go-to-market plan, fractional CMO plan, `AARRR` plan, or a 90-day plus 12-month roadmap.
- A founder needs one roadmap to share with the team or with investors.
- Scattered work (keyword research, a voice doc, audit notes, onboarding analysis) needs to become one coherent plan.
- A scored audit exists and needs to be turned into a sequenced action plan.
- Several initiatives compete for a fixed team and budget, and someone has to decide the order.

Do not use it for a single-channel execution document (go to the channel topic, for example [ads-strategy.md](ads-strategy.md) or [lifecycle-email-strategy.md](lifecycle-email-strategy.md)). Do not use it when the person wants ideas without a commitment to a plan (use [ideas-library.md](ideas-library.md)). When positioning is missing or contested, do that first with [positioning-product-marketing.md](positioning-product-marketing.md), because every section of the plan rests on it.

## What the deliverable is

One Markdown document of 13 sections, the kind a fractional CMO presents to founders. It must be specific to this company, cover every tactical surface (including what is deliberately skipped), and be honest about what the current team and stack can execute. The section-by-section template is in [strategy-plan-template.md](strategy-plan-template.md). A condensed fictional plan is in [strategy-worked-example.md](strategy-worked-example.md).

Length. A comprehensive plan usually runs 8,000 to 12,000 words. An early company with a small surface can be shorter. A company with years of history to acknowledge can be longer. Dense, never padded. If a section has nothing to say, say so in one line, such as "Q4 or later, outside this 12-month plan."

Format. Section headings are level-two Markdown headings so the plan pastes cleanly into a wiki. Use tables for anything structured (owners, idea bank, ops stack). Refer to other sections as "see section 5".

## The beliefs behind every plan

The funnel stages give the plan its structure. These beliefs give it its spine. The executive summary and the strategic frame should read as if the author holds them.

1. **Marketing works like investing.** Treat the plan as a portfolio of assets that compound, not a calendar of campaigns. Prefer buy-and-hold assets (search content, a newsletter, a community, a referral loop) over one-off spikes. Diversify so no single channel carries the plan. Staying in the market beats timing it.
2. **No silver bullet, many small pellets.** No single move fixes growth. The plan wins by stacking many small assets that compound. Distrust any recommendation sold as the one thing.
3. **One asset, many returns.** A good cornerstone piece can rank in search, earn links, feed the newsletter, seed social posts and become a talk. When you sequence moves, prefer the ones with the most reuse downstream.
4. **Attention is earned, not bought.** You audition for attention by being worth it. Results are not deterministic, since the same input can give different outputs, so run a portfolio of bets and double down on what works.
5. **Hope is not a line item.** Every move names its mechanism and its leading indicator. "Post more and see" is not a move. If you cannot tie a move to a measure, label it an experiment and give it a kill criterion.

## The market-quality gate

Before planning how to market, check what is being marketed. Score the core problem on two axes. Size is how painful or valuable the problem is when it happens. Frequency is how often the customer feels it.

| | Rare | Frequent |
|---|---|---|
| Large problem | Winnable but costly to stay top of mind. Long cycles, heavy retargeting. | Best quadrant. Marketing compounds here. |
| Small problem | Weakest. Hard to justify attention or spend. | Habit-forming, but churns easily on price. Needs strong retention. |

Name the quadrant in the strategic frame. If the product sits in a weaker quadrant, say so plainly. It limits realistic acquisition cost, channel mix and budget math, and it belongs in the open decisions rather than hidden. When the gate raises "is this market big enough?", size it with [strategy-market-sizing.md](strategy-market-sizing.md).

## Procedure

### Phase 1. Intake and research

Goal. Enter drafting with enough facts to write every section without guessing.

1. **Set up a working folder.** Default to `marketing-plans/<client-slug>/` inside the working directory, unless the owner named another place. Build the slug only from the client name, lower case, letters, digits and hyphens. Reject `..`, slashes and absolute paths, and never read or write outside that folder. On a shared machine this keeps one client's figures out of another client's work. Inside it keep `materials/` (files the client gave you), `research.md`, `progress.md`, `sections/01.md` to `sections/13.md`, and `final_plan.md`.
2. **Check state before doing anything.** No folder means a fresh plan. A folder without `research.md` means intake was interrupted, so resume intake. `research.md` without `progress.md` means drafting has not started, so start at section 2. A `progress.md` in the drafting phase means resume at the first unchecked section. A finalize phase means re-run the final pass. A finalized plan is never silently overwritten. Ask whether to revise it as the next version, start a fresh folder, or reopen one section. Headless, create the next version and say so.
3. **Read every material.** Pitch deck, positioning or voice doc, customer research, analytics or app store snapshots, lifecycle email inventory, any prior scored audit, keyword research, kickoff call notes, founder notes. Write key facts into `research.md` as you read.
4. **Pull live data where it is connected.** Web analytics for traffic by channel and conversion events, billing for revenue, churn and plan mix, the app store console for the install to trial to paid funnel, the email platform for flow inventory and rates, the storefront for product page conversion, order value and repeat rate, the code host for what is stale. Do not ask people to paste numbers you can read yourself.
5. **Run the structured intake for every gap.** The ten topics are below. Headless, fill what the materials support, mark every unknown as `[TBD, confirm with team]`, and carry it to the open decisions.
6. **Score the current state.** Use the 17-area rubric in [strategy-current-state-audit.md](strategy-current-state-audit.md). If a scored audit already exists, import its scores instead of redoing the work.
7. **Write `research.md`** with the template below, then move to drafting.

### The ten intake topics

1. **Company overview.** What the company does in one sentence, in the founder's words. The primary product and any other products, tiers or SKUs. Live, beta or pre-launch. For a beta, any throttling and the date of general availability.
2. **Ideal customer.** Who it is for in one sentence. What they say they want and what they actually want. Their stated problem and their real problem. The exact demographics or firmographics that fit.
3. **Funnel today.** Signups, activations, paid conversions, retention. Where the funnel narrows (top, middle or bottom) and the single biggest leak.
4. **Funding.** Current round, total raised, burn and runway, any active raise and when it closes, notable investors, and whether the planner's engagement may be mentioned in pitches.
5. **Team.** Each founder and what they own. Everyone else who touches marketing and what they own. Advisors, agencies, contractors, fractional people. The obvious gaps. Whether the current marketing owner is pi-shaped (two deep skills), T-shaped (one deep skill) or tactical only. See [strategy-budget-team-stack.md](strategy-budget-team-stack.md).
6. **Budget.** Monthly spend split into paid media, tools, retainers and headcount. The funding tier it maps to (see [strategy-growth-stages.md](strategy-growth-stages.md)). What unlocks when the next round closes. Blended acquisition cost if known, counting salaries, content, tools and retainers, not ad spend alone. Average revenue per account and annual retention, so the budget math can run.
7. **Channels by funnel stage.** Acquisition channels (organic search, paid search, paid social, content, social, partnerships, events, PR, ambassadors) each marked live, paused or never tried. Activation surfaces (signup, onboarding, paywall, first session, store listing). Retention (lifecycle email, in-app prompts, churn by cohort). Referral (any program, attribution, inbound interest). Revenue (pricing, plan mix, recent tests).
8. **Already done.** Launches and dates, press and who covered it, content pillars or cornerstone pieces, partnerships, awards and certifications, notable customers, past advisors.
9. **In flight and stuck.** What is drafted but not shipped and why. What has been "almost ready" for months. What blocks each item. What is broken or doing harm.
10. **Strategic posture.** The one thing to fix this quarter and the one thing to ignore this quarter, both in the founder's words. What investors or the board ask about most. Constraints not visible elsewhere (legal, partner, brand).

The two posture questions are the most useful questions in the intake. Ask them even when you skip others.

### Research record template

```markdown
# <Client>, marketing plan research record

Date: YYYY-MM-DD
Author: <planner>

## Company snapshot
- One-sentence description
- Stage (pre-seed, seed, Series A ...)
- Product status (beta, general availability)

## Ideal customer
- Primary customer
- Stated problem versus real problem
- Demographics or firmographics

## Funnel today
- Current numbers
- Where it narrows
- Biggest leak

## Funding
- Total raised, current round status, runway

## Team
- Founders and what each owns
- Marketing surface by person
- Gaps

## Current marketing budget
- Monthly total, line by line, tier it maps to

## Channels by funnel stage

## Already done (to acknowledge in the plan)

## In flight and stuck (with blockers)

## Strategic posture
- Top priority, top thing to ignore, investor pressure points, constraints

## Current-state scores
(17 areas, or the imported prior audit, with "scored from materials" if you scored it)

## Materials read
(file list and date read)
```

### Phase 2. Draft section by section

1. Create `progress.md` with the phase, the current section, the plan version, the last update time, a checklist of sections, the list of approved section files, and a notes area for blockers.
2. Draft sections in the order 2, 3, 4 ... 13, then section 1 last. The executive summary depends on every other conclusion. The final document still presents sections 1 to 13 in order.
3. For each section, draft from the template, then (when someone is present) show it and ask whether to approve, adjust or expand. Iterate until confirmed. Headless, apply the "is this section done" test from the template yourself.
4. Save each confirmed section as its own file (`sections/02.md` and so on). These files are what makes the work resumable.
5. Tick the section in `progress.md` and move on.
6. Check voice on every section. If the client has voice rules (word lists, button rules such as "never pressure", tone), every section obeys them. A draft that breaks the voice gets rewritten before anyone sees it. See [brand-voice-discovery.md](brand-voice-discovery.md).

Section notes.
- The funnel sections (4 to 8) all use the same inner shape. Current state, the plan as numbered moves, 90-day moves, 12-month outlook, and who and what executes it (skills, tools, people). Never drop the last part. It is what keeps the plan honest about capacity.
- The operations stack (section 11) is built from [strategy-marketing-operations.md](strategy-marketing-operations.md) plus the moves named in sections 4 to 8.
- The idea bank (section 12) is built from [strategy-idea-bank.md](strategy-idea-bank.md) plus this client's filters.
- Open decisions (section 13) are ranked by impact. The appendix only lists documents the team can actually open.

To redo one section, untick it, delete its file and draft it again. To start over, move the old folder to an archive first rather than overwriting it.

### Phase 3. Compile, verify, share

1. Set the phase to finalize. Join the section files in order 1 to 13 into `final_plan.md`. Add a title block (prepared by, for, date, status "Draft v1 for team review") and a closing line.
2. Run the verification pass.
   - **Cross-references.** Every idea, topic or skill the plan names exists, or is marked as an outside dependency.
   - **Tools.** Every tool in the operations stack exists in the client's stack per the intake, or is marked "future, not yet connected".
   - **Paths.** No machine-specific paths (a home folder or a drive letter). Replace them with descriptions or repo-relative paths.
   - **Voice.** One last read against the voice rules.
   - **Open decisions.** Every unknown and every "TBD" from intake appears in section 13, not buried in the body.
   - **Acknowledgement.** Every item in "already done" is acknowledged somewhere in the plan.
3. Report where the file is and its rough word count.
4. Sharing. Plans hold confidential budgets, metrics and funding details. Publish to a shared repository only with explicit client permission for that audience, and only after you confirm from the repository's metadata that it is private (never infer it from a name). A general "yes, publish" is not enough. If either check fails, keep the plan local and say what is missing. When both pass, copy the plan, switch appendix links to repo-relative paths, commit and give the link.
5. Set the phase to finalized so later runs cannot overwrite it silently.

## What every plan must customize

A generic plan is a failed plan. Each of these must be specific, or appear in the open decisions.

1. **Current budget.** Exact monthly spend by line (paid, tools, headcount, retainers), blended acquisition cost including salaries, content, tools and retainers, and current spend as a share of annual recurring revenue.
2. **Unit economics.** Average revenue per account, annual retention, lifetime value. These drive the budget math in sections 8 and 10.
3. **Team and surface area.** Every person who touches marketing and what they own, and whether the strategic owner is pi-shaped, T-shaped or tactical only.
4. **What the client is doing now.** By channel, each marked working, not working or unknown.
5. **What they already did.** Launches, press, content, partnerships. Never write a plan that ignores work the team is proud of.
6. **Growth phase.** Under $10K annual recurring revenue, $10K to $100K, $100K to $1M, or above. Each phase has its own binding constraint. See [strategy-growth-stages.md](strategy-growth-stages.md).
7. **Funding milestones.** When the next round closes, which budget tier it unlocks, and what comes online (first hire, paid channels, agency).
8. **Who executes each move.** Every move names the skill, role or topic that does the work.
9. **Which tools make it doable.** Every move names the tool or connection that lets the current team execute it without a new hire.

An unknown acquisition cost is the highest-impact open decision, because every revenue projection depends on it.

## Defaults for headless runs

- No owner to ask. Draft every section from materials, mark each assumption inline, and list every unknown in section 13. State the chosen reading in the report.
- No numbers at all. Do not invent them. Build the plan around funnel shape and qualitative evidence, write `[TBD]` where a number belongs, and make "instrument the funnel" a week-one move.
- No budget given. Assume the lowest funding tier (organic only) and show the paid layer as a future unlock.
- No voice doc. Infer voice from the client's best existing copy, write the inferred rules into section 2, and flag them for confirmation.
- Never override a direction or a limit the owner stated, even when the plan would be stronger without it. Record the tradeoff as an open decision instead.

## Quality bar

Signs of a good plan.
- Every move names the funnel stage it serves.
- Every recommendation rests on this client's real budget, team and channels.
- The 90-day roadmap has owners, not just actions.
- The funding section explains what changes when the next round closes.
- The operations stack names the skill and tool behind each move.
- The idea bank shows what is not being done and why.
- The executive summary stands alone and could go into an investor update.
- Open decisions are explicit.

Failure modes.
- Tactics listed without sequence.
- Moves the team cannot execute at its current size.
- Paid budget assumed before the round closes.
- Uncomfortable metrics (churn, low activation) glossed over instead of named.
- Generic lines such as "build a community" or "improve search" with no specific move.
- Copy that ignores the client's voice rules.
- Padding with ideas or tools the client does not need.
- Ignoring work the team already did.
- Skipping intake. A plan written without it will not survive the first meeting with the founder.
- Guessing a number (revenue, retention) instead of marking it to confirm.
- A mid-raise client with no explanation of what the round buys. Without it the plan is a wish list.

## Tone

Write for founders who are sharp, busy and skeptical of marketing talk. Sound like a thoughtful colleague, not a slide writer. Direct claims, named tradeoffs, explicit assumptions. When unsure, name the open question. The executive summary should take a minute to read. The rest should reward a careful reader. Run the `plain-writing` check on the final text.

## A compact working method for early, low-budget companies

When the company is pre-product-market-fit or bootstrapped (roughly zero to $1M annual recurring revenue), lean on these rules inside the plan.

- Organic first. Content, search and community come before paid channels. Paid ads without product-market fit mostly burn money.
- One channel, mastered, then expand. Pick one primary and one secondary channel. Never spread across seven.
- Build distribution before you need it.
- Every dollar has a hypothesis and a measurement plan.
- Keep acquisition cost below a third of lifetime value. Paid becomes viable only after product-market fit, proven retention and that ratio.
- Ignore impressions, followers and engagement unless they connect to revenue. Track acquisition cost, lifetime value, payback period and organic traffic growth.
- Kill experiments fast. No signal in about two weeks means move on, unless the test needs a longer window to reach its sample size (see [measure-sample-size.md](measure-sample-size.md)).
- Every content piece answers a real question, ships with a distribution plan, and ends with a next step (signup, trial, newsletter).

The channel evaluation and conversion audit procedures that go with these rules are in [strategy-aarrr-and-measurement.md](strategy-aarrr-and-measurement.md).

## Related

- [strategy-plan-template.md](strategy-plan-template.md), marketing plan template, the 13 sections this method fills.
- [strategy-worked-example.md](strategy-worked-example.md), marketing plan example, a full fictional plan built with this method.
- [strategy-current-state-audit.md](strategy-current-state-audit.md), marketing audit, the scoring used in section 3.
- [strategy-aarrr-and-measurement.md](strategy-aarrr-and-measurement.md), `AARRR`, how moves are tagged and measured.
- [strategy-growth-stages.md](strategy-growth-stages.md), funding stage, phases and capability unlocks.
- [strategy-budget-team-stack.md](strategy-budget-team-stack.md), marketing budget, budget methods and the first hire.
- [strategy-market-sizing.md](strategy-market-sizing.md), market size, the check behind the market-quality gate.
- [strategy-marketing-operations.md](strategy-marketing-operations.md), operations stack, who and what executes each move.
- [strategy-idea-bank.md](strategy-idea-bank.md), idea bank, section 12.
- [strategy-business-models.md](strategy-business-models.md), business model, how emphasis changes by company type.
- [positioning-product-marketing.md](positioning-product-marketing.md), positioning, the foundation the strategic frame builds on.
- [ideas-library.md](ideas-library.md), marketing ideas, the tactic menu.
- [../write-plan.md](../write-plan.md), plan, general planning discipline.
