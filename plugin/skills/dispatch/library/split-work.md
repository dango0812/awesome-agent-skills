# split-work

Splits one request into parts run by subagents, briefs them, reviews what comes back and merges it into one answer.

## Core

- Split only when parts are independent. Neither needs the other's result, and they share no files, state or open decision.
- Run read-only work in parallel freely. Writers run in parallel only on disjoint files, never two on the same tree.
- Brief each subagent with the goal, the context by path, the limits, what is ruled out and the exact shape of the return.
- A subagent's report is a claim. Read the diff, check absence claims once, and run the tests yourself.
- Review every unit for spec and quality before the next one, and log every finding you set aside as a ruling.
- Answer the user in one piece. Outcome first, then what they must decide, then what was not verified.

## Topics

The full working detail lives in `split-work/index.md`. Open the file that matches the task.

- `split-work/when-to-split.md`. Deciding whether to split. The independence test, the decision flow, good and poor fits, a worked example and sizing.
- `split-work/cost-and-models.md`. Choosing models or watching context. Spawn cost, small returns, batching same-shape edits, the tier per role.
- `split-work/orchestration-patterns.md`. Designing a multi-agent workflow. Fan out, pipeline, research isolation, teams for competing hypotheses, anti-patterns.
- `split-work/agent-roles-and-contracts.md`. Delegating a search, a one or two file edit, or a quick bug review, with fixed return shapes.
- `split-work/personas-and-agent-config.md`. Defining a specialist agent and its model, tools and turn limits without breaking portable skill files.
- `split-work/worktree-isolation.md`. Before parallel writers start. Detecting, creating and cleaning git worktrees, and the clean baseline.
- `split-work/writing-briefs.md`. Before any dispatch. The parts of a brief, stop rules, the return contract, lane brief header.
- `split-work/prompt-templates.md`. Dispatching an implementer, reviewer, re-reviewer, final reviewer, investigator or builder.
- `split-work/ledger-preflight-and-resume.md`. Starting a multi-task run or resuming after compaction. Ledger lines, the conflict table, rulings, the four stops.
- `split-work/task-loop-and-reports.md`. Executing a plan task by task. Dispatch, waiting, report statuses, the review package.
- `split-work/unit-review-and-fix-loop.md`. A review came back. Two verdicts, severity, cannot-verify items, fix rounds, the breaker.
- `split-work/final-review-and-merge.md`. Every unit is done. Integration, prefix bisect, whole-branch review, one fix wave, the rulings list.
- `split-work/crew-lanes-and-digest.md`. Running many lanes for days. Rules file, standing rules, the digest, the log, lane reports, waves.
- `split-work/ready-contract-and-merge-trains.md`. Lanes hand in work to merge. Ready signal fields, merge trains, red trains, the freeze.
- `split-work/flaky-test-ledger.md`. A test failed and then passed. Rerun once, the ledger, the daily fix pass.
- `split-work/spend-ceilings-and-audits.md`. Spend needs a cap or a review. Weekly ceiling, daily audit, reread ratio, stalled agents, blind self-audit.
- `split-work/owner-asks-and-approvals.md`. Asking the owner anything. The ask format, approval records, plan ask, merge ask.
- `split-work/issue-intake.md`. Triage of outside issues and pull requests on a daily sweep.
- `split-work/postmortems-and-lessons.md`. A merged agent change was reverted. The postmortem and turning lessons into rules.
- `split-work/delegation-wiki.md`. Delegating across many sessions with a dated wiki as memory.
- `split-work/software-factory-design.md`. Automating work from tickets, pull requests and clocks with brakes.
- `split-work/factory-service-slots.md`. Picking a tracker, git host, runner or observability product for a factory.
- `split-work/sharing-resources-between-agents.md`. Giving another agent access to a live browser or service.

## When to use

- Use it for two or more problems that can each be understood without the others, such as failing tests in different modules with different causes.
- Use it for wide read-only work. Searching several areas, reviewing from several angles, reading long logs or transcripts.
- Use it to execute a plan task by task with a fresh agent per task and a review after each. See `write-plan`.
- Do not split when the failures may share a cause, when you need the whole system in view, or when you do not yet know what is broken. Investigate first.
- Do not spawn for a one-line answer you already know, or a small edit you can make in the time it takes to write the brief.
- No subagent tool on this host? Work through the same list yourself, one part at a time, with the same review steps.

## Cost

