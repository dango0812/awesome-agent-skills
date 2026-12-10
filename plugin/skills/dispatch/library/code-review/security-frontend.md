# Frontend security review

How to find and fix the security bugs of browser code, plain HTML, DOM and JavaScript or TypeScript with no framework assumed, sink by sink with what to grep for and the safe version.

Keywords: frontend security, browser security, dom xss, xss sink, innerHTML, document.write, eval, open redirect, javascript url, postMessage, dom clobbering, prototype pollution, localStorage token, csrf from the browser, client-side authorization, tabnabbing, iframe sandbox, 프론트엔드 보안, 브라우저 보안, 돔 xss, 오픈 리다이렉트, 토큰 저장, 프로토타입 오염, 돔 클로버링

## When to open this

- Any diff or repo that ships code to a browser. The framework files add to this one and do not repeat it. Open [security-react.md](security-react.md) for React and [security-vue.md](security-vue.md) for Vue.
- Policies the browser enforces (CSP, Trusted Types, third-party scripts, SRI, framing, service workers, build and deploy hygiene) live in [security-frontend-policies.md](security-frontend-policies.md).
- The general method (map the surface, trace sources to sinks, rate, report, fix) is in [security-review.md](security-review.md). This file is the browser layer of it.

## The browser trust model

- Everything shipped to the browser is readable and changeable by the user and by an attacker. View source, devtools and a proxy show every string in the bundle. A secret in frontend code is a published secret.
- Every check in the browser is a convenience. Hiding a button, a route guard, a disabled field or client-side validation stops nobody who calls the API directly. The server must enforce every rule again.
- Third-party script runs with your origin's full rights. It can read the DOM, storage and anything the user types.

## Untrusted sources

Treat each of these as attacker controlled until the code proves otherwise.

- The URL. `location.href`, `location.search`, `location.hash`, `document.URL`, `document.baseURI`, `URLSearchParams`, route params and fragments.
- `document.referrer` and `window.name`. Another site sets both before the user arrives.
- Web storage and IndexedDB. A past XSS, a browser extension or someone at the machine can write to them, even when only your code ever did.
- `postMessage` data, and its origin until checked.
- Network responses, including your own API. Stored content such as comments, profiles, file names, CMS pages and model output was typed by somebody.
- DOM content that came from users, including markup a server rendered earlier.
- Values written by third-party scripts or tag managers.

## Sinks

A sink is any place a string becomes HTML, script, a URL that runs, or a request with the user's credentials.

| Sink class | Examples |
|---|---|
| HTML parsing | `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `document.writeln`, `DOMParser` output that gets inserted, `Range.createContextualFragment`, `iframe.srcdoc`, any library method that accepts an HTML string |
| Code execution | `eval`, `new Function`, `setTimeout` and `setInterval` with a string, a script element whose `src` or text comes from data, a response executed as script |
| Event handler strings | `setAttribute('onclick', s)` and every other `on*` attribute set from a string |
| Navigation | `location = x`, `location.href`, `location.assign`, `location.replace`, `window.open`, link `href`, `form.action`, `formaction` |
| Resource URLs | `script.src`, `iframe.src`, `img.src`, `link.href`, `object.data`, `embed.src` |
| Credentialed requests | `fetch` or XHR with cookies or an `Authorization` header to a URL that came from data |

## Review order for a whole frontend

1. Entry HTML (`index.html`, server templates). Which scripts and styles load, from where, and how the CSP arrives.
2. Secrets in the bundle and build config. See rule 15.
3. HTML sinks and where their strings come from.
4. Code execution sinks and dynamic script loading.
5. Navigation, redirect parameters and URL attributes.
6. `postMessage` handlers and iframe embedding.
7. Storage of tokens and session data.
8. The network layer. Credentials, CSRF, request targets.
9. Third-party scripts, SRI, CSP and headers. See [security-frontend-policies.md](security-frontend-policies.md).
10. DOM clobbering and named-property lookups.

For each hit, confirm three things before you write a finding. Where the data comes from, what kind of sink it reaches, and which controls already stand between them (sanitizer, allowlist, CSP, Trusted Types, schema check). A sink fed only by constants is not a finding, though moving it to a safe API is still a good nit for new code.

## Rules

Severities below follow the source rule when the attacker path is proven. Lower them by one step when you cannot show that an attacker controls the input, and map them to review severities with [security-review.md](security-review.md).

### 1. No untrusted string into an HTML sink

Critical when attacker input provably reaches it, otherwise medium.

Grep. `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `DOMParser`, `createContextualFragment`, `srcdoc`, and string concatenation that builds tags such as `'<div>' +` or template literals holding `<`. Also every library helper that takes markup, such as a DOM library's `html()`, `append()`, `prepend()`, `before()`, `after()`, `replaceWith()` and `wrap()` when given a string, a helper that builds elements from a string, or one that fetches HTML and injects it.

