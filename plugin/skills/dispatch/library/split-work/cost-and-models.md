# Cost and model choice

Count what a split really costs in tokens, turns and context, batch small work, and pick the cheapest model that can do each role.

Keywords: token cost, context budget, spawn overhead, model selection, model tier, cheap model, strongest model, batching, same-shape edits, turn count, compact output, context window, haiku, sonnet, opus, 토큰 비용, 모델 선택, 컨텍스트, 비용 절감, 배치 처리, 모델 티어, 서브에이전트 비용

## Where the cost goes

- Every spawn sends the full setup again before any work starts. System prompt, tool definitions, instruction files. That is often tens of thousands of tokens per agent.
- Everything you paste into a dispatch and everything the agent prints back stays in your context for the rest of the session, and is read again on every later turn. A 2,000-token prose return costs 2,000 tokens on every turn after it. Over twenty delegations that is the difference between running out of context and finishing.
- Paraphrasing costs twice. Every hop where one agent summarizes for another loses detail and spends a turn.
- A team of agents that message each other costs more than subagents that only report back, because each one is a full session that keeps running.

## Keep returns small

- Ask for facts as compact tables. A `path:line` list with one short note per row is cheap to keep and easy to grep.
- Ask for prose only when you need the agent's reasoning, such as a design argument or a root cause story.
- Ask for the full report as a file at a path you name, and a short final message. Status, commits, a one-line test result, concerns and the report path, in about 15 lines. Open the file only when you need it.
- Hand artifacts over as files. A diff, a log, a task brief. Write them to a uniquely named file and pass the path, so the content never enters your own context.
- Never paste the history of earlier parts into a brief. One real dispatch reached 42,000 characters of which nearly all was pasted history. A fresh agent needs its task, the interfaces it touches and the global constraints.

## Batch same-shape work

When the plan lists several small, independent edits of the same kind, such as one constant, one field or one-line fix repeated across files, send them as one dispatch. List every file and its exact change in the brief, give it to one agent, and review its diff as one unit. The reviewer checks the list file by file, and a listed file with no matching change is a missing item.

Keep one dispatch per task for work that needs its own judgment, its own tests or its own review surface.

## Pick a model per role

Use the least powerful model that can do the job. Always name the model when you dispatch. An agent with no model named usually inherits the session's model, which is often the strongest and most expensive one, and that silently defeats the whole plan.

| Role or task | Tier | Signals |
| --- | --- | --- |
| Transcription, the brief holds the complete code | cheapest | one or two files, nothing to decide |
| Single-file mechanical fix | cheapest | the site and the change are known |
| Read-only locating, a `path:line` table | cheap | no judgment, structured output |
| Implementation from a prose description | middle | must read code and choose |
| Multi-file integration, debugging, pattern matching | middle | several files, cause unknown |
| Reviewer of a task diff | middle at least, more for risky diffs | size, complexity and risk of the diff |
| Scoped re-review of a small fix diff | cheap to middle | the findings list bounds the work |
| Design, architecture, broad codebase judgment | strongest | many valid options |
| Final review of the whole branch | strongest | the last gate before merge |
| Fix rounds four and five after three failures | one tier above the stuck agent | the agent cannot see its own problem |

Turn count beats token price. The cheapest models often take two to three times as many turns on multi-step work, so they cost more in time and context overall. Make the middle tier the floor for reviewers and for anyone working from prose.

On hosts that set models in agent definitions, a definition may pin a cheap model for locating and reviewing and leave the editor on the session default. Check what each definition pins before you rely on it, and override per dispatch when the task needs a different tier.

## When not to spend

- A one-line answer you already know.
- An edit smaller than its brief.
- A team of agents for a routine review. Reports that do not need to meet each other are cheaper as subagents.
- A second reviewer spawned by a worker. It duplicates the review you will run anyway and its approval counts for nothing.
- Re-running the full suite inside a reviewer when the implementer's report already carries the run for exactly this code.

## Keep the conversation with you

Delegate the work, not the conversation. Questions to the user, check-ins, interviews and decisions stay in the main session, where the user is. When a result comes back, relay it with the outcome first and anything the user must decide, and add detail only when it would change what they do.

## Related

- [when-to-split.md](when-to-split.md), split decision, since the cheapest split is often none.
- [agent-roles-and-contracts.md](agent-roles-and-contracts.md), compact return contracts, for cheap returns per role.
- [spend-ceilings-and-audits.md](spend-ceilings-and-audits.md), spend audit, for tracking cost across many agents over days.
- [personas-and-agent-config.md](personas-and-agent-config.md), model routing, for pinning models in agent definitions.
- [../experiment-loop.md](../experiment-loop.md), budget per run, when the spend is a measured loop.
- [../handoff/context-budget.md](../handoff/context-budget.md), context window, for keeping the coordinator's own context alive.
- [../handoff/runaway-agents.md](../handoff/runaway-agents.md), token spend, for spotting and stopping agents that loop.
