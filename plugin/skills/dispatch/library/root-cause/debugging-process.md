# The debugging process end to end

The whole method for finding why something is broken and fixing it once, with the gate each phase must pass before the next one starts.

Keywords: debugging, debug, root cause analysis, rca, systematic debugging, bug fix, stop the line, phases, gates, reproduce, minimize, hypothesis, regression test, cleanup, 디버깅, 버그, 원인 분석, 근본 원인, 버그 수정, 오류 해결, 재현, 회귀 테스트

## When to use it

Use it for any technical problem. A failing test, a production bug, behavior that does not match what was expected, a slowdown, a broken build, two systems that do not work together. Use it most when the pressure is high and a quick fix looks obvious, when a fix already failed, or when you do not fully understand what is happening. Simple bugs have causes too, and the process is short for them.

Do not use it for a change whose cause is already known and proven. Then go to `lean-code` and `test-first`. And do not use the full ceremony for a quick question that only wants an answer. If someone pastes a stack trace and asks what it means, read it, say what it means and how to confirm it, and offer the full process if the cause is not certain.

## Stop the line

When anything unexpected happens, stop adding features or making other changes. Errors compound. A bug in step 3 that you walk past makes steps 4 to 6 wrong, and the next commit lands on top of a broken base.

1. Stop. Do not work past a failing test or a broken build.
2. Keep the evidence. The full error, the stack trace, the logs, the exact command and input, the environment (runtime and `OS` versions, the names of the environment variables involved, the commit).
3. Diagnose with the phases below.
4. Fix the cause.
5. Guard against it coming back.
6. Resume only after verification passes.

## The phases and their gates

The phases are gates, not a checklist. You may not enter a phase until its condition is true.

| Phase | Work | Gate to leave it |
|---|---|---|
| 1. Read | Read the whole error, list what changed, separate observation from assumption | You can state the symptom exactly and the known good state, if any |
| 2. Loop | Build a command that goes red on this exact bug | One named command, already run, with its red output saved |
| 3. Reproduce and shrink | Confirm it is the reported failure, cut everything not needed | Every remaining part is needed. Removing any one turns it green |
| 4. Localize | Find the layer, trace the bad value back, compare with a working case | You can point at the boundary where good turns bad |
| 5. Hypothesize | Write three to five ranked, falsifiable hypotheses | Each one has a prediction that could prove it wrong |
| 6. Probe | Test one prediction at a time, undo failed probes | One mechanism explains every symptom you saw, written as a causal chain from trigger to symptom with no gaps and evidence on every link |
| 7. Fix | Sweep for the same mistake elsewhere, failing tests at the right seam, one fix at the cause and every other instance | Tests red before, green after, full suite and build green |
| 8. Clean up | Remove probes and harnesses, rerun the sweep searches, write the report | A search for the probe tag comes back empty |

The single most important gate is the second. With a fast loop that goes red on this bug, the rest is routine. Without one, reading code and theorizing will not save you. If you notice you are building a theory before that command exists, stop and build the command. Details are in `feedback-loops.md`.

## Phase 1. Read what is there

1. Read the whole error message and every frame of the stack trace. Note the file, the line, the error code, and the first frame that belongs to the project rather than a library. Errors and warnings often say exactly what is wrong. See `crashes-and-errors.md`.
2. Keep two lists. What you observed, and what you assume. Only the first is evidence. Investigation means moving items from the second list to the first or deleting them.
3. Find what changed. Recent commits and diffs, the lockfile, config, environment variables, data, infrastructure, the runtime version. A known good state opens the door to bisection. See `bisecting.md`.
4. Name the kind of failure, because each kind has its own playbook.

| Kind | Open |
|---|---|
| Exception, crash, error message, blank screen | `crashes-and-errors.md` |
| Wrong result with no error | `wrong-output.md` |
| Passes sometimes, fails sometimes | `flaky-and-timing.md` |
| Slow, or slower than before | `performance.md` |
| Memory grows, out of memory | `memory.md` |
| Races, deadlocks, ordering, shared state | `concurrency.md` |
| Works on one machine, fails on another, build or type errors | `environment-and-build.md` |
| Fails in `CI` only, or a pull request check is red | `ci-failures.md` |
| Mobile app bug | `mobile-app-bugs.md` |

