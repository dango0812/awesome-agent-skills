# Threat modeling

How to build a threat model grounded in the actual repository, from components and trust boundaries to ranked abuse paths, mitigations and the paths that deserve manual review, plus the five-minute version for a single feature.

Keywords: threat model, threat modeling, stride, trust boundary, attack surface, abuse case, abuse path, attacker model, data flow diagram, entry points, assets, likelihood and impact, risk ranking, mitigations, appsec, security design review, insecure design, 위협 모델링, 위협 분석, 신뢰 경계, 공격 표면, 악용 시나리오, 공격자 모델, 데이터 흐름, 위험 우선순위, 보안 설계 검토

Most breaches start in design, which `OWASP` lists as A06:2025 Insecure Design. A control bolted on without knowing what it protects is a guess. Use the quick pass for any feature that touches untrusted input, and the full model when someone asks for a threat model of a codebase or a service, or before a large security review.

## The five-minute pass for one feature

1. Trust boundaries. Where does data you did not write cross into the system? Requests, form fields, uploads, webhooks, third-party APIs, queues, model output, and local values written by processes you do not control, such as another process's command line, files on a shared volume or a path in a job payload. Trust follows who wrote a value, not the channel that delivered it.
2. Assets. What is worth stealing or breaking? Credentials, personal data, payment data, admin actions, money movement, other tenants' data, spend.
3. `STRIDE` over each boundary.

| Threat | Question | Usual defense |
|---|---|---|
| Spoofing | Can someone pretend to be another user or service? | authentication, signature checks |
| Tampering | Can data be changed in transit or at rest? | integrity checks, bound parameters, TLS |
| Repudiation | Can someone deny an action later? | audit logs of security events |
| Information disclosure | Can data leak? | encryption, field allowlists, generic errors |
| Denial of service | Can it be overwhelmed? | rate limits, size caps, timeouts |
| Elevation of privilege | Can a user gain rights they should not have? | authorization checks, least privilege |

4. Abuse cases. Next to each use case, write how you would misuse it. Make that the first test.

If you cannot name the trust boundaries of a feature, you are not ready to secure it.

## The full model

The aim is a model specific to this repository and how it is really used, not a generic checklist. Every claim about the architecture points at evidence in the repo. Every gap in knowledge is an explicit assumption.

### Inputs

Collect what you can, and infer the rest as marked assumptions.

- Repo root and the in-scope paths. Without a stated scope, model the whole repo and say so.
- Intended use, deployment model, internet exposure, who logs in and how.
- Data sensitivity and whether it serves several tenants.
- What is out of scope.
- Any existing architecture doc or summary. Treat it as a lead to check, not as truth.

### Step 1. Discover the repo

Search for evidence of each surface. Use `rg -I` or `git grep -I` so binary files are skipped.

- How it runs. Server, command-line tool, library, worker, mobile app. Its entry points and build artifacts.
- Network listeners, routes, RPC handlers, message consumers, scheduled jobs.
- Authentication, session and token handling, authorization checks, role and ACL logic.
- Parsing and deserialization (JSON, YAML, XML, protobuf), template rendering, `eval` and dynamic code.
- File upload and read paths, archive extraction, image and document parsing.
- Database, queue and cache clients, and how queries are built.
- Secrets and config loading, environment variables, key management.
- HTTP clients that fetch user-influenced URLs, webhooks, URL fetchers.
- Sandboxing, privilege boundaries, subprocess calls.
- Logging, auditing and error handling paths.
- CI, build and release. Pipelines, dependency management, artifact publishing.

Adapt the focus to the kind of project. A web app is about where requests enter and how they are parsed, routed, authenticated and stored. A command-line tool is about arguments, files, environment variables and stdin. A network daemon is about ports, protocols and message formats. Low-level code is about memory safety and logic flaws that lead to code execution or local privilege gain.

A useful first artifact is a short security summary of the repo. Languages and frameworks, the core purpose, major components and how they talk, where input enters, the security layers that exist, the assumptions that must hold, and where bugs are most likely to cluster. It lets the next reader decide quickly whether a bug is security relevant.

### Step 2. Build the system model

