# Express and Node server security review

The Express and Node pitfalls to hunt for in a review or audit, how to spot each one in code, what the safe version looks like, and which defaults and versions change the answer.

Keywords: express, express.js, node.js, node server, helmet, express-session, cookie-session, trust proxy, req.query, body-parser, res.redirect, res.sendFile, express.static, csrf, cors, child_process, nosql injection, npm audit, x-powered-by, insecureHTTPParser, node inspector, 익스프레스 보안, 노드 서버 보안, 세션 쿠키, 프록시 신뢰, 경로 조작, 오픈 리다이렉트

This file holds only what is specific to Express and Node. The general method (scope, sources to sinks, confirming harm, rating, the report) is in [security-review.md](security-review.md), the class list in [security-checklist.md](security-checklist.md), and reusable fixes such as helmet, CORS, rate limits, schema validation, uploads, webhook signatures and the SSRF check in [security-hardening-patterns.md](security-hardening-patterns.md). Dependency audits are in [security-supply-chain.md](security-supply-chain.md).

## Order of the audit

1. Entry points and deploy files. The bootstrap file, Dockerfile, Procfile, PM2 or systemd config, npm start scripts, CI.
2. App settings and the middleware stack, in order. Helmet, body parsers, auth, sessions, CSRF, CORS. Order matters, since a route mounted before the auth middleware is public.
3. Proxy trust and anything that reads `req.ip`, `req.protocol` or `req.hostname`.
4. Login, sessions, cookies, password reset links, redirects.
5. State-changing routes and their CSRF defense, when auth rides on cookies.
6. HTML output, templates, CSP and `res.locals`.
7. Files. Uploads, downloads, static folders, path handling.
8. Injection. SQL, NoSQL operators, child processes, deserialization.
9. Outbound requests and webhook delivery.
10. Rate limits and brute-force defenses.
11. The Express, Node and middleware versions in the lockfile.

## Untrusted input in Express

Treat each of these as attacker-controlled until the code proves otherwise.

- `req.params`, `req.query`, `req.body` (from `express.json`, `express.urlencoded`, `express.text`, `express.raw`), `req.headers` and `req.get()`, `req.cookies` and `req.signedCookies`.
- Upload metadata such as multer's `file.originalname` and `file.mimetype`, which the client sets.
- Webhook payloads, third-party API responses, queue messages, and database rows that users wrote earlier.
- `req.ip`, `req.ips`, `req.hostname` and `req.protocol` once `trust proxy` is on, because they then come from `X-Forwarded-*` headers.

A state-changing request is any that creates, updates or deletes data, changes a session or login, triggers a side effect such as a payment, an email or a webhook, or starts a privileged action.

## Versions and defaults that change the answer

Checked in the lab against Express 5.3.0 (body-parser 2.4, qs 6.17), Express 4.22.3 (body-parser 1.20.9), helmet 8.3, express-session 1.19, cookie-session 2.1 and Node 24.13.

| Fact | Express 5 | Express 4 |
|---|---|---|
| Default `query parser` | `simple`. `?a[b]=1` stays a flat key `a[b]`. Repeated keys still become arrays. | `extended` (qs). `?a[b]=1` becomes an object, so any query value can be a string, an array or an object. |
| `express.urlencoded` `extended` default | `false` | `true`, with a deprecation warning when unset |
| Error thrown inside an `async` handler | Forwarded to the error handler, 500 | Unhandled rejection. On Node 15 and later the whole process exits. One request crashes the server. |
| Default error handler body | Stack trace when `NODE_ENV` is not `production`. Status text only in production. | Same |

Defaults in both lines:

- `X-Powered-By: Express` is sent until `app.disable('x-powered-by')`. helmet also removes it.
- `express.json` and `express.urlencoded` limit bodies to `100kb`. `urlencoded` caps `parameterLimit` at 1000 and, in extended mode, `depth` at 32. Too many parameters or too deep a nesting is rejected.
- `res.cookie(name, value)` with no options sends only `Path=/`. No `HttpOnly`, no `Secure`, no `SameSite`.
- `res.redirect()` and `res.location()` send whatever they are given. `//evil.com`, `https://evil.com` and `javascript:alert(1)` all went straight into `Location` in the lab.
- `res.sendFile(name, { root })` refused `../package.json` with 403, and with `dotfiles: 'deny'` refused `.env`.
- express-session uses the cookie name `connect.sid` and `MemoryStore` unless told otherwise. Its cookie defaults to `httpOnly: true`, `secure: false`, no `sameSite`, no `maxAge`. `resave` and `saveUninitialized` default to `true` with a deprecation warning. It accepts `secure: 'auto'`. It prints a warning when `MemoryStore` runs with `NODE_ENV=production`.
- cookie-session names its cookie `session`, defaults to `httpOnly: true` and `signed: true`, and refuses to start without `keys` when signed. Signed is not encrypted. The client can read every value.
- helmet 8 with no options sends a CSP (`default-src 'self'; script-src 'self'; object-src 'none'; frame-ancestors 'self'` and more), `Strict-Transport-Security: max-age=31536000; includeSubDomains`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: no-referrer`, `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`, `Origin-Agent-Cluster: ?1`, `X-DNS-Prefetch-Control: off`, `X-Download-Options: noopen`, `X-Permitted-Cross-Domain-Policies: none` and `X-XSS-Protection: 0`.
- Node's HTTP server defaults on Node 24 are `headersTimeout` 60 s, `requestTimeout` 300 s, `keepAliveTimeout` 5 s, `server.timeout` 0 (none) and a 16 KB header size cap.
- `trust proxy` set to `true` made `req.ip` the first, client-written `X-Forwarded-For` entry (`6.6.6.6` from `6.6.6.6, 7.7.7.7`), and `req.hostname` and `req.protocol` came from `X-Forwarded-Host` and `X-Forwarded-Proto`. With `1`, `req.ip` was the address the one proxy appended.

Known advisories, from `npm audit` on Express 4.19.2 in the lab. Open redirect through malformed URLs in `res.location` and `res.redirect` (CVE-2024-29041, fixed in 4.19.2), XSS through `res.redirect` (fixed in 4.20.0), body-parser denial of service with URL encoding (fixed in 1.20.3), several path-to-regexp ReDoS issues (fixed by 0.1.13), and XSS through templated redirect pages in send and serve-static. A current 4.22 or 5.x line clears them. Treat this list as a snapshot and run the audit yourself.

## Production baseline

A production Express app should show all of these, in app code or at a proxy you can see.

1. helmet early, with a CSP whose `script-src` fits the app. helmet turns HSTS on by default, so look for a deliberate choice per [security-hardening-patterns.md](security-hardening-patterns.md).
2. `x-powered-by` off, a custom 404 handler and an error handler with a generic body.
3. Session cookies with a custom name, `httpOnly`, `secure` from config, a chosen `sameSite`, a bounded lifetime and a real store.
4. Explicit body limits, parsers only where bodies are expected, and `trust proxy` matching the real proxy chain.
5. Rate limits on login, reset and signup, a lockfile, a maintained Express line and an audit step.

## Pitfalls by class

Each entry gives the usual rating, what to grep for, the safe shape and what to confirm before you report.

### Input not validated, and type confusion in req.query

Rating high for validation gaps that reach a sink, medium for parameter pollution.

- Spot it. `req.query.`, `req.body.`, `req.params.` passed straight into a query builder, `res.redirect`, a path, a template or a command. Truthiness checks such as `if (req.query.admin)`. Code that assumes a query value is a string.
- Why it bites. `?admin=false` is the truthy string `"false"`. On Express 4, `?admin[x]=0` is an object and also truthy. On both lines `?role=a&role=b` is an array, which slips past `===` checks and string methods.
- Safe shape. Validate at the route boundary with a schema library (zod, joi, express-validator), coerce IDs to numbers or UUIDs, and reject arrays and objects where a scalar is expected. Prefer allowlists. The full pattern is under Validation at the boundary in [security-hardening-patterns.md](security-hardening-patterns.md).
- Settings. When nested query objects are not needed on Express 4, `app.set('query parser', 'simple')` removes a whole class of surprises. Check that the change does not break routes that rely on brackets.

### Prototype pollution and mass assignment

Rating high when the polluted key reaches an auth or config check.

- Spot it. `Object.assign(target, req.body)`, `{ ...req.body }` passed to an ORM update, `_.merge`, `_.defaultsDeep`, or a hand-written deep merge fed with request data.
- In the lab, the urlencoded parser dropped a `__proto__` key but kept `constructor[prototype][x]` as plain nested keys. The parser is not the danger. A recursive merge that walks those keys later is.
- Safe shape. Build the object from named fields after validation. Create lookup maps with `Object.create(null)` or `Map`.

### Open redirects

Rating medium, higher inside login and OAuth flows.

- Spot it. `res.redirect(` and `res.location(` whose target comes from `next`, `redirect`, `return_to`, `returnTo`, `url` or a header.
- Safe shape. Allow only same-site paths and fall back to a default. This function passed every case in the lab, including `//evil.com`, `/\evil.com`, a leading tab, `javascript:` and an array.

```js
const APP_ORIGIN = 'https://app.example.com';
function safeRedirectPath(raw, fallback = '/') {
  if (typeof raw !== 'string' || raw.length > 2048) return fallback;
  if (!raw.startsWith('/') || raw.startsWith('//') || raw.includes('\\')) return fallback;
  let url;
  try { url = new URL(raw, APP_ORIGIN); } catch { return fallback; }
  if (url.origin !== APP_ORIGIN) return fallback;
  return url.pathname + url.search + url.hash;
}
res.redirect(safeRedirectPath(req.query.next));
```

- When a cross-domain hop is required, allowlist exact hosts and require `https:`.

### Security headers and fingerprinting

Rating medium for a missing CSP on pages that show user content, low for fingerprinting.

- Spot it. No `helmet(` call. `contentSecurityPolicy: false`. Hand-set headers with `res.set(` or `res.setHeader(`. No `app.disable('x-powered-by')`. No final `app.use((req, res) => ...)` 404 or `(err, req, res, next)` handler.
- `script-src` is the directive that matters most. Others can wait if they slow the team down.
- Watch `unsafe-inline` in `script-src` and wildcard sources.
- If nothing is set in the app, check the nginx, CDN or gateway config before reporting. When you cannot see it, write "not visible in app code, verify at the edge".

### Cookies and sessions

Rating high for MemoryStore or a hard-coded secret in production, medium for missing flags, low for the default name.

- Spot it. `res.cookie(`, `Set-Cookie`, `session({`, `cookieSession({`, `secret:`, `store:`, `name:`, `req.session.` assignments.
- Flags. `httpOnly` on every auth cookie. `secure` from config, on in production behind HTTPS and off on a plain HTTP dev server, with an override variable such as `SESSION_COOKIE_SECURE`. `sameSite: 'lax'` as a baseline, `'strict'` when the flows allow it, `'none'` only with `secure` and a named cross-site need. No broad `domain` unless subdomains need it. A bounded `maxAge`.
- Store. No `store` means `MemoryStore`, which leaks memory, loses sessions on restart and does not share across instances. Use Redis, a database store or similar.
- Secret. From the environment or a secret manager, never a literal such as `'keyboard cat'`. express-session accepts an array of secrets. The first signs new cookies and all of them verify, which is how you rotate.
- Fixation. Call `req.session.regenerate()` at login and on any privilege change, then store the user id.
- Name. Set `name: 'sessionId'` or similar instead of `connect.sid`, and give each app on a shared domain its own name.
- cookie-session puts the whole session in the cookie. Never keep tokens, personal data or anything secret there. Keep it small.

### CSRF on cookie-authenticated routes

Rating high.

- Applies only when the browser sends auth automatically, which means cookies. A pure `Authorization: Bearer` API has no classic CSRF risk.
- Spot it. List every `POST`, `PUT`, `PATCH` and `DELETE` route, and any `GET` that changes state. For each, find how auth arrives. Look for CSRF middleware or token checks, in JSON APIs as well as forms.
- Libraries. The old `csurf` package is archived and deprecated on npm. Current options include `csrf-csrf` (signed double submit cookie) and `csrf-sync` (synchronizer token). Flag `csurf` in new code.
- When tokens are not practical, the minimum is a required custom header that a cross-site form cannot send, plus an Origin or `Sec-Fetch-Site` check and `SameSite=Lax`. SameSite alone is not enough. This middleware refused a cross-site request and a request without the header in the lab:

```js
function sameOriginOnly(req, res, next) {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
  const site = req.get('sec-fetch-site');
  if (site && site !== 'same-origin' && site !== 'none') return res.status(403).end();
  const origin = req.get('origin');
  if (origin && origin !== APP_ORIGIN) return res.status(403).end();
  if (req.get('x-requested-with') !== 'fetch') return res.status(403).end();
  next();
}
```

- A check that reads a field the attacker also controls is not a defense. XSS defeats every CSRF defense, so fix XSS first.

### CORS

Rating medium, high with credentials.

- Spot it. `cors(` with no options (that means every origin), `origin: true` or a function that always says yes (both reflect the caller), `Access-Control-Allow-Origin` set by hand, `credentials: true` next to a broad origin.
- Safe shape. No CORS unless a known other origin needs it. Then an exact origin list from config, credentials only for those origins, narrow methods and headers, mounted on the route group that needs it rather than globally.

### Trust proxy

Rating medium, high when IP or scheme gates auth or rate limits.

- Spot it. `app.set('trust proxy'`, and any security logic on `req.ip`, `req.ips`, `req.protocol`, `req.hostname`, including rate limiter keys and "is HTTPS" checks.
- Safe shape. A hop count such as `1`, a list of proxy addresses or subnets (`'loopback'`, `'10.0.0.0/8'`), or a function that matches the real network. The last trusted proxy must overwrite `X-Forwarded-For`, `X-Forwarded-Host` and `X-Forwarded-Proto`. Check the nginx or load balancer config, or mark it to verify.
- A rate limiter keyed on a spoofable `req.ip` can be dodged by changing one header.

### Body size and parser limits

Rating low, higher for upload or webhook endpoints.

- Spot it. `express.json(`, `express.urlencoded(`, `express.text(`, `express.raw(` with a raised `limit`, a huge `parameterLimit` or `depth`, or parsers mounted globally when only a few routes take bodies.
- Safe shape. Keep the 100 KB default or set it on purpose, mount larger parsers only on the routes that need them, and set a body cap at the proxy too.

### XSS in HTML responses and templates

Rating high.

- Spot it. `res.send(` with HTML built from strings, template raw output (`<%- %>` in EJS, `!{}` in Pug, `{{{ }}}` in Handlebars, `| safe` in Nunjucks), and request data written to `res.locals`.
- The Express API docs warn that `res.locals` should not hold user-controlled input. It is a common place to stash a CSRF token or the current user for templates.
- Safe shape. An auto-escaping template engine with data passed as data, a sanitizer with an allowlist for rich text, and a CSP from helmet. Never serve uploaded HTML or SVG inline from the app's origin.

### Template injection and template path control

Rating critical when you can show the attacker picks the template source or name.

- Spot it. `res.render(req.query.view)` or a view name from the database, engine compile calls (`ejs.render`, `pug.compile`, `Handlebars.compile`) fed with user text, templates loaded from an upload folder.
- Safe shape. A fixed views folder and an allowlist of view names. User-defined templates (email designers, themes, CMS storage) need a sandboxed engine and process isolation, so treat them as a design review.

### File serving and path traversal

Rating high.

- Spot it. `res.sendFile(`, `res.download(`, `fs.readFile`, `fs.createReadStream`, `path.join` with request data.
- `res.download` sets an attachment header but does nothing to stop traversal.
- Safe shape. Map an opaque ID to a stored path on the server. When a filename must come from the client, use `res.sendFile(name, { root: SAFE_DIR, dotfiles: 'deny' })` after validating the name, and check authorization for the file first. The containment check for other file APIs is in [security-hardening-patterns.md](security-hardening-patterns.md).

### Static folders and uploads

Rating medium, low for image-only allowlists.

- Spot it. `express.static(` pointing at `uploads`, `public/uploads` or the project root, upload writes that land under a static root, multer, busboy or formidable with no `limits`, `file.originalname` used as the stored name.
- Safe shape. Store uploads outside any static root, under random server-side names, with size and type limits checked on content, not just the extension. Serve them through a route that sets a safe `Content-Type`, `X-Content-Type-Options: nosniff` and `Content-Disposition: attachment` for anything that is not a known inert image.
- For `express.static`, check `dotfiles` (`'deny'` or `'ignore'`), and `index: false` when no folder should serve an index page.

### SQL and NoSQL injection

Rating high.

- Spot it. Template literals or `+` near `SELECT`, `INSERT`, `UPDATE`, `DELETE` and `.query(`, `.execute(`, `.raw(`, `knex.raw`, `sequelize.query`, `$queryRawUnsafe`. For Mongo, `find(req.body)`, `findOne({ ...req.query })`, `Object.assign(filter, req.body)`, `$where`.
- On Express 4 with the extended parser, `?password[$ne]=x` arrives as `{ $ne: 'x' }`. That is how operator injection reaches a login query.
- Safe shape. Placeholders or the ORM's bound API. For Mongo, build the filter from validated scalar fields only, or strip keys that start with `$`.

### Command injection

Rating critical or high once you prove the input is attacker-controlled.

- Spot it. `child_process`, `exec(`, `execSync(`, `spawn(` with `shell: true`, `spawn('sh', ['-c', ...])`, a command name from data.
- Safe shape. Use a library instead of a process when one exists. Otherwise `execFile` or `spawn` with a fixed program and an argument array, allowlisted values, and `--` before user values when the tool supports it, so a value that starts with `-` is not read as a flag.

### SSRF

Rating medium, high in cloud or private networks.

- Spot it. `fetch(`, `axios(`, `got(`, `request(`, `node-fetch` and `http.get` where the URL comes from a user or a stored record. Features named preview, import from URL, avatar from URL, webhook tester.
- Safe shape. `http` and `https` only, a host allowlist, a block on private, loopback, link-local and metadata addresses checked at connect time, timeouts, and redirects off. The full code and its limits are under Server-side request forgery in [security-hardening-patterns.md](security-hardening-patterns.md).
- Webhooks often need arbitrary destinations by design. Then the address block and egress controls carry the weight.

### Error handling and leaks

Rating low, higher when secrets reach the client.

- Spot it. `res.status(500).send(err)`, `res.json({ error: err.message, stack: err.stack })`, `errorhandler` mounted unconditionally, `NODE_ENV` unset or `development` in production start scripts or manifests.
- Safe shape. A final error handler that logs details on the server with redaction and returns a generic body. This one returned `{"error":"internal error"}` for a thrown secret and 400 for malformed JSON in the lab:

```js
app.use((req, res) => res.status(404).json({ error: 'not found' }));
app.use((err, req, res, next) => {
  const status = Number.isInteger(err.status) && err.status >= 400 && err.status < 500 ? err.status : 500;
  logger.error({ err, path: req.path });          // redact secrets in the logger
  res.status(status).json({ error: status === 500 ? 'internal error' : 'bad request' });
});
```

- On Express 4, every `async` handler needs a `try` and `catch` that calls `next(err)`, a wrapper, or the `express-async-errors` package. Otherwise one rejected promise takes the process down. This is a denial of service finding, not style.
- Never log or return secrets, environment dumps, session contents or cookies.

### Brute force on login

Rating medium. The fix depends on the app, so report it and offer options rather than building it unasked.

- Spot it. Login, reset, signup and MFA routes with no limiter. Search for `express-rate-limit`, `rate-limiter-flexible` or a gateway policy.
- Two limits work together. Consecutive failures per username and IP pair, and total failures per IP over a window. The Express docs point to `rate-limiter-flexible` for this pattern. Behind a proxy, fix `trust proxy` first or the key is spoofable. Store and multi-instance notes are in [security-hardening-patterns.md](security-hardening-patterns.md).

### Dependencies

Rating medium or low, high for a known exploitable advisory in Express or its core middleware.

- Check `package.json` and the lockfile for `express`, `body-parser`, `path-to-regexp`, `send`, `serve-static`, `qs`, `cookie` and the session and auth packages.
- `npm audit` lists many issues in dev tools and bundlers that never reach production. Focus on the server runtime path. Triage method is in [security-supply-chain.md](security-supply-chain.md).
- Do not upgrade without the owner's consent, since a major bump can break routes (Express 5 changed path syntax and removed old signatures). Report the outdated package and the advisory instead.

### Denial of service and server settings

Rating low unless there is a concrete crash.

- Spot it. Server timeouts set to 0, no reverse proxy in front of a public Node server, no `error` handlers on server or socket objects, unbounded bodies.
- Safe shape. A reverse proxy for slow clients and body caps, `headersTimeout` and `requestTimeout` kept or tightened, and error handlers so a malformed connection cannot crash the process. A proxy is a deploy decision, so recommend one rather than configure it unasked.

### Node inspector in production

Rating critical when it is on the production path.

- Spot it. `--inspect` or `--inspect-brk` in Dockerfiles, Procfiles, PM2, systemd units, npm start scripts or `NODE_OPTIONS`. `--inspect=0.0.0.0:9229` is the worst case, since the inspector gives full code execution to anyone who reaches the port. Node binds it to 127.0.0.1 by default, which still leaves DNS rebinding risks.
- Confirm it is not only in a debug script before reporting.

### Insecure HTTP parsing

Rating high on the production path.

- Spot it. `insecureHTTPParser: true` in `http.createServer` options, or `--insecure-http-parser` in start commands. It accepts malformed requests and opens the way to request smuggling.
- Safe shape. Remove it, and let the edge proxy normalize odd requests.

## Grep sheet

```
helmet(  contentSecurityPolicy  x-powered-by  res.setHeader(  res.set(
app.set('trust proxy'  req.ip  req.ips  req.hostname  req.protocol
session(  cookieSession(  secret:  store:  MemoryStore  name:  res.cookie(  sameSite
express.json(  express.urlencoded(  parameterLimit  depth  limit:
csurf  csrf  x-csrf-token  router.post(  app.post(  .put(  .patch(  .delete(
res.redirect(  res.location(  next=  returnTo  return_to
res.send(`  res.locals  <%-  !{  {{{  | safe  res.render(req.
res.sendFile(  res.download(  express.static(  originalname  multer(
SELECT  INSERT  UPDATE  DELETE  .query(`  .raw(  $where  find(req.  ...req.body
child_process  exec(  execSync(  shell: true  spawn(
fetch(  axios  got(  http.get(
res.status(500).send(err  err.stack  NODE_ENV
--inspect  NODE_OPTIONS  insecureHTTPParser  --insecure-http-parser
```

For each hit, confirm four things before reporting. Where the data comes from, which sink it reaches, which control sits between them (validation, allowlist, middleware, proxy setting, header policy), and whether that control lives in app code or at an edge you cannot see.

## Related

- [security-review.md](security-review.md) shares "security review". The method, rating and report format this file plugs into.
- [security-checklist.md](security-checklist.md) shares "csrf". The class-by-class list in stack-neutral form.
- [security-hardening-patterns.md](security-hardening-patterns.md) shares "helmet". Full code for headers, CORS, sessions, SSRF, uploads and rate limits.
- [security-supply-chain.md](security-supply-chain.md) shares "npm audit". Triage for Express and middleware advisories.
- [threat-modeling.md](threat-modeling.md) shares "trust proxy". Mapping the proxy chain and trust boundaries first.
- [security-nextjs.md](security-nextjs.md) shares "node.js". The same Node runtime under Next.js, with its own route types.
- [security-go.md](security-go.md) shares "csrf". The same classes in a Go server, for polyglot repos.
- [error-handling-review.md](error-handling-review.md) shares "error handler". Swallowed errors and leaks in error paths.
