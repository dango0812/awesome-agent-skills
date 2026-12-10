# Atomic insights and the research repository

How to build insights up from small grounded observations across many interviews, keep anecdotes from posing as patterns, write insight cards, decision memos and opportunity trees, and file it all so it can be found and reused.

Keywords: atomic research, research nuggets, observation vs insight, insight cards, triangulation, anecdote, watchlist, tension, counter-evidence, decision memo, opportunity solution tree, prioritization, longitudinal study, panel study, research repository, research ops, researchops, tagging taxonomy, 인사이트 카드, 아토믹 리서치, 관찰과 인사이트, 의사결정 메모, 기회 트리, 리서치 저장소, 리서치 옵스, 패널 조사

## When to open this

- Two or more interviews are coded and you must say what they add up to.
- Someone calls a single vivid quote "an insight" and you need the rule that says otherwise.
- You must turn findings into a decision memo or a ranked set of opportunities.
- You are setting up or auditing a place where research findings live.

The general thematic analysis and affinity mapping method, survey reading, and the standard synthesis report are in [qualitative-synthesis.md](qualitative-synthesis.md). This file adds the stricter counting discipline and the outputs that sit on top of it. Coding a single transcript is in [interview-coding-and-reliability.md](interview-coding-and-reliability.md).

## Build up from atoms, never compress from the top

A summary of summaries is where invented claims multiply ("employees think X" from nowhere). Instead, break each coded interview into atoms and build patterns back up.

An observation is one piece of evidence: one person did or said one thing. An insight is a pattern that repeats across independent sources and carries an implication. Promoting an observation to an insight because it was vivid, or because it confirmed what the team believed, is the cardinal mistake of synthesis.

### Nuggets

A nugget is one indivisible, grounded observation. Keep them in a list, one record each.

```json
{"id": "n1", "interview": "P04", "role": "operations", "cell": "K9",
 "observation": "Learns about decisions after the fact, about 40 percent of the time",
 "quote": "they call me at night to tell me what was already decided", "line": 135,
 "verified": true, "severity": 4, "valence": "-", "cluster": null}
```

- `verified` means the quote passed the quote check. Only verified nuggets count as evidence for a pattern.
- `role` is required, because insights are scoped by role or segment.
- `severity` from 1 to 5, set by a written rule with a reason. 5 is a blocker or systemic risk, 4 a major pain, 3 noticeable friction, 2 an inconvenience, 1 cosmetic.
- `valence` is plus (works, valued, in favor), minus (pain, against, broken) or zero (a neutral fact). It is needed to find tensions.

A simpler tag set for quick work is goal, pain, behavior, context and quote. Use either, but use one scheme across the study.

### Clustering

Group nuggets into themes and record the cluster on each one.

- Count different interviews, not quotes. One person who said it three times is one source.
- Do not merge opposite positions into one cluster. If one role is positive and another negative on the same theme, that is a tension, and it is often worth more than agreement.
- A cluster is a specific regularity ("approvals over a set amount wait for one person"), not a topic ("approvals").

### Triangulation status

Set the threshold k before fieldwork. The default is 3 distinct interviews. Raise it for high stakes or very mixed populations. Then label each cluster.

| Status | Rule | What to do with it |
| --- | --- | --- |
| Insight | At least k different interviews with a verified quote | Report it as a pattern |
| Watchlist | Fewer than k, but severity 4 or 5, or a tension between roles | Report it separately, never bury it, never call it a pattern |
| Weak | One source, low severity | An anecdote. Put it in the appendix of raw nuggets |

If the total number of interviews is below k, there can be no insights, only a watchlist. Say so plainly. A study with fewer interviews than the threshold is a pilot.

Rank the report by status first. Insights sorted by frequency times severity, then the watchlist (tensions and rare but critical items), and weak items only in an appendix.

### Insight card

Write cards only for insights and watchlist items.

```markdown
### I3. Approvals above the team limit stall for a week or more
Statement: observation, interpretation and implication, not a retelling.
Holds for: operations and finance staff. Does not hold for: sales, who use a separate budget.
Prevalence: 5 of 9 interviews (roles: operations 3, finance 2). Severity: high.
Type: consensus | tension (operations vs finance, on who should own the limit)
Evidence (verified quotes with support only):
- P04, operations: "..." (L135)
- P07, finance: "..." (L52)
Counter-evidence: who did not confirm, who contradicted, where people were silent.
Confidence: high | medium | low, from triangulation and grounding.
Implication: what to do, and for whom.
```

Card rules.

- No verified quotes from at least k different interviews means it is not an insight. Mark it watchlist or "needs more interviews".
- Every card gets a counter-evidence pass. Look actively for who did not confirm it and who said the opposite.
- Silence is a signal. If several people were asked and did not raise the theme, record it.
- Always scope the claim. "For collections staff", not "for employees".
- Latent judgments (intent, tone, promoter scores) are marked as needing a human.

### Stability check, optional

Clustering is subjective. For a decision that matters, run the clustering and card writing twice in fresh contexts. Mark insights that appear in one run and not the other as unstable, and send them to a human.

## Same person over time (panel analysis)

Use this when you have two or more mappings of the same person, made with the same lens at different times (before and after a change, or a quarterly panel). It is not the reliability check, which re-runs one transcript at one point in time.

Record per person a stable identifier (not their name in the open if anonymity matters), the role, and per wave the date, cell, label, quote, line and verified flag. Compare cell by cell across waves, not whole interviews.