1. List the primary components at runtime, plus build and CI components when they matter.
2. Keep three worlds apart. Production runtime, CI and build tooling, and tests and examples. A shell injection in a test helper is not a production finding.
3. Keep three kinds of input apart. Attacker-controlled, operator-controlled and developer-controlled.
4. For each trust boundary, note the source and destination, the data crossing it (credentials, personal data, files, tokens, prompts), the channel (HTTP, gRPC, IPC, file, database), and the guarantees on it (authentication, mutual TLS, origin checks, schema validation, rate limits).
5. Do not invent components, flows or controls you have no evidence for.

### Step 3. Assets and attacker

For each asset, say why it matters. Confidentiality, integrity, availability, compliance, harm to users.

Asset categories to pick from, only where they apply.

- User data, such as personal data, content and uploads.
- Authentication artifacts, such as passwords, tokens, sessions and cookies.
- Authorization state, such as roles, policies and ACLs.
- Secrets and keys, such as API keys, signing keys and encryption keys.
- Configuration and feature flags.
- Models and weights in machine learning systems.
- Source code and build artifacts.
- Audit logs and telemetry.
- Availability-critical resources, such as queues, caches, rate limits and compute budgets.
- Tenant isolation boundaries and their metadata.

Then describe the attacker. Capabilities are what a realistic attacker can do given the exposure, such as send any HTTP request, sign up for a free account, or upload a file. Non-capabilities are what they plausibly cannot do, such as read the server's disk or sit on the internal network. Writing the non-capabilities down is what keeps severity honest.

### Step 4. Threats as abuse paths

- Write threats as attacker stories tied to an entry point, a boundary and an asset. Goal, steps, impact.
- Prefer multi-step paths over one-line generic threats. "Sign up, upload an SVG with a script, share it with an admin, steal the admin session" beats "XSS".
- Aim for attacker goals that map to assets, such as exfiltration, privilege gain, integrity compromise and denial of service.
- Keep the list short and sharp. Ten good threats beat fifty generic ones.

### Step 5. Rank

For each threat, rate likelihood and impact as low, medium or high, each with one or two sentences of reason. Set priority from the two, adjusted for controls that already exist.

| | Impact low | Impact medium | Impact high |
|---|---|---|---|
| Likelihood high | medium | high | critical |
| Likelihood medium | low | medium | high |
| Likelihood low | low | low | medium |

A starting calibration, to tailor per repo.

- High. Remote code execution before login, auth bypass, cross-tenant access, theft of sensitive data, keys or tokens, tampering with models or config, sandbox escape.
- Medium. Targeted denial of service of a key component, partial data exposure, a rate-limit bypass with measurable impact, log or metric poisoning that blinds detection.
- Low. Leaks of low-value data, noisy denial of service that is easy to block, issues that need unlikely preconditions.

If a class of bug needs attacker control that does not exist in real use, say so and lower it. Name the assumptions that move the ranking most.

### Step 6. Check assumptions with the owner

Before the final report, list the three to six assumptions that most change scope or ranking, and ask one to three targeted questions. Good topics are the service owner and environment, scale and users, deployment model, how login and permissions work, internet exposure, data sensitivity and multi-tenancy. Wait for the answer.

Headless default. When nobody can answer, proceed. Keep the assumptions in the report, mark the conclusions that depend on them as conditional, and say which answer would change which ranking.

### Step 7. Mitigations and detection

For each high or critical threat:

- Existing mitigations, each with its evidence location.
- Gaps and weaknesses in them.
- Recommended mitigations in code, config or process, tied to a concrete component, boundary or entry point.
- Detection ideas, such as a log line, a metric or an alert.

Be specific. "Enforce a schema at the upload gateway for import payloads" helps. "Validate inputs" does not. Phrasing shapes that keep advice concrete:

- Enforce a schema at this boundary for this payload before this component.
- Require an authorization check for this action on this resource in this service.
- Isolate this parser in a sandbox with these resource limits.
- Rate limit this endpoint by this key, with a burst cap.
- Encrypt this data at rest with this key management, and rotate these keys.

Control families to draw from.

- Identity and access. Authentication, authorization, sessions, mutual TLS, key rotation.
- Input protection. Schema validation, parser hardening, upload scanning, sandboxing.
- Network. TLS, network policy, web application firewall, rate limits, denial-of-service controls.
- Data protection. Encryption at rest and in transit, tokenization, redaction.
- Isolation. Process sandboxes, container boundaries, tenant isolation, seccomp.
- Observability. Audit logs, alerts, anomaly detection, tamper resistance.
- Supply chain. Pinned dependencies, SBOMs, provenance, signing. See [security-supply-chain.md](security-supply-chain.md).
- Change control. CI checks, deploy approvals, config guardrails.

