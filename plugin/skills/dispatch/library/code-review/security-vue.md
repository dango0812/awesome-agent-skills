# Vue security review

What is specific to Vue 3 code in a security review, `v-html` and the other escape hatches, template injection, URL and attribute bindings Vue does not check, and the Vite build and deploy traps.

Keywords: vue security, vue xss, v-html, vue template injection, runtime compiler, in-dom template, vue href javascript, :style binding, :onclick binding, vue router guard, beforeEach, route.query.next, VITE_, envPrefix, vite preview, __VUE_PROD_DEVTOOLS__, vue ssr state, devalue, 뷰 보안, 뷰 xss, 템플릿 인젝션, 라우터 가드, 오픈 리다이렉트

## When to open this

- Any Vue code, single-file components, render functions or JSX. Read [security-frontend.md](security-frontend.md) first. Its rules on DOM sinks, URL checks, `postMessage`, storage, CSRF, client-side authorization and outbound requests apply unchanged and are not repeated here. Policies (CSP, Trusted Types, SRI, headers, service workers, production builds) are in [security-frontend-policies.md](security-frontend-policies.md).
- Facts below were checked against Vue 3.5 on Node 24, with server rendering and with a client mount in a DOM emulation, unless marked otherwise.
- Vue 2 reached end of life on 31 December 2023. A Vue 2 app gets no public security fixes. Report it as a should fix with an upgrade or paid support plan.

## What Vue does for you, and what it does not

| Input | What Vue 3.5 rendered |
|---|---|
| `{{ v }}` with `<img onerror>` | Escaped text. Safe. |
| `:title="v"` with `"><script>` | Escaped inside the attribute. Safe. |
| `v-html="v"` | Raw HTML. A sink. |
| `h('div', { innerHTML: v })` | Raw HTML. A sink. |
| `:href="v"` with `javascript:alert(1)` | Rendered as is, on the server and in the client. A sink. |
| `:onclick="v"` with a string | Rendered as an `onclick` attribute. The browser runs it on click. A sink. |
| `:style="v"` with a string | Applied whole. A user can overlay the page. |
| `<script>` or `<style>` inside a template | Dropped by the compiler with an error. |

Vue escapes text and attribute values, and nothing more. It does not check URLs, and its docs say so.

## Rules

Severities follow the source rules when attacker control is proven. Lower them a step otherwise.

### 1. `v-html` and `innerHTML` get only sanitized or trusted HTML

High.

Grep. `v-html`, `innerHTML` in render functions and JSX (`h('div', { innerHTML`, `<div innerHTML={`), `insertAdjacentHTML`, `DOMParser`, `document.write`.

```vue
<div v-html="comment.body"></div>                          <!-- bad -->
<div>{{ comment.body }}</div>                              <!-- good, text -->
<div v-html="sanitize(comment.body)"></div>                <!-- rich text, sanitize() wraps DOMPurify -->
```

- Vue's own docs warn that user HTML is never fully safe unless it is sandboxed in an iframe or only ever shown to the person who wrote it.
- Keep `sanitize` in one reviewed module. For markdown, sanitize the rendered HTML, not the markdown source.

### 2. Templates are code. Never compile one from user data

Critical.

Grep. `template:` with a value that is not a static string, `compile(`, `@vue/compiler-dom`, `@vue/compiler-sfc` used at runtime, imports of `vue/dist/vue.esm-bundler.js` or other full builds, `runtimeCompiler: true` in `vue.config.js`, and features named "custom template", "theme HTML" or "template editor".

- A user who can write a Vue template can run JavaScript. In the test run, the expression `$options.constructor.constructor("return typeof process")()` inside a server-rendered template returned `object`, which is code running on the server. The same works in the browser.
- The default `vue` entry for bundlers is the runtime-only build (`vue.runtime.esm-bundler.js`), which cannot compile templates at runtime. A switch to the full build is a review point. Ask why.
- For user customization, offer a restricted format (a markdown subset through a sanitizer, a fixed set of placeholders) or isolate it in a sandboxed iframe.

### 3. Vue mounts on a clean root

Medium.

Grep. `mount('#app')` and `createApp(...).mount(` where the server template puts user content inside that element. Pages that "sprinkle" Vue over server-rendered HTML.

- When Vue mounts on an element with no template of its own, it uses the element's existing HTML as the template. User content that was safe as HTML (`{{ ... }}` is plain text to the server's escaper) becomes Vue template code. That is rule 2 again.
- Mount on an empty element and render everything from components. Keep server-rendered user content outside the mount root, or pass it as data.

### 4. URL bindings are checked

High when an attacker fully controls the value.

Grep. `:href=`, `v-bind:href=`, `:src=`, `:action=`, `:formaction=`, `<iframe :src=`, `window.location`, `window.open`, `router.push(`, `router.replace(`, `route.query.next`, `route.query.redirect`, `return_to`, `continue`, `callback`.

```js
// after login
router.push(route.query.next);                      // bad, open redirect and javascript:
router.push(safeRedirect(String(route.query.next ?? ''))); // good
```

- Use `safeHref` and `safeRedirect` from [security-frontend.md](security-frontend.md) rule 5. Prefer named routes you control over paths from the URL.
- Sanitize and validate user URLs on the backend before storing them, too. Vue docs recommend it, and the stored value then is safe for every client.
- Even a well-formed `https:` URL can point to a phishing site. Validating the scheme does not make a destination trustworthy.

### 5. Event attributes are never bound from data

Critical.

Grep. `:onclick`, `:onload`, `:onerror`, `:onmouseover`, `v-bind="obj"` where the object comes from data, `setAttribute('on`.