```js
el.innerHTML = name;                 // bad
el.textContent = name;               // good, plain text

const a = document.createElement('a'); // good, build the node
a.textContent = label;
a.href = safeHref(url);              // see rule 5
list.append(a);
```

- `innerHTML` does not run a `<script>` it parses, but `<img src=x onerror=...>` runs at once. "There are no script tags" is not a defense. Checked in a DOM emulation.
- `createContextualFragment` output keeps its scripts runnable once inserted in browsers (not verified here, the DOM emulation used did not run them).
- A helper that parses HTML with an option to keep scripts must have that option off for any input you do not own.
- A helper that loads a URL and injects the HTML response runs the scripts in it. Replace it with `fetch` for JSON and build the DOM, or sanitize the HTML first.
- `document.write` and `document.writeln` have no safe use in new code. Replace them with DOM building.

### 2. Rich HTML only through a real sanitizer

High when users supply the HTML and the sanitizer is weak or missing, otherwise medium.

- Use an allowlist sanitizer such as DOMPurify. Never a regex that strips `<script>`, never escaping `<` and then trusting the rest.
- Keep one module that does sanitize then insert, so review covers one place.
- Sanitize as the last step before insertion. Concatenating, re-parsing or editing the string after sanitizing can undo it.
- Review the config. Allowing `style`, `iframe`, `form`, `on*` or `ADD_ATTR` lists widens the hole.
- Markdown is HTML. Check whether the renderer passes raw HTML through (options such as `html: true`, `sanitize: false`, `allowDangerousHtml`) and sanitize its output.
- User SVG and MathML are active content. Sanitize them or serve them as images from another origin.
- The browser HTML Sanitizer API (`Element.setHTML`) exists but availability is still limited. Check current support before relying on it (not verified here).
- Add regression tests with known payloads. Do not write payloads into logs or telemetry.

```js
import DOMPurify from 'dompurify';
box.innerHTML = DOMPurify.sanitize(userHtml);
```

Checked with DOMPurify 3.5 in a DOM emulation. `<img onerror>` lost its handler, `href="javascript:..."` was dropped, and by default it also removes `id` and `name` values that would clobber globals such as `location` or `cookie`.

### 3. No string turned into code

Critical when attacker input reaches it, otherwise medium.

Grep. `eval(`, `new Function`, `setTimeout("`, `setTimeout('`, `setInterval("`, `globalEval`, `createElement('script')` with a variable `src` or `text`, `jsonp`, `callback=`, requests whose response type is script.

- Parse JSON with `JSON.parse`, never `eval`.
- Replace dynamic code with data plus an allowlisted map from names to functions.
- Script fetched and run at runtime (a "load script from URL" helper, a plugin or theme loader, a script-typed request) is code execution. Bundle it at build time. If it must load at runtime, use fixed, versioned URLs with SRI.
- `JSONP` executes the response as script. Use JSON over CORS. A library that switches to `JSONP` when it sees `callback=?` in a URL needs that turned off for any URL not fully trusted.
- Adding `unsafe-eval` to the CSP to make a library work is a finding, not a fix.

### 4. Event handlers are functions, never strings

High.

Grep. `setAttribute("on`, `setAttribute('on`, `.onclick =`, `.onload =`, `.onerror =`, inline `onclick="` in HTML built from strings.

