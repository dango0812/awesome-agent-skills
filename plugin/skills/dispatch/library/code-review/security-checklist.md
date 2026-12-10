# Security checklist

The class-by-class list to walk in a security review or before sign-off, with what to look for in a diff and what the safe version looks like.

Keywords: security checklist, owasp top 10 2025, owasp llm top 10, access control, idor, authentication, authorization, injection, sql injection, command injection, xss, csrf, ssrf, path traversal, deserialization, crypto, secrets, sensitive data logging, prompt injection, cors, security headers, 보안 체크리스트, 인젝션, 권한 검사, 인증, 크로스 사이트 스크립팅, 프롬프트 인젝션, 민감 정보 로깅

Use it with the method in [security-review.md](security-review.md). Code for most fixes is in [security-hardening-patterns.md](security-hardening-patterns.md). Per-stack pitfalls live in the stack files linked from the review method.

## `OWASP` Top 10, 2025 edition

Cite a category with its year, such as A05:2025, because the 2021 edition numbered several of the same categories differently.

| ID | Category | What to look for in a diff |
|---|---|---|
| A01 | Broken Access Control, now including server-side request forgery | routes without auth, lookups by ID with no owner or tenant check, outbound fetches of user URLs |
| A02 | Security Misconfiguration | debug on, default credentials, missing headers, open CORS, verbose errors, open cloud storage |
| A03 | Software Supply Chain Failures | new packages, lockfile churn, install scripts, unpinned CI actions, unsigned artifacts |
| A04 | Cryptographic Failures | weak hashes, home-made crypto, hard-coded keys, plain HTTP for sensitive data |
| A05 | Injection | strings built into queries, commands, templates, headers |
| A06 | Insecure Design | a feature with no abuse case, trust placed in the client, missing limits by design |
| A07 | Authentication Failures | weak password storage, no login rate limit, long-lived or unchecked tokens |
| A08 | Software or Data Integrity Failures | unsigned updates, deserializing untrusted data, trusting unverified webhooks |
| A09 | Security Logging and Alerting Failures | no record of security events, secrets in logs, no alert on abuse |
| A10 | Mishandling of Exceptional Conditions | error paths that fail open, swallowed exceptions, internals in error bodies |

## Access control

- [ ] Every protected route has authentication. Read the route table and the middleware order, not only the handler.
- [ ] Every lookup by ID checks that the current user owns the record or has a role on it, scoped by tenant. Otherwise one user reads another's data by changing an ID (often called IDOR).
- [ ] The check defaults to deny. A missing role, a null owner or an unknown action means no.
- [ ] A user cannot change their own role, tenant, owner ID or permission fields through a profile update or a bulk endpoint.
- [ ] Admin routes check an admin role on the server, not a hidden button.
- [ ] List, detail and download paths for the same object are each checked. They usually load the object through different code.
- [ ] Ownership is checked against the current role on every read. A grant recorded at creation must not keep working after the role is reduced.
- [ ] Shared 403, 404 and 500 pages do not leak names, counts or navigation that the blocked user must not see. Read the error template and the code that builds its context.
- [ ] Responses for "not found" and "not yours" look the same where existence itself is sensitive.
- [ ] API keys and service tokens carry the narrowest scope that works.
- [ ] A new cache key includes the user or tenant, so one user's cached response is never served to another.

## Authentication and sessions

- [ ] Passwords are hashed with Argon2id, scrypt or bcrypt (cost 12 or more), never a fast hash and never reversible encryption.
- [ ] Login, reset and signup endpoints are rate limited, about 10 attempts per 15 minutes per account and per IP as a starting point, with a shared store when there is more than one instance.
- [ ] Session cookies are `HttpOnly`, `Secure` in production, `SameSite=Lax` or `Strict`, and expire.
- [ ] The session ID is regenerated at login and at privilege change, which prevents session fixation. Logout destroys the session on the server.
- [ ] Reset tokens are random, single use, expire within an hour, and are stored hashed.
- [ ] JWTs are verified for signature with a pinned algorithm list (no `none`, no switching between symmetric and asymmetric), expiry, not-before, issuer and audience.
- [ ] Token and API key checks look at expiry and revocation, not only signature.
- [ ] OAuth and OpenID flows check the `state` value, use PKCE for public clients, and match redirect URIs exactly.
- [ ] An account or identity switch validates the callback's single-use state before it clears or rebinds the session. Otherwise a forced visit to that URL logs the user out. The denied, cancelled and error branches must not leave the old identity acting.
- [ ] Multi-factor auth exists for admin and sensitive actions where the product supports it. Lockout, if used, notifies the user and cannot be used to lock out others at will.
- [ ] Auth tokens live in `HttpOnly` cookies, not `localStorage`, where any injected script can read them.

