# Creative strategy, roadmap, retro and review page

Decide which ads are worth making, in what order and at what production cost, by reading three signal sources, ranking concepts by evidence, branching on account state, keeping a capacity-checked roadmap and running a monthly retro, then present a batch for approval on a review page.

Keywords: creative strategy, creative roadmap, ad concepts, evidence ranking, icebox, exploration vs scaling, production tiers, creative retro, monthly retro, creative brief, review page, stakeholder approval, 크리에이티브 전략, 소재 로드맵, 소재 회고, 제작 우선순위, 소재 승인, 광고 기획

## The loop

Signals, then evidence-ranked concepts, then a tiered and capacity-checked roadmap, then briefs, then production ([adcreative-process.md](adcreative-process.md)), then a monthly retro that feeds the icebox again. The agent runs it and a person decides.

## Step 1. Read three signals

One source alone misleads. The account shows what worked among things tried, customers show why they buy in their own words, and organic content shows what the audience chooses to watch unpaid.

| Signal | What to pull | Where |
|---|---|---|
| Account performance | Winners and losers by angle, hook and format, funnel metrics per concept, fatigue | Ad account reports ([adcreative-hooks-and-angles.md](adcreative-hooks-and-angles.md) funnel diagnostic) |
| Customers | Verbatim pain, desire and objection language, unexpected uses, who actually buys against who is targeted | Reviews, ad comments, sales calls, support themes ([research-customers.md](research-customers.md)) |
| External organic | Top unpaid content in the niche, its hooks, formats and vocabulary, competitor ads running long enough to presume they work | Social listening, ad libraries ([social-listening.md](social-listening.md), [competitors-teardown.md](competitors-teardown.md)) |

Cadence. A monthly deep dive of 60 to 90 minutes across all three, and a weekly 20-minute refresh of what changed. Every session ends in concepts, not notes. Every insight carries its receipt (the review, the ad's metrics, the post), or it stays out of the icebox.

## Step 2. Evidence-ranked concepts

A concept is one testable hypothesis, segment by motivation by angle by format, with evidence attached. "UGC for moms" is not a concept. "New-parent insomniacs (40 or more reviews mention 3 a.m. feeds), 'quiet enough not to wake the baby', before and after demo, POV night-shot video" is.

| Tier | Evidence | Weight |
|---|---|---|
| 1 | Your own converting ad with the same angle or segment | Strongest, iterate and extend |
| 2 | Recurring verbatim customer language | Strong, build new creative on it |
| 3 | Competitor creative running 60 or more days | Good, adapt the angle, never the ad |
| 4 | Organic engagement on the theme in the niche | Moderate, validate cheaply |
| 5 | A pattern from an adjacent category | Weak, icebox until corroborated |
| 6 | A team hunch with no external signal | Weakest, low-fi test or drop |

Evidence sets slot priority. Production tier is a separate call (validation strength, existing assets, capacity, risk), so even a tier-2 concept starts low-fidelity until it shows a funnel signal.

## Step 3. Branch on account state

Exploration, nothing new is working. Go wide with mostly net-new concepts across segments and angles, keeping iterations a small minority (iterating losers multiplies losers). Count any single-metric gain (hold rate, cost per click, conversion) as a hit worth pulling on, and iterate only on hits. Check the usual root causes: boring creative, an overcomplicated message, an unclear offer, or a too-narrow audience pushing costs up.

Scaling, one or more concepts convert profitably. Go deep on the winner while the window is open, with visually distinct variations of the same message (near-duplicates cannibalize reach and teach nothing), a remix lane of tonal re-executions, and sub-angle probes into the winning segment. Keep a small exploration allocation alive, since winners fatigue and the next winner is rarely an iteration. Move fast.

## Step 4. The roadmap

One living document.

```text
Icebox: every concept with evidence tier and source, nothing scheduled
This quarter: 2 to 4 themes chosen from the icebox, with why now
This month: concept, evidence tier, production tier, owner, status
```

| Production tier | Cost | What | Use for |
|---|---|---|---|
| 1, iteration | Hours | A new hook, caption or crop on an existing asset | Extending winners |
| 2, remix | Days | New creative from existing footage, assets or generation | Decent evidence or a first low-fi signal |
| 3, production | Weeks | A new shoot, creators, a full build | Only angles with own-account proof or a prior low-fi signal |

Capacity check. Count what the team or pipeline can produce at quality this month and roadmap to that number, cutting by evidence rank. Twenty concepts against eight of real capacity produce twenty compromised ads. Write one brief per concept (segment, motivation with verbatim source, angle, format, hook matrix rows, production tier, success metric).

## Step 5. Monthly retro

```text
Winners: concept, funnel numbers, and which element earned it
Losers: concept, where in the funnel it died, hypothesis
Metric wins: full-funnel losers with one strong metric (leads, not losses)
Learnings: patterns written back into the icebox as new or revised concepts
Kills: concepts retired, with reason
Next slate: a draft with updated evidence ranks
```

Rules. Judge concepts, not single ads (three failed executions say the concept is wrong, one says the execution was). Read the funnel, not only `ROAS`. Wait for enough data, since a two-day read is a coin flip ([ads-strategy.md](ads-strategy.md)). Every learning lands somewhere (icebox update, re-rank or kill). The scheduled version is the monthly creative retro loop in [loops-catalog-1.md](loops-catalog-1.md).

Failure modes. A slate built without reading the signals, iteration-heavy slates in exploration, ignoring capacity, a stakeholder's hunch jumping the queue as a full production, retros that change nothing, and putting the whole slate on winner variations so the pipeline is empty when it fatigues.

## The review page

When someone other than the operator must choose (a client, partner, stakeholder), present concepts on a self-contained web page rather than a Markdown index. Use it for approving a batch, pitching a co-branded or partnership ad (showing the ad under each account), and monthly slate reviews. Skip it for a single headline tweak.

What it shows. Each concept as an in-feed mockup per platform (feed, with a toggle between brand and partner accounts where relevant), frames broken into a labeled storyboard, selectable headline and copy variations, destination with call to action and offer, optional rollout steps, and a required grounding line.

Build it from inert data rather than code. Keep a JSON block per project (brand, optional agency, date, note, platforms) and per concept (name, tagline, optional handles, frames with a label, image prompt, optional local image path and optional headline overlay, headline options, primary text, destination, optional rollout, grounding). Parse it as data so no value can execute. Write valid JSON and escape every `<` in text values as `<` so a value cannot close the data block, and escape again at render time.

Rules.
- Two to four concepts per page. Ten is a menu nobody finishes.
- Label frames by their narrative job (hook, the problem, the results, the ask), not by what is pictured, following the carousel arc ([social-carousels.md](social-carousels.md)).
- Frames without images show a styled placeholder with the label and prompt, so the page is useful before images exist.
- Keep image paths relative and local, never remote links, so the folder can be zipped, moved or hosted.
- Every concept carries a true grounding line stating what is real (which lab panel, which review, which product photos) and labeling anything illustrative ("results shown are illustrative pending the lab panel"). A page that launders fiction as fact is worse than none.
- Open it, click every tab, toggle and frame before sending. Keep it beside the Markdown index, which remains the operator's audit trail.

## Related

- [adcreative-process.md](adcreative-process.md), ad creative, producing what the roadmap schedules.
- [adcreative-hooks-and-angles.md](adcreative-hooks-and-angles.md), fidelity ladder, matching production cost to evidence.
- [loops-catalog-1.md](loops-catalog-1.md), creative retro loop, running the retro monthly.
- [ads-meta.md](ads-meta.md), creative testing, account-level decisions.
