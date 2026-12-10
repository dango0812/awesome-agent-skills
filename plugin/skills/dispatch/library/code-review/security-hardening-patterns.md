# Security hardening patterns

Concrete code for the safe version of each common security control, with the limits of each pattern, to copy when you build or fix.

Keywords: hardening, secure coding, parameterized query, prepared statement, password hashing, bcrypt, argon2, session cookie, helmet, content security policy, csp, hsts, cors, ssrf, rate limiting, schema validation, zod, file upload, webhook signature, hmac, constant time compare, secrets management, dompurify, 보안 강화, 시큐어 코딩, 비밀번호 해싱, 보안 헤더, 입력 검증, 레이트 리밋, 웹훅 서명

Each section shows one working shape, mostly in TypeScript for Node, with Python where it differs. The rules behind them are in [security-checklist.md](security-checklist.md). Framework-specific versions are in the stack files linked from [security-review.md](security-review.md). Snippets marked as run were executed on Node 24 or Python 3.12 while this file was written. Library versions move, so check the installed version's docs before copying.

## Injection

### Queries

```typescript
// Bad. The value becomes part of the SQL text.
const q = `SELECT * FROM users WHERE id = '${userId}'`;

// Good. The driver sends the value separately.
const { rows } = await db.query('SELECT * FROM users WHERE id = $1', [userId]);

// Good. An ORM call with a typed filter.
const user = await prisma.user.findUnique({ where: { id: userId } });

// Identifiers cannot be bound. Map user choices to a fixed list instead.
const SORTABLE = { created: 'created_at', title: 'title' } as const;
const column = SORTABLE[req.query.sort as keyof typeof SORTABLE] ?? 'created_at';
```

```python
# Python DB-API. Run against sqlite3: the bound form counted 0 rows for
# "' OR '1'='1", the f-string form counted 1.
db.execute("SELECT * FROM users WHERE name = ?", (name,))   # sqlite3 uses ?
cur.execute("SELECT * FROM users WHERE name = %s", (name,))  # psycopg uses %s
```

Raw query helpers in ORMs (`$queryRawUnsafe`, `.raw()`, `.extra()`, `text()` with formatting) are string building again. Use their bound-parameter forms.

### Commands

```typescript
import { execFile } from 'node:child_process';
// Bad: exec(`convert ${name} out.png`) runs through a shell.
// Good: a fixed program, arguments as an array, no shell, and -- before user values.
execFile('convert', ['--', name, 'out.png'], (err, stdout) => { /* ... */ });
```

```python
import subprocess
# Bad: subprocess.run(f"convert {name} out.png", shell=True)
subprocess.run(["convert", "--", name, "out.png"], check=True)  # no shell
```

Run in the lab, an argument of `x; echo pwned` reached the child as one literal string in both forms. Not every program honors `--`, so check the tool's docs, or reject values that start with a dash.

## Authentication and sessions

```typescript
import { hash, compare } from 'bcrypt';
const COST = 12;                                // bcrypt work factor
const stored = await hash(plaintext, COST);
const ok = await compare(attempt, stored);      // constant time inside the library

import session from 'express-session';
const SESSION_SECRET = process.env.SESSION_SECRET;
if (!SESSION_SECRET) throw new Error('SESSION_SECRET not configured');
app.use(session({
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,                              // scripts cannot read it
    secure: process.env.NODE_ENV === 'production', // HTTPS only where HTTPS exists
    sameSite: 'lax',                             // not sent on cross-site POSTs
    maxAge: 24 * 60 * 60 * 1000,                 // one day
  },
}));
// At login: req.session.regenerate(...) before storing the user id, to stop fixation.
```

- bcrypt reads only the first 72 bytes of a password. For long passphrases prefer Argon2id or scrypt, or pre-hash with care.
- Current tuning advice for Argon2id, scrypt, bcrypt and PBKDF2 is in the `OWASP` Password Storage Cheat Sheet. Check it rather than copying numbers from memory. (The bcrypt code above was not run here.)
- `sameSite: 'none'` sends the cookie on cross-site requests and needs `secure`. Use it only when a cross-site embed really needs the session, and add CSRF tokens.
- The `secure` flag tied to config follows from a disagreement between sources. One says always set it. The other warns that forcing it on a plain HTTP dev server breaks login. Setting it from config does both jobs.

