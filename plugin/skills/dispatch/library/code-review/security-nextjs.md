# Next.js server security review

The Next.js server-side pitfalls to hunt for in a review or audit (Route Handlers, API Routes, Server Actions, Server Components and Proxy), how to spot each one, the safe shape, and the defaults and versions that change the answer.

Keywords: next.js, nextjs, app router, pages router, route handler, api routes, server actions, use server, server components, proxy.ts, middleware.ts, matcher, allowedOrigins, next_public, server-only, use cache, force-static, next.config, csp nonce, remotePatterns, react2shell, 넥스트js 보안, 서버 액션, 미들웨어 우회, 환경 변수 노출, 캐시 데이터 유출

This file holds only what is specific to Next.js. The general method is in [security-review.md](security-review.md), the class list in [security-checklist.md](security-checklist.md), and reusable fixes (headers, CORS, SSRF, schema validation, uploads, webhook signatures, rate limits) in [security-hardening-patterns.md](security-hardening-patterns.md). Node runtime issues shared with Express, such as child processes, the inspector and `insecureHTTPParser`, are in [security-express.md](security-express.md). Browser-side sinks are in [security-frontend.md](security-frontend.md).

## Order of the audit

1. Deploy entry points and environment. Dockerfiles, `package.json` scripts, hosting config, `.env*` files and `.gitignore`.
2. `next.config.*`, `proxy.ts` or `middleware.ts` and its `matcher`, rewrites and redirects.
3. Authentication, sessions and cookies.
4. Every state-changing endpoint and its CSRF defense. Server Actions, Route Handlers, API Routes.
5. XSS sinks and the CSP.
6. Caching of personal data (static rendering, `use cache`, `unstable_cache`).
7. Files, uploads and paths.
8. Injection. SQL, commands, dynamic code, deserialization.
9. Outbound requests, including the image optimizer and rewrites.
10. Redirects, CORS, headers, and the `next` version.

## Untrusted input in Next.js

- App Router Route Handlers. `context.params` (a promise in Next 15 and later), `new URL(request.url).searchParams`, `request.nextUrl.searchParams`, `request.headers`, `request.cookies`, and the bodies from `await request.json()`, `request.formData()` and `request.text()`.
- Server Components and Server Functions. Values from `headers()` and `cookies()` (both async from Next 15), page `params` and `searchParams`, and every argument a Server Action receives.
- Pages Router API Routes. `req.query`, `req.cookies`, `req.body`. The docs type `req.body` as `any`, which is a reminder that nothing checked it.
- Webhooks, third-party responses, queue messages and stored user content.

Two rules frame the rest. TypeScript types are not validation, since nothing checks them at runtime. And any server code a request can reach is public unless a server-side check stops it. A route the UI never links to is still reachable.

## Versions and defaults that change the answer

Checked in the lab by reading the `next@16.5.1` package and running `npm audit` against lockfiles for several versions, on 2026-12-11.

- `poweredByHeader` defaults to `true`, so every response says `X-Powered-By: Next.js` until `poweredByHeader: false`.
- Server Actions refuse bodies over 1 MB by default (`serverActions.bodySizeLimit`). Pages API Routes parse bodies up to `1mb` by default (`api.bodyParser.sizeLimit`). `api.responseLimit` defaults to 4 MB but only logs a warning.
- `productionBrowserSourceMaps` defaults to `false`. Turning it on publishes your source.
- Image optimizer defaults are `remotePatterns: []`, `dangerouslyAllowSVG: false`, `dangerouslyAllowLocalIP: false`, `maximumRedirects: 3` and `contentDispositionType: 'attachment'`.
- The Server Action origin check compares the `Origin` host with `X-Forwarded-Host`, then `Host`. A mismatch aborts unless the origin matches `serverActions.allowedOrigins`. In that list `*.example.com` matches subdomains, and a bare `*` or `**` matches nothing. A request with no `Origin` header is let through with a warning, on the reasoning that browsers send it.
- Next 15 changed caching. GET Route Handlers and `fetch` are no longer cached by default. On Next 14 and earlier, a GET Route Handler that used no dynamic function was rendered statically by default, so per-user data in one could be served to everyone.
- Next 16 renamed `middleware.ts` to `proxy.ts`. Older apps still use `middleware.ts`. Review whichever exists.
- `NEXT_PUBLIC_*` variables are inlined into the client bundle at build time.

Advisories in the audit, as examples of what the version check finds:

