# React security review

What is specific to React code in a security review, the escape hatches that bypass its escaping, what React 19 does with hostile URLs and props, and the build and server rendering traps around it.

Keywords: react security, react xss, dangerouslySetInnerHTML, __html, jsx escaping, javascript url react, props spreading, react-markdown, rehype-raw, react router redirect, navigate, REACT_APP_, VITE_, react server components, react ssr state, useRef innerHTML, 리액트 보안, 리액트 xss, 위험한 html, 리액트 취약점, 서버 컴포넌트 취약점

## When to open this

- Any React web code, with or without a framework on top. Read [security-frontend.md](security-frontend.md) first. Its rules on DOM sinks, URLs, `postMessage`, storage, CSRF, client-side authorization and outbound requests apply to React unchanged and are not repeated here. Policies (CSP, Trusted Types, SRI, headers, service workers) are in [security-frontend-policies.md](security-frontend-policies.md).
- For a Next.js app, also review the server side (route handlers, server actions, middleware) with the Node server guidance in [security-express.md](security-express.md) and the per-stack table in [security-review.md](security-review.md).
- Facts below were checked against React 19.3 with server rendering on Node 24 unless marked otherwise.

## What React does for you

- Text in JSX (`{value}`) is escaped. `<img src=x onerror=...>` passed as a child rendered as visible text.
- Attribute values are escaped. A `title` containing `"><script>` stayed inside the attribute.
- A string given as an event handler (`onClick="alert(1)"`) is not rendered at all. Handlers must be functions.
- React 19 blocks `javascript:` URLs in `href`, `src`, `action` and `formAction`. It replaces them with a URL that throws "React has blocked a javascript: URL as a security precaution". Case and leading spaces did not get around it. React 16.9 to 18 only printed a warning and rendered the URL, so on those versions a user value in `href` is a live XSS.
- What React does not block. `data:` URLs (a `data:text/html` link rendered as is), any `https:` host (open redirects and tracking), raw HTML through `dangerouslySetInnerHTML`, `srcDoc` content, CSS values such as `url()` in a style object, and anything you do to the DOM yourself.

So in React, look for the places that step outside JSX.

## Rules

Severities follow the source rules when attacker control is proven. Lower them a step otherwise.

### 1. `dangerouslySetInnerHTML` gets only sanitized or trusted HTML

High when attacker HTML can reach it.

Grep. `dangerouslySetInnerHTML`, `__html:`.

```jsx
<div dangerouslySetInnerHTML={{ __html: comment.body }} />          // bad

import DOMPurify from 'dompurify';
<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(comment.body) }} />  // when rich HTML is required
```

- First ask whether HTML is needed at all. Rendering structured data as components is the better fix.
- Trace the string. API, CMS, URL, storage and model output are all untrusted.
- Keep sanitizing in one reviewed helper. Regex stripping and hand-made allowlists are findings.
- Pair with a CSP and consider Trusted Types for the remaining sinks.

### 2. No props object comes from untrusted data

High when the object is attacker controlled.

Grep. `{...props}` and `{...data}` spreads where the object comes from JSON, the URL, a CMS or a "component config" stored server side. `React.createElement(` with a props argument built from data.

- Spreading a parsed object lets the attacker choose any prop. A JSON object with a `dangerouslySetInnerHTML` key rendered raw HTML in the test run. The same goes for `href`, `src`, `style` and `srcDoc`.
- Pick the allowed props by name. `const { title, id } = data; <Card title={title} id={id} />`.
- A component type chosen from data (`const Tag = data.tag`) also needs an allowlist. A `script` or `iframe` tag name is a sink.

### 3. Raw DOM work inside components is reviewed like plain DOM code

High.

Grep. `ref.current.innerHTML`, `.outerHTML`, `insertAdjacentHTML`, `document.write`, `DOMParser`, `createContextualFragment`, `useEffect` or `useLayoutEffect` bodies that touch the DOM, `findDOMNode` in old code.

React's escaping stops at the ref. Apply rule 1 of [security-frontend.md](security-frontend.md). Prefer rendering through JSX, then `textContent`, then a sanitizer.

### 4. URLs in JSX and navigation are validated

High when an attacker fully controls the value.

Grep. `href={`, `src={`, `action={`, `formAction={`, `srcDoc={`, `window.location`, `window.open`, `navigate(`, `<Navigate to=`, `redirect(`, `redirectTo`, `returnTo`, `next`.

- Run user URLs through the `safeHref` and `safeRedirect` helpers in [security-frontend.md](security-frontend.md) rule 5. That covers `data:`, which React does not block, and old React versions that do not block `javascript:`.
- `navigate(searchParams.get('next'))` after login is an open redirect unless the value is checked first. Fall back to `/`.
- `<img src={userUrl}>` cannot run script, but it tracks readers. `<iframe src={userUrl}>` and `<script src={...}>` need an allowlist, or should not exist.
- `srcDoc` takes HTML. Treat it as rule 1.

### 5. Markdown and rich text render without raw HTML

Medium.

Grep. `react-markdown`, `rehype-raw`, `rehype-sanitize`, `marked`, `markdown-it`, `html: true`, `sanitize: false`, `allowDangerousHtml`, markdown output passed to `dangerouslySetInnerHTML`.

- `react-markdown` builds React elements and skips raw HTML by default. Adding `rehype-raw` turns raw HTML on. Pair it with `rehype-sanitize`, placed after it. (Library behavior from its docs, not verified here.)
- `marked` or `markdown-it` output is an HTML string. Sanitize it before `dangerouslySetInnerHTML`.
- Uploaded or user SVG, MathML or HTML rendered inline needs the same treatment.