## Injection, every kind

| Kind | Sink | Safe form |
|---|---|---|
| SQL | string-built query, raw query helpers, `ORDER BY` or column names from input | bound parameters; allowlist for identifiers and sort columns |
| NoSQL | a request object passed as a filter, so `{"$ne": null}` or `$where` gets through | cast each field to its expected type; reject keys that start with `$` |
| OS command | `exec`, `system`, `shell=True`, backticks | argument array with no shell, fixed program path |
| Argument injection | a user value that starts with `-` passed to `git`, `curl`, `tar` | put `--` before user arguments, or reject a leading dash |
| Code | `eval`, `new Function`, `exec`, `setTimeout` with a string, dynamic `require` or `import` | no untrusted data, ever; a lookup table of allowed actions |
| Server-side template | user text compiled as a template in Jinja2, ERB, Handlebars, Twig | pass user data as variables, never as template source |
| LDAP | filter built from strings | escape filter values with the library's escaper |
| XPath, XQuery | expression built from strings | parameterized XPath or escaping |
| HTTP header | user value written into a header, CR LF splits the response | reject CR and LF; use the framework's header API |
| Log | user value written raw, forging extra lines | structured logs; encode newlines |
| Email header | user value in `To`, `Subject` or `From` | a mail library that rejects newlines in headers |
| XML external entity | a parser with DTDs or external entities enabled | disable DTDs and external entities; in Python use `defusedxml` |
| Deserialization | `pickle`, Java native serialization, `Marshal`, unsafe YAML loading, typed JSON that names a class | a data-only format and a schema; `yaml.safe_load` in Python |
| Prototype pollution | deep merge or `set` by path with keys `__proto__`, `constructor`, `prototype` | reject those keys; `Object.create(null)` or `Map` for user-keyed data |
| Mass assignment | the whole request body passed to `update` or a model constructor | an explicit allowlist of writable fields |
| Regex denial of service | user input matched by a pattern with nested quantifiers, or a user-supplied pattern | linear-time patterns, input length caps, a regex engine without backtracking |
| CSV formula | exported cells that start with `=`, `+`, `-`, `@` | prefix such cells with a single quote when exporting for spreadsheets |
| Open redirect | `redirect(req.query.next)` | allow relative paths only, or an allowlist of hosts |
| GraphQL abuse | unbounded depth, aliases or batching | depth and cost limits, persisted queries for public APIs |

A value that was cast to a number upstream is still not a reason to build a query from strings. The cast moves, and the next caller skips it.

## Input validation

- [ ] Every external input is validated at the boundary with a schema. Shape, type, length, range, enum and format.
- [ ] Validation is an allowlist of what is accepted, not a denylist of bad strings.
- [ ] Unknown fields are rejected or dropped, so a client cannot slip in `role` or `isAdmin`.
- [ ] Emails, URLs and dates are parsed with real libraries, not home-made regexes.
- [ ] Input is normalized before it is checked (Unicode normalization, case, path resolution), then the normalized value is what gets used.
- [ ] Downstream code uses only the parsed, typed value, never the raw body.
- [ ] Sizes are capped. Request body, upload, array length, string length, page size, nesting depth.
- [ ] Client-side checks exist for user experience only. The server repeats every one.
- [ ] Webhook bodies are verified by signature, with a constant-time compare and a timestamp window against replays, before they are parsed or acted on.

## Output encoding and XSS

- [ ] HTML output goes through the framework's auto-escaping.
- [ ] Each escape hatch that renders raw HTML gets user data only after an allowlist sanitizer such as DOMPurify. Escape hatches by stack are React `dangerouslySetInnerHTML`, Vue `v-html`, Django `|safe` and `mark_safe`, Rails `html_safe` and `raw`, Jinja2 `|safe` and `Markup`, Angular `bypassSecurityTrust*`, plain `innerHTML`, `outerHTML`, `insertAdjacentHTML` and `document.write`.
- [ ] Encoding fits the context. HTML text, an HTML attribute, a URL, JavaScript and CSS each need their own encoding.
- [ ] User URLs in `href` or `src` allow only `http`, `https` and `mailto`, never `javascript:`.
- [ ] JSON placed inside a `<script>` tag escapes `<`, so a `</script>` inside data cannot close the tag.
- [ ] Uploaded HTML or SVG is served with `Content-Disposition: attachment` or from a separate domain.
- [ ] Model output that is rendered goes through the same encoding as user input.

## Browser protections