- `el.setAttribute('onclick', s)` compiles `s` as code. Use `el.addEventListener('click', handler)`.
- Assigning a string to the property (`el.onclick = 'x'`) is ignored by browsers, because the property only accepts a function. That is a bug, not XSS, but fix it the same way.
- For dynamic dispatch, look the handler up in a fixed map. Never build code from the name.
- Do not write user strings into `style` either. Toggle known classes instead. Attacker CSS can overlay the page for clickjacking or leak data through `url()` requests.

### 5. Validate every URL before it navigates or loads

Low by default, high when an attacker fully controls the value. This class gives many false positives. A path built from your own route table with one user id inside is informational at most. Spend the extra minute to show full control before you rate it high.

Grep. `location =`, `location.href`, `location.assign`, `location.replace`, `window.open`, `.href =`, `.src =`, `.action =`, `setAttribute('href'`, `setAttribute('src'`, `javascript:`, `data:text/html`, and parameter names `next`, `returnTo`, `return_to`, `redirect`, `url`, `continue`, `callback`.

```js
// Same-origin redirect. Anything else falls back.
export function safeRedirect(value, fallback = '/') {
  if (typeof value !== 'string' || value === '') return fallback;
  let url;
  try { url = new URL(value, location.origin); } catch { return fallback; }
  if (url.origin !== location.origin) return fallback;
  return url.pathname + url.search + url.hash;
}

// Link or resource URL. Scheme allowlist, plus a host allowlist when needed.
const SCHEMES = new Set(['https:', 'http:', 'mailto:']);
export function safeHref(value) {
  try {
    const url = new URL(value, location.origin);
    return SCHEMES.has(url.protocol) ? url.href : 'about:blank';
  } catch { return 'about:blank'; }
}
```

Run on Node 24, whose `URL` follows the same standard as browsers. `safeRedirect` refused `//evil.com`, `/\evil.com`, `\\evil.com`, a tab inside `//`, `https://app.example.com.evil.com`, `https://app.example.com@evil.com`, `javascript:`, `JavaScript:` with a leading space, `java` and `script:` split by a tab, and `data:` URLs. `safeHref` turned every script scheme into `about:blank`.

- Sources disagree on the check. One suggests a regex like `^\/[^\s]*$` for relative paths. We chose parsing with `new URL` and comparing the origin, because that regex accepted both `//evil.com` and `/\evil.com`, which browsers treat as another host. Checks with `startsWith('/')`, `includes('example.com')` or `endsWith` fail the same way.
- Allow only `https:` (plus `http:` in dev-only paths) for external targets, and only `mailto:` or `tel:` when the feature needs them.
- A feature that must redirect anywhere (some SSO or payment flows) still checks the scheme, and its allowlist of hosts is written down.
- Never put a user value in `script.src`. That is code execution, not navigation.
- A user-chosen `img.src` cannot run script, but it can track readers. Proxy or allowlist where privacy matters.
- On failure, go to a safe default such as the home page. Do not show the rejected URL as a link.

### 6. Selectors built from data are escaped

Medium, high when the wrong element is a security prompt or another user's data.

Grep. `querySelector('#' +`, `querySelectorAll(` with template literals, attribute selectors built with quotes around a variable.

- Use `CSS.escape(id)` when you must put a value in a selector, or better, `getElementById(id)`, which takes the id as plain data.
- Some libraries treat a string as either a selector or HTML depending on its first characters. A string that starts with `<` (after spaces) becomes markup. Never pass user data to such a function.
- A raw value with quotes and brackets threw a syntax error in the test run. With a crafted value it can select different elements instead.

### 7. Deep merges reject prototype keys

Medium.

Grep. Deep merge or extend helpers (`merge(`, `deepMerge`, `extend(true`, `defaultsDeep`) fed with JSON from the URL, storage, `postMessage` or the network.

```js
const BLOCKED = new Set(['__proto__', 'prototype', 'constructor']);
function safeMerge(target, source) {
  for (const key of Object.keys(source)) {
    if (BLOCKED.has(key)) continue;
    const value = source[key];
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      if (!Object.hasOwn(target, key) || typeof target[key] !== 'object') target[key] = {};
      safeMerge(target[key], value);
    } else target[key] = value;
  }
  return target;
}
```