- Every spawn re-sends the whole setup before doing any work, often tens of thousands of tokens. Count that before fanning out.
- Everything a subagent returns stays in your context for the rest of the session. Ask for compact returns such as path:line tables when you need facts, and prose only when you need its reasoning.
- Batch small edits of the same shape, such as one constant or field across many files, into one dispatch that lists every file and its change. Give separate dispatches only to work that needs its own judgment, tests or review.
- Keep the conversation with the user in the main session. Delegate the work, not the questions, the check-ins or the decisions.

## 1. Decide the split

1. List the parts. For each, write what it delivers and which files it will read and write.
2. Test independence. Several problems? Independent of each other? If no, one agent does them all. Can they run without shared state? If yes, in parallel. If no, in sequence, a fresh agent per part.
3. Pick a role per part.
   - Investigator. Read-only. Locates and reports, never proposes fixes. Use it when you do not know the file yet.
   - Builder. Edits one or two known files. A change across three or more files, a new feature or a cross-cutting refactor stays with you or a strong agent, not a small builder.
   - Reviewer. Read-only. Judges a diff against a brief.
4. Common chains. Locate, then fix, then review, where an investigator finds the sites, you pick one or two, a builder edits and a reviewer checks. For a broad search, two or three investigators in one message from different angles, such as definitions, callers and tests, merged by you. When the site is known, skip the investigator.
5. Pick a model per role. Use the least powerful model that can do the job and always name it, since an unnamed model inherits the most expensive one. Mechanical single-file work with exact code in the brief gets the cheapest. Multi-file integration and debugging get the standard tier. Design judgment and the final review of the whole result get the strongest. The cheapest models take two to three times the turns on multi-step work, so the middle tier is the floor for reviewers.
6. Write down file ownership. Each part owns a list of files and gets a do-not-touch list of files others own.

## 2. Prepare

1. Work on a branch or isolated workspace. Give each parallel writer its own worktree.
2. Keep a ledger file whose first line names the job. One line per finished unit, per fix round and per ruling. After a compaction, trust the ledger and the history over memory. Re-running finished work is the most expensive mistake in this kind of job.
3. If a spec exists, it is the authority. Rule on conflicts against it.
4. Before dispatching, scan for conflicts and write it as a table, not a verdict. One row per pair of parts that share a file or interface, with what one produces and the other consumes. One row per part checking that its tests agree with its code. Rule on each finding. A clean scan with no rows means the scan did not run.
5. Record the base commit before each writer starts, so its diff is exact.

## 3. Brief

A subagent starts with nothing but the brief. Write it as you would for a capable colleague who has never seen this project.

- Goal. The one thing to deliver and where it fits in the whole, in one line.
- Context by pointer. Paths, the error text, test names, the part of the spec that applies, decisions from earlier parts it cannot know. Point at files instead of pasting them. Never paste the history of earlier parts.
- Exact values verbatim. Names, versions, formats and copy that must not drift.
- Limits. What it may edit, what it must leave alone, what is already ruled out, and that it may not spawn its own helpers or reviewers.
- Your rulings on any ambiguity you already noticed.
- An anti-shortcut line. For example, find the real cause, do not raise the timeout.
- When to stop and report instead of guessing. An architectural choice with several valid options, missing context, a change outside its files, or reading file after file without progress.
- Return shape. A full report written to a file you name. A final message under about 15 lines with a status, commits, a one-line test result, concerns and the report path.

Statuses and what to do with each.

- Done. Build the review package and review it.
- Done with concerns. Read them. Address concerns about correctness or scope before review. Note mere observations and go on.
- Needs context. Supply it and dispatch again.
- Blocked. A context problem gets more context on the same model. A reasoning problem gets a stronger model. Too big gets split. A wrong plan gets a ruling, logged, then a new dispatch. Never resend the same brief to the same model unchanged.

## 4. Run

1. Send all independent dispatches in one message so they run in parallel. One per message means sequence.
2. While they work, do the part only you can do. Do not poll every few seconds and do not wait silently forever. Check in at sensible intervals and chase any agent that finished without reporting.
3. Do not fix a unit's problems yourself. It fills your context and skips the review. Send the findings back.

## 5. Review each unit