1. Match each judgment cell across waves.
2. Classify each cell.
   - Stable. No change.
   - Shift. It changed. Pull a quote from each wave showing the difference, and the reason in the person's own words if you asked "what changed since last time".
   - Undetermined. The cell was already unstable within one wave. Do not claim a shift until the reliability check has been run on each wave separately, or you will mistake method noise for change.
3. If at least 3 people each have at least 2 waves, count how many moved in the same direction on the same cell. That is a stronger signal than one person's shift.
4. Consider regression to the mean. An extreme first reading (say, right after an incident) followed by a calmer one may not be a real change of view. Record it as an alternative explanation instead of dropping it.

```markdown
### P02 (operations), cell A5: wave 1 to wave 2
Wave 1 (2026-02-01): promoter. "..." (L40)
Wave 2 (2026-06-01): neutral. "..." (L22)
Classification: stable | shift | undetermined
Reason in their words: ...
Alternative explanation: regression to the mean | outside event | method noise
```

Panel claims on latent cells are doubly weak, since each point is already unstable. Never claim a change of view from one latent cell without a reliability check on each wave.

## Outputs built on insights

### Decision memo

Use it when a stakeholder must make one specific decision. One to two pages.

```markdown
# Decision: <the question being answered>

## Recommendation
<one clear action or choice, and for whom>

## What it rests on
- <insight>, <x> of <n> interviews, severity, "<quote>" (P04, L135)
- <three to five of these>

## Risks and counterarguments
- <what argues against it, who would disagree, where the data is thin>

## What we do not know
- <open questions, gaps, silence in the data>

## Confidence
<high | medium | low, from triangulation, grounding and n>
```

Rules. One specific recommendation. If the data cannot support one, say so instead of stretching. The counterarguments and the unknowns sections are mandatory, or it is a pitch, not a decision memo. Every point cites verified quotes and an interview count. If n is below k, write "pilot, not a basis for an irreversible decision".

### Opportunity tree

Use it to turn insights into ranked opportunities for a roadmap.

```text
Outcome: <a measurable product or business goal>
  Opportunity 1: <pain or need from an insight>  priority <score>
    Based on: <x> of <n> interviews, severity, verified quotes
    Solution A: <idea>, effort low | medium | high
    Solution B: <idea>, effort ...
    How to test: <the assumption test>
  Opportunity 2: ...
```

- Rank opportunities by frequency times severity from the insight step, not by the loudest voice.
- Keep a separate watchlist track for rare but critical items and tensions.
- Every opportunity rests on at least k interviews with verified quotes, or it is marked "hypothesis, gather more data".
- No solution without an opportunity behind it. A solution with no grounded pain is taste.
- Disputed priorities go to a human.
- Name effort and risk, but never invent estimates the data does not contain.

### Scoring when several factors matter

Sources use different formulas. Pick one per study and state it.

| Situation | Score |
| --- | --- |
| Coded interview insights | Frequency (distinct interviews) times severity (1 to 5) |
| Usability issues | Frequency (x of y participants) times severity (1 to 4) |
| Journey pain points | (Frequency plus severity plus breadth) times solvability, each 1 to 5 |
| Opportunity sizing with reach data | Users affected times frequency times severity, as in [qualitative-synthesis.md](qualitative-synthesis.md) |

Default to frequency times severity, because it uses only what the research observed. Add solvability only when the team can rate it honestly.

## The research repository

Atomic research breaks studies into reusable units: studies hold facts (observations), facts support insights, insights lead to recommendations. Every claim can be drilled down to the observations behind it, and old evidence can answer new questions.

Governance that keeps a repository useful:

- One tagging taxonomy for the whole team, applied at synthesis time, not later. Untagged findings rot.
- Evidence linked to every insight. No insight without its nuggets.
- A confidence field on every insight.
- A review step before an insight is marked validated.
- A date on everything and a review cycle. Stale insights are marked as such.
- When non-researchers (product managers, designers) run their own studies, the repository rules are the guardrail. Without them, shared research becomes a pile of unsearchable anecdotes.

Default record format when there is no tool:

```markdown
## Insight: <one sentence>
ID: INS-<number>  Status: candidate | validated | stale
Tags: <area>, <segment>, <journey stage>
Evidence: <nugget ids or study links>, <x> of <n> participants
Confidence: high | medium | low
First seen: <date>  Last confirmed: <date>
Recommendation: <link or text>
```

## Mistakes to avoid

- Summarizing summaries instead of building from nuggets.
- Counting repeated quotes from one person as several sources.
- Averaging two opposed roles into one bland theme.
- Calling a watchlist item an insight because it is dramatic.
- Skipping the counter-evidence pass.
- Unscoped claims about "users" or "employees".
- Synthesizing without a repository scheme, so nobody finds it next quarter.

## Related

- [qualitative-synthesis.md](qualitative-synthesis.md) - thematic analysis and affinity mapping; the general method this builds on.
- [interview-coding-and-reliability.md](interview-coding-and-reliability.md) - verified quotes; where nuggets get their grounding.
- [personas-and-journey-maps.md](personas-and-journey-maps.md) - personas; outputs that also need k-source grounding.
- [knowledge-capture.md](knowledge-capture.md) - decision record; storing decisions and knowledge for reuse.
- [synthesis-and-confidence.md](synthesis-and-confidence.md) - confidence; rating confidence across sources.
- [user-research-planning.md](user-research-planning.md) - insight threshold; set k before fieldwork.
- [../meeting-notes/decision-logs.md](../meeting-notes/decision-logs.md) - decision record; logging the decision a memo leads to.
