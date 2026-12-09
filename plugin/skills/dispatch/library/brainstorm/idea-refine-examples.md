# Idea refine examples

Three worked sessions that show the rhythm of refining an idea. A vague early concept, a feature inside an existing product, and a process change with no product at all.

Keywords: ideation example, worked example, brainstorm session example, restaurant idea, real-time collaboration, retrospective format, one-pager example, variations example, not doing list example, product idea example, 아이디어 예시, 브레인스토밍 예시, 실전 예제, 레스토랑 아이디어, 실시간 협업, 회고 개선, 한 장 요약 예시

Study the rhythm and the moves, not the content. The same method fits a startup concept, a feature and a process.

## Example 1. A vague early concept, all three phases

The request. Help small local restaurants compete with the big delivery apps.

Phase 1, restate. How might we give independent restaurants the reach and convenience diners expect from delivery apps, without a model that eats their margin and their brand?

Sharpening questions. Which part of "compete" (finding customers, delivery, ordering experience, loyalty, or fees)? Built for the owner, the diner, or both? Software, a co-op, something physical?

The answer. For owners. The pain is the 25 to 30 percent commission they pay the apps, and they feel they cannot leave because that is where the customers are. Software, but open.

The reframe. The problem is not delivery. It is dependency. The apps own the customer relationship, and restaurants rent access to their own customers at almost a third of the revenue. That is the lever.

Six variations, each with its lens and bet.

1. Direct ordering kit. Branded ordering by web or text so restaurants move existing customers off the apps. The bet is that people who already know a place will order direct if it is easy. No need to win discovery, only reordering.
2. Inversion. The diner pays a small premium for direct orders and the restaurant pays no commission, framed as supporting a local spot. The bet is that enough diners will pay one or two dollars more.
3. Constraint removal. Drop delivery. Most of the cost is delivery, so solve ordering and pickup only. Works in dense areas.
4. Combination. A co-op of 20 to 50 nearby restaurants sharing a platform and cross-promoting. A neighborhood can afford marketing one place cannot.
5. Audience shift. Build only for each restaurant's regulars. A one-tap "your usual?" reorder. The bet is that a fifth of customers bring most of the revenue and they do not need an app to find the place.
6. Expert lens. Owners are in the kitchen, not at a dashboard, so anything they must manage will fail. It has to run itself. Text regulars who have not ordered in two weeks, post the daily special, handle reorders.

The agent points out that 5 and 6 combine into something narrow. Not a platform. A reorder and retention tool for a restaurant's best existing customers.

Phase 2. The person likes 5 and 6, finds 1 necessary but boring, and 4 interesting but complex. They want 1, 5 and 6 together.

Direction A, a "regulars engine" (5 and 6).

- Core bet. The top fifth of customers will order direct if it is effortless and personal. The restaurant does not need new customers. It needs to stop paying commission on the ones it has.
- Value. High and immediate. A regular spending 30 dollars a week saves the owner about 400 dollars a year in fees. Fifty regulars come to about 20,000 dollars a year, which matters to a small restaurant.
- Feasibility. Medium. Ordering and payment are commodity. The hard parts are finding and enrolling regulars without manual work, and the cold start, since the order history lives on the apps.
- Differentiation. High for the niche. The apps optimize for discovery and drivers. Nobody optimizes for keeping regulars direct, and it is too small for the big players to care, which makes it a good wedge.
- Hidden assumptions. Regulars will use one more ordering method (most likely to be wrong). Owners will share contact details. Direct orders will not eat into dine-in.
- What kills it. Customers will not switch channels. Habit is strong, and the app is already on their phone.

Direction B, ordering kit plus retention (1 and 5).

- Core bet. Restaurants need both a channel and an engine to keep customers on it.
- Value. Higher ceiling, but only if both work together. The channel alone is commodity, since point-of-sale vendors already offer it. The engine alone has no channel.
- Feasibility. Lower. Two products, hoping they are better together.
- Differentiation. Medium. Each half has competitors.
- Hidden assumption. Bundling beats partnering, such as building the engine on top of an existing ordering product.
- What kills it. Scope. Building two things well is far harder than one.

The honest read. A is the sharper bet and B is safer but bland. A's biggest risk is channel switching, and a text-based reorder needs no new app, which may solve it. The agent also pushes back. Wanting the "necessary" piece first is how products lose focus. If the engine works, a branded channel can come later. Built first, it is just another ordering product.

Phase 3, the one-pager in short.

