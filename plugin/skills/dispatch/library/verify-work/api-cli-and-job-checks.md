# API, CLI, job and data checks

How to verify an `API`, a command line tool, a background job, a worker or a webhook by its contract, with checked `curl`, Bash and PowerShell snippets, and how to prove the lasting effect on data, not just the reply.

Keywords: api testing, curl, http status code, rest api, cli testing, exit code, stdout stderr, background job, queue, worker, retry, dead letter, idempotency, duplicate delivery, webhook, signature, data effect, database check, row count, functional qa, api 테스트, 상태 코드, 엔드포인트 검증, 명령줄 도구 테스트, 백그라운드 작업, 큐, 재시도, 멱등성, 웹훅, 데이터 검증

## The principle

A reply is not the result. A 2xx status means the request was accepted. A job that was enqueued has not run. A command that printed something has not necessarily written its file. Check each stage on its own, acceptance, enqueue, processing, retry or dead letter, and the final effect, and check the stored state before and after.

Use the project's own commands, clients and queue tools. Do not build a new harness, and do not swap in a browser for a functional check.

## Modes

- Full, the default. Every contract in the map below that applies to the target.
- Quick. The success path and the riskiest changed edge. Mark the rest not run.
- Regression. Read the earlier functional report and its replay evidence first. A missing, unreadable or wrong-target report blocks regression mode. Rebuild your own setup, replay the earlier failed probes against the documented expectation, never against the buggy output that was recorded, then check what changed next to them. Keep the earlier report and report fixed, still failing and new findings apart. A missing safe replay input blocks that probe, it never counts as a pass.

## The contract map

Write one row per contract, with its source, the isolated setup, the exact probe, the expectation and the outcome, which is pass, fail, blocked, not run, inconclusive, or not applicable with a reason.

| Contract | What to observe |
| --- | --- |
| Success | The expected return or output and the final business effect, not just that it started or was accepted |
| Invalid or missing input | One probe per documented rule of each field, breaking only that rule. The declared rejection, the right status, and no forbidden change to stored state |
| Identity and permission | A valid identity, a missing one, an invalid one, and the wrong owner or role. The refusal, and no effect behind it |
| Command line contract | The exact exit code, stdout and stderr apart, and the files or state it changed |
| State changes | The starting, middle and final states, and only allowed moves between them |
| Timeout and cancellation | The deadline, what partial state is left, that your own work stops, and how it recovers |
| Retry | The attempts, backoff and final state the project promises. No endless retry |
| Duplicates and idempotency | The same request or event twice, and how many lasting effects result under the stated guarantee |
| Concurrency and order | Two competing operations, finished in each order, and the invariant that must hold after |
| Recovery from partial failure | Interrupt after the effect, restart or replay, check completion or the dead letter state, and check for duplicates |

Do not assume exactly-once delivery unless the project promises it. Most queues deliver at least once, so consumers must tolerate duplicates. An expected rejection or an injected failure can pass. A missing service that keeps the probe from running is blocked, not passed.

## Before probing

1. Use fixtures and identities you own, made for this run. Confirm the working directory, the command, the names of the environment variables in play, and how to reset. Never point probes at shared or production data without permission naming the target and the effect. See `qa-process.md`.
2. Start the service with the project's command and wait until it really answers.

```bash
ready=0
for i in $(seq 1 30); do
  curl -fsS -o /dev/null --max-time 2 http://127.0.0.1:4317/health && { ready=1; break; }
  sleep 1
done
[ "$ready" = 1 ] && echo "server ready" || echo "server never came up, blocked"
```

3. Record the starting state, such as a row count, before the first probe.

## API checks with curl

Checked when this was written against a small local server with `curl` 8.

Status and body apart. `-o` writes the body to a file and `-w` prints the status.

```bash
BASE=http://127.0.0.1:4317
code=$(curl -sS -o body.json -w '%{http_code}' -X POST "$BASE/items" \
  -H 'Authorization: Bearer alice' -H 'Content-Type: application/json' \
  -d '{"name":"first"}')
echo "status=$code"; cat body.json
```

Each rule broken on its own. Here a missing identity gave 401, an empty name and a 51 character name each gave 422, malformed `JSON` gave 400, and another user's item gave 404.