- Middleware auth bypass (GHSA-f82v-jwr5-mffw, CVE-2025-29927), fixed in 15.2.3. A request header let callers skip middleware entirely, so apps whose only auth lived in middleware were open.
- Remote code execution in the React flight protocol, called React2Shell (CVE-2025-66478). The first fixed releases were 15.0.5, 15.1.9, 15.2.6, 15.3.6, 15.4.8, 15.5.7 and 16.0.7.
- Those floors did not last. Next 15.5.7 and 16.0.7 still showed dozens of later advisories, including more proxy bypasses, a null `Origin` that bypassed the Server Action CSRF check (16.0.1 up to 16.1.7), SSRF in rewrites and in Server Actions on custom servers, cache poisoning, and remote code execution in the image optimizer. 16.5.1 audited clean that day. The 15.5.29 backport still showed open advisories.

So never trust a fixed version list in a document, this one included. Read the installed `next` version from the lockfile, run `npm audit` (or the workspace's equivalent) and read the Next.js security advisories. See [security-supply-chain.md](security-supply-chain.md).

## Production baseline

1. Production runs `next build` then `next start` (or the host's managed equivalent) with `NODE_ENV=production`. Never `next dev`.
2. A self-hosted app sits behind a reverse proxy or edge layer that handles malformed requests, slow clients, body size and rate limits.
3. Security headers and a CSP are set in one place, in `next.config` `headers()`, the proxy, or the edge.
4. Auth cookies are `httpOnly`, `secure` from config, with a chosen `sameSite`.
5. Secrets stay on the server. Nothing secret has the `NEXT_PUBLIC_` prefix, and server modules are fenced off from client code.
6. The `next` version has no open advisory.

## Pitfalls by class

Each entry gives the usual rating, what to grep for, the safe shape and what to confirm.

### Dev server or development mode in production

Rating high when it is the production path.

- Spot it. `next dev` in a Docker `CMD`, Procfile, PM2, systemd or Kubernetes entry point. `NODE_ENV=development` or a missing `NODE_ENV` in deploy config. Debug-only routes left reachable.
- Dev mode is fine locally. Only report it on the production path. A managed Next.js host runs its own production build, so this rarely applies there.

### Secrets in the repo or the browser

Rating high, critical when a real secret reaches the client bundle.

- Spot it. Committed `.env`, `.env.local` or `.env.production` (check history too). Sensitive names after `NEXT_PUBLIC_`, such as `NEXT_PUBLIC_API_KEY`, `NEXT_PUBLIC_SECRET` or `NEXT_PUBLIC_DATABASE_URL`. `process.env` in a file marked `"use client"` or in a shared module that client code imports. `process.env` values rendered into HTML or returned from an endpoint.
- Safe shape. Server-only variables without the prefix, injected at deploy time, `.env*` in `.gitignore`, and a rotated key for anything that leaked.

### Server code bundled into the client

Rating high.

- Spot it. A `"use client"` file, or anything it imports, pulling in `pg`, `mysql2`, `mongoose`, `@prisma/client`, an admin SDK or a module that reads secrets. Shared `lib/` files used by both sides.
- Safe shape. Keep data access in a server-only layer, for example `lib/server/`, and start each such module with `import 'server-only'`, which turns an accidental client import into a build error. React's taint APIs (`experimental_taintObjectReference`, `experimental_taintUniqueValue`, behind `experimental.taint`) can also block a value from crossing to the client (not verified here).
- Pass the client only the fields it needs. Returning a whole user row from a Server Component to a Client Component sends the password hash too.

### Authorization on every server entry point

Rating high.

- Every Route Handler (`app/**/route.ts`), API Route (`pages/api/**`), Server Action (`"use server"`) and data read in a Server Component needs its own server-side check for who the caller is and whether they may touch this resource.
- Spot it. List the endpoints and actions. For each, find the session check and the ownership or role check. Hidden buttons, client route guards and admin flags in query strings are not checks.
- Safe shape. A central `requireUser()` or `requireRole()` helper, called first in every protected handler and action, failing closed. Scope queries by owner or tenant as shown in [security-hardening-patterns.md](security-hardening-patterns.md).

### Auth only in the proxy or middleware

Rating high.

- The docs treat the proxy as a place for optimistic checks, such as redirecting signed-out users. It is not the authorization layer. The bypass advisories above show why. When the proxy was skipped, apps with no other check were open.
- Spot it. A `matcher` in `proxy.ts` or `middleware.ts` that leaves out `/api`, a route group, or Server Action posts. Negative lookahead patterns are the usual trap. With the common `'/((?!api|_next/static|_next/image|favicon.ico).*)'`, a plain regex test in the lab skipped `/api/admin/users`, and also `/apiary`, since the lookahead matches any path that starts with those letters.
- Safe shape. Run the proxy broadly and decide inside it, or match an explicit list of protected prefixes, and keep the real checks in the handlers. Add an integration test that calls each protected route without a session and expects a refusal.

### CSRF

Rating high, only when auth rides on cookies. A bearer token in the `Authorization` header carries no classic CSRF risk.

- Server Actions get an Origin and Host comparison from Next.js. Do not weaken it. Flag `serverActions.allowedOrigins` entries that are broad or that reflect input. Keep the list to named trusted hosts, such as a known proxy domain.
- Remember the gaps. A missing `Origin` header passes, and some versions let a `null` origin through, so the version check matters here too.
- Route Handlers and API Routes get nothing for free. They need a token scheme, or a strict `Origin` check plus a required custom header plus `SameSite=Lax` or `Strict`. SameSite alone is not enough.
- No state change on `GET`. XSS defeats every CSRF defense.

### Session cookies and lifetime

Rating medium for flags, low for lifetime.

- Spot it. `(await cookies()).set(...)`, `response.cookies.set(...)`, `Set-Cookie` headers, and the cookie settings of the auth library.
- Flags. `httpOnly: true`, `secure` from config (on in production over HTTPS, off for a plain HTTP dev server, with an override such as `SESSION_COOKIE_SECURE`), `sameSite: 'lax'` or `'strict'`, and `'none'` only with `secure` and a real cross-site need. No wide `domain` unless subdomains need it.
- Lifetime. Bounded sessions, shorter for admins, rotation of the session ID at login and privilege change, no forever sessions for privileged roles. Only an opaque ID in the cookie. Tokens in `localStorage` or in cookies without `httpOnly` are a finding (`localStorage.setItem('token'`).

### Input validation

Rating high.

- Spot it. `await request.json()` or `req.body.` used without a schema, `params.id` or `searchParams` passed straight to a query or a path, Server Action arguments used as typed.
- Safe shape. A zod, valibot or yup schema at the start of each handler and action, strict ID formats with length and charset limits, and a 4xx on failure. Treat `FormData` from an action the same way.

### Server Actions are public endpoints

Rating high, critical for privileged writes.

- Every exported `"use server"` function can be called by anyone who can send a POST. Its ID being hard to guess is not protection. Apply authentication, authorization, validation, origin checks and rate limits as for any route.
- Spot it. Grep `"use server"` and `'use server'`, list every exported action, and check each one that writes.
- Closures. Values an inline action closes over are encrypted and signed by Next.js, but arguments added with `.bind(...)` are sent in the clear. `action.bind(null, process.env.SECRET)` leaks the secret, and a bound ID the client should not change can be changed. Read secrets inside the action instead.
- `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY`, used to keep the key stable across instances, is a secret like any other (not verified here).

### Cached personal data

Rating high, critical when one user can see another's data.

- Spot it. `export const dynamic = 'force-static'`, `revalidate`, `'use cache'`, `cacheLife`, `cacheTag` and `unstable_cache` around code that reads the session or user data. GET Route Handlers that return per-user data with caching on. A refactor that removed the `cookies()` or `headers()` call that kept a route dynamic.
- Safe shape. Per-user routes stay dynamic and send `Cache-Control: private, no-store`. When per-user caching is truly needed, the user identity is part of the key and the store is private. Treat every shared cache as shared until you prove otherwise. On Next 14 and earlier, check GET Route Handlers for the old static default.

### Security headers and CSP

Rating low for missing headers, medium for a missing CSP on pages with user content.

- Spot it. `headers()` in `next.config.*`, `response.headers.set(` in the proxy, and the absence of `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `frame-ancestors` or `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy`. If nothing is in the app, write "verify at the edge or CDN".
- `script-src` matters most. A nonce-based CSP is the documented route. The proxy makes a nonce for each request and sets the policy on both the request and the response, and Next.js applies the nonce to its own scripts. Nonces force dynamic rendering, so static pages lose their cache (not verified here).

```ts
// proxy.ts (middleware.ts before Next 16). Not run here.
import { NextResponse, type NextRequest } from 'next/server';
export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
  const csp = `default-src 'self'; script-src 'self' 'nonce-${nonce}' 'strict-dynamic'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'`;
  const headers = new Headers(request.headers);
  headers.set('x-nonce', nonce);
  headers.set('Content-Security-Policy', csp);
  const response = NextResponse.next({ request: { headers } });
  response.headers.set('Content-Security-Policy', csp);
  return response;
}
```

- Flag a change that adds `'unsafe-inline'` or `'unsafe-eval'` to `script-src` to make something work, and `next/script` tags missing the nonce under such a policy.
- Set `poweredByHeader: false` to drop the framework banner.

### XSS

Rating high.

- Spot it. `dangerouslySetInnerHTML` and `__html:`, Markdown renderers with raw HTML on, user strings placed inside `<script>` (including JSON for hydration) or event handler attributes, Route Handlers returning user content as `text/html`, preview features.
- Safe shape. Rely on React escaping. Render user content as text. Sanitize allowed HTML with a maintained sanitizer on an allowlist. Serve uploaded HTML as an attachment. React escape hatches are covered in [security-react.md](security-react.md), and browser sinks such as `innerHTML` in [security-frontend.md](security-frontend.md).

### Uploads and the public folder

Rating medium.

- Everything under `public/` is served as static content. An upload written there (`public/uploads/`) is served from your origin, HTML and SVG included.
- Spot it. `request.formData()`, `fs.writeFile`, storage SDK calls, write paths under `public/`, download routes that send user files inline.
- Safe shape. Object storage or a private folder, random server-side names, metadata kept apart, size limits at the edge and in code, content-based type checks, and `Content-Disposition: attachment` for active formats.

### Path traversal

Rating high.

- Spot it. `fs.` calls in Route Handlers, API Routes and actions, and `path.join` or `path.resolve` fed with `params` or `searchParams`, for example `fs.readFile(request.nextUrl.searchParams.get('path'))`.
- Safe shape. Opaque IDs mapped to stored paths, or resolve then check that the result stays under the base folder, as in [security-hardening-patterns.md](security-hardening-patterns.md). Reject `..` segments in anything used to build a URL or path.

### SSRF, including the image optimizer and rewrites

Rating medium, high in cloud or private networks.

- Spot it. Server-side `fetch(` where the URL comes from a request or a stored record (`fetch((await request.json()).url)`), preview and import-from-URL features, webhook testers.
- Safe shape. `http:` and `https:` only, a host allowlist, private addresses blocked at connect time, timeouts through `AbortSignal.timeout()`, redirects off. Code is in [security-hardening-patterns.md](security-hardening-patterns.md).
- `images.remotePatterns` with `hostname: '**'`, or the deprecated `images.domains` list set wide, turns `/_next/image` into a fetch-and-resize service for any host. Keep the list to named hosts and paths. Flag `dangerouslyAllowSVG: true` and `dangerouslyAllowLocalIP: true`.
- Rewrites in `next.config` or the proxy whose destination host comes from the request are SSRF too.

### Open redirects

Rating low, higher in login and OAuth flows.

- Spot it. `redirect(searchParams.get('next')!)`, `NextResponse.redirect(new URL(to, req.url))` with `to` from the request, and `res.redirect(req.query.next)` in API Routes.
- Safe shape. Allow only same-site paths and fall back to a default. The `safeRedirectPath` function in [security-express.md](security-express.md) is plain JavaScript and works here unchanged. Any absolute URL needs an allowlist and an `https:` scheme, never `javascript:`.

### CORS

Rating medium, high with credentials.

- API Routes and Route Handlers send no CORS headers by default, so they are same-origin only. Turn CORS on only when another origin truly needs it.
- Spot it. `Access-Control-Allow-Origin` set by hand or in `next.config` `headers()`, `OPTIONS` handlers, an `Origin` echoed back, `*` with `Access-Control-Allow-Credentials: true`.
- Safe shape. An exact origin list, narrow methods and headers, credentials only for listed origins.

### Webhooks need the raw body

Rating medium.

- Spot it. Signature checks over `JSON.stringify(req.body)` or `JSON.stringify(await request.json())`, which can differ from the bytes that were signed. Webhook routes with no signature check at all.
- In a Route Handler, read `await request.text()` or `arrayBuffer()` once, verify, then parse. In an API Route, set `export const config = { api: { bodyParser: false } }` on that route only and read the stream. The verify function is in [security-hardening-patterns.md](security-hardening-patterns.md). Flag `bodyParser: false` routes that never verify.

### Injection and dynamic code

Rating high, critical for command or code execution.

- SQL. Template strings near `SELECT`, `INSERT`, `UPDATE`, `DELETE`, or `$queryRawUnsafe` and `$executeRawUnsafe` in Prisma. Use bound parameters. Prisma's tagged `$queryRaw` binds values. The `Unsafe` variants do not.
- Commands. `child_process`, `exec(`, `spawn(` with `shell: true`, `spawn('bash', ['-c', input])`. Use a library, or a fixed program with an argument array, allowlisted values and `--`.
- Dynamic code. `eval(`, `new Function`, `vm.runIn*`, and `require(` or `import(` with a non-literal path. Remove them.
- Deserialization. YAML with an unsafe schema, XML parsers with entities on, custom serializers fed request data. Use safe parsers and schemas.

### Logging

Rating medium.

- Spot it. `console.log(req.headers)`, `console.log(process.env)`, logs of cookies, `Authorization`, request bodies with passwords, or Server Action arguments that carry secrets.
- Safe shape. Structured logs with redaction, and only the fields needed.

### Error responses

Rating low.

- Spot it. `res.status(500).json(err)`, `Response.json(err)`, `err.stack` or `err.message` returned to the caller.
- Production builds hide Server Component error details from the browser, which is one more reason to run production mode. Route Handlers return whatever you send, so they need generic bodies.

### Header forwarding and host-derived URLs

Rating medium.

- Spot it. Code that copies every request header into an outbound `fetch()`. `x-forwarded-*` headers trusted without a known proxy. `Authorization` or cookies sent to a third party. Absolute URLs built from `request.headers.get('host')` or `x-forwarded-host`, for example `"https://" + host` in reset links, verification emails and OAuth callbacks.
- Safe shape. Forward an explicit header allowlist. Build absolute links from a configured origin such as `APP_ORIGIN=https://example.com`, and allowlist hosts where a dynamic host is unavoidable. Do not weaken the Origin and Host match that Server Actions rely on.

### Rate limits and request size

Rating medium.

- Login, reset, signup, expensive actions, email and payment flows, and webhook intake need throttling per user and per IP, at the edge, in the app, or both. Heavy work belongs in a queue that answers 202.
- Flag `serverActions.bodySizeLimit` or `api.bodyParser.sizeLimit` raised without a reason. A self-hosted app also needs body caps at the proxy.
- In-memory limiters reset per instance and on serverless, as covered in [security-hardening-patterns.md](security-hardening-patterns.md).

## Grep sheet

```
next dev  NODE_ENV  "next":  .env  NEXT_PUBLIC_  process.env  "use client"  server-only
"use server"  'use server'  .bind(  allowedOrigins  bodySizeLimit  bodyParser
proxy.ts  middleware.ts  matcher  (?!api
app/**/route.ts  pages/api/  requireUser  getServerSession  auth(
cookies().set  cookies.set  httpOnly  sameSite  localStorage.setItem
force-static  revalidate  'use cache'  cacheLife  unstable_cache  Cache-Control
headers()  Content-Security-Policy  nonce  poweredByHeader  unsafe-inline
dangerouslySetInnerHTML  __html  text/html
public/uploads  formData()  fs.  path.join  searchParams.get('path')
fetch(  remotePatterns  domains:  dangerouslyAllowSVG  rewrites
redirect(  NextResponse.redirect  res.redirect(
Access-Control-Allow-Origin  OPTIONS
JSON.stringify(req.body)  webhook
$queryRawUnsafe  $executeRawUnsafe  SELECT  child_process  eval(  new Function
console.log(req.headers  console.log(process.env  err.stack  get('host')  x-forwarded-host
```

For each hit, confirm where the data comes from, which sink it reaches, which control sits between (schema, allowlist, proxy check, auth helper, edge protection), and whether the code is on the production path.

## Related

- [security-review.md](security-review.md) shares "security review". The method, rating and report format.
- [security-checklist.md](security-checklist.md) shares "csrf". The stack-neutral class list.
- [security-hardening-patterns.md](security-hardening-patterns.md) shares "content security policy". Code for headers, SSRF checks, validation, webhooks and rate limits.
- [security-supply-chain.md](security-supply-chain.md) shares "npm audit". How to triage the many `next` advisories.
- [threat-modeling.md](threat-modeling.md) shares "trust boundary". Where the server and client boundary sits in the model.
- [security-express.md](security-express.md) shares "node.js". Node runtime pitfalls and the redirect check reused here.
- [security-react.md](security-react.md) shares "dangerouslysetinnerhtml". React escape hatches and server rendering traps.
- [security-frontend.md](security-frontend.md) shares "xss". Browser-side sinks of the same app.
- [security-go.md](security-go.md) shares "csrf". The same classes in a Go backend that a Next.js front end may call.
