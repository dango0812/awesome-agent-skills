# Agent-ready error messages

A contract for error messages that an AI agent running alone can act on safely, with eight items to score, rules per surface (CLI, API, SDK, agent tool), score caps and worked examples.

Keywords: error messages, error contract, agent-ready errors, actionable errors, error codes, exit codes, stderr, problem details, rfc 9457, typed errors, retry, idempotency, side effects, redaction, secrets in logs, --json output, non-interactive, isError, 에러 메시지, 오류 메시지, 에러 코드, 종료 코드, 재시도, 비대화형 실행, 비밀값 노출, 에이전트 친화 에러

## Why errors need a contract

Agents hit most errors first, read them literally and cannot ask what was meant. An error that a person could puzzle out often leaves an agent retrying blindly or giving up. Score every traced error path against the eight items below. Pass 3 of the developer experience review uses this file, see [review-eng-devex-passes.md](review-eng-devex-passes.md), and so can any code review of a CLI, API, SDK or agent tool.

## The eight items

| Item | What the error gives the reader |
|---|---|
| what | The operation that failed and the actual values that caused it (the input, path or id) |
| fix | On the first or last line, never in the middle of a chain. An exact command, flag or edit, or, when no safe repair exists, the precise thing a human must provide (a credential, an approval, a decision). A precise escalation is a complete fix. A fix counts only if it is safe and authorized. It does not bypass a consent, safety or sandbox boundary, does not tell the agent to run text copied from untrusted output, and quotes its arguments correctly |
| recovery | Which kind it is (retry unchanged, fix and retry, do something first, ask a human), what side effects already happened (none, partial, complete, unknown), how to reconcile an unknown outcome before retrying (a status command, an idempotency key), and a retry limit before escalating |
| code | A stable code with a doc anchor or an explain command. Wording may change, codes may not |
| context | Versions, the config in effect, the names (never the values) of relevant environment variables, and the underlying dependency error, not swallowed. A remote service gives only facts that are safe for the caller (the parameter, the API version, a request id) |
| trace | For unexpected failures only. A local CLI, SDK or skill prints a compact trace or the path of a file with the full one (full under a verbose or debug flag). A remote service returns a correlation id and keeps internals in its own logs |
| redaction | No secret values, tokens or URLs with credentials anywhere, traces and nested causes included |
| channel | The surface's native machine signal carries the same fields, and a failure is signaled as a failure (never exit code 0, HTTP 200 or `isError: false`) |

## Which items apply

**By failure class.** A usage or validation error rejected before any work began needs what, fix, code, redaction and channel. Its recovery is implied (fix and retry, nothing happened), and context, reconciliation and retry limits do not apply. Environment, dependency, partial-work and unexpected failures need every item that applies. Trace applies only to unexpected failures.

**By surface.**

| Surface | Channel and special rules |
|---|---|
| CLI tool | Message on stderr plus a distinct non-zero exit code, and a `--json` form when the tool offers structured output |
| API or service | HTTP status plus an RFC 9457 problem details body (`application/problem+json`). Context is caller-safe only. Trace is a correlation id |
| Library or SDK | A typed error class that carries the code and fields. No exit code |
| Platform | The CLI or API rule for whichever interface the error reaches |
| Documentation | What, fix, code and redaction only |
| Agent skill or tool | The skill's printed result line with a code. An MCP tool returns a result with `isError: true` and the fields in text or structured content |

**Evidence states.** Each item on each path is pass, fail, N/A (with a reason) or unknown. In a plan review, an item that applies to a path the plan introduces but the plan never specifies is a gap, so it fails. Unknown is only for existing behavior you could not inspect. In a review of a running product, error classes you never triggered are unknown, never extrapolated.

## Caps on the score

Name the path and the item behind every cap, and show the corrected error line.

- **Capped at 4, a critical finding** titled `CAP4:<path>:<item> <what fails>`. The path leaks a secret, signals failure as success, gives an unsafe fix, or blocks on a terminal. Blocking means it hangs waiting for input, or fails for lack of a terminal without naming a non-interactive alternative such as `--yes`.
- **Capped at 6, a high finding** titled `CAP6:<path>:<item> <what fails>`. The path lacks a fix, recovery, context or trace item that applies to it.

Every mode reports every cap-4 finding, the quickest triage included.

## Calibration examples

Single items done well. None of these alone meets every item.

