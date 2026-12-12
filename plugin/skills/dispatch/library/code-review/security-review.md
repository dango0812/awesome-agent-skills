# Security review

How to review code or a whole project for security, from mapping what an attacker can reach to rating, reporting and fixing each finding.

Keywords: security review, security audit, appsec, vulnerability, owasp, owasp top 10, secure code review, attack surface, trust boundary, source to sink, taint, exploit, security finding, security report, severity rating, cwe, secure by default, 보안 리뷰, 보안 점검, 보안 감사, 취약점, 시큐어 코딩, 공격 표면, 보안 보고서, 위험도 평가, 보안 위주, 보안 중심 리뷰

## When to run this

Run a security pass whenever a diff touches any of these, even if nobody asked for security.

- Request handlers, routes, controllers, resolvers, message consumers, webhooks, scheduled jobs that read outside data.
- Authentication, sessions, tokens, password reset, roles, permissions, tenant scoping.
- Anything that builds a query, a shell command, a template, a file path, a URL to fetch, a redirect target or a response header.
- File uploads, archive extraction, document or image parsing, deserialization.
- Crypto, random tokens, secrets, config loading, environment variables.
- Dependencies, lockfiles, install scripts, CI workflows and release pipelines.
- Calls to a language model, tools an agent may run, retrieval over stored documents.
- Logging, error handlers, analytics and anything that sends data to a third party.

As a size default, a backend diff over about 100 lines, or any auth change of any size, earns a dedicated security reviewer with fresh context (see [independent-reviewers.md](independent-reviewers.md)).

## Three ways to work

1. Writing new code. Apply the rules in [security-checklist.md](security-checklist.md) and the patterns in [security-hardening-patterns.md](security-hardening-patterns.md) from the first line. This is the default whenever you build something.
2. Passive watch. While you do other work, flag only the findings with high impact, such as an injection, a missing auth check or a leaked secret. Tell the user about each one and ask whether to fix it. Do not derail the task for minor hygiene. In a headless run, note it in the report under a security heading and keep going.
3. Full audit. When the user asks for a security review, report or hardening of a codebase, produce the full report described below, prioritized by severity, then offer to fix. Without a stated scope, review the whole repository and say so.

## Step 1. Know the stack

1. List every language and framework in scope, both frontend and backend. Cite the evidence, such as `package.json` dependencies, `go.mod`, `pyproject.toml` or `requirements.txt`, framework config files and imports in entry points.
2. Open the per-stack file for each one you found, and the general one for the layer.

| Stack | File |
|---|---|
| Express and Node servers | [security-express.md](security-express.md) |
| Next.js | [security-nextjs.md](security-nextjs.md) |
| Go services | [security-go.md](security-go.md) |
| FastAPI | [security-fastapi.md](security-fastapi.md) |
| Django | [security-django.md](security-django.md) |
| Flask | [security-flask.md](security-flask.md) |
| Spring Boot and Spring Security | [security-spring-boot.md](security-spring-boot.md), then the five other `security-spring-*` files it lists |
| Any browser frontend | [security-frontend.md](security-frontend.md) |
| React | [security-react.md](security-react.md) |
| Vue | [security-vue.md](security-vue.md) |

3. A web app has two halves. Check both the server file and the frontend file. When the frontend framework is unknown, use the general frontend file.
4. When no file matches the stack, work from the general checklist and what is well known for that language. In a written report, say plainly that stack-specific guidance was not available, so the reader knows the depth.

## Step 2. Read the project's own rules

Look for security notes in the README, the contributing guide, agent instruction files, architecture docs and comments next to the code.

- A documented exception wins over generic advice. If the project says the admin tool runs only on a private network with no login, do not keep reporting the missing login as a finding. You may mention it once as context.
- Do not argue with a deliberate choice. If a best practice is skipped on purpose and the reason is not written down, suggest a short note in the docs so the next reader knows why.
- A documented exception still does not cover a concrete harm it did not foresee. If the private admin tool now has a public route, that is a new finding.

## Step 3. Map what an attacker can reach

Spend a few minutes before reading line by line. The full method lives in [threat-modeling.md](threat-modeling.md). For a diff review the short version is enough.