## Access control

```typescript
app.patch('/api/tasks/:id', authenticate, async (req, res) => {
  // Scope the lookup by owner, so a foreign id behaves like a missing one.
  const task = await taskService.findOne({ id: req.params.id, ownerId: req.user.id });
  if (!task) return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Task not found' } });
  const updated = await taskService.update(task.id, pickAllowed(req.body, ['title', 'done']));
  return res.json(updated);
});
```

- Scoping the query by owner or tenant is safer than loading and then comparing, because a forgotten comparison fails open while a scoped query fails closed.
- Returning 404 for "not yours" hides which IDs exist. Return 403 when the user may know the record exists but not change it.
- `pickAllowed` is an explicit field allowlist. Passing `req.body` straight to `update` lets a user set `ownerId` or `role`.
- Put the tenant scope in one helper or repository layer that every query goes through, so a new route cannot skip it.

## Cross-site scripting

```typescript
element.innerHTML = userInput;            // bad
element.textContent = userInput;          // good, plain text
return <div>{userInput}</div>;            // good, React escapes by default

import DOMPurify from 'dompurify';        // only when rich HTML is a real requirement
container.innerHTML = DOMPurify.sanitize(userHtml);
```

On the server, DOMPurify needs a DOM such as `jsdom`, or use a server-side allowlist sanitizer. Keep the allowed tag list short.

## Security headers

```typescript
import helmet from 'helmet';
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],   // tighten when the app allows it
      imgSrc: ["'self'", 'data:', 'https:'],
      connectSrc: ["'self'"],
      frameAncestors: ["'none'"],
    },
  },
  // helmet sends HSTS with a one-year max-age by default. Turn it off where HTTPS
  // is not guaranteed: strictTransportSecurity: process.env.NODE_ENV === 'production'
}));
```

Run with helmet 9.0, the call above kept helmet's other default directives (such as `object-src 'none'` and `base-uri 'self'`), added `frame-ancestors 'none'`, and also set `Strict-Transport-Security: max-age=31536000; includeSubDomains`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: no-referrer` and `X-XSS-Protection: 0`.

The target set of headers, for any stack:

```
Content-Security-Policy: default-src 'self'; script-src 'self'; frame-ancestors 'none'
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 0
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

- Start the CSP from `default-src 'self'` and add sources one at a time. A change that adds `unsafe-eval` or a wildcard is a finding.
- `X-XSS-Protection: 0` turns off an old browser filter that caused its own bugs. CSP does the job now.
- `frame-ancestors` in CSP replaces `X-Frame-Options` in modern browsers. Sending both is harmless.
- HSTS, decided. One source lists it as standard, another warns against recommending it because a wrong setting locks users out for the whole `max-age`. Our rule is to send it only from a production domain that serves everything over HTTPS, start with a short `max-age` such as 300 seconds, raise it once nothing breaks, add `includeSubDomains` only when every subdomain has HTTPS, and never add `preload` without the owner's decision. Never flag its absence in local development. Watch for libraries that turn it on for you, as helmet does.

## CORS

```typescript
import cors from 'cors';
const ALLOWED = (process.env.ALLOWED_ORIGINS ?? '').split(',').filter(Boolean);
app.use(cors({
  origin: ALLOWED,                 // an exact list from config
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
// Never in production: cors({ origin: '*' }), or a function that returns true for every origin.
```

CORS only decides which other sites may read responses in a browser. It is not authentication and it does not stop server-to-server calls.

## Sensitive data in responses and errors

```typescript
function toPublicUser(user: UserRecord): PublicUser {
  const { passwordHash, resetToken, mfaSecret, ...rest } = user;
  return rest;
}
// Better still, build the response from an allowlist of fields, so a new column is private by default.

app.use((err, req, res, next) => {
  logger.error({ err, requestId: req.id });        // details stay on the server
  res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Something went wrong', requestId: req.id } });
});
// Never return err.message, err.stack or err.sql to the client.
```

## Server-side request forgery

```typescript
import { lookup } from 'node:dns/promises';
import ipaddr from 'ipaddr.js';

const ALLOWED_HOSTS = new Set(['hooks.example.com']);

async function prevalidateUrl(raw: string): Promise<URL> {
  const url = new URL(raw);
  if (url.protocol !== 'https:') throw new Error('https only');
  if (!ALLOWED_HOSTS.has(url.hostname)) throw new Error('host not allowed');
  const addrs = await lookup(url.hostname, { all: true });   // every record
  if (addrs.some((a) => ipaddr.parse(a.address).range() !== 'unicast')) {
    throw new Error('private or reserved address');
  }
  return url;
}

// Still incomplete. fetch resolves the name again and may get a different answer.
await fetch(await prevalidateUrl(req.body.webhookUrl), { redirect: 'error' });
```

Run with ipaddr.js 2.5, `range()` returned `unicast` only for public addresses. It returned `loopback` for 127.0.0.1 and ::1, `private` for 10.x and 192.168.x, `linkLocal` for 169.254.169.254 and fe80::1, `uniqueLocal` for fd00::1, `carrierGradeNat` for 100.64.x, `ipv4Mapped` for ::ffff:127.0.0.1, `unspecified` for 0.0.0.0, `multicast` and `reserved` for those ranges. So the single check rejects all of them.

Closing the gap between check and connect:

1. Connect only to the address you checked. Use an HTTP agent whose `lookup` returns the validated address, or a filtering agent or egress proxy that applies the same policy at connect time.
2. Keep the original hostname for the `Host` header, TLS SNI and certificate checks.
3. Keep redirects off, and apply the same policy to retries and fallbacks.
4. Cap response size and time.

The `OWASP` Server-Side Request Forgery Prevention Cheat Sheet covers the remaining cases.

## Validation at the boundary

```typescript
import { z } from 'zod';

const CreateTask = z.object({
  title: z.string().trim().min(1).max(200),
  description: z.string().max(2000).optional(),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
  dueDate: z.string().datetime().optional(),
}).strict();                                   // unknown keys are an error

app.post('/api/tasks', async (req, res) => {
  const parsed = CreateTask.safeParse(req.body);
  if (!parsed.success) {
    return res.status(422).json({ error: { code: 'VALIDATION_ERROR', message: 'Invalid input', details: z.flattenError(parsed.error) } });
  }
  const task = await taskService.create(parsed.data);   // only the parsed value goes on
  return res.status(201).json(task);
});
```

Run with zod 4.6. Without `.strict()` unknown keys are silently dropped, which is also safe as long as only `parsed.data` is used. `parsed.error.flatten()` still works in zod 4 but is deprecated in favor of `z.flattenError`. In zod 4, `z.iso.datetime()` is the newer spelling of `z.string().datetime()`.

## Webhook signatures

```typescript
import { createHmac, timingSafeEqual } from 'node:crypto';
const TOLERANCE_SECONDS = 300;

function verifyWebhook(rawBody: Buffer, timestamp: string, signatureHex: string, secret: string) {
  const ts = Number(timestamp);
  if (!Number.isInteger(ts) || Math.abs(Date.now() / 1000 - ts) > TOLERANCE_SECONDS) return false; // replay window
  const expected = createHmac('sha256', secret).update(`${ts}.`).update(rawBody).digest();
  const given = Buffer.from(signatureHex, 'hex');
  return given.length === expected.length && timingSafeEqual(given, expected);
}
```

Run in the lab, it accepted the right signature and rejected a changed one, an old timestamp and a malformed one. Sign and check the raw bytes, before any JSON parsing. Check the length first, because `timingSafeEqual` throws on buffers of different length. Use the provider's documented scheme when there is one. Store processed event IDs to drop duplicates.

## File uploads

```typescript
const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_SIZE = 5 * 1024 * 1024;

function validateUpload(file: { mimetype: string; size: number; buffer: Buffer }) {
  if (!ALLOWED_TYPES.has(file.mimetype)) throw new ValidationError('File type not allowed');
  if (file.size > MAX_SIZE) throw new ValidationError('File too large (max 5 MB)');
  // The client sets mimetype. When it matters, check the magic bytes too,
  // for example with the file-type package, and re-encode images.
}
// Store under a server-generated name, outside the web root.
```

Also set the size limit at the parser or proxy, so a huge body is refused before it is buffered.

## Destructive operations on derived paths

A delete, move or overwrite is only as safe as the value that names its target. Reading that value from a job payload, a sibling service or another process's command line tells you where it came from, not who wrote it. A shape check such as "absolute and at least one folder deep" proves the path is well formed, and gets mistaken for permission. That is how a cleanup routine deletes the root instead of the leaf.

```typescript
import { realpath, readFile } from 'node:fs/promises';
import { resolve, relative, isAbsolute, join, sep } from 'node:path';

const ALLOWED_ROOTS = ['/var/lib/myapp/sessions'];  // an allowlist, not a pattern
const MIN_DEPTH = 1;                                // a root is never the target

async function resolveDeletable(candidate: string, expectedOwner: string) {
  const target = await realpath(resolve(candidate)); // resolve symlinks before checking
  const inRoot = ALLOWED_ROOTS.some((root) => {
    const rel = relative(root, target);
    // Test for '..' exactly or '..' plus a separator. A plain startsWith('..')
    // would also refuse a legitimate child named '..cache'.
    if (rel === '' || rel === '..' || rel.startsWith(`..${sep}`) || isAbsolute(rel)) return false;
    return rel.split(sep).length >= MIN_DEPTH;
  });
  if (!inRoot) throw new Error(`refusing: outside allowed roots (${target})`);

  const owner = await readFile(join(target, '.owner'), 'utf8').catch(() => null);
  if (owner?.trim() !== expectedOwner) throw new Error(`refusing: unproven owner (${target})`);
  return target;
}
```

Run on Windows with a real folder tree, it allowed a child with the right owner marker and refused the root itself, a sibling folder, a `..` escape and a wrong owner. Compare against roots that were themselves passed through `realpath`, or the check fails on systems where the root path holds a symlink.

What it does not do, and this must travel with any copy:

- The marker is self-attestation. Anything that can write inside the root can write `.owner`. The expected owner must come from authenticated state, and the marker needs protection (restrictive file ownership, or a MAC) before it counts as permission rather than a sanity check.
- Read the ownership evidence before the operation and before any teardown that deletes it. Otherwise absent and not mine look the same.
- Returning a path leaves a race between check and use. Where an untrusted process can swap a parent folder in between, operate on a file descriptor with no-follow, beneath-the-root operations, or make sure the tree cannot change during the call.
- On refusal, log the rejected target and stop. Never fall back to a broader default path.

## Rate limiting

```typescript
import { rateLimit } from 'express-rate-limit';
app.use('/api/', rateLimit({ windowMs: 15 * 60 * 1000, limit: 100, standardHeaders: 'draft-8', legacyHeaders: false }));
app.use('/api/auth/', rateLimit({ windowMs: 15 * 60 * 1000, limit: 10 }));  // about 10 tries per 15 minutes
```

Checked against express-rate-limit 8.7, `limit` is the option name and `max` is its older alias. The default store keeps counters in process memory. Behind a load balancer each instance counts alone, so the real limit becomes `limit` times the number of instances. On serverless a fresh instance starts at zero, so the auth limit may never fire. Pass a shared store, such as Redis through `rate-limit-redis`, or use an HTTP-based limiter such as `@upstash/ratelimit` where long-lived connections are not possible (not run here).

Pick the key with care. Behind a proxy, set the framework's trusted proxy setting so the client IP is right, and key login limits by account as well as by IP.

## Secrets

```
.env.example   committed, placeholder values only
.env           ignored, real values
.env.local     ignored, local overrides

.gitignore includes
  .env
  .env.local
  .env.*.local
  *.pem
  *.key
```

Before committing, list staged files whose changes mention a likely secret. It prints file names only, so the value never lands in a terminal or an agent log.

```bash
git diff --cached -i -G'password|secret|api_key|token' --name-only
```

Search history the same way when you suspect an old leak.

```bash
git log --all -i -G'password|secret|api_key|token' --oneline --name-only
```

Both were run in a lab repository. `-i` makes the `-G` pattern ignore case, and without it a file holding `Password=` was missed. These greps are a net, not a scanner. Dedicated scanners such as gitleaks or trufflehog know hundreds of key formats (not run here). Hooking a scanner into commits is covered in [../ship-it/pre-commit-hooks.md](../ship-it/pre-commit-hooks.md).

If a secret reached a remote, assume it is compromised.

1. Revoke and reissue it at the provider first.
2. Deploy the new value.
3. Remove it from the code, then rewrite history if the repo policy allows. Forks, clones and caches keep the old value, which is why step 1 comes first.
4. Check the provider's logs for use of the old key.

```typescript
// Fail at startup when a secret is missing, rather than at the first request.
const API_KEY = process.env.PAYMENTS_API_KEY;
if (!API_KEY) throw new Error('PAYMENTS_API_KEY not configured');
```

## Crypto building blocks

```typescript
import { randomBytes, randomUUID, timingSafeEqual, createCipheriv, createDecipheriv } from 'node:crypto';

const token = randomBytes(32).toString('base64url');   // 43 characters, unguessable
const id = randomUUID();                                // random v4 UUID

// Constant-time compare. Lengths must match or it throws ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH.
const same = a.length === b.length && timingSafeEqual(a, b);

// Authenticated encryption with AES-256-GCM. Fresh 12-byte nonce per message.
const iv = randomBytes(12);
const c = createCipheriv('aes-256-gcm', key, iv);
const ciphertext = Buffer.concat([c.update(plain), c.final()]);
const tag = c.getAuthTag();                             // store iv, tag and ciphertext together
const d = createDecipheriv('aes-256-gcm', key, iv);
d.setAuthTag(tag);
const back = Buffer.concat([d.update(ciphertext), d.final()]);  // throws if tampered
```

```python
import hmac, secrets
token = secrets.token_urlsafe(32)          # 43 characters
same = hmac.compare_digest(given, expected)
```

All of these were run. Store reset tokens and API keys hashed (SHA-256 is fine for high-entropy random tokens), so a database leak does not hand them out.

## Model output handling

```typescript
// Bad. Model text used as a command or as markup.
await db.query(await llm.generate(`Write SQL for: ${question}`));
container.innerHTML = await llm.reply(message);

// Good. Parse, validate against a schema, act through an allowlist, render as text.
let intent;
try {
  intent = CommandSchema.parse(JSON.parse(await llm.replyJson(message)));
} catch {
  throw new ValidationError('unexpected model output');
}
await runAllowlistedAction(intent.action, intent.params);   // the code decides what is allowed
container.textContent = await llm.reply(message);
```

- The action allowlist checks the current user's rights, not what the model claims.
- Destructive tool calls wait for a person's confirmation.
- Cap tokens, calls per user and loop depth.

## Data classification

Classify personal data as you add fields, so export and deletion can find it later.

| Class | Examples | Handling |
|---|---|---|
| Non-personal | aggregates, anonymized counts | normal |
| Personal | name, email, IP address, device and user IDs | minimize, restrict access, include in export and delete |
| Sensitive | health, finance, precise location, biometrics, government IDs, anything about children | a stronger legal basis, tighter access, often encryption and audit logs |

## Related

- [security-checklist.md](security-checklist.md) shares "hardening". The rules these patterns implement.
- [security-review.md](security-review.md) shares "secure coding". How to find where a pattern is missing.
- [security-supply-chain.md](security-supply-chain.md) shares "secure by default". Hardening the dependency side.
- [error-handling-review.md](error-handling-review.md) shares "generic error". Error bodies and fail-closed guards.
- [concurrency-and-state.md](concurrency-and-state.md) shares "rate limiting". Shared state across instances.
- [../ship-it/pre-commit-hooks.md](../ship-it/pre-commit-hooks.md) shares "secrets". Blocking secrets at commit time.
- [../ship-it/destructive-command-guardrails.md](../ship-it/destructive-command-guardrails.md) shares "destructive". Guarding destructive commands an agent runs.