- Vue treats `onClick` (capital letter after `on`) as a listener, but a lowercase `:onclick` binding becomes a plain attribute. In the test run a string bound that way appeared as `onclick="alert(1)"` both after server rendering and after a client mount.
- `v-bind="userObject"` spreads every key as an attribute. Pick keys by name.
- Use `@click="handler"` with handlers you wrote. User scripting needs a sandboxed iframe.

### 6. Styles from data are limited

Low.

Grep. `:style="` bound to a string or object from user data, "custom CSS", "theme editor", "profile CSS" features.

- A string bound to `:style` is applied whole. Use the object syntax with an allowlist of properties and values, or map user choices to classes.
- Do not try to get around Vue dropping `<style>` tags in templates. Rich user styling belongs in a sandboxed iframe.

### 7. Router guards are UX, not authorization

High when the guard is the only check.

Grep. `router.beforeEach`, `beforeEnter`, `meta.requiresAuth`, `meta.requiresAdmin`, `v-if="user.isAdmin"`.

A guard stops a curious click, not a direct API call. Confirm every protected endpoint checks the role on the server. In a frontend-only review, report "client check only, verify the backend".

### 8. Env values are public, and Vite exposes only what it is told

High, critical for a real credential.

Grep. `VITE_`, `import.meta.env`, `envPrefix` in `vite.config.*`, `define:` blocks that pass `process.env`, `window.__CONFIG__` filled at build time, committed `.env`, `.env.production` and `.env.*.local`.

- Vite puts every `VITE_`-prefixed variable into the client bundle. `.env.*.local` files belong in `.gitignore`.
- Widening `envPrefix` (or emptying it, which recent Vite versions refuse, not verified here) or defining `process.env` wholesale ships server secrets to the browser.
- Real secrets go to a backend or edge function. The browser gets short-lived scoped tokens.

### 9. Dev servers and dev builds stay out of production

High when a dev or preview server is the public entry point, medium for dev builds.

Grep. `vite`, `npm run dev`, `pnpm dev`, `yarn dev`, `vite preview`, `vue-cli-service serve` in Docker `CMD` and `ENTRYPOINT`, Procfiles, systemd units and deploy scripts. `server.host` set to `true` or `0.0.0.0` in shared environments. Script tags loading `vue.global.js` instead of `vue.global.prod.js`. `__VUE_PROD_DEVTOOLS__: true` and `__VUE_PROD_HYDRATION_MISMATCH_DETAILS__: true`.

- Build with `vite build` and serve `dist/` from a real static server or CDN, or from your SSR server. Vite documents `vite preview` as a local check, not a production server.
- `server.host` makes the dev server listen on every network interface. Fine on a laptop at home, not on a shared network or a cloud box.
- CDN and self-hosted builds without a bundler must use the `.prod.js` files.
- Leave the production devtools and hydration detail flags off. Using the dev server locally is not a finding.

### 10. Server-rendered state is serialized safely

Medium, high when user data is in it.

Grep. `__INITIAL_STATE__`, `window.__*STATE__`, `__pinia`, template concatenation in the SSR server, `JSON.stringify(` inside a `<script>` string.

- Anything written into the HTML document is an XSS sink. Use `devalue` (`devalue.uneval` escaped `</script>` in the test run), `serialize-javascript`, or the escaping helper in [security-react.md](security-react.md) rule 8, which works the same for Vue.
- On the server, rule 2 is even stricter, since an unsafe template runs code in the server process.
- Nuxt has its own conventions for this. Check its docs rather than these notes (not covered here).

### 11. Client-only concerns already covered

| Vue pattern | Rule in [security-frontend.md](security-frontend.md) |
|---|---|
| Tokens in `localStorage`, `pinia-plugin-persistedstate` storing auth | 10, web storage |
| `credentials: 'include'` or `withCredentials: true` on writes, missing `X-XSRF-TOKEN` | 11, CSRF |
| `fetch` or axios `baseURL` from data | 13, credentials to known hosts |
| `/?token=` or `#access_token=` kept in the URL, `console.log(session)` | 14, secrets in URLs and logs |
| `target="_blank"` links | 17, new windows |
| `createElement('script')` with a data-driven `src` | 3, no string turned into code |

Keep Vue, Vue Router, Pinia, the compiler packages and the sanitizer patched. Vue's own security page asks users to stay on the latest versions. Process is in [security-supply-chain.md](security-supply-chain.md).

## Grep pack

```bash
rg -n "v-html|innerHTML|insertAdjacentHTML|DOMParser|document\.write" src
rg -n "template:|compile\(|compiler-dom|compiler-sfc|vue\.esm-bundler|runtimeCompiler" src vite.config.* vue.config.*
rg -n ":href=|:src=|:action=|router\.(push|replace)\(|window\.open|location\.(href|assign|replace)" src
rg -n ":on[a-z]+=|v-bind=\"" src
rg -n ":style=" src
rg -n "VITE_|import\.meta\.env|envPrefix|__VUE_PROD_" src vite.config.* .env*
rg -n "vite preview|npm run dev|vue-cli-service serve" Dockerfile* Procfile* package.json
```

## Related

- [security-frontend.md](security-frontend.md) shares "xss sink". The browser rules Vue builds on.
- [security-frontend-policies.md](security-frontend-policies.md) shares "csp". CSP, Trusted Types, SRI and production builds.
- [security-react.md](security-react.md) shares "framework escape hatch". The same review for React, and the safe state serializer.
- [security-review.md](security-review.md) shares "security review". The method and report format.
- [security-supply-chain.md](security-supply-chain.md) shares "dependency audit". Keeping Vue and its tools patched.
- [ui-diff-review.md](ui-diff-review.md) shares "vue". The non-security review of the same component diff.
- [../ui-quality/accessibility-by-framework.md](../ui-quality/accessibility-by-framework.md) shares "vue". Framework-specific UI checks beyond security.