## Phase 2. Build the loop

Build a pass or fail signal that drives the real code path and checks the user's exact symptom, gives the same verdict every run, takes seconds, and runs without anyone watching. Run it once and keep the command and its red output. The ten ways to build one, how to tighten it, and what to do when you cannot are in `feedback-loops.md`.

## Phase 3. Reproduce and shrink

Confirm the loop shows the failure the user described, not a different one that happens to be nearby. The wrong bug leads to the wrong fix. Capture the exact symptom (the message, the wrong value, the timing) so you can later prove the fix addresses it. Then shrink it one cut at a time until every remaining element is needed. See `feedback-loops.md`.

## Phase 4. Localize

- Find the layer. The `UI`, the `API`, the database, build tooling, an outside service, or the test itself.
- In a system with several components, log what enters and leaves each boundary once, run, and read where good data turns bad. See `logging-and-probes.md`.
- Trace backward from where the bad value shows up to where it was born. See `tracing-backward.md`.
- Compare with a case that works. Similar code in the same repo, an older version, another environment. List every difference, however small, and do not decide in advance that one cannot matter.
- When the broken code follows a known pattern, read the reference implementation completely, every line, before comparing. Partial understanding of a pattern produces bugs.
- Understand the dependencies. What other components, settings, config and environment does this code need, and what does it assume about them?

## Phase 5. Hypothesize

Write three to five ranked hypotheses before testing any. One idea alone anchors you on the first plausible story. Each must predict something. "If X is the cause, changing Y will make the bug go away and changing Z will make it worse." A hypothesis without a prediction is a hunch. See `hypotheses-and-probes.md`.

## Phase 6. Probe

Test one prediction at a time with the cheapest probe that can tell the hypotheses apart. Prefer a debugger or a `REPL`, then targeted tagged logs. Undo every probe that proved you wrong before the next one. When you do not understand something, write "I do not understand X" rather than guess. See `hypotheses-and-probes.md` and `logging-and-probes.md`.

The phase ends at the causal chain gate. Write the chain from the trigger through every step to the symptom, with a file and line or a reproduced observation on each link. While any link is a guess, no product code changes. Only the person who asked can waive that, after seeing the gap. Then write the findings before the fix. See `causal-chain-gate.md`.

## Phase 7. Fix

1. Sweep for the same mistake elsewhere before writing any test. Name the mistake as a pattern, search sibling call sites, copies in other modules and other caches or keys built the same way, and sort every hit. Every real instance is part of this fix. See `same-bug-elsewhere.md`.
2. Turn the shrunk repro into a failing test at a seam where the real bug pattern happens, plus a test for each other instance the sweep found. Watch each one fail. See `test-first` for the test itself.
3. Make one change at the cause, in the layer that owns the wrong behavior, so every caller gets the fix, and apply it at every instance from the sweep. No cleanup, no refactoring, no improvements bundled with it. The one allowed follow-on is closing the class, such as routing every site through one shared helper, and it comes only after this fix is green, as its own step. See step 5 of `same-bug-elsewhere.md`.
4. Ask why it happened until you reach the cause, not just where it shows. Duplicate rows in a list are hidden by a dedupe in the component. They are fixed in the query or data model that produces them.
5. When bad data flows through several layers, add a guard at each one that matters. See `defense-in-depth.md`.
6. Run the new tests, the original unshrunk loop, the full suite and the build with the project's own commands. A manual spot check of the real scenario when there is one, such as the page in a browser. Then run the sweep searches again and confirm no instance is left. See `verify-work`.

If no seam exists where a test can reproduce the real pattern, do not write a shallow test that gives false confidence. Record the missing seam as a finding. The design is preventing the bug from being locked down, and that is worth reporting.

## Phase 8. Clean up and report

