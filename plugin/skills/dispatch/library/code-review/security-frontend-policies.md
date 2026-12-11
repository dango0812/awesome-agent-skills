# Frontend security policies

How to review the protections a browser enforces for a web app, Content Security Policy, Trusted Types, third-party scripts and SRI, framing, service workers, and the build and deploy hygiene behind them.

Keywords: content security policy, csp, csp meta tag, nonce, strict-dynamic, unsafe-inline, unsafe-eval, trusted types, require-trusted-types-for, subresource integrity, sri, third-party script, tag manager, clickjacking, frame-ancestors, x-frame-options, service worker, source maps, 콘텐츠 보안 정책, 서브리소스 무결성, 서드파티 스크립트, 클릭재킹, 서비스 워커, 보안 헤더

## When to open this

- Reviewing a frontend's entry HTML, hosting or CDN config, or any change that adds a script, a tag, an iframe, a header or a service worker.
- The code-level sinks these policies back up are in [security-frontend.md](security-frontend.md). The server code for headers (helmet and the target header set) is in [security-hardening-patterns.md](security-hardening-patterns.md). Do not repeat it here.
- Headers are often set by a CDN, proxy or platform config that is not in the repo. When you cannot see them, say "not visible here, verify at runtime or in edge config", and check a live response when one exists with `curl -sI https://host/ | grep -i -E 'content-security|frame|nosniff|referrer|permissions'`.

## 1. CSP is present and keeps script locked down

Medium to high. High when the app renders user content or loads third-party script.

Grep. `Content-Security-Policy` in server, proxy and hosting config (nginx, `_headers`, `vercel.json`, `netlify.toml`, CDN rules), `<meta http-equiv="Content-Security-Policy"`, `unsafe-inline`, `unsafe-eval`, `script-src *`, inline `<script>` blocks and inline `onclick="` handlers.

- `script-src` matters most. Other directives can stay loose at first if that is what it takes to ship a policy.
- Prefer the response header. A `<meta>` tag is allowed when the host cannot set headers, with limits.
  - It governs only what comes after it, so it must sit at the top of `<head>`, before any script or style.
  - `frame-ancestors`, `report-uri` and `sandbox` are ignored in a meta policy.
  - Report-only mode cannot be set by meta.
  - A meta tag simulates only some headers. Its presence says nothing about the other security headers.
- `unsafe-inline` and `unsafe-eval` in `script-src` undo most of the value. Adding either to make a feature work is a finding unless it is documented and reviewed with a plan to remove it.
- Allow needed inline scripts with a per-response nonce or a hash, not with `unsafe-inline`. A nonce must be random per response, never a constant in config.
- Make code work under a strict policy. Move inline scripts into files on the same origin, and replace inline handlers with `addEventListener`.
- Roll a new or tighter policy out with `Content-Security-Policy-Report-Only` first, fix the reports, then enforce.
- Broad sources like `script-src *`, `https:` or a whole CDN domain let any script on that host run.
- CSP is defense in depth. It never replaces fixing a sink.

A strict starting point for a single-page app served from one origin (adjust after testing).

```
Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; require-trusted-types-for 'script'
```

Drop the last directive until the code is ready for Trusted Types (section 2).

## 2. Trusted Types confine the DOM sinks

Low as a finding. It is hardening, not a fix.

Grep. `require-trusted-types-for`, `trusted-types`, `trustedTypes.createPolicy`.

- `require-trusted-types-for 'script'` makes HTML sinks such as `innerHTML` and script URL sinks such as `script.src` refuse plain strings. Only values made by a policy pass.
- Add the `trusted-types` directive with the exact policy names allowed, so new policies cannot appear unreviewed.
- Keep policies few, small and reviewed. A `createHTML` that sanitizes with DOMPurify (which can return a `TrustedHTML` with its `RETURN_TRUSTED_TYPE` option), a `createScriptURL` that checks an allowlist.
- A policy that returns its input unchanged is a finding. So are many ad hoc policies spread through the code.
- Roll out in report-only mode, fix violations, then enforce.
- It does not stop every XSS class, and it does not stop every unsafe navigation. Keep the URL checks of [security-frontend.md](security-frontend.md).
- Browser support has been widening. Check the current support table before making it the only layer (not verified here).

```js
const policy = trustedTypes.createPolicy('app-html', {
  createHTML: (input) => DOMPurify.sanitize(input),
});
el.innerHTML = policy.createHTML(userHtml);
```

## 3. Third-party script is minimized and governed

High when unreviewed vendors run on pages with user data, low for a single pinned, integrity-checked library.

Grep. `<script src="https://`, tag manager snippets (Google Tag Manager, Segment, Hotjar, FullStory and similar), `createElement('script')`, `.src =`, `appendChild(script)`, `loadScript`, `injectScript`, `cdnUrl`.