```bash
curl -sS -o /dev/null -w '%{http_code}\n' -X POST "$BASE/items" -H 'Content-Type: application/json' -d '{"name":"x"}'
curl -sS -o /dev/null -w '%{http_code}\n' -X POST "$BASE/items" -H 'Authorization: Bearer alice' -H 'Content-Type: application/json' -d '{"name":""}'
curl -sS -o /dev/null -w '%{http_code}\n' "$BASE/items/1" -H 'Authorization: Bearer mallory'
```

The same request twice with an idempotency key. The first answer was 201 and the second 200 with the same item, and the store held one row.

```bash
for n in 1 2; do
  curl -sS -w ' %{http_code}\n' -X POST "$BASE/items" -H 'Authorization: Bearer alice' \
    -H 'Idempotency-Key: k-123' -H 'Content-Type: application/json' -d '{"name":"once"}'
done
```

Useful flags.

- `--fail` makes `curl` exit 22 on a status of 400 or more, and `--fail-with-body` does the same but still prints the body. Use them in scripts so a failing status fails the step.
- `--max-time 5` stops a hung request.
- `-D headers.txt` saves the response headers, for checking cache, content type and security headers.
- `-w '%{time_total}'` prints the time taken.
- `--data-binary @file.json` sends a file exactly as it is; `-d @file` strips line breaks.

Check the body as data, not by eye. With no `jq` installed, Node or Python does it.

```bash
node -e 'const b=JSON.parse(require("fs").readFileSync(process.argv[1],"utf8")); if (b.name!=="first") { console.error("name was", b.name); process.exit(1) }' body.json
python -c "import json,sys; b=json.load(open(sys.argv[1])); assert b['name']=='first', b" body.json
```

The same in Windows PowerShell 5.1. A status of 400 or more throws, so read it in `catch`.

```powershell
$r = Invoke-WebRequest -Uri "$base/items" -Method Post -Headers @{ Authorization = 'Bearer carol' } `
  -ContentType 'application/json' -Body '{"name":"from ps"}' -UseBasicParsing
"status=$($r.StatusCode)"; ($r.Content | ConvertFrom-Json).name
try { Invoke-WebRequest -Uri "$base/items" -Method Post -ContentType 'application/json' -Body '{"name":"x"}' -UseBasicParsing | Out-Null }
catch { "status=$($_.Exception.Response.StatusCode.value__)" }
```

`curl.exe` also ships with Windows 10 and 11; call it as `curl.exe`, because in Windows PowerShell 5.1 plain `curl` is an alias for `Invoke-WebRequest`.

### More API contracts to check

- Pagination. The first page, the last page, past the end, a changing list while paging.
- Errors have a stable shape and never leak stack traces or internal paths.
- A request without a content type, with the wrong one, and with an oversized body.
- Rate limits answer 429 with a retry hint, if the project promises one.
- Responses carry the right cache headers for private data.
- `CORS` allows only the origins it should.
- Versioned endpoints keep answering old clients the way they did.
- Contract tests or a schema, such as an OpenAPI file, match what the server really returns. Compare a real response with the schema.

## Command line checks

Check the exit code, stdout and stderr apart, then the files it touched. Checked here with a small Python tool. A missing argument exited 2 with usage on stderr, a missing file exited 1 with the message on stderr and nothing on stdout, and a good run exited 0 with output only on stdout.

```bash
mytool in.txt >out.txt 2>err.txt; code=$?
echo "exit=$code"; echo "stdout:"; cat out.txt; echo "stderr:"; cat err.txt
```

Cases to run.

- Typical input, and the output compared with the expected file.
- No arguments, a missing required argument, an unknown flag, `--help` and `--version`.
- A missing file, an unreadable file, an empty file, a path with spaces and non-`ASCII` characters.
- Input from a pipe and from a closed stdin, such as `</dev/null`, and output to a pipe, since some tools behave differently without a terminal.
- Running it twice. Is the second run safe, and does it overwrite or append?
- Interrupting it with Ctrl+C in the middle of writing. It should leave no half-written file in place of the real one.
- Exit codes in scripts. 0 for success and non-zero for failure, never 0 with an error printed.
- Errors go to stderr and data goes to stdout, so piping the output stays clean.

## Job, queue and worker checks

1. Enqueue. The job is accepted and visible in the queue with the right payload.
2. Processing. A worker picks it up and the final effect appears, the row, the email in a local mail catcher, the file.
3. Failure and retry. Make the job fail, such as by pointing it at a stopped fake service. It retries with the promised backoff and stops after the promised attempts.
4. Dead letter. After the last attempt the job lands in the dead letter queue or a failed state, with enough detail to retry it by hand.
5. Duplicate delivery. Deliver the same job twice. The effect happens once, or as many times as the project promises.
6. Interruption after the effect. Stop the worker after it wrote but before it acknowledged. On restart the job runs again; the effect must not double.
7. Ordering. If order matters, deliver out of order and check the result.
8. Concurrency. Two workers on competing jobs, finished in each order, with the invariant checked.
9. Scheduled jobs. Run the scheduled task by hand with a controlled clock where possible. Check the edges of time, the end of a month, a clock change, a leap day, and what happens after a missed run.

## Webhook checks

- A valid signature accepted, a wrong one rejected, a missing one rejected, and a replayed old event rejected if the sender signs a timestamp.
- The same event delivered twice creates one effect, keyed by the event id.
- Events out of order, such as an update before a create.
- A slow handler. Most senders time out and retry, so answer fast and do the work in a job.
- The handler's own failure returns a status that makes the sender retry, and its success returns one that stops it.

Computing a test signature, checked here to give the same `HMAC` from OpenSSL and Node. Use the exact header name and signing scheme the sender documents.

```bash
sig=$(openssl dgst -sha256 -hmac "$WEBHOOK_SECRET" -hex < event.json | sed 's/^.*= //')
curl -sS -o /dev/null -w '%{http_code}\n' -X POST "$BASE/webhooks/payments" \
  -H "X-Signature: $sig" -H 'Content-Type: application/json' --data-binary @event.json
