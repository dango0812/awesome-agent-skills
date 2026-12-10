# Error handling review

How to review the failure side of a diff. Swallowed errors, partial work, cleanup that never runs, and guards around money, gates, access and secrets that fail open instead of closed.

Keywords: error handling, swallowed exception, empty catch, silent failure, partial failure, fail open, fail closed, cleanup, finally, resource leak, unhandled promise, exit code, spend cap, budget limit, redaction, secret in logs, error path, 에러 처리, 예외 처리, 예외 삼킴, 조용한 실패, 부분 실패, 리소스 누수, 비용 한도, 로그 비밀값

## Why this pass matters

Most code is written for the path where everything works. Production spends a real share of its time on the other path. A swallowed error turns a loud failure into quiet wrong data, and a guard that fails open turns an outage into a security hole or a surprise bill. Read deleted lines here as closely as added ones. A removed check, cap or redaction is the change under review.

## Procedure

1. List every call in the diff that can fail. Network, disk, database, parsing, a child process, a paid API, user input.
2. For each, find where its error goes. Up to the caller, into a handler, into a log, or nowhere.
3. Check who already owns the error. A framework error middleware, an error boundary, a top-level handler, an upstream `.catch`. If the owner exists and does the right thing, adding handling is noise.
4. For each multi-step operation, pick the worst place to crash and say what state it leaves.
5. For each resource opened, check it is closed on every path.
6. For each guard that decides yes or no, check what happens when the guard itself errors.
7. Run the money, gate, access and secret checks when the diff touches any of them.

## Swallowed and hidden errors

- An empty `catch`, `except: pass`, or `rescue nil`. The failure vanishes.
- A catch-all that only logs and carries on as if the step succeeded. The log line is not handling. Ask whether the caller should have been told.
- Catching a broad base class, such as `Exception` in Python or every error in JavaScript, when only one error is expected. It also hides the bugs nobody expected.
- A promise with no `await` and no `.catch`. In Node the rejection can crash the process or vanish, depending on version and flags.
- A function that returns `null`, `false` or an empty list on failure, so the caller cannot tell "nothing found" from "lookup failed".
- A client that returns an error object instead of throwing, such as some database and HTTP clients, where the code never checks the error field.
- An error replaced by a new one that drops the original cause. Keep the cause chained, such as `raise ... from err` in Python or `new Error(msg, { cause: err })` in JavaScript.
- A log line that says an action happened on a path that skipped it. See the conditional side effects check in [correctness-and-edge-cases.md](correctness-and-edge-cases.md).
- A background job that fails and alerts nobody. Every job failure should reach a log someone reads, an error tracker or a metric with an alert.

## Partial failure

Code that does several things in a row can stop in the middle. Name the state it leaves.

- A loop that processes 3 of 5 items, then throws. Are the first 3 committed? Will a retry redo them, skip the rest, or do both?
- A record created, then a second write that fails, leaving an orphan or a half-filled row.
- A status set to "processing" before the work, with nothing to reset it on failure. The record is stuck forever.
- A file written in place and interrupted, leaving it truncated. Write to a temporary file and rename it over the old one.
- An external side effect done before the local write that records it, so a retry repeats the charge or the email.

The fixes are a transaction, an order of writes where the record that makes the rest visible lands last, a step that is safe to repeat, or a compensating action. See [concurrency-and-state.md](concurrency-and-state.md) for transactions and idempotency.

## Cleanup and resources

- Files, sockets, database connections, locks and temporary directories opened on the happy path need closing on the error path too. Use `finally`, `with` in Python, `using` or `try` with resources in other languages, or `defer` in Go.
- A lock taken and not released when the protected code throws deadlocks the next caller.
- A timer, listener or subscription added in a component and not removed when it unmounts leaks memory and fires on dead state.
- A temporary file cleaned up only on success fills the disk over time.

## Guards that must fail closed

A guard is code that says yes or no. When it cannot decide, it must say no. Check these four kinds of guard closely, wherever the diff reaches them. Follow each changed value to the place where it is enforced. A cap, check or redaction that exists but is never reached is missing.

### Money

