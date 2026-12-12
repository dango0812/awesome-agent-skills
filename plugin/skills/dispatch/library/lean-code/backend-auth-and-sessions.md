# Authentication and sessions

How to build password login with server-side sessions in a Next.js app (scrypt hashing, random session tokens stored hashed, `__Host-` cookies, CSRF, login throttling, first-user setup) or decide when a library such as Better Auth should do it instead.

Keywords: authentication, session, password hashing, scrypt, argon2id, session token, session cookie, __host- prefix, httponly, samesite, csrf, login rate limit, account lockout, session rotation, logout, first user setup, better auth, auth.js, re-authentication, 인증, 세션, 로그인, 비밀번호 해싱, 세션 쿠키, 계정 잠금, 초기 관리자 설정, 인증 라이브러리

## When to open this

- You are adding sign-up, login, logout, password change or reset to an app.
- You are deciding between a hand-rolled session system and an auth library.
- You are writing `requireUser()` or touching cookies in a Route Handler, Server Action or proxy.
- You are building a first-run flow that creates the first admin account.

The review checklist for the same ground is in [../code-review/security-checklist.md](../code-review/security-checklist.md), and Next.js specific traps (proxy-only auth, cookie flags, CSRF gaps) in [../code-review/security-nextjs.md](../code-review/security-nextjs.md).

Checked on 2026-12-12 against the `OWASP` Password Storage, Session Management and Authentication cheat sheets, MDN's `Set-Cookie` page, the Node.js `crypto` docs and the Next.js data security guide.

## Library or hand-rolled

| Choose a library when | Hand-rolling is reasonable when |
|---|---|
| You need OAuth or social login, passkeys, email magic links, MFA or organizations | The app needs email and password plus server sessions, nothing more |
| Several apps share one identity | One app, one database, one team that will maintain it |
| Nobody on the team wants to own the security details below | Someone will own every item in the Check list |

- Better Auth is the library to evaluate first for a new TypeScript app. Its team took over maintenance of Auth.js (formerly NextAuth.js) in September 2025 and recommends Better Auth for new projects, with a migration guide from Auth.js. Existing Auth.js apps still get security fixes.
- A library does not remove your work in Next.js. You still call its session check inside every Route Handler and Server Action, and you still scope queries by the user it returns.
- If you hand-roll, follow everything below. Each item exists because skipping it has a known attack.

## Password hashing with scrypt

Node's built-in `crypto.scrypt` is enough, with the right parameters. Its defaults are not enough. Node defaults to `N=16384` (2^14), `r=8`, `p=1`, while the `OWASP` cheat sheet's minimum rows are these.

| N | r | p | Memory per hash |
|---|---|---|---|
| 2^17 | 8 | 1 | 128 MiB |
| 2^16 | 8 | 2 | 64 MiB |
| 2^15 | 8 | 3 | 32 MiB |
| 2^14 | 8 | 5 | 16 MiB |
| 2^13 | 8 | 10 | 8 MiB |

Node throws when `128 * N * r` exceeds `maxmem`, whose default is 32 MiB, so raise `maxmem` with `N`. On Fluid compute several logins can hash at once in one instance, and memory per hash multiplies. A row with lower memory and higher `p` is often the better fit for a function.

