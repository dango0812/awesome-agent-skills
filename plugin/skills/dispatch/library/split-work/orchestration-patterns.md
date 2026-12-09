# Orchestration patterns

The shapes multi-agent work can take, when each one pays, and the shapes that look clever but waste tokens and lose information.

Keywords: orchestration, fan out, fan-in, merge step, pipeline, research isolation, agent teams, competing hypotheses, router agent, meta orchestrator, nested agents, subagents vs teams, parallel dispatch, 오케스트레이션, 병렬 팬아웃, 파이프라인, 에이전트 팀, 경쟁 가설, 라우터 에이전트, 안티패턴

## The governing rule

The user, or one coordinating session, is the orchestrator. A specialist does its one job and reports. It does not decide which other specialist to call. Keep the depth of orchestration at one level, the coordinator and its workers, and do the merge in the coordinator.

## Endorsed patterns

### 1. Direct invocation

One specialist, one viewpoint, one artifact. "Review this PR." "Find security issues in this file." "Which tests are missing for checkout?" It costs one round trip, and it is the baseline every other pattern must beat. Use it whenever the work fits in one sentence.

### 2. A saved command for one specialist

The same single-specialist call with the same setup, saved so nobody re-explains it. It costs the same as direct invocation. If the body of such a command is mostly deciding which specialist to call, delete it and call the specialist directly.

### 3. Parallel fan out with a merge

Several specialists read the same input at once, each writes its own report, and the coordinator merges the reports into one decision. A pre-release check is the classic case. A code reviewer, a security auditor and a test engineer read one diff in parallel, and the coordinator turns their reports into go or no-go with a rollback plan.

Adopt it only when every answer here is yes.

- Can all the agents run at the same time with no ordering problem?
- Does each one produce a different kind of finding, not the same finding from another angle?
- Will the merge fit in the coordinator's remaining context?
- Is the wait long enough that running in parallel is noticeable?

If any answer is no, fall back to direct invocation or a single saved command. Cost is one context per agent plus one merge turn, more than direct invocation, but faster on the clock and sharper, because each agent keeps to one lens.

To run in parallel, issue all the dispatches in one message. One dispatch per message runs them in sequence.

### 4. A sequential pipeline the human drives

Spec, then plan, then build, then test, then review, then ship. Each step needs the output of the one before, and a human checks between steps. The human is the orchestrator, carrying context through files and commit history. Do not automate this with an agent that calls each step for the user. It loses nuance at every hand-off because it must summarize, it skips the checkpoints that catch work going the wrong way, and it doubles token cost with its own paraphrasing turns.

### 5. Research isolation

When a task means reading far more than the answer needs, send a read-only agent to do the reading and return a digest. Find every call site of a deprecated API across a monorepo. Summarize what thirty design records say about caching. Use it when the result is much smaller than the input and the coordinator needs room to think afterwards. Prefer the host's built-in read-only explorer when it has one, and define your own only when you need a domain prompt the model would not infer.

## Subagents or a team

| | Subagents | A team of agents |
| --- | --- | --- |
| Talk | report back to the coordinator only | message each other, share a task list |
| Context | one window each | one window each, fully independent sessions |
| Best for | independent tasks where only the result matters | work that needs discussion or challenge |
| Cost | lower | higher, each teammate is a full session |

On Claude Code, teams are an experimental feature, off by default and turned on with the setting `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1`. Teams need an interactive session, teammates cannot start teams of their own, and cleanup goes through the lead. Checked against the Claude Code docs in December 2026. Re-check before relying on it, since experimental features move.

## Worked example, competing hypotheses

Checkout hangs for about thirty seconds roughly once in fifty sessions, with nothing in the logs, since last week's release. Four causes fit. A race in the new payment confirmation, an auth check that sometimes falls back to a slow synchronous call, a missing index that grows with cart size, a third-party SDK that retries silently before timing out.

One agent will take the first plausible theory and stop. A fan out of subagents would produce three reports that never meet, so nothing rules out the wrong theories. This is the case for a team. Give each teammate a hypothesis and a lens, tell them to message each other and try to disprove the others, and let them converge only when two agree they can rule out the rest. A test teammate designs the test that tells the theories apart, and the team runs it before declaring a cause. The lead presents the surviving theory.

A fan out is a verdict on a known artifact. A team is an investigation to find the artifact. Use a team only when the teammates must challenge each other to reach the right answer, and accept that it costs noticeably more than the same agents as subagents. For production debugging where the wrong fix is expensive, that is cheap. For a routine review it is waste. Do not fake a team with subagents in a saved command, since subagents cannot argue with each other.

## Anti-patterns

### A router agent

An agent whose only job is to decide which specialist to call. It adds no domain value, adds two paraphrasing hops, and roughly doubles cost. The user already knew they wanted a review. Fix it with clear commands and a short map from intent to command in the project's agent instructions.

### A specialist that calls another specialist

A reviewer that calls a security auditor when it sees auth code. The summary it passes loses what the auditor needs, the output formats collide, and the extra cost is hidden from the user. Instead, the reviewer recommends a follow-up audit in its report and the coordinator runs it.

Hosts differ on whether this can even happen. Some block nested agents, others allow a few levels by default. Claude Code allowed subagents to spawn subagents up to three levels below the main conversation as of December 2026. Do not rely on the host to forbid it. Say in every brief that the agent may not start its own helpers or reviewers. See [writing-briefs.md](writing-briefs.md).

### A sequential orchestrator that paraphrases

An agent that runs spec, plan and build on the user's behalf. It removes the human checkpoints exactly where judgment matters, drifts further with each summary, and doubles token cost. Keep the human driving and document the recommended order instead.

### Deep trees

A command that calls a coordinator that calls a sub-coordinator that calls the reviewer. Each layer adds delay and cost with no decision value, debugging becomes a hunt through levels, and the leaf loses context to repeated summaries. Keep the depth at one.

## Adding a new pattern to your own catalog

Add one only after you have used it at least twice in real work, can point at a concrete artifact that shows it, can say why an existing pattern would not have worked, and can name the wrong thing people will build when they half-understand it. A catalog entry with none of that becomes documentation nobody follows.

## Related

- [when-to-split.md](when-to-split.md), independence test, the precondition for any fan out.
- [personas-and-agent-config.md](personas-and-agent-config.md), personas, the specialists these patterns compose.
- [agent-roles-and-contracts.md](agent-roles-and-contracts.md), chains, for the locate, fix and review chain.
- [../root-cause.md](../root-cause.md), competing hypotheses, for the debugging method a team speeds up.
- [../code-review.md](../code-review.md), review fan out, for the lenses a multi-reviewer check uses.
- [../brainstorm/second-opinion.md](../brainstorm/second-opinion.md), independent review, for a cold read from an agent that never saw the session.