### Step 8. Focus paths

List 2 to 30 repo paths that deserve manual security review, each with a one-sentence reason tied to a threat ID. This is the hand-off to [security-review.md](security-review.md).

### Step 9. Quality check

- Every entry point you found appears in the model.
- Every trust boundary shows up in at least one threat.
- Runtime, CI and test code are kept apart.
- The owner's answers, or the lack of them, are reflected.
- Assumptions and open questions are explicit.
- No secret appears anywhere. If you met one, say where it is and that it was redacted.
- The report follows the template below.

## Report template

Write it to `<repo-or-folder-name>-threat-model.md`, using the repo root's name, or the folder's name when a sub-path was modeled. Give each major claim one or two path anchors, not every match.

````
# Threat model of <name>

## Executive summary
One paragraph. The top risk themes and the riskiest areas.

## Scope and assumptions
In-scope paths, out-of-scope items, assumptions. Open questions that would change the ranking.

## System model
### Primary components
### Data flows and trust boundaries
One bullet per boundary, written as "Internet to API server", each with
the data crossing, the channel, the guarantees, and the validation done.

#### Diagram
One Mermaid flowchart, as in the example below.

## Assets and security objectives
| Asset | Why it matters | Objective (C, I, A) |

## Attacker model
### Capabilities
### Non-capabilities

## Entry points and attack surfaces
| Surface | How reached | Trust boundary | Notes | Evidence (path or symbol) |

## Top abuse paths
1. Goal. Step, step, step. Impact.
(5 to 10 of these)

## Threat table
| Threat ID | Source | Prerequisites | Action | Impact | Assets | Existing controls (evidence) | Gaps | Mitigations | Detection | Likelihood | Impact severity | Priority |

## Criticality calibration
What counts as critical, high, medium and low here, with 2 or 3 examples each.

## Focus paths for security review
| Path | Why it matters | Threat IDs |

## Quality check
````

Rules for the table. Threat IDs are stable, `TM-001`, `TM-002` and so on. Priority is one of critical, high, medium or low. Prerequisites take one or two sentences. Mitigations are concrete.

An example diagram:

```mermaid
flowchart LR
  subgraph Internet
    U["User browser"]
  end
  subgraph Service
    A["API server"]
    W["Worker"]
  end
  D["Database"]
  U -->|https| A
  A --> D
  A -->|queue| W
```

Diagram rules, so it renders everywhere:

- One compact `flowchart TD` or `flowchart LR`, using only `-->` edges.
- Simple node IDs of letters, digits and underscores, with quoted labels such as `A["API server"]`. Avoid shape syntax such as `A(Label)`.
- No `title` lines and no `style` directives.
- Edge labels in plain words only, written `-->|label|`. No braces, brackets, parentheses or quotes in them. Drop the label if needed.
- Short node labels with no file paths, URLs or socket paths. Put those in the prose.
- Subgraphs show trust zones.

## Writing for the reader

- Write for security engineers. Short and specific, with precise terms.
- Summarize the README rather than restating it, and point at evidence.
- Include residual risk after mitigations.
- Keep it reviewable. A long generic model nobody reads protects nothing.

## Common mistakes

- A model copied from a checklist, with threats that do not exist in this system.
- Claims about a gateway, a WAF or a sandbox with no evidence that it exists.
- Treating a CI script or a test fixture as production attack surface.
- Rating everything high, so nothing stands out. Use the non-capabilities.
- Mitigations that say "validate inputs" with no location.
- Forgetting the build and release path, where a stolen token ships code to every user.

## Related

- [security-review.md](security-review.md) shares "attack surface". Reviewing the focus paths this model produces.
- [security-checklist.md](security-checklist.md) shares "insecure design". The classes behind each threat.
- [security-ownership-map.md](security-ownership-map.md) shares "risk". Who maintains the risky paths you found.
- [security-supply-chain.md](security-supply-chain.md) shares "supply chain". Threats in build and dependencies.
- [../write-plan/review-eng-architecture-and-quality.md](../write-plan/review-eng-architecture-and-quality.md) shares "security design review". Security questions at plan review time.
- [../write-plan/review-eng-tests-and-failure-modes.md](../write-plan/review-eng-tests-and-failure-modes.md) shares "failure modes". Turning abuse cases into tests.