```ts
// lib/server/password.ts
import 'server-only';
import { scrypt, randomBytes, timingSafeEqual, type ScryptOptions } from 'node:crypto';

const PARAMS = { N: 2 ** 16, r: 8, p: 2 }; // an OWASP minimum row. Re-check the cheat sheet before changing
const KEY_BYTES = 32;
const SALT_BYTES = 16;

function derive(password: string, salt: Buffer, p: { N: number; r: number; p: number }): Promise<Buffer> {
  const options: ScryptOptions = { ...p, maxmem: 2 * 128 * p.N * p.r };
  return new Promise((resolve, reject) =>
    scrypt(password, salt, KEY_BYTES, options, (err, key) => (err ? reject(err) : resolve(key))),
  );
}

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(SALT_BYTES);
  const key = await derive(password, salt, PARAMS);
  return ['scrypt', PARAMS.N, PARAMS.r, PARAMS.p, salt.toString('base64'), key.toString('base64')].join('$');
}

export async function verifyPassword(password: string, stored: string): Promise<{ ok: boolean; needsRehash: boolean }> {
  const [alg, n, r, p, saltB64, keyB64] = stored.split('$');
  if (alg !== 'scrypt') return { ok: false, needsRehash: false };
  const params = { N: Number(n), r: Number(r), p: Number(p) };
  const expected = Buffer.from(keyB64, 'base64');
  const actual = await derive(password, Buffer.from(saltB64, 'base64'), params);
  const ok = actual.length === expected.length && timingSafeEqual(actual, expected);
  const needsRehash = params.N !== PARAMS.N || params.r !== PARAMS.r || params.p !== PARAMS.p;
  return { ok, needsRehash };
}
```

- Store the algorithm and parameters with each hash, as above. The cheat sheet recommends this so old and new parameters can live side by side. When `needsRehash` is true after a successful login, hash again and save.
- `timingSafeEqual` throws on buffers of different lengths, so compare lengths first.
- Set a maximum password length so a huge input cannot burn CPU, but do not truncate silently. The Authentication cheat sheet asks for a maximum of at least 64 characters, and a minimum length enforced by the app.
- Argon2id is the cheat sheet's first choice and needs a native package. bcrypt reads only 72 bytes of input. Either is fine if you follow the cheat sheet's parameters.
- A pepper is optional defense in depth, kept outside the database. Losing it forces password resets.

## Session tokens

Store sessions in the database, put only a random token in the cookie, and store only a hash of that token.

```sql
create table sessions (
  token_hash bytea primary key,         -- sha-256 of the cookie value
  user_id uuid not null references users(id) on delete cascade,
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  expires_at timestamptz not null        -- absolute limit, set at creation
);
create index sessions_user_idx on sessions (user_id);
```

```ts
// lib/server/session.ts
import 'server-only';
import { randomBytes, createHash } from 'node:crypto';
import { cookies } from 'next/headers';
import { cache } from 'react';
import { sql } from './db';

const COOKIE = process.env.SESSION_COOKIE_SECURE === 'false' ? 'session' : '__Host-session';
const hashToken = (t: string) => createHash('sha256').update(t).digest();

export async function createSession(userId: string) {
  const token = randomBytes(32).toString('base64url');
  const expiresAt = new Date(Date.now() + SESSION_ABSOLUTE_MS);
  await sql`insert into sessions (token_hash, user_id, expires_at) values (${hashToken(token)}, ${userId}, ${expiresAt})`;
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: COOKIE.startsWith('__Host-'),
    sameSite: 'lax',
    path: '/',
    expires: expiresAt,
  });
}

export const getUser = cache(async () => {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const [row] = await sql`
    select u.id, u.email, u.role, s.last_seen_at
    from sessions s join users u on u.id = s.user_id
    where s.token_hash = ${hashToken(token)}
      and s.expires_at > now()
      and s.last_seen_at > now() - ${SESSION_IDLE_INTERVAL}::interval`;
  return row ?? null;
});
```

- Randomness. The Session Management cheat sheet asks for at least 64 bits of entropy from a cryptographically secure generator and suggests 128 or more for home-grown IDs. 32 bytes from `randomBytes` is well past that.
- Hashing. The cheat sheet recommends storing a one-way verifier so a leaked sessions table cannot be replayed, and notes a fast hash is enough for random tokens. SHA-256 is fine here. scrypt is for passwords.
- Timeouts. Enforce both on the server, an idle timeout (`last_seen_at`) and an absolute one (`expires_at`). The cheat sheet's example ranges depend on risk, so pick yours from it and write them down. Update `last_seen_at` only when it is stale, not on every request.
- Rotation. Create a new session at login and delete any session the browser already had, which stops session fixation. Do the same after a role change. After a password change, delete every session of that user except the current one.
- Logout deletes the row. Clearing the cookie alone leaves the token valid.
- `React.cache` dedupes the lookup within one request. `requireUser()` calls `getUser()` and throws or redirects when it returns null.

