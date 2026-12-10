# Framing a research question and choosing the depth

How to turn "look into X" into a question that can be answered, pick how deep to go, and split it into sub-questions before the first search.

Keywords: research question, framing, scope, research plan, sub-questions, decomposition, hypothesis, depth, quick answer, deep research, stop rule, ambiguity, clarifying question, background agent, 리서치, 조사, 조사 범위, 질문 정의, 가설, 심층 조사, 하위 질문

## Why framing comes first

A narrow question comes back far better than a topic. "AI for healthcare" returns a vague survey. "How are hospital systems putting LLM-based clinical decision support into daily use, and what blocked the ones that stopped" returns something a reader can act on. The decision behind the question usually changes where you search, so find it before you search.

## Step 1. Check for existing work

Before any search, look for an answer you already have.

- Search the project for notes, earlier research files, decision records and README sections on the topic.
- Look for a research folder from an earlier run (see `rigorous-investigation.md`). If one exists, update it instead of starting over.
- If the user pasted or attached documents, read them first. They are a complete input, not a hint. Use their own headings and column names.

## Step 2. Write the question in one sentence

Write these in your working notes.

| Item | What to write | Default when nobody can answer |
| --- | --- | --- |
| Question | One or two sentences, specific enough that a source could answer it | The most useful answerable reading of the request |
| Decision | What the answer feeds (buy, build, publish, reply to a customer, plan) | "Inform the requester's next step" |
| Scope | One product, version, region, period, population | Current version, the user's region if known, the last 12 months for fast-moving topics |
| Reader | Who reads it and what they already know | The requester, assumed busy and not a specialist |
| Format | Quick brief, summary, comparison, full report (see `brief-templates.md`) | Research summary |
| Stop rule | When you will stop searching | The budget below for the chosen depth |

If the request is only a topic, push back once in a live session: "What about it, adoption, safety, cost, regulation, a comparison? Pick an angle." In a headless run, pick the angle that best serves the likely decision, write it in one line at the top of the output, and go on.

## Step 3. Classify the question

The type decides where to look first and which source wins a conflict. Full source tables are in `internal-knowledge-search.md` and `source-evaluation.md`.

| Type | Example | Look first | Wins a conflict |
| --- | --- | --- | --- |
| Fact or policy | "What is our refund policy?" "What does the spec say?" | Official docs, specs, the wiki, the law or standard itself | The official, maintained document |
| Decision or what happened | "What did we decide about the API migration?" | Meeting notes, thread conclusions, confirming emails | The latest explicit confirmation |
| Current status | "Where is project Aurora?" | The task tracker, recent activity, then status docs | The most recent tracker state |
| Find a thing | "Where is the pricing spec?" | File and doc search by title, owner, date | The final shared version |
| Person | "Who owns billing?" | Assignees, authors, channel members, the org chart | The system of record for ownership |
| When | "When did we switch vendors?" | Broad date range, timestamps, changelogs | The dated primary record |
| Exploratory | "What do we know about X?" | Everything, broad first, then narrow | No winner. Report the spread |
| External fact | "Does library Y support Z in version 4?" | Official docs, release notes, source code | The primary source for that version |

## Step 4. Decide whether to ask

Ask one focused question only when the readings differ enough to change which sources you search or what you would conclude. Offer the likely readings as numbered options with your recommendation marked. Do not ask when a useful answer is possible, or when you can cover two readings in one pass and label them. In a headless run, never block on a question. Pick, state the pick, and continue.

## Step 5. Pick the depth

| Depth | Use when | Search budget | Output |
| --- | --- | --- | --- |
| Direct answer | A single checkable fact you can confirm from one primary source | 1 to 3 lookups | One or two sentences plus the citation |
| Quick scan | Time matters, the stakes are low, the topic is narrow | About 5 searches | Quick brief |
| Standard | Most requests | About 10 to 15 searches | Research summary or comparison |
| Rigorous investigation | A wrong answer is expensive. Strategy, an irreversible decision, a published piece, a hypothesis to test, comparing many options, mapping a field | No fixed cap. Stop on the criteria in `rigorous-investigation.md` | Full report plus a saved research folder |

Escalate to rigorous when the answer will be published or quoted, when money or safety rides on it, or when the first pass shows the sources disagree on the main point. Say in the report which depth you ran.

## Step 6. Split into sub-questions

A one-sentence question rarely has a one-source answer. Break it into three to five sub-questions before searching, and show the list in your notes. More than five wastes the budget on small returns.

A reliable starting frame is what, why, how, who and what next.

- What is it, and what exactly is being claimed or asked.
- Why does it happen or matter.
- How does it work, or how do others do it.
- Who is involved, affected, or deciding.
- What comes next, or what would change the answer.

Example. "Should we move our product analytics from tool A to tool B?" becomes:

1. What does each tool cost at our event volume, as of today?
2. Which features we use today does B lack or do differently?
3. How hard is the migration (data export, tracking changes, history)?
4. Who has moved in either direction, and what did they report?
5. What is on each tool's published roadmap that would change the answer?

Each sub-question gets its own queries (see `search-strategy.md`) and its own section in the write-up.

## Step 7. For rigorous work, commit to hypotheses

State two to four falsifiable hypotheses before searching. A falsifiable hypothesis names what evidence would prove it wrong. "Tool B costs less than A at our volume over three years" is falsifiable. "B is better" is not. At the end, mark each one confirmed, refuted or under-determined, with the evidence. This stops the search from collecting only what agrees with the first guess.

## Delegating the reading

Long reading can go to a background subagent so the main thread keeps working. Give it a fresh context and a tight brief.

- The one-sentence question, the scope and the stop rule.
- Use primary sources only (official docs, source code, specs, first-party APIs, the paper, the filing). Follow every claim back to the source that owns it.
- Write the findings to one Markdown file with a citation on each claim.
- Save it where the repo already keeps such notes. Match the existing naming. If there is no convention, pick a sensible place such as a `docs/research/` folder and say the path.

When it returns, open two or three of its citations yourself before relying on it. See `split-work` for how to brief subagents.

## Mistakes to avoid

- Searching before framing. The results then decide the question instead of the other way round.
- Treating a topic label as a question.
- Asking the user five questions when one would do, or asking when nobody is there.
- Running a quick scan on a question that will drive a large decision.
- Skipping the existing-work check and re-researching something the project already has.
- Sub-questions that overlap so much that two sections say the same thing.

## Related

- [search-strategy.md](search-strategy.md) shares sub-questions and query planning. It turns each sub-question into queries.
- [rigorous-investigation.md](rigorous-investigation.md) shares hypothesis and deep research. It is the full method for the expensive-answer case.
- [brief-templates.md](brief-templates.md) shares format choice. Pick the deliverable shape there.
- [internal-knowledge-search.md](internal-knowledge-search.md) shares question type. It holds the source priority for each type inside an organization.
- [../brainstorm/question-craft.md](../brainstorm/question-craft.md) shares clarifying question. It covers how to ask one good question.
- [../split-work/writing-briefs.md](../split-work/writing-briefs.md) shares background agent. It covers briefing a subagent.