- [ ] Security headers are set on every response. See the header list in [security-hardening-patterns.md](security-hardening-patterns.md).
- [ ] The CSP is not loosened by the change. No new `unsafe-inline` or `unsafe-eval`, no wildcard sources.
- [ ] CORS lists explicit origins from config. Never `*` with credentials, and never an echo of whatever `Origin` arrived.
- [ ] State-changing requests that rely on cookies have CSRF protection, through `SameSite` cookies plus a token or an origin check. GET requests never change state.
- [ ] Pages that should not be framed send `frame-ancestors 'none'` or `X-Frame-Options: DENY`.

## Server-side request forgery

- [ ] Any server fetch of a URL a user influenced (webhooks, import from URL, image proxies, link previews, PDF renderers, OAuth discovery) checks the scheme and the host against an allowlist.
- [ ] Every DNS answer is resolved and rejected if any address is loopback, private, link-local (including `169.254.169.254`, the cloud metadata address), unique-local, carrier-grade NAT, multicast or otherwise reserved, for IPv4 and IPv6, including IPv4-mapped IPv6.
- [ ] Redirects are off, or each hop is checked again.
- [ ] For high-risk surfaces the connection is pinned to the checked address, or goes through an egress proxy that enforces the policy, since DNS can change between check and connect.
- [ ] Responses are size-capped and time-limited, and the raw response is not echoed back to the user.

## File handling

- [ ] Uploads allow a list of types, cap the size, and check the content (magic bytes) when it matters. The extension and the client's `Content-Type` prove nothing.
- [ ] Stored file names are generated by the server. The user's name is kept only as display metadata.
- [ ] Uploads are stored outside the web root and served with the right `Content-Type`, `X-Content-Type-Options: nosniff`, and `attachment` for anything risky.
- [ ] Paths built from input are resolved, symlinks included, and checked to stay under an allowed root. `../`, absolute paths, drive letters and encoded separators are all caught by resolving, not by string matching.
- [ ] Archive extraction checks every entry path the same way (zip slip), caps total size and entry count (zip bombs), and refuses symlink entries.
- [ ] Image, PDF and office parsers run with size and time limits, ideally isolated.
- [ ] A delete, move or overwrite whose target comes from data passes three checks first. The resolved target is under an allowlisted root, it is at least one level below that root, and there is evidence it is yours, read before the operation. On refusal it logs and stops, never falling back to a broader path. See [security-hardening-patterns.md](security-hardening-patterns.md) for the code and its limits.
- [ ] Temporary files are created with the language's secure temp API, not a predictable name in a shared folder.

## Cryptography basics

- [ ] No MD5 or SHA-1 for anything security related. Plain SHA-256 is fine for integrity of public data, but never for passwords.
- [ ] Tokens, IDs that must not be guessed, salts, nonces and keys come from a secure generator (`crypto.randomBytes`, `crypto.randomUUID`, Python `secrets`, Go `crypto/rand`), never `Math.random` or `random`.
- [ ] Secrets, tokens, MACs and signatures are compared in constant time (`crypto.timingSafeEqual`, `hmac.compare_digest`, `subtle.ConstantTimeCompare`), not with `==`.
- [ ] Encryption uses an authenticated mode such as AES-GCM or ChaCha20-Poly1305 from a vetted library. Never ECB, never a home-made scheme.
- [ ] A nonce or IV is never reused with the same key. For AES-GCM, use a fresh random 12-byte nonce per message.
- [ ] Keys and IVs are not hard-coded. Keys come from a secret store and can be rotated.
- [ ] Certificate checks are never turned off. Look for `verify=False`, `rejectUnauthorized: false`, `NODE_TLS_REJECT_UNAUTHORIZED=0` and `InsecureSkipVerify: true`.
- [ ] Password hashes have a per-user salt. The libraries named above do this for you.

## Secrets

- [ ] No keys, tokens or passwords in source, comments, tests that hit real services, or docs.
- [ ] No secret in git history. Removing it in a later commit does not remove it from history.
- [ ] No credentials in URLs, since URLs land in logs, proxies and browser history.
- [ ] No secret in client bundles. Anything shipped to the browser or a mobile app is public, including build-time env vars exposed to the client (`NEXT_PUBLIC_`, `VITE_`, `REACT_APP_`).
- [ ] `.env` and key files are ignored by git, and `.env.example` holds placeholders only.
- [ ] Secrets are read from the environment or a secret manager and the app fails to start when one is missing.
- [ ] A secret that reached a remote is treated as leaked. Rotate it first, then clean history.

## Logging and sensitive data