## Cookies

- Name it with the `__Host-` prefix. Browsers then accept the cookie only with `Secure`, `Path=/` and no `Domain`, so a sibling subdomain cannot set or overwrite it. Because `Secure` is required, take the name from config so a plain HTTP dev setup can use an unprefixed name, as in the code above.
- `HttpOnly` so scripts cannot read it. `SameSite=Lax` or `Strict`, set explicitly, since browsers differ on the default. `None` only with `Secure` and a real cross-site need.
- If both `Expires` and `Max-Age` are set, `Max-Age` wins. Set one.
- The value is only the opaque token. No user ID, role or email in cookies, and no tokens in `localStorage`.
- In Next.js, set and delete cookies in Server Actions and Route Handlers. Next.js blocks setting cookies during rendering, and an action that sets a cookie re-renders the current page in the same response.

## Checking the session everywhere

- The proxy (`proxy.ts`, `middleware.ts` before Next 16) may redirect signed-out users for a smoother UI, but it is not the check. Every Route Handler, every Server Action and every data function calls `requireUser()` itself. The reasons, including past proxy bypasses, are in [../code-review/security-nextjs.md](../code-review/security-nextjs.md).
- A page that checks the session does not protect the Server Actions defined inside it. The Next.js data security guide shows exactly this mistake.
- Authentication is half. Authorization is the `user_id` in every query, as in [backend-postgres-access.md](backend-postgres-access.md).
- For sensitive changes (email, password, deleting the account), ask for the current password again. The Authentication cheat sheet lists these as re-authentication cases.

## CSRF

Cookie sessions need CSRF protection on every state-changing request.

- Server Actions get a built-in check. Next.js compares `Origin` with `Host` (or `X-Forwarded-Host`) and rejects mismatches. Keep `serverActions.allowedOrigins` to named hosts. The review file notes the version-dependent gaps around missing and `null` origins.
- Route Handlers get nothing for free. For each non-GET handler that trusts the session cookie, require an `Origin` header equal to your configured app origin, require `Content-Type: application/json` (a cross-site HTML form cannot send that type, and a cross-site `fetch` with it triggers a CORS preflight your routes do not answer), and keep `SameSite=Lax` or `Strict`.
- No state change on GET. Logout is a POST.
- Login itself needs the same origin check, or an attacker can log a victim into the attacker's account.

```ts
// lib/server/csrf.ts
export function assertSameOrigin(request: Request) {
  const origin = request.headers.get('origin');
  if (origin !== process.env.APP_ORIGIN) throw new HttpError(403, 'BAD_ORIGIN', 'Cross-site request refused');
  if (!request.headers.get('content-type')?.startsWith('application/json')) {
    throw new HttpError(415, 'UNSUPPORTED_MEDIA_TYPE', 'Expected JSON');
  }
}
```

## The login flow

```ts
export async function login(email: string, password: string, ip: string) {
  const allowed = (await checkLimit(`login:ip:${ip}`)) && (await checkLimit(`login:acct:${email.toLowerCase()}`));
  if (!allowed) throw new HttpError(429, 'RATE_LIMITED', 'Too many attempts. Try again later');

  const [user] = await sql`select id, password_hash from users where email = ${email.toLowerCase()}`;
  // Hash even when the user does not exist, so timing does not reveal which emails are registered.
  const { ok, needsRehash } = await verifyPassword(password, user?.password_hash ?? DUMMY_HASH);
  if (!user || !ok) throw new HttpError(401, 'INVALID_CREDENTIALS', 'Invalid email or password');

  if (needsRehash) await sql`update users set password_hash = ${await hashPassword(password)} where id = ${user.id}`;
  await deleteCurrentSessionIfAny();
  await createSession(user.id);
}
```