- [ ] The original loop no longer reproduces.
- [ ] The regression test passes, and fails with the fix reverted (or the missing seam is recorded).
- [ ] Every tagged probe is gone, proven by a search for the tag.
- [ ] Throwaway harnesses and prototypes are deleted, or moved to a clearly marked debug location.
- [ ] Sibling code with the same pattern was searched, every instance fixed, and each hit left alone named with its reason (`same-bug-elsewhere.md`).
- [ ] The commit or pull request message names the hypothesis that turned out correct, so the next person learns the mechanism.
- [ ] The report carries the causal chain with file and line per link, or names the link the person agreed to leave unproved.

The report says the cause in one or two lines as a mechanism, the proof as commands with before and after results, where the fix lives, and what you did not verify.

## If a fix does not work

Count the attempts. Under three, go back to phase 1 with what you learned, and form a new hypothesis rather than stacking another change on top. At three, or when each fix exposes a new problem in a different place, stop and question the design. See `when-stuck.md`.

## When the cause is truly outside the code

If a full investigation shows the cause is the environment, timing or an outside system, record what you checked, add sensible handling (a capped retry, a timeout, a clear error message), and add logging so the next occurrence carries more evidence. Most "no root cause" outcomes are an investigation that stopped early. Be honest about which one you have.

## Investigate only

When the request is to find out why, without a fix, gather evidence and change no product code. Separate the observed symptom from the inferred cause, trace inputs, state changes, ownership boundaries and failure output, and rank hypotheses by evidence and by how cheaply each can be ruled out. Stop exploring when the evidence is enough to name the cause or the exact blocker. Report the cause and the proof.

## Excuses and the answer to each

| Excuse | Answer |
|---|---|
| The issue is simple, no process needed | Simple bugs have causes. The process is fast for them |
| It is an emergency, no time | Systematic work is faster than guessing and thrashing |
| Try this first, investigate after | The first fix sets the pattern. Do it right from the start |
| I will write the test once the fix works | Untested fixes come back. The test first proves the fix |
| Several fixes at once save time | You cannot tell which one worked, and you add new bugs |
| The reference is long, I will adapt the pattern | Partial understanding guarantees bugs. Read all of it |
| I see the problem | Seeing the symptom is not knowing the cause |
| I know what it is, I will just fix it | You are right often enough to trust it, and wrong often enough to lose hours. Reproduce first |
| The failing test is probably wrong | Check that against the spec. If the test is wrong, fix the test. Never skip it |
| It works on my machine | Environments differ. Check `CI`, config and dependency versions |
| I will fix it in the next commit | The next commit lands on top of it. Fix it now |
| It is just a flaky test | Flaky tests hide real bugs. Find out why it is intermittent |
| The cause is obvious, no need to write the chain | Then the chain takes a minute. Write it with the file and line for each link before the fix |
| The report only mentions this one place | The person saw one symptom. Sweep for the same mistake before writing the test |

## Signs from the person that you are off track

When someone asks "is that not happening?", you assumed without checking. "Will it show us...?" means you should have gathered evidence. "Stop guessing" means you proposed fixes without understanding. "Think harder about this" means question the fundamentals, not the symptom. A frustrated "are we stuck?" means the approach is not working. On any of these, stop and go back to phase 1.

## Related

- [feedback-loops.md](feedback-loops.md): reproduce, the loop is phase 2 and the most important gate.
- [hypotheses-and-probes.md](hypotheses-and-probes.md): hypothesis, phases 5 and 6 in detail.
- [when-stuck.md](when-stuck.md): three fix rule, what to do when fixes keep failing.
- [causal-chain-gate.md](causal-chain-gate.md): root cause, the chain with evidence that must exist before any fix.
- [same-bug-elsewhere.md](same-bug-elsewhere.md): regression, the sweep that turns a patch into a fix.
- [../experiment-loop/performance-workflow.md](../experiment-loop/performance-workflow.md): measure first, the matching method for making something faster.
- [../write-plan/definition-of-done.md](../write-plan/definition-of-done.md): done criteria, the standing bar a bug fix also clears.
- [../test-first/bug-regression-tests.md](../test-first/bug-regression-tests.md): regression test, writing the failing test before the fix.
- [../verify-work/evidence-by-claim.md](../verify-work/evidence-by-claim.md): verification, fresh evidence before claiming the fix works.