```

## Checking the data effect

Count before, act, count after, and look at the rows. Checked here with the `sqlite3` shell and Python's `sqlite3` module.

```bash
sqlite3 app.db "select count(*) from orders;"
sqlite3 app.db "select count(*) from orders where total_cents is null;"
python -c "import sqlite3,sys; c=sqlite3.connect(sys.argv[1]); print(c.execute('select count(*) from orders').fetchone()[0])" app.db
```

- A rejected request leaves no row, no partial row and no queued side effect.
- An accepted request writes exactly what it should, with the right owner, timestamps and defaults.
- Updates touch only the intended rows. Check a row that should not have changed.
- Deletes are soft or hard as promised, and related rows follow the rules.
- Run read-only queries on anything shared. Never run a changing query on a database you do not own.
- For files, read the file back and parse it with the program that will consume it. Compare a checksum when the content must match exactly, such as with `sha256sum`.

## Secrets in evidence

- Refer to secrets only by the name of the environment variable.
- Check that a secret is set without printing it.

```bash
[ -n "${API_TOKEN:-}" ] && echo "API_TOKEN is set" || echo "API_TOKEN is not set"
```

```powershell
if ($env:API_TOKEN) { 'API_TOKEN is set' } else { 'API_TOKEN is not set' }
```

- Use synthetic identities and tokens. If redaction removes something needed to replay a probe, say so in the report.

## What each probe records

The working directory, the setup and reset, the exact command or method, path, headers and body, the expected contract and its source, the exit code or status, stdout and stderr apart, the stored state before and after, the revision and runtime, the paths of saved evidence, and the limits. On a timeout, keep the partial output and state, stop only your own processes, and record what was not tested. Never patch product code to hide a missing prerequisite. Save the evidence before you clean up, and list anything left behind.

The report template is in `issue-taxonomy-and-reports.md`.

## Related

- [qa-process.md](qa-process.md), functional qa, scope, isolation and the probe loop around these checks.
- [worst-case-inputs.md](worst-case-inputs.md), malformed input, the hostile values for each field.
- [evidence-by-claim.md](evidence-by-claim.md), api works, why a 2xx is not proof of the effect.
- [verification-gate.md](verification-gate.md), exit code, the exit code traps in Bash and PowerShell.
- [issue-taxonomy-and-reports.md](issue-taxonomy-and-reports.md), contract test, the functional report template.
- [playwright-scripts.md](playwright-scripts.md), api testing, request checks from a browser script when the page and the `API` meet.
- [../data-analysis/data-quality-audit-and-cleaning.md](../data-analysis/data-quality-audit-and-cleaning.md), data effect, checking data for duplicates and bad values.
- [../code-review/correctness-and-edge-cases.md](../code-review/correctness-and-edge-cases.md), idempotency, the edge cases a reviewer checks in the same code.