- One generic message and one status for a wrong password, an unknown email and a locked account. The Authentication cheat sheet also asks for similar response times, which is what `DUMMY_HASH` (a real hash of a random value, made with the current parameters) is for.
- Throttle by account and by IP in a shared store. In-memory limits do nothing on serverless. The limiter is in [backend-route-handlers-and-actions.md](backend-route-handlers-and-actions.md).
- Lockout, if you add it, counts failures per account over a window and can be abused to lock out others. The cheat sheet suggests still allowing the password reset path while locked.
- Reset tokens follow the session rules. Random, stored hashed, single use, short-lived, and all sessions are revoked when the reset completes. Their review items are in [../code-review/security-checklist.md](../code-review/security-checklist.md).

## First-user setup

Apps without public sign-up need a way to create the first account. This flow is a common hole, because "anyone can become admin until someone does" is the default behavior of a naive version.

- Gate it with a one-time setup token from an environment variable that only the operator knows, and compare it with `timingSafeEqual` after a length check.
- Make the check and the insert one transaction under a lock, so two requests cannot both create an owner.
- Once a user exists, the setup route answers 404 for every request, token or not.
- Hash the password before opening the transaction. Hashing is slow and holds nothing.

```ts
const passwordHash = await hashPassword(input.password);
await sql.begin(async (tx) => {
  await tx`select pg_advisory_xact_lock(hashtext('first-user-setup'))`; // transaction-level, works through the pooler
  const [{ count }] = await tx`select count(*)::int as count from users`;
  if (count > 0) throw new HttpError(404, 'NOT_FOUND', 'Not found');
  await tx`insert into users (email, password_hash, role) values (${input.email.toLowerCase()}, ${passwordHash}, 'owner')`;
});
```

Remove the setup token from the environment after use, and log the event.

## Testing auth

- Hashing. Verify round-trips, a wrong password fails, a hash with old parameters verifies and reports `needsRehash`, and an over-long password is refused rather than truncated.
- Sessions. Expired and idle sessions are refused, logout deletes the row, login replaces an existing session, and a password change revokes the others.
- Endpoints. Every protected route and action refuses a request with no cookie and with a cookie for a deleted session.
- CSRF. A cookie-authenticated POST with a foreign `Origin` gets 403.
- Setup. Two concurrent setup requests produce exactly one owner, and the route is 404 afterwards.

## Check

1. Passwords use scrypt or Argon2id with parameters from the current `OWASP` cheat sheet, stored with the hash, and upgraded on login.
2. Session tokens are 32 random bytes, only their SHA-256 is stored, and both idle and absolute expiry are enforced in the query.
3. The cookie is `__Host-` prefixed in production, `HttpOnly`, `Secure`, `SameSite` set, `Path=/`, no `Domain`.
4. Login, privilege change and password change rotate or revoke sessions, and logout deletes the row.
5. Every Route Handler, Server Action and data function calls `requireUser()`. The proxy is not the check.
6. Cookie-authenticated Route Handlers check `Origin` and content type, and no GET changes state.
7. Login and reset are throttled per account and per IP in a shared store, with one generic error and a dummy hash for unknown emails.
8. First-user setup needs an operator token, runs under a transaction lock, and closes once a user exists.
9. A library, if used, is current and its session check is still called in every entry point.

## Related

- [../code-review/security-checklist.md](../code-review/security-checklist.md), authentication, sessions, reset tokens, the class list to review against.
- [../code-review/security-nextjs.md](../code-review/security-nextjs.md), proxy bypass, csrf, cookie flags, the Next.js specific review.
- [../code-review/security-hardening-patterns.md](../code-review/security-hardening-patterns.md), password hashing, rate limiting, the same controls in Express and other stacks.
- [backend-route-handlers-and-actions.md](backend-route-handlers-and-actions.md), request pipeline, rate limits, where requireUser sits in each handler.
- [backend-postgres-access.md](backend-postgres-access.md), user scoping, transactions, advisory locks, the authorization half.
- [../code-review/threat-modeling.md](../code-review/threat-modeling.md), trust boundary, attacker goals, deciding which of these controls matter most.