- **Elm compiler errors** show the exact location with the offending code underlined, explain in complete first-person sentences, and end with a hint giving the fix. Strong on what and fix.
- **Rust compiler errors** carry a stable code such as `E0308`, primary and secondary labels on the source, and a help line showing the exact edit. `rustc --explain E0308` prints the long explanation. Strong on code and fix.
- **Stripe API errors** return a JSON body with a type, a stable `code`, the offending `param`, a message and a `doc_url` for that code. Strong on code, doc anchor and channel.
- **Node.js file errors**, as seen with Node 24 when this was written. Reading a missing file prints `Error: ENOENT: no such file or directory, open '<full path>'` with a stack trace and exits with code 1. It covers what (operation and path), code (`ENOENT`), trace and channel. It has no fix line and no recovery class, so it would score `CAP6:read:fix`.

A partial example of the usual kind.

```text
findings.jsonl:12: severity must be one of critical, high, medium, low, informational (ARTIFACT_SCHEMA)
```

It covers what (file, line and the rule), code (if the docs anchor carries the fix) and channel (exit code 1). It lacks a fix on the line itself, a recovery class and context, so it scores `CAP6:schema:fix`.

## A full example, CLI

Everything that applies, for a dependency failure. On stderr, exit code 4.

```text
migrate: applying 0042_add_orders_index failed: could not take the schema lock within 30s (MIGRATE_LOCK_TIMEOUT)
  cause: another migrate run (pid 4812) holds the lock; 0042 did not start (side effects: none)
  context: migrate 3.2.1, postgres 16.4, config ./migrate.toml, env DATABASE_URL set
  fix: wait for the other run, check it with `migrate status`, then rerun the same command (safe to retry twice)
  docs: https://migrate.example.com/errors#MIGRATE_LOCK_TIMEOUT
```

With `--json`, the same fields as a problem details object with extension members.

```json
{"type": "https://migrate.example.com/errors#MIGRATE_LOCK_TIMEOUT",
 "title": "Schema lock not taken",
 "detail": "applying 0042_add_orders_index failed: lock held by pid 4812 for over 30s",
 "code": "MIGRATE_LOCK_TIMEOUT",
 "fix": "migrate status, then rerun the same command",
 "recovery": {"action": "retry", "side_effects": "none", "max_retries": 2},
 "context": {"version": "3.2.1", "config": "./migrate.toml", "env": ["DATABASE_URL"]}}
```

An unexpected crash adds a trace line such as `trace: ~/.migrate/logs/crash-2026-10-16T18-02.log (rerun with --verbose to print it)`. A recovery action is one of retry, fix_and_retry, do_first or ask_human. Side effects are none, partial, complete or unknown, and unknown always comes with a reconcile command. These member names are illustrative. Score the meaning, not the spelling.

## A full example, API

An HTTP 409 response with `Content-Type: application/problem+json`. RFC 9457 defines `type`, `title`, `status`, `detail` and `instance`, and allows extension members.

```json
{"type": "https://api.example.com/errors/order-already-paid",
 "title": "Order already paid",
 "status": 409,
 "detail": "order ord_81F2 was paid at 2026-10-16T18:02:11Z; no new charge was made",
 "instance": "req_7f3a9c",
 "code": "order_already_paid",
 "fix": "GET /orders/ord_81F2 to read the existing payment; do not retry the charge",
 "recovery": {"action": "do_first", "side_effects": "none"}}
```

Here `instance` doubles as the correlation id, and the trace stays in the service's own logs.

## Mapping to standards

| Source | Maps to |
|---|---|
| RFC 9457 problem details | `type` to code and doc anchor, `detail` to what, `instance` to trace for remote services |
| Stripe errors | `code` and `doc_url` to code |
| MCP tool results | `isError: true` results the model can read, to channel |
| clig.dev, errors section | The actionable line where the reader looks, and debug detail for unexpected errors, to fix and trace |
| A CLI spec that marks each exit code as retryable and lists its side effects (named in the source, not checked here) | Recovery |

## Anti-patterns

- A "did you mean" hint buried in the middle of a long chain. Put the fix on the first or last line.
- `Error: operation failed` with exit code 0.
- A prompt that hangs when no terminal is attached.
- A stack trace that prints an API token.
- HTTP 200 with the error tucked inside the body.

## Related

- [review-eng-devex-passes.md](review-eng-devex-passes.md), error messages. Pass 3 scores errors against this contract.
- [review-eng-devex-hall-of-fame.md](review-eng-devex-hall-of-fame.md), agent tools. The agent skill checklist that requires agent-readable errors.
- [review-eng-tests-and-failure-modes.md](review-eng-tests-and-failure-modes.md), silent failure. A failure the user cannot see is a critical gap.
- [../code-review.md](../code-review.md), error handling. Checking error paths in built code.
- [../root-cause.md](../root-cause.md), debugging. What a good error saves during diagnosis.
- [../document.md](../document.md), error reference. Writing the doc pages error codes point to.
- [../handoff/agent-first-clis.md](../handoff/agent-first-clis.md), non-interactive. Judging whether a CLI is safe for agent workflows.