- A paid call, such as a model API, a cloud machine or a paid search, reachable with no cap. A retry, loop or fan-out around one with no bound on count or spend. This is a must fix on sight and nothing downgrades it.
- A cap that is read but not enforced. Checked after the money is spent. Compared in the wrong unit, such as cents against dollars or tokens against currency. A missing value read as unlimited.
- A cap check removed, loosened, or moved behind a flag that defaults to off.
- Spend recorded wrong. An estimate stored as the actual cost, a failed call recorded as zero when the provider still charged, a double count, a ledger write that can be skipped.

### Gates

A gate is a check that blocks a merge, a deploy or a release.

- A check that fails open. An error, a timeout, a missing input or an unreadable file read as a pass. An empty result read as green.
- A threshold, required check, allowlist or rule loosened, skipped or made optional. A test deleted together with the guard it covered.
- A verdict tied to the wrong subject. A result from another commit, tree, branch, PR or run reused for the one being merged, or a stale result reused.
- A hash, pin or ratchet that exists to detect such an edit, changed in the same diff without the evidence it asks for.
- For loosened tests and test gates, see [test-review.md](test-review.md) and [test-gate-integrity.md](test-gate-integrity.md).

### Access

- A route, command or path that skips the identity check its siblings run, or a default that allows.
- A permission checked on the wrong subject. The caller instead of the owner of the object, a role read from the request, or a check made before the object is loaded.
- A session or token accepted after expiry, revocation or a role change. An OAuth callback that skips its single-use state value.
- Security review owns the full method, see [security-review.md](security-review.md).

### Secrets

- A secret written where others can read it. Logs, error messages, PR bodies, comments, build artifacts, URLs, world-readable files, a child process's command line arguments.
- A redaction, scrub, mask or file mode removed or skipped, or a new output path that goes around the existing redactor.
- A key read from a broader source than before, a fallback to a hard-coded value, or a real credential committed in code or fixtures.
- Error messages that echo the request, including headers or tokens, back to the user or into logs.

## Scripts and command line tools

- A shell script without strict mode keeps going after a failed command. Use `set -euo pipefail` in bash, or the repo's equivalent, and quote variables.
- A CLI that prints an error and exits 0 tells CI the step passed. Exit non-zero on failure.
- A script that reads a config value and does not check it is set runs with an empty string. Fail early with a clear message.

## User-facing error text

- An error, toast or label whose guarding condition changed in this diff while the text did not now tells the user something false.
- An error that tells the user nothing they can act on. Say what failed and what to do next.
- An error shape that differs from its neighbors in an API is a contract issue. See [api-contract-changes.md](api-contract-changes.md).

## Tests for this area

Every new error branch, guard clause and early return needs a test that drives it. A denied permission, a failed payment, a timeout, a malformed response. Ask for one when the branch is risky. See [test-review.md](test-review.md).

## Do not flag

- "Consider adding error handling" on a call whose errors the caller or the framework already owns, such as error middleware, an error boundary, a top-level handler or an upstream `.catch`.
- A deliberate ignore with a comment that names why the error does not matter, when the reason holds.
- Logging and continuing in a best-effort path the spec calls optional, such as analytics.

## Common mistakes

- Wrapping every call in a try block, which buries the real error under generic ones.
- Reading "it logs the error" as "it handles the error".
- Checking the added lines and missing that a deleted line removed the cap or the redaction.
- Treating a guard that errors as a guard that passed.

## Related

- [correctness-and-edge-cases.md](correctness-and-edge-cases.md) shares "silent failure". Wrong results without a crash and the cross-cutting pass.
- [concurrency-and-state.md](concurrency-and-state.md) shares "partial failure". Transactions, idempotency and retry caps.
- [test-review.md](test-review.md) shares "error path". Failure-path tests that prove the handling works.
- [test-gate-integrity.md](test-gate-integrity.md) shares "gate". Loosened tests, skipped checks and suppressions.
- [security-review.md](security-review.md) shares "secret in logs". Access control and secret handling in depth.
- [api-contract-changes.md](api-contract-changes.md) shares "error shape". Error responses as part of the contract.
- [../split-work/spend-ceilings-and-audits.md](../split-work/spend-ceilings-and-audits.md) shares "spend cap". Budget limits for agent work.
- [../root-cause/debugging-process.md](../root-cause/debugging-process.md) shares "error". Finding why a failure happens once it shows up.