1. Build the diff from the recorded base to the unit's head and save it to a file. A diff against the previous commit drops multi-commit work.
2. One reviewer gives two verdicts. Spec, listing what is missing, extra or misunderstood, and for a batch checking that every listed file has its change. Quality, covering error handling, edge cases, duplication, tests that assert something real, and file growth.
3. Give the reviewer the brief, the report and the diff, and copy the global constraints in verbatim. Do not pre-judge in the prompt. Phrases like do not flag or at most minor mean you are sparing yourself a fix loop.
4. The reviewer treats the report as unverified claims, design reasons included. Kept simple on purpose never lowers a severity.
5. Check absence claims once. No match, no issues or unchanged gets one targeted check before you accept or reject it. Confirm that cited line numbers exist.
6. Resolve each item the reviewer could not verify from the diff yourself, since you hold the cross-task context. A real gap fails the spec review.
7. Severity. Important means the unit cannot be trusted until fixed, such as wrong behavior, a missed requirement, swallowed errors, or tests that assert nothing. Coverage wishes and polish are minor.

## 6. Fix loop

1. A failed spec verdict, any critical or important finding, or a confirmed gap starts the loop. Minor findings never enter it. Log them for the final review.
2. One round is one fix dispatch plus one re-review scoped to the findings and the fix diff only. The re-review marks each finding addressed or not. Attempted is not addressed.
3. The fixer re-runs the covering tests and appends the command and output to its report before re-review.
4. At most five rounds. Rounds one to three go back to the same agent with the findings verbatim. Rounds four and five go to a fresh agent one tier stronger, told that earlier attempts failed and that it now owns the fix.
5. At the cap, rule on each open finding. Reviewer wrong, park it with the reason. Real but nothing depends on it, park it as deferred. Real and load-bearing, decide the smallest unblocking change, log it and carry it into the next dispatch. Never drop a finding without a ledger line.

## 7. Merge and final review

1. Check the units against each other for overlapping edits and conflicting assumptions.
2. Merge in a fixed order onto a green base. A unit whose code conflicts goes back to integrate with the base, then is reviewed again.
3. Run the full test suite once on the merged result. If it goes red, find which unit broke it by merging in prefixes. If the base itself is red, fix that first.
4. A failing test reruns once at the same state. A pass on rerun is a flake, logged with both runs. A second failure is real. Raising a timeout, weakening an assertion or skipping a case is not a fix.
5. The strongest model reviews the whole diff from the merge base, pointed at the deferred minors and parked items. Its findings go to one fixer with the full list, then exactly one scoped re-review.

## Headless runs

- Ambiguity gets a ruling, not a stall. Decide, log what, why and the cost if wrong, and continue.
- Stop only for something that cannot be undone, a security-sensitive action, a side effect outside the workspace such as a push, a merge or a publish, or a plan so broken that every path is a guess.
- Do not stop between units to ask whether to continue.

## Cases to cover

- A subagent edits outside its files. The spec review flags it as extra and the report must list it.
- Two units edit the same code. Catch it in the conflict scan, or drop one and send it back.
- A unit returns partial work or skips a listed file.
- A unit overclaims. Tests pass with no command and output, or a number with no source.
- A subagent spawns its own reviewer. That approval counts for nothing.
- One unit fails while the rest pass. Keep the rest moving and send the failure back.
- The same fix fails three times. The agent cannot see its problem. Use a fresh agent and a stronger model.
- Context compacts mid-job. Resume from the ledger at the first unfinished unit.
- A subagent goes silent or finishes without reporting.
- Too many agents for the gain. Merge parts and batch same-shape edits.

## Red flags

- Close enough on the spec. Gaps mean not done.
- I will fix it myself, dispatching is overhead. Send it back and keep your context for review.
- One more round will converge. Past the cap the problem is structural. Rule on it.
- The fix was small, so skip the re-review. That is how regressions land.
- This finding is obviously wrong, drop it. Rule on it at the cap and log it.
- Fix all the tests, as a brief. Too broad. Name the failing tests, the error and the limits.
- Rerun until green. That hides a real failure. Rerun once, then treat it as real.
- No issues, accepted without a look. Check one thing.
- Pasting earlier history into a brief. Point at files and the ledger.

## Check

- Every unit has a spec and a quality verdict, and no critical or important finding is open unless ruled on.
- The full suite ran once on the merged state, in this session, and you read the output. See `verify-work`.
- Every number and every passing claim names its source, a command, a run or a commit, read at the final state.
- The report to the user leads with the outcome, then decisions they must make, then failed or skipped checks, files changed outside scope, what is unverified, and every ruling you made with its cost if wrong.