- Every vendor script has the same power as your own code. Know what runs, from where, and why.
- Remove tags nobody needs. Self-host or mirror the rest where you can.
- Pin versions. A URL with `latest` in it can change under you.
- Tag managers let people outside engineering add script with no review. Ask who can publish to it and what change control exists.
- Pass vendors only the data they need through an explicit data layer, rather than letting them scrape the DOM.
- Put untrusted widgets in a sandboxed iframe where the product allows.
- Never let a user-supplied URL decide which script loads. A "plugin marketplace" that loads arbitrary remote scripts is code execution by design and needs isolation.

## 4. CDN files carry SRI

Low.

Grep. `<script src="https://` and `<link rel="stylesheet" href="https://` without `integrity=`.

```html
<script src="https://cdn.example.com/lib@4.1.0/lib.min.js"
        integrity="sha384-BASE64HASH"
        crossorigin="anonymous"></script>
```

- `crossorigin="anonymous"` is needed for a cross-origin file, or the browser cannot check it and refuses it.
- Use sha256, sha384 or sha512. Pin the version, and update the hash whenever the file changes.
- Compute the hash from the exact file. Both commands below gave the same value in a test run.

```bash
echo "sha384-$(openssl dgst -sha384 -binary lib.min.js | openssl base64 -A)"
node -e "console.log('sha384-'+require('crypto').createHash('sha384').update(require('fs').readFileSync('lib.min.js')).digest('base64'))"
```

- Many CDNs publish the tag with the hash. Copy it from the official page. If you cannot get the right hash, do not guess, since a wrong hash blocks the file and breaks the app. Leave it out and say so in the report.
- Prefer bundling through the package manager with a lockfile over runtime CDN loads for code that matters.

## 5. The app cannot be framed by others

Medium, unless embedding is a product requirement.

- Send `Content-Security-Policy: frame-ancestors 'none'` (or `'self'`, or a list of partner origins). Older browsers read `X-Frame-Options: DENY` or `SAMEORIGIN`. Sending both is fine. The old `ALLOW-FROM` value is obsolete.
- `frame-ancestors` is ignored in a meta tag, so a static host that cannot set headers cannot get this protection from the page itself. Report it as an edge config task.
- Pages that must be embedded allow only the named partner origins.

## 6. The rest of the header set exists somewhere

Medium when none are set anywhere.

- Expect `X-Content-Type-Options: nosniff`, a `Referrer-Policy` such as `strict-origin-when-cross-origin`, and a `Permissions-Policy` that turns off features the app does not use. The target list and code are in [security-hardening-patterns.md](security-hardening-patterns.md).
- Do not flag missing TLS or HSTS in local development. Set `Secure` cookies only where the app really runs over HTTPS. The HSTS decision is in [security-hardening-patterns.md](security-hardening-patterns.md).

## 7. Service workers do not cache what they should not

Medium.

Grep. `navigator.serviceWorker.register`, `workbox`, `precacheAndRoute`, `self.addEventListener('fetch'`, `respondWith`, `caches.open`, `cache.put`.

- A service worker sits between the page and the network for its whole scope. It needs a secure context, so HTTPS everywhere except `localhost`.
- Cache static assets (scripts, styles, images). Cache authenticated API responses only when the offline design calls for it and someone has threat-modeled it.
- User-specific data in a cache must be keyed per user and cleared at logout. A shared cache can show one account's data to the next person on the device.
- Version caches, delete old ones on `activate`, and give users a clear update path, so a bad worker can be replaced.
- Keep the registration scope as narrow as the feature needs.

## 8. Production gets a production build

High when a dev server or debug tooling is the public entry point.

- Ship the minified production build, with dev overlays and debug flags off.
- A dev server (`vite`, `npm run dev`, `webpack serve`) or a preview server is not a production web server. Look at Docker `CMD` and `ENTRYPOINT`, Procfiles, systemd units and deploy scripts.
- Source maps go nowhere public, or only to the error reporting service.
- Lockfile, `npm ci` in CI, audits and install scripts are covered in [security-supply-chain.md](security-supply-chain.md). For the frontend, include the build tool, router, sanitizer and auth libraries in what you watch.

## Related

- [security-frontend.md](security-frontend.md) shares "xss sink". The code-level rules these policies back up.
- [security-hardening-patterns.md](security-hardening-patterns.md) shares "csp". Header code and the HSTS decision.
- [security-supply-chain.md](security-supply-chain.md) shares "third-party". Dependencies, lockfiles and install scripts.
- [security-react.md](security-react.md) shares "csp". React builds and what they need from the policy.
- [security-vue.md](security-vue.md) shares "csp". Vue builds, the runtime compiler and the policy.
- [security-checklist.md](security-checklist.md) shares "security headers". The sign-off list for browser protections.
- [security-review.md](security-review.md) shares "security audit". Where these checks fit in the full review.
