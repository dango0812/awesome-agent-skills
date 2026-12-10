# Rotate a long-running agent to a successor

How to retire a standing agent at a clean point and start a fresh one from a written handoff, so the role keeps going without the old context.

Keywords: rotate agent, rotation, successor, successor brief, rotation handoff, fresh context, long-running role, standing agent, handover, archive thread, watcher, merge lane, 에이전트 교체, 후임 에이전트, 인수인계서, 교대, 새 세션으로 넘기기, 장기 실행 에이전트, 역할 이관

## When to rotate

- A standing agent, one that wakes on every event such as a merge lane, a watcher or an automation's standing thread, passed its token or day limit. See [runaway-agents.md](runaway-agents.md) for the limits.
- Its answers are getting worse as its context grows. See the context rot signs in [context-budget.md](context-budget.md).
- Never rotate an agent that owns a pull request in the middle of it. It keeps that pull request until it merges or closes.
- Never rotate the lead of a group yourself. Report it to whoever owns the lead.

## The clean point

Rotate only when all of these hold.

- No release, merge or other deferred operation is in flight for the agent's pull requests.
- No ready signal from that agent is waiting on you.
- You lead the group the agent is in, or its own lead asked you to.

If one fails, wait and check again once it clears.

## Procedure

1. Tell the old agent to rotate. In one message, ask it to start nothing new, to stop its working and waiting subagents or list each one it keeps with its run folder, to write its rotation handoff from the template below to a known path, and to reply with that path.
2. Read the handoff. Check that every table is filled and every open pull request has a row. Send it back once if something is missing.
3. Start the successor in the same group, from the successor brief below. An agent that is not a lead asks its lead to start it.
4. The successor's first acts. Subscribe to every open pull request in the handoff, so builds, reviews and merges wake the successor instead of the old agent. Register every wait, watch, webhook and scheduled job in the clocks table. Confirm each one to the lead.
5. Only after the successor confirms the clocks does the old agent cancel its own. Closing or archiving an agent can pause its scheduled jobs, so the order matters.
6. Keep the old agent open, not archived, while it still holds an open pull request. Archive it once every pull request it opened or carried has merged or closed.

## Rotation handoff template

Keep it under about 150 lines. The successor reads this file, not the old agent's history.

```markdown
# Rotation handoff: <old agent name> (<role title>)

Written <date> by <old agent> for its successor, at <commit or pull request head>.

## Role
One paragraph. What this agent owns and what done looks like for the role.

## Open work
| Item | State | Branch, pull request or head | Next step |
| --- | --- | --- | --- |

No pull request here may be mid-release or mid-merge. If one is, the rotation waits.
The successor subscribes to every open pull request listed here.

## Clocks
| Wait, watch, webhook or scheduled job | What it wakes for | When it fires | Id |
| --- | --- | --- | --- |

The successor registers and confirms each row before the old agent cancels its own.

## Subagents still running
None, or one row each you chose not to stop. Name, title, run folder, what it waits on.

## Rules and numbers in force
Thresholds, quality bars, budgets and standing approvals the role works under, each with its source (rule, file or quote).

## Recipes
Commands the successor will run again (test, gate, evaluation, deploy), copied exactly, with the paths they need.

## Decisions and why
The few choices a newcomer would otherwise reopen, each with a pointer to the evidence.

## Lessons
What cost the most last time and how to avoid it.

## Spend
Total, own tokens and cost at handoff, so the successor starts from a known number.
```

Why some parts matter more than they look.

- Recipes are copied exactly because a paraphrased command is a new command. The successor will run them as written.
- Rules and numbers carry their source, so the successor can check a threshold instead of trusting the old agent's memory of it.
- Spend gives the successor its own starting line for the next rotation check.

## Successor brief template

```text
You take over from <old agent> (<role>). It was rotated at <own tokens> own tokens and <days> days active,
so the role starts from a fresh context. Read <path>/<old agent>-rotation.md first. It is the whole handoff.
Do not read the old agent's history.

First acts.
1. Run the setup or install check your workflow needs.
2. Subscribe to every open pull request in the handoff's open work table.
3. Register every wait, watch, webhook and scheduled job in its clocks table.
4. Tell your lead they are in place. <old agent> stays open until every pull request it opened or carries is merged or closed.
5. Then work through the open work table in order.

Work rules for this role.
- One wait on all pending operations.
- A wake with nothing to decide ends with no message.
- No acknowledgement or progress messages to your lead.
- Return only the lines the next step needs. Big output goes to a file.
- Run releases in this agent, never in a subagent.
- At most two review rounds per pull request.
- When you pass <token limit> own tokens or <days> days active, write your own rotation handoff and tell your lead.

Report to your lead only with a ready signal, a decision you need, a blocker or your final report.
```

## Common mistakes

- Telling the successor to read the old history "for context". That reloads the very context the rotation was meant to drop. The handoff is the whole brief.
- Cancelling the old agent's clocks before the successor registered its own. Events fire into nothing.
- Archiving the old agent while one of its pull requests is still open. Reviews and merge events then wake nobody.
- A handoff that paraphrases commands or drops the source of a threshold.

## Related

- [runaway-agents.md](runaway-agents.md) runaway agent, limits. Detecting when a rotation is due.
- [save-note.md](save-note.md) handoff note. The short note for an ordinary session boundary.
- [restore-note.md](restore-note.md) resume. How a reader checks a note against the live repo.
- [context-budget.md](context-budget.md) context rot, fresh session. Why a fresh context helps.
- [../split-work.md](../split-work.md) subagent brief. The same brief shape for any delegated agent.
- [../ship-it.md](../ship-it.md) pull request, merge. The release work the successor inherits.
- [../split-work/crew-lanes-and-digest.md](../split-work/crew-lanes-and-digest.md) lanes, coordinator. Running many long-lived worker agents.
- [../split-work/writing-briefs.md](../split-work/writing-briefs.md) brief. The successor brief is a brief for a stranger.