- Problem. How might we help independent restaurants keep their best customers ordering direct and stop paying 25 to 30 percent on the revenue that matters most?
- Direction. A regulars-only retention engine. Not a marketplace and not a full ordering platform. Owners already know who comes in every Tuesday. They need help moving those relationships off the apps, and the tool must run itself. Text first, since a message offering "your usual Thursday order" with a one-tap confirm beats any app install.
- Assumptions to test. Regulars will reorder by text instead of their app (5 restaurants, 20 regulars each, measure conversion over 4 weeks). Owners can list their top 20 to 30 regulars and share contacts (ask 10 owners). Saving 8 to 10 dollars per order motivates the setup effort (interview 10 owners about fee pain).
- Smallest version. Text-based reorders for regulars the owner picks. The owner adds name, phone and usual order in a 15-minute setup. The customer confirms by reply and pays by link. The restaurant gets the order by text or a simple screen. Pickup only. No discovery, no marketplace, no app.
- Not doing. Delivery (expensive, complex, not the core problem). Customer discovery (the apps' game, with budgets you cannot match). Branded apps or sites (commodity, and they do not change behavior). Menu management and point-of-sale integration (scope creep, a usual order needs no live menu). Analytics dashboards (the owner is in the kitchen, so send a weekly text summary instead).
- Open questions. The legal rules for marketing texts to customers. How to handle menu and price changes for a usual order. Whether the regulars list can come from existing sales data. The pricing model, per order or monthly.

## Example 2. A feature in an existing product, codebase aware

The request. Add real-time collaboration to our document editor.

Restate. How might we let several people work on one document at once in a way that feels natural, not chaotic?

The agent scanned the code first. A block-based editor, persistence over a REST API, and no WebSocket layer yet. Questions. What is the pattern, same paragraph at once, different sections, or one person editing while others comment? How many people at once? What is driving this now?

The answer. Two to five people, usually in different sections. Customers keep asking, and deals are being lost to a competitor because buyers assume any modern editor has it.

Two insights. The competitive framing suggests a checkbox feature, needed to stay in the running rather than to stand out, which limits how much to invest. And the document model stores independent blocks in a flat order (the agent cites the file and line), which helps, since conflicts are rarer at block level than at character level.

Five variations.

1. Block locking, the simplest path. Editing a block locks it for others, who see who is editing and can edit any other block. No conflict resolution. Add a "locked by" field and a WebSocket layer for presence.
2. Inversion, async first. Suggestions, comments and proposed edits the owner merges, as the main model. The bet is that for a few people in separate sections, async may be better than live.
3. Simplification, presence only. Show who is viewing which section, with no simultaneous editing. Possibly most of the value for a small part of the cost.
4. Combination, branches. Each person edits a branch of the document and merges later, building on the existing version history.
5. Ten times version. Several people describe what they want in a section and a model drafts a synthesis they iterate on. Radical and maybe early, but worth naming.

The agent's lean. Option 1 or 3, because the goal is closing deals, so ship the simplest thing that ticks the box. Option 1 gives real co-editing. Option 3 is cheaper but may not satisfy buyers who want "real time".

Phase 2 would weigh "minimum co-editing (1 or 3)" against "a collaboration model that sells (2 or 4)". Phase 3 would recommend block locking, with a Not Doing list of character-level merging with CRDTs (too complex), offline sync (not needed for a few users) and AI features (premature).

## Example 3. A process, not a product

The request. Our weekly retros have gone stale and people dread them.

Restate. How might we make retros useful enough that the team looks forward to them, instead of a meeting they sit through?

Questions. What exactly is stale, the format, the same voices, action items that never happen, repeated topics? How big is the team and who talks? Have you had a retro that worked, and what was different?

The answer. Eight people, three or four talk. The same went-well, went-badly, actions format for a year. Action items pile up and nothing changes, so people see it as theater.

The reframe. The action items are the real signal. If nothing changes afterwards, people rationally stop engaging. The meeting is not stale. It is broken at the output.

Six variations.

1. Fix the output, not the meeting. At most one action per retro, with an owner and a date set in the room. The next retro opens with a five-minute demo of it. If it was not done, that becomes the topic.
2. Inversion, no meeting. Written reflections during the week, a rotating facilitator who finds themes and proposes one change, and a 15-minute check to agree. The bet is that writing is more honest than speaking in a group.
3. Audience shift, for the quiet ones. Anonymous topics, dot voting, pairs before the full group.
4. Simplification, one question. A different single question each week, such as what slowed you down, or what the team should know that you learned.
5. Combination, experiments. Each outcome becomes a hypothesis ("we believe this change will improve that"), run for two weeks, then kept, changed or dropped.
6. Expert lens. Facilitators often say the main retro killer is lack of safety, not format. Start with an anonymous one-to-five team health score each week.

The tension the agent names. Options 1 and 5 fix the output. Options 2, 3 and 4 fix the input. Option 6 says both are symptoms of something deeper. It asks where the real bottleneck is.

Phase 2 would weigh effort (most cost nothing, just run the next meeting differently), risk (option 2 is the biggest change), and whether the problem is output or input. Phase 3 would recommend option 1 combined with option 3's anonymous topics as a free experiment. Not doing: new tools, elaborate facilitation, anything that needs budget. The first fix should take no prep and no money.

## What to notice

1. The restatement changes the frame. Compete becomes retain. Add collaboration becomes work together without chaos. Stale retros becomes broken output.
2. Questions diagnose before prescribing. Each one finds out which type of problem this is, and the answer changes every variation.
3. Each variation states why it exists. The lens label teaches the person to think this way.
4. The agent has opinions. It leans, recommends, and says what deserves more thought.
5. Phase 2 is honest. Weak differentiation and high complexity get named, and the agent pushes back on the person's own instinct when needed.
6. The output is something to do. Assumptions to test, a version to build, an experiment to run.
7. The Not Doing list does real work. Each item is something tempting, with a reason.
8. The method adapts. Code-aware ideas cite the architecture. A process idea yields free experiments, not products.

## Related

- [idea-refine-frameworks.md](idea-refine-frameworks.md) - lenses, How Might We; the method these examples apply.
- [idea-evaluation.md](idea-evaluation.md) - evaluation, one-pager; the template behind the phase 3 output.
- [premise-challenge.md](premise-challenge.md) - reframe; the restatements in these examples.
- [../retro.md](../retro.md) - retrospective; running the meeting from example 3.
- [../experiment-loop.md](../experiment-loop.md) - experiment, hypothesis; testing the assumptions each session lists.
- [../meeting-notes/running-the-meeting.md](../meeting-notes/running-the-meeting.md) - meeting format; running the retro from example 3.