Run on Node 24. A naive recursive merge of `JSON.parse('{"__proto__":{"x":1}}')` set `x` on every object. `safeMerge` did not. Prefer a shallow merge of an allowlisted set of keys, or `Map` and `Object.create(null)` for dictionaries of user keys. Keep merge libraries patched, since many shipped this bug.

### 8. No security decision reads a clobberable global

Medium to high, critical when it leads to script loading or `javascript:` navigation.

Grep. `window.x || default` and `document.x || default` patterns, config read from `window.*` or `document.*`, `location.assign(` or `createElement('script')` fed by such a value.

```js
const target = window.redirectTo || '/';  // bad
location.assign(target);
```

Injected markup like `<a id="redirectTo" href="javascript:...">` makes `window.redirectTo` that element, and its string value is the `href`. Checked in a DOM emulation, where `String(window.redirectTo)` returned the attacker's `javascript:` URL.

- Keep config in module-scoped constants and pass it explicitly. Declare variables. Look elements up with `getElementById`.
- When user markup is allowed, the sanitizer must strip or prefix `id` and `name`. DOMPurify does by default.
- Freezing objects and a CSP help, but they do not replace the coding pattern.

### 9. `postMessage` checks origin and shape

Medium, high when a message can trigger a sensitive action.

Grep. `postMessage(`, `addEventListener('message'`, `addEventListener("message"`, `onmessage =`.

```js
const ALLOWED = new Set(['https://accounts.example.com']);
window.addEventListener('message', (event) => {
  if (!ALLOWED.has(event.origin)) return;               // exact match only
  if (event.source !== popup) return;                   // when you know the sender
  const msg = event.data;
  if (typeof msg !== 'object' || msg === null || msg.type !== 'login-done') return;
  showName(String(msg.name));                           // data, never code or HTML
});
popup.postMessage({ type: 'ping' }, 'https://accounts.example.com');
```

- Sending with `'*'` lets any page that ends up in that window read the data, for example after a redirect. Use the exact origin. `window.location.origin` is a safe default when both sides are the same app.
- Receiving needs an exact origin check. `includes('trusted.com')`, `endsWith` and regexes without anchors let `trusted.com.evil.net` in.
- Validate the message with a strict schema (zod or equivalent) and drop unknown fields. Never `eval` it or put it in an HTML sink.

### 10. Web storage holds no secrets

Low on its own, high when it holds long-lived credentials and the app has any XSS.

Grep. `localStorage.`, `sessionStorage.`, `indexedDB`, and keys named `token`, `jwt`, `session`, `auth`, `refresh`. Also "remember me" code and state persistence plugins.

- One XSS reads all of web storage. Session ids and refresh tokens belong in `HttpOnly` cookies set by the server, which script cannot read. Script cannot set `HttpOnly`, so a cookie written from JavaScript does not count.
- If the app must hold a bearer token, keep it in memory, short lived, scoped and rotated, and pair it with a strict CSP.
- Values read back from storage are untrusted input. Validate them before use.
- Storage is shared across one origin. Two unrelated apps on the same origin can read each other's storage.

### 11. Cookie-authenticated writes carry CSRF protection

High. It applies only when cookies authenticate the request. An `Authorization` header that script sets is not sent cross-site, so CSRF does not apply to it.

Grep. `credentials: 'include'`, `withCredentials: true`, `method: 'POST'` (and `PUT`, `PATCH`, `DELETE`), `csrf`, `xsrf`, `X-CSRF-Token`, `X-XSRF-TOKEN`.

- Every state-changing request sends a server-issued token, often in a header set once in the API wrapper. The server verifies it. See [security-checklist.md](security-checklist.md) for the server side.
- `SameSite=Lax` or `Strict` cookies and an `Origin` check are defense in depth, not the only defense.
- A header like `X-Requested-With` alone is not protection.
- GET never changes state.
- `mode: 'no-cors'` or widening CORS on the server to silence an error is a finding.

### 12. Authorization lives on the server

High when the frontend check is the only check.

Grep. `isAdmin`, `role ===`, `can(`, `hasPermission`, route guards, hidden admin links.

