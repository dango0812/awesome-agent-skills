# code-review

Finds real problems in a diff and handles feedback.

## Core

- Read the diff, then the callers and tests around it, against the spec it implements.
- Look in this order. Bugs, risk, scale, scope, missing tests, code to delete.
- One line per finding with `path:line`, the severity, what goes wrong and the fix.
- No findings is a valid result. Leave style to the linter.
- When you receive a review, check each point against the code before acting.

## 1. Understand first

- Pin what you are reviewing. Uncommitted changes, a branch against its base, or a PR.
- Find the spec or the request it implements. A change with no spec is a finding.
- Read the diff, then the code around it. The callers of every changed function, what it calls, the tests.
- A change can break code it does not touch. When a signature or a behavior changes, grep every caller.

## 2. Look for

1. Bug. A wrong result, a crash, a missed edge case such as empty, zero, the last item or a time zone, a caller broken by the change.
2. Risk. Injection, secrets, missing checks on user input, swallowed errors, writes in the wrong order, data loss.
3. Scale. Races, a query per item, lists that only grow, work repeated by every process. Judge against the real load.
4. Scope. Parts of the spec that are not done, and changes nobody asked for.
5. Missing test. Risky new logic with no test that fails when it breaks.
6. Lean. Dead code, unused options, speculative abstraction, a helper the repo already has.

## 3. Use fresh eyes

A small diff gets one careful pass by you. For a large change, a few hundred lines or more, run reviewers in parallel when subagents are available, each with a fresh context. One checks correctness against the spec, one checks security and edge cases, one checks simplicity. Give them the diff and the spec, never your own conclusion, because it pushes them to agree.

## 4. Report

One line per finding with `path:line`, the severity, what goes wrong and how to fix it. Sort by severity. Say what you checked and what you did not. No findings is a valid result. Leave out style points a linter should catch.

## When you receive a review

- Check each point against the code before acting. Reviewers can be wrong.
- Skip the praise. Restate the requirement, then fix it or push back with a technical reason.
- Unclear feedback gets a question before any change.
- A suggestion that adds features nobody needs gets declined.
- Fix one item at a time and run the tests after each.