1. Trust boundaries. Where does data you did not write enter? HTTP bodies, query strings, headers, cookies, uploads, webhooks, third-party API responses, queue messages, model output, and local values that only look internal, such as another process's command line, files on a shared volume, a path inside a job payload or an environment variable set by a deploy tool. Trust follows who wrote the value, not which channel carried it.
2. Assets. What is worth stealing or breaking? Credentials, personal data, payment data, admin actions, money movement, other tenants' data, compute and spend.
3. Who controls each input. Separate input an outside attacker controls from input only an operator sets (deploy config, an admin CLI flag) and input only a developer sets (build scripts, tests). A class of bug that needs attacker control which does not exist here is a lower rating, not a blocker.
4. The quick `STRIDE` lens per boundary. Can someone pretend to be another user or service, alter data, deny an action later, read what they should not, overwhelm it, or gain rights they should not have?
5. Abuse cases. For each new feature, ask how you would misuse it, and make that the first test you look for.

If you cannot name the trust boundaries of a feature, you are not ready to judge its security. Read more first.

## Step 4. Trace sources to sinks

A security bug is untrusted data reaching a dangerous place without the right control in between.

Sources include request params, bodies, headers, cookies, file contents and names, webhook payloads, database rows that users wrote earlier (stored attacks), third-party responses, model output, environment and command-line values written by others.

Sinks and the control each one needs:

| Sink | Control that must sit before it |
|---|---|
| SQL or NoSQL query | bound parameters, or a typed query builder, never string building |
| Shell, `exec`, `spawn` | an argument array with no shell, a fixed program, `--` before user arguments |
| `eval`, `Function`, dynamic import, template compile | do not feed untrusted data at all |
| HTML, DOM, template output | context-aware encoding by the framework, a sanitizer for allowed rich text |
| File path for read, write, delete | resolve, then check it stays under an allowlisted root |
| Outbound URL fetch | scheme and host allowlist, private address block, no redirects |
| Redirect target | allowlist of paths or hosts |
| Response header, log line | strip or reject CR and LF |
| Deserializer | a data-only format with a schema, never native object formats |
| Object update from a request body | an explicit field allowlist, never the whole body |
| Authorization decision | a server-side check against the current user and the specific resource |
| Model prompt, agent tool call | treat as hostile, enforce permissions in code, validate tool arguments |

For each sink in the diff, walk backward to every source that can reach it. For each source, walk forward to every sink. Grep for the sibling call sites, since the same mistake usually repeats at other routes, jobs and commands. List them under one finding.

## Step 5. Walk the classes

Use [security-checklist.md](security-checklist.md) as the list. In order of how often they hurt in practice:

1. Access control. Missing auth, missing ownership or tenant check (one user reaching another's record by changing an ID), checks that default to allow, role escalation, admin routes without a role check.
2. Injection of every kind. SQL, NoSQL, OS command, template, LDAP, XPath, header, log, deserialization, prototype pollution and mass assignment.
3. Output encoding and XSS, including framework escape hatches.
4. Secrets in code, history, logs, URLs, error bodies, client bundles and model context.
5. Authentication and sessions. Password storage, token checks, session lifetime, reset flows, rate limits on login.
6. Server-side request forgery and open redirects.
7. File handling. Uploads, path traversal, archive extraction, destructive operations on derived paths.
8. Crypto misuse. Weak hashes, predictable randomness, non-constant-time comparison, hard-coded keys, disabled certificate checks.
9. Configuration. Security headers, CORS, CSRF, debug mode, verbose errors.
10. Dependencies and supply chain, with [security-supply-chain.md](security-supply-chain.md).
11. Logging of sensitive data, and missing logs of security events.
12. Error paths that fail open.
13. Model and agent features. Prompt injection, model output in a sink, excessive tool rights, unbounded spend.
14. Personal data. Collection without purpose, no retention, no deletion path.
15. Abuse and spend. Endpoints that send email or SMS, call paid APIs or create resources with no rate limit or quota.

Read deleted lines as closely as added ones. A removed check, a removed redaction or a widened CORS list is the change under review.

## Step 6. Confirm the harm

Every security finding names a concrete harm and the path to it. Harms that count are data exposed to people who should not see it, data sent to an unauthorized third party, a leaked credential, a missing or broken auth check, injection, server-side request forgery, cross-site scripting, denial of service, data loss or an irreversible action, spend abuse, and takeover of a user's account.

Before you write it down:

1. Name the attacker and what they control. An anonymous visitor, a signed-in user of another tenant, a low-role user, someone who can send a webhook, someone who can write a file the job reads.
2. Write the steps. This request with this value reaches this line and yields this result.
3. Check for a guard you missed. Middleware on the router, a decorator, a framework default such as auto-escaping or an ORM that binds parameters, a gateway, a schema at the edge.
4. Check that it is reachable in production, not only in a test helper or a dev script.
5. When cheap, prove it. Write a failing test, a curl call against a local server, or a small script in a scratch folder. Never run an exploit against a shared or production system.
6. Keep issues that already existed apart from ones this change adds. Both get reported, labeled.

### Do not flag as a security finding

- Lack of TLS in local development, or in an app that sits behind a proxy that terminates TLS. Check the deploy config before saying TLS is missing.
- A missing `Secure` cookie flag in a setup that never runs over HTTPS. Recommend setting it from config for production instead, since forcing it on a plain HTTP dev server breaks login.
- A missing HSTS header as a blocker. Suggest it only for a production domain that is fully on HTTPS, with the cautions in [security-hardening-patterns.md](security-hardening-patterns.md).
- The operator's or user's own data sent to the model endpoint they already configured. That is the feature. Do flag it when it ignores an explicit opt-out or a disabled provider setting, leaks credentials, exposes data publicly, or newly sends end users' personal data to a party nobody authorized.
- Policy worries with no named harm, such as a governance rule nobody has confirmed, or a scope restriction nobody asked for.
- Non-cryptographic randomness for jitter, sampling or test data.
- Fake credentials in test fixtures, when they are clearly not real and not used outside tests.
- A theoretical bug that needs attacker control nobody has in this deployment. Mention it as low at most.

## Step 7. Rate it

Use two questions, then adjust for controls already in place.

| | Impact low | Impact medium | Impact high |
|---|---|---|---|
| Likelihood high | medium | high | critical |
| Likelihood medium | low | medium | high |
| Likelihood low | low | low | medium |

- Likelihood asks who can trigger it and how hard it is. Anonymous and one request is high. Needs a signed-in account is medium. Needs an admin, a rare race or a malicious insider is low.
- Impact asks what they get. Remote code execution, auth bypass, reading other tenants' data, stealing keys or tokens, or moving money is high. Partial exposure or a targeted outage is medium. A minor leak of low-value data is low.

Severity examples, to calibrate.

- Critical. Remote code execution before login. Auth bypass. Cross-tenant read or write. Live secret committed to a public remote. SQL injection on a public route.
- High. Stored XSS that other users see. Server-side request forgery reaching cloud metadata. Missing ownership check behind login. Sensitive data in logs shipped to a third party. Sandbox escape.
- Medium. Reflected XSS behind a strict CSP. Rate-limit bypass with measurable cost. Targeted denial of service of a key component. Log poisoning that hides attacks.
- Low. Version banner disclosure. Noisy denial of service that is easy to block. A bug that needs an unlikely precondition.

Map to the review severities in [severity-and-reporting.md](severity-and-reporting.md). Critical and high are must fix. A broken trust boundary, data loss and unbounded spending are always must fix, whoever raised them. Medium is should fix. Low is should fix or a follow-up item, never a reason for another review round.

Add a confidence score from 1 to 10 when the trigger depends on something you could not see, such as gateway config. Below about 5, phrase it as a question. Rate a pattern with many siblings by the worst one. Add the CWE number when you know it for sure, since it helps people search, but never guess one.

## Step 8. Report

### Inside a code review

Use the review format of the hub card. A security finding may take a short paragraph instead of one line.

```
1. src/routes/invoice.ts:42. Must fix. Any signed-in user can read any invoice.
   GET /invoices/:id loads by id and never checks invoice.accountId against
   req.user.accountId. Trigger: user of account A requests /invoices/<id of B>.
   Same gap in routes/receipt.ts:30 and jobs/export.ts:88.
   Fix: load with where { id, accountId: req.user.accountId } and return 404.
```

### One finding per line, for an orchestrator

When a coordinating agent merges several reviewers, emit one JSON object per line and nothing else. Print `NO FINDINGS` alone when there are none.

```json
{"severity":"critical","confidence":8,"path":"src/routes/invoice.ts","line":42,"category":"security","summary":"Missing account check lets any user read any invoice","fix":"Scope the query by accountId","fingerprint":"src/routes/invoice.ts:42:security"}
```

Optional fields are `evidence` (the trigger in one sentence) and `test_stub` (a failing test sketch).

### A full security report

When the user asked for a security report, write it to a Markdown file. Default name `security-review-report.md` in the repo root, unless the user named a place. Then summarize it in chat and give the path.

```
# Security review of <repo or path>

Date, commit reviewed, scope, stacks found, guidance used.

## Executive summary
Three to five sentences. The worst risks and where they live.

## Critical
### S-1. Short title
Location: path:line (and siblings)
Impact: one sentence on what an attacker gains.
Trigger: the steps.
Fix: the smallest change that closes it.

## High
### S-2. ...

## Medium
## Low

## Not checked
What was out of scope or could not be verified, and why.
```

- Number findings across the whole report so people can say fix S-1 and S-4.
- Every finding cites a line number. Find it, do not estimate it.
- Lead with the most severe. A long tail of low items buries the one that matters.
- Never print a secret value. Name its file, line and kind, and say it is redacted.

## Step 9. Fix

Fix only when the user asked, or after a report when they say go. In a passive find, report the critical issue and ask. In a headless run with no instruction to fix, report and do not change code, and say so.

1. One finding per change. Do not bundle unrelated fixes in one commit.
2. Read how the insecure code is used before changing it. Insecure code often lives on because something relies on it. A fix that breaks the app teaches people to skip security fixes.
3. Prefer the fix that follows the framework's safe path, such as a bound parameter, the escaping default or the auth middleware, over a custom filter.
4. Add a short comment only where the reason is not obvious, naming the risk the line prevents.
5. Add a test that fails before the fix, such as a request from another account that must get 404.
6. Run the project's tests and checks. Think about second-order effects, such as clients that sent a field you now reject, and tell the user before shipping them.
7. Follow the project's normal commit flow. Say in the message that the change closes a security issue, without spelling out an exploit for a public repository that has not shipped the fix yet.
8. A leaked secret is fixed by rotating it first, then removing it from the code and history. Removing it alone fixes nothing.

## General advice that applies almost everywhere

- Public resource IDs should be random, such as UUIDv4 or 128 bits from a secure generator, not small counters. Counters leak how many records exist and invite guessing. Random IDs do not replace an authorization check.
- Deny by default. A new route, role or feature flag starts closed.
- Validate on the server. Client checks are for user experience only.
- Keep the secure path the easy path. A helper that scopes every query by tenant beats a reminder in a doc.
- Least privilege everywhere, for database users, API keys, CI tokens, cloud roles and agent tools.

## Common rationalizations

| Excuse | Answer |
|---|---|
| It is an internal tool | Internal tools are a favorite first foothold. |
| We will add security later | Retrofitting costs far more than building it in, and later rarely comes. |
| Nobody would try this | Automated scanners try everything on every public host. |
| The framework handles it | Frameworks give safe tools and also escape hatches. Check which one the code used. |
| It is a prototype | Prototypes ship. |
| The model output is only text | That text can be SQL, a script tag or a shell command. |
| The audit passed | Audits match known advisories. They miss a new malicious package. |
| Threat modeling is overkill | Five minutes of asking how to attack it catches design flaws no patch can fix. |

## Red flags

- User input concatenated into a query, a command, HTML or a path.
- An endpoint that checks who you are but not whether you may touch this record.
- A secret in source, history, a log line or a URL.
- A wildcard CORS origin with credentials, or a disabled CSRF check.
- A server fetch of a URL the user supplied.
- Model output passed to `eval`, a shell, a query or `innerHTML`.
- A stack trace or SQL error returned to the user.
- A delete whose target path came from data, guarded only by a shape check.
- An auth check inside a `try` whose `catch` lets the request through.
- A new cache in front of a handler that used to check auth or quota.

## Check before you hand in

1. Every in-scope stack was identified and its stack file read.
2. Every new or changed entry point had its auth and input handling read.
3. Every finding names the attacker, the trigger, the harm, a severity and a fix, with `path:line`.
4. Siblings were searched for and listed under each finding.
5. Nothing on the do-not-flag list made it in.
6. No secret value appears anywhere in the output.
7. The report says what was not checked.

## Related

- [security-checklist.md](security-checklist.md) shares "owasp". The class-by-class list this method walks.
- [security-hardening-patterns.md](security-hardening-patterns.md) shares "secure by default". Code for each fix.
- [security-supply-chain.md](security-supply-chain.md) shares "dependency audit". Dependencies, lockfiles and install scripts.
- [threat-modeling.md](threat-modeling.md) shares "trust boundary". The full threat model method.
- [security-ownership-map.md](security-ownership-map.md) shares "security audit". Who maintains the sensitive code.
- [severity-and-reporting.md](severity-and-reporting.md) shares "severity rating". Review severities, confidence and the verdict.
- [correctness-and-edge-cases.md](correctness-and-edge-cases.md) shares "model output". Untrusted model output as a correctness issue.
- [error-handling-review.md](error-handling-review.md) shares "fail closed". Guards that fail open and secrets in logs.