In a frontend-only review you usually cannot see the API. Report the client check as "UX only, confirm the server enforces it" rather than as a proven hole.

### 13. Credentials go only to known hosts

Medium to high.

Grep. `fetch(` or an HTTP client call whose URL or `baseURL` comes from query params, storage, `postMessage` or a response. `credentials: 'include'` and `Authorization` headers added by an interceptor for every URL.

- Fix the base URL in one network module, or check the target against an allowlist.
- Strip cookies and `Authorization` for any host not on the list. An interceptor that adds a bearer token to every request leaks it to whatever URL a user can inject.
- A "preview this link" feature in the browser must not send the user's credentials.

### 14. No secrets in URLs or console logs

Medium.

- Tokens in a query string or fragment leak through history, logs, analytics and the `Referer` header. A short OAuth handoff that clears the URL at once is the only accepted case.
- Remove `console.log` of sessions, tokens or personal data, or gate it to development builds.

### 15. No secrets in the bundle

Critical when a real credential ships.

Grep. `process.env.`, `import.meta.env.`, `REACT_APP_`, `VITE_`, `NEXT_PUBLIC_`, `apiKey`, `secret`, `client_secret`, `private`, `password`, `BEGIN`, `sk-`, `AKIA`, committed `.env*` files, `public/config.json` and other runtime config served to everyone.

- Every value a bundler injects for client code ends up in the shipped JavaScript. Prefixes like `VITE_` and `REACT_APP_` mark values as public, they do not hide them.
- A publishable key (analytics, maps, a payment provider's public key) is fine when it is scoped as public. Say so instead of flagging it.
- Move real secrets to a backend or edge function. When the browser must call a third party, have the backend mint a short-lived, narrowly scoped token.
- Source maps reveal code structure and internal URLs. Either do not publish them, or upload them only to the error reporting service.

### 16. Uploads and previews do not become active content

Medium, high when stored XSS follows.

Grep. `type="file"`, `FileReader`, `URL.createObjectURL`, `<iframe`, `<object`, `<embed`, `srcdoc`.

- Never render uploaded HTML or SVG inline unless it is sanitized and the feature needs it. Offer a download, or show it from a separate origin.
- Client-side type checks help users. The server owns the real check (allowlisted types, size limits, new names, storage outside the web root). See [security-hardening-patterns.md](security-hardening-patterns.md).

### 17. New windows and frames are isolated

Low to medium.

- Modern browsers treat `target="_blank"` on links as `rel="noopener"`, so the opened page cannot steer `window.opener`. Adding `rel="noopener noreferrer"` costs nothing and covers old browsers. For `window.open`, pass `'noopener'` in the features string when the opener is not needed (the call then returns `null`).
- Untrusted content in an iframe gets the `sandbox` attribute with only the permissions it needs. Never combine `allow-scripts` and `allow-same-origin` for content from your own origin, since the frame can then remove its own sandbox.

## Do not flag

- A sink fed only by constants or by values the app built from its own allowlist.
- Navigation to a path built from your route table with an id in it. Informational at most.
- Missing CSRF tokens when auth uses an `Authorization` header and no cookies.
- Missing TLS or HSTS in local development.
- A public, scoped key marked public by its provider.
- A header you cannot see in the repo. Write "not visible here, verify at the edge" and check the live response when you can (`curl -sI https://host/`).

## Related

- [security-frontend-policies.md](security-frontend-policies.md) shares "csp". CSP, Trusted Types, SRI, framing and service workers for the same app.
- [security-react.md](security-react.md) shares "dangerouslysetinnerhtml". The React layer on top of these rules.
- [security-vue.md](security-vue.md) shares "v-html". The Vue layer on top of these rules.
- [security-review.md](security-review.md) shares "source to sink". The method, rating and report this file feeds.
- [security-checklist.md](security-checklist.md) shares "xss". The class list, including the server side of CSRF.
- [security-hardening-patterns.md](security-hardening-patterns.md) shares "dompurify". Server code for headers, uploads and sanitizing.
- [security-express.md](security-express.md) shares "cookie". The server half of a Node web app.
- [ui-diff-review.md](ui-diff-review.md) shares "frontend". The non-security review of the same UI diff.
