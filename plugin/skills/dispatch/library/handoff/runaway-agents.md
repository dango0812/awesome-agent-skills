# Find and stop runaway agents

How to spot long-running agents and subagents that burn tokens or loop, stop them safely, and write briefs that keep it from happening again.

Keywords: runaway agent, runaway thread, token spend, token budget, cost control, stop subagent, stuck agent, agent loop, empty wakes, polling, long-running agent, cache, 폭주 에이전트, 토큰 낭비, 토큰 예산, 비용 관리, 서브에이전트 중지, 무한 루프, 에이전트 정지, 장기 실행

## When this applies

Teams that run several agents for hours or days, such as a lane that watches merges, a thread that owns a pull request, an automation that wakes on events, or a parent with many subagents. Long-lived agents get expensive in quiet ways. Context grows, every wake re-reads it, and a loop can spend for hours with nothing to show.

This page is about the practice. Each host has its own commands for listing threads, reading their history and stopping them. Use those, and if the host has no such tools, say so and stop.

## Who may act on what

- Reading is always allowed. Detection only reads.
- Stop only your own subagents directly. For an agent owned by someone else, send its owner one message asking it to stop that subagent.
- Rotate and archive only agents in the group you lead. A sweep across a whole organization reads everywhere but sends each finding to the owner of that group. Agents outside every group are left alone.
- For a large group, run detection from a fresh, short-lived agent per run (for example a scheduled job) that writes its findings where the lead will read them, messages the lead only when something needs action, and then closes itself. Running it from a standing agent adds to the very spend you are measuring.

## 1. Detect

1. Pull each agent's recent history and spend inside one script or program, and let it write the raw data to files and return only the summary lines. Never page long histories into your own context.
2. Fetch in small parallel batches (eight at a time is a reasonable default) and keep a list of every fetch that failed.
3. Read enough history for the checks to mean something. A wake-rate check needs at least twenty turns. With fewer, report "unmeasured", not "fine".
4. Clean up the scratch files after the scan.

What to measure per agent.

- Own tokens. Total spend minus what its subagents spent.
- Time active. Working, waiting, or a turn in the last 24 hours, counted in days.
- Empty wakes. Turns where it woke, found nothing to decide and still spent. Leave out planned check-ins.
- Review rounds per pull request.
- For each finished subagent, its total spend.
- Cold-start share. Hosts cache the prompt for a short time (five minutes is a common default). A wake after the cache lapsed pays full price for the whole context again. The share of spend that went to cold starts and to empty wakes shows where money leaks.

## 2. Limits

Set limits before the work starts, from your host's real spend, and write them in the brief. One team's working numbers, given as an example of the shape.

| Kind of agent | Limit | Action |
| --- | --- | --- |
| A standing agent that wakes on every event (a merge lane, a watcher, an automation's standing thread) | 250M own tokens or 3 days active. Warn at 200M. | Rotate. See [rotate-with-successor.md](rotate-with-successor.md). |
| An agent that owns a pull request | Never rotated mid-pull-request on a token count. Past 500M own tokens it checks in with its lead once. | Hear the check-in. Do not rotate. |
| The lead itself over a limit | Same numbers | Report it to whoever owns the lead. Never rotate it yourself. |
| A subagent | Past 50M | Stop it and look at why. |
| Any agent | Empty wakes above 25 percent of the last 40 turns | Tell it the prevention rule it breaks, once. |
| Any pull request | More than 2 review rounds | Tell the owner, once. |

The same team halved its token lines once it learned the host's token counter read about half of the true count. Check how your host counts before trusting a threshold.

## 3. Act on each finding

| Finding | Do |
| --- | --- |
| Rotate | A standing agent over its limit. Go to [rotate-with-successor.md](rotate-with-successor.md). |
| Check in | Hear its one check-in. Never rotate it. |
| Report | The lead is over a limit. Report it. Do not rotate it. |
| Stop | Go to step 4. |
| Look | A finished subagent spent past its limit. Find why. Was it reused for several runs? Did it review at full depth when a light pass was enough? Fix that cause in the briefs (step 5). |
| Warn | Tell the agent the step 5 rule it breaks, once. |
| Defer | The agent is mid-release, mid-merge or holding a pull request in flight. Act on nothing now and scan again once that ends. |
| Unread or fetch failed | That agent was not read. Fetch it again and rerun. Never count it as fine. |

- A scan that prints no summary line failed. It never means the group is clean.
- Defer holds a rotation, and a stop of a reviewer in the middle of a release run (that run has its own cap that will stop it). Stopping any other subagent goes ahead.

## 4. Stop a subagent

- Your own. Stop it with the host's tool, and record one line of reason, such as "<tokens> over the 50M limit, was <what it was doing>".
- Someone else's. Send its owner one message, "Stop subagent <name or path>, <tokens> over the 50M limit."
- Its pull request stays open. If the work is still needed, a fresh subagent picks it up from the run folder, with a brief instead of the old context.

## 5. Prevent it in every brief

Put the lines that apply into every brief you write for a long-running agent.

- One wait. Register one wait on all pending operations together, not one wait each and not a polling loop. Subagent completions wake the parent on their own, so never add a wait or a poll for them.
- Quiet wakes. A wake with nothing to decide ends the turn with no message. No "acknowledged", no "still working", no progress note to the parent or lead. Send only a ready signal, a decision you need, a blocker or the final report.
- Compact returns. A script returns only the lines the next step needs. Big output goes to a file and the agent reads the part it needs.
- Releases run in the agent that owns the pull request. It starts only the reviewers as subagents and never starts a subagent to run the whole release. Raising a brief's token cap needs the owner's own words.
- Two review rounds. Review rounds stop at two per pull request, and every reviewer's title names the pull request number so a scan can count them.
- Rotate standing roles at the limit. An automation gets a fresh agent per run that closes itself, or a slower schedule, instead of waking a standing agent.
- Pull request owners keep their pull request to the end. No token stop mid-pull-request, one check-in with the lead past the high limit.

## Report

Paste the scan's summary lines as they came out. Then one line per finding saying what you did. Stopped (which), rotated (successor name), deferred (until what), or told (which agent).

## Related

- [rotate-with-successor.md](rotate-with-successor.md) rotation, successor brief. What to do with a standing agent past its limit.
- [context-budget.md](context-budget.md) token budget, context rot. The same budget idea inside one session.
- [save-note.md](save-note.md) handoff note. The short note a stopped agent leaves behind.
- [agent-first-clis.md](agent-first-clis.md) compact output. Commands that return only what the next step needs.
- [../split-work.md](../split-work.md) subagents. Briefing, running and reviewing subagents.
- [../experiment-loop.md](../experiment-loop.md) budget per run. A fixed budget for each run of an automated loop.
- [../split-work/cost-and-models.md](../split-work/cost-and-models.md) token cost. What a split costs and how to keep it down.
- [../split-work/task-loop-and-reports.md](../split-work/task-loop-and-reports.md) waiting, polling. Waiting on subagents without wasting turns.