### 6. Styles from data are limited

Low.

Grep. `style={` with an object from user data, `className` built from user strings.

React escapes the attribute, but a user can still set `position: fixed` overlays or `background-image: url(...)` beacons. Allow a few known properties and values, or map user choices to fixed class names.

### 7. Build-time env values are public

Critical when a real secret ships.

Grep. `process.env.REACT_APP_`, `import.meta.env.VITE_`, `process.env.NEXT_PUBLIC_`, `.env` files in git, `public/config.json`, `window.__CONFIG__`.

- Create React App, Vite and Next.js inline these prefixed values into the bundle at build time. Anyone can read them in the shipped files. Their prefix marks them public.
- Real secrets move to an API, a backend for frontend or a serverless function. When the browser must call a third party, the backend mints a short-lived scoped token.
- Create React App is no longer maintained. Treat a CRA project as one that needs its build tool replaced, and audit `react-scripts` dependencies with care.

### 8. Server-rendered state is serialized safely

High when user data is inside it.

Grep. `__INITIAL_STATE__`, `__PRELOADED_STATE__`, `window.__` in server templates, `JSON.stringify(` inside a template string that holds `<script>`.

```js
// bad: a value containing </script> closes the tag and runs the rest
html += `<script>window.__STATE__ = ${JSON.stringify(state)}</script>`;

// good: escape < (and U+2028, U+2029) so the data cannot leave the script
const LS = String.fromCharCode(0x2028), PS = String.fromCharCode(0x2029);
const safeJson = (v) => JSON.stringify(v).replaceAll('<', '\\u003c')
  .replaceAll(LS, '\\u2028').replaceAll(PS, '\\u2029');
html += `<script>window.__STATE__ = ${safeJson(state)}</script>`;
```

Run on Node 24. `JSON.stringify` left `</script>` intact. The escaped form had no `<` and parsed back to the same value. `serialize-javascript` with `isJSON: true` and `devalue.uneval` also escaped it. A JSON `<script type="application/json">` block read with `JSON.parse(el.textContent)` needs the same escaping.

### 9. React Server Components packages are patched

Critical.

- The packages that implement React Server Components (`react-server-dom-webpack`, `react-server-dom-turbopack`, `react-server-dom-parcel`, usually pulled in by Next.js or another framework) had a series of advisories from December 2025 on, including unauthenticated remote code execution, denial of service and source code exposure.
- In a check on 2026-12-11, `npm audit` on version 19.2.0 listed eight advisories, two of them critical remote code execution, with the last fix in 19.2.9. Run `npm audit` (see [security-supply-chain.md](security-supply-chain.md)) and upgrade the framework that bundles these packages, rather than trusting a version number written here.
- A plain client-side React app does not include these packages. Check the lockfile before you report it.

### 10. Client-only concerns already covered

These React patterns map straight to [security-frontend.md](security-frontend.md).

| React pattern | Rule there |
|---|---|
| Tokens kept in `localStorage`, persisted in Redux or Zustand stores | 10, web storage |
| `fetch` or axios with `credentials: 'include'` or `withCredentials: true` on writes | 11, CSRF |
| `if (user.isAdmin)` around admin UI | 12, authorization on the server |
| `axios.create({ baseURL })` from data, an interceptor adding `Authorization` to every URL | 13, credentials to known hosts |
| `addEventListener('message', ...)` inside `useEffect` | 9, `postMessage` |
| `target="_blank"` links, `window.open` | 17, new windows |
| File inputs with `URL.createObjectURL` previews | 16, uploads |

Remember to remove `message` listeners in the effect cleanup. That is a leak, not a hole, but a forgotten listener keeps accepting messages after the component is gone.

## Grep pack

```bash
rg -n "dangerouslySetInnerHTML|__html:|rehype-raw|allowDangerousHtml|sanitize: false" src
rg -n "innerHTML|outerHTML|insertAdjacentHTML|document\.write|DOMParser|createContextualFragment" src
rg -n "eval\(|new Function|setTimeout\(\s*['\"]|setInterval\(\s*['\"]" src
rg -n "href=\{|src=\{|srcDoc=\{|formAction=\{|window\.open|navigate\(|location\.(href|assign|replace)" src
rg -n "REACT_APP_|VITE_|NEXT_PUBLIC_|apiKey|client_secret" src .env* public
rg -n "localStorage|sessionStorage|credentials: 'include'|withCredentials" src
rg -n "postMessage\(|addEventListener\(['\"]message" src
```

## Related

- [security-frontend.md](security-frontend.md) shares "xss sink". The browser rules React builds on.
- [security-frontend-policies.md](security-frontend-policies.md) shares "csp". CSP, Trusted Types, SRI and headers for the app shell.
- [security-vue.md](security-vue.md) shares "framework escape hatch". The same review for Vue.
- [security-review.md](security-review.md) shares "security review". The method and report format.
- [security-supply-chain.md](security-supply-chain.md) shares "npm audit". Keeping React and its server packages patched.
- [security-express.md](security-express.md) shares "ssr". The Node server that renders or proxies the app.
- [ui-diff-review.md](ui-diff-review.md) shares "react". The non-security review of the same component diff.
- [../ui-quality/react-perf-waterfalls-and-server.md](../ui-quality/react-perf-waterfalls-and-server.md) shares "react server components". Performance side of the same server rendering code.