- [ ] Logs never contain passwords, tokens, session IDs, full card numbers, keys, or full request bodies of auth endpoints.
- [ ] Personal data in logs is minimized or masked. Logs are kept for a stated time and access to them is limited.
- [ ] Error responses to users are generic. Stack traces, SQL text, file paths and library versions go to server logs only.
- [ ] Security events are logged. Logins and failures, password and role changes, access denials, admin actions, key use. Each entry has who, what, when and from where.
- [ ] User-controlled values in logs are encoded, so they cannot forge lines.
- [ ] Alerts exist for patterns that matter, such as a spike in failed logins or denied access.
- [ ] Analytics, error trackers and model vendors receive no secrets and only the personal data that consent and contracts cover.

## Error handling

- [ ] Auth, permission, quota and validation guards fail closed. An exception inside the check denies the request.
- [ ] A `catch` around a security check does not continue as if it passed.
- [ ] Timeouts and partial failures leave no half-granted state, such as a role written but the audit row missing.

## Personal data and privacy

- [ ] Each new field is classified as non-personal, personal or sensitive, and handled to match.
- [ ] Collection has a stated purpose. "Might be useful later" is not one.
- [ ] Each personal-data store has a retention limit and a working deletion path, including backups, caches, search indexes and analytics copies.
- [ ] Export, correction and deletion requests work where the law requires them (GDPR, CCPA and similar).
- [ ] Sending personal data to a third party, including a model vendor, has consent and a data processing agreement.
- [ ] Account deletion removes the data, not only a flag on the row.

## Dependencies

- [ ] New packages are needed, maintained, not typosquats, and reviewed with their install scripts.
- [ ] One authoritative lockfile per install root, committed, and CI installs from it without rewriting it.
- [ ] The native audit shows no unmitigated reachable critical or high advisory.
- [ ] Details in [security-supply-chain.md](security-supply-chain.md).

## Model and agent features

- [ ] Model output is untrusted input. It never reaches `eval`, a shell, a query, `innerHTML` or a file path without parsing, schema validation and encoding.
- [ ] Prompt injection is assumed. Any text in the context (user messages, fetched pages, documents, tool results, emails) can carry instructions. The system prompt is not a security boundary, so permissions are enforced in code.
- [ ] Secrets, other tenants' data and anything the user may not see stay out of the context window.
- [ ] Each tool the model can call has the narrowest rights, validates its arguments, and asks for confirmation before destructive or irreversible actions.
- [ ] Output that leaves the system (email, posts, links, image URLs) is checked, since a hijacked model can exfiltrate data through a crafted URL.
- [ ] Tokens, request rate, loop count and recursion depth are capped per user.
- [ ] Retrieval indexes are partitioned per tenant, and documents are checked before they are indexed.

### `OWASP` Top 10 for LLM applications, 2025

| ID | Risk | Defense |
|---|---|---|
| LLM01 | Prompt Injection | enforce permissions in code; treat all context text as data |
| LLM02 | Sensitive Information Disclosure | keep secrets and personal data out of prompts; filter outputs |
| LLM03 | Supply Chain | vet models, datasets and plugins like any dependency |
| LLM04 | Data and Model Poisoning | trusted sources, integrity checks, vetted fine-tuning and retrieval data |
| LLM05 | Improper Output Handling | validate, parameterize and encode model output |
| LLM06 | Excessive Agency | scope tools; confirm destructive actions |
| LLM07 | System Prompt Leakage | assume the system prompt leaks; put no secrets in it |
| LLM08 | Vector and Embedding Weaknesses | per-tenant partitions; validate documents before indexing |
| LLM09 | Misinformation | ground answers with sources; a person checks critical claims |
| LLM10 | Unbounded Consumption | cap tokens, rate, loops and recursion |

## Abuse and spend

- [ ] Endpoints that send email or SMS, call paid APIs, run models or create resources have per-user and global limits.
- [ ] Free-tier or anonymous paths cannot trigger unbounded work.
- [ ] Balance, credit and inventory changes are atomic, so two requests at once cannot spend the same credit. See [concurrency-and-state.md](concurrency-and-state.md).

## Related

- [security-review.md](security-review.md) shares "security review". The method that walks this list.
- [security-hardening-patterns.md](security-hardening-patterns.md) shares "xss". Code for the safe forms above.
- [security-supply-chain.md](security-supply-chain.md) shares "dependencies". The full dependency checklist.
- [threat-modeling.md](threat-modeling.md) shares "trust boundary". Finding which items matter most for this system.
- [concurrency-and-state.md](concurrency-and-state.md) shares "race condition". Double spend and check-then-write.
- [data-and-migrations.md](data-and-migrations.md) shares "sql injection". Query building in data code.
- [ui-diff-review.md](ui-diff-review.md) shares "xss". Raw HTML in frontend diffs.
- [../handoff/compress-security.md](../handoff/compress-security.md) shares "secrets". Redacting secrets before notes leave the machine.
