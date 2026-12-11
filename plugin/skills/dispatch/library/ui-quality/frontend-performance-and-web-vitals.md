# Front-end performance and web vitals for a UI

How to audit and improve the speed of a screen you build or review, with honest numbers, a stack-aware checklist, priorities by kind of site and a report that ties every fix to evidence.

Keywords: web performance audit, core web vitals, lcp, inp, cls, ttfb, fcp, lighthouse, pagespeed insights, crux, field data, lab data, performance scorecard, page speed, slow page, third-party scripts, bfcache, speculation rules, long tasks, 웹 성능, 웹 성능 점검, 코어 웹 바이탈, 페이지 속도, 로딩 속도, 느린 페이지, 성능 감사, 성능 개선

## When to open this

Open it when a screen feels slow, when a review asks for a performance pass on a web app, or when you build a page that must load fast on a phone. It covers the audit method, the stack-specific checks, the priorities by kind of site and the report. Framework detail, for Next.js above all, lives in [frontend-performance-frameworks.md](frontend-performance-frameworks.md). The detailed fixes and the numbers live in other cards, so this file points to them instead of repeating them.

| You need | Open |
| --- | --- |
| Next.js, SvelteKit, Nuxt or Astro specifics: images, fonts, scripts, bundles, caching | [frontend-performance-frameworks.md](frontend-performance-frameworks.md) |
| The fix for a measured bottleneck (images, scripts, fonts, main thread, rendering) | [../experiment-loop/frontend-performance.md](../experiment-loop/frontend-performance.md) |
| The thresholds, the Lighthouse weights and the budgets to enforce in CI | [../experiment-loop/web-vitals-and-budgets.md](../experiment-loop/web-vitals-and-budgets.md) |
| A before and after benchmark of real pages | [../experiment-loop/web-page-benchmark.md](../experiment-loop/web-page-benchmark.md) |
| How to run the profilers and bundle tools | [../experiment-loop/profiling-tools.md](../experiment-loop/profiling-tools.md) |
| React and Next.js request waterfalls and server rendering rules | [react-perf-waterfalls-and-server.md](react-perf-waterfalls-and-server.md) |
| Vitals as a search signal | [../seo/speed-and-core-web-vitals.md](../seo/speed-and-core-web-vitals.md) |

Do not run a web performance audit on a utility library, a command line tool or server code with no page. It produces noise.

## The targets in one table

These are the "good" lines, judged at the 75th percentile of real page loads, separately for mobile and desktop. The numbers match the threshold constants exported by the `web-vitals` library 6.2.3, checked in the lab.

| Metric | Good | Poor | What it is |
| --- | --- | --- | --- |
| `LCP` | 2.5 s or less | over 4.0 s | When the largest image or text block in view painted |
| `INP` | 200 ms or less | over 500 ms | Delay from a click, tap or key press to the next frame |
| `CLS` | 0.1 or less | over 0.25 | Unexpected movement of visible content |
| `FCP` | 1.8 s or less | over 3.0 s | First text or image painted |
| `TTFB` | 0.8 s or less | over 1.8 s | First byte of the page, a supporting number |

First Input Delay is gone. `INP` replaced it as a Core Web Vital in March 2024, and the `web-vitals` library no longer exports `onFID`. Any snippet that still reports `FID` is out of date.

## Two modes, chosen by what you have

### Quick mode, from the code alone

This is the default when nobody gave you measurements. Read the components, routes and diff and look for structural anti-patterns. Every finding is a potential impact, never a measurement, and the scorecard says not measured for every row.

### Deep mode, from real data

Switch to deep mode when any of these exists. State in the report which ones you used.

- A Lighthouse JSON report, for example from `npx lighthouse <url> --output json --output-path ./report.json`.
- A PageSpeed Insights API response. It holds `lighthouseResult` (a lab run) and `loadingExperience` (field data from the Chrome UX Report). Read both, and keep them apart.
- A Chrome UX Report API response. That is field data at the 75th percentile over the last 28 days, and the API needs a key.
- A DevTools performance trace. It is a large, complex file. Extract what you can, such as long tasks and the `LCP` element, and say which parts you could not read.
- A live page plus a browser you can drive. Then capture the numbers yourself with Lighthouse or a trace. If the harness has a DevTools automation server, its audit and trace tools give attribution for `LCP`, `INP` and layout shifts.

If a source is missing, skip that part of the scorecard and carry on with what you have.

### The honesty rule

Reading source code cannot tell you a page's real `LCP`, `INP` or `CLS`. So never write a number you did not get from a tool.

- Without tool data, mark the whole scorecard not measured and tag every finding potential impact.
- With data, label each value with its source, such as Field (CrUX), Lab (Lighthouse) or Trace (DevTools).
- Field and lab numbers are different things. Field is what real users got. Lab is one synthetic run on one setup. Presenting one as the other is a made-up number, and a made-up scorecard is worse than none.

## Identify the stack first

Before any framework advice, name the framework and rendering model, such as React with Vite, Next.js App Router, Vue, Svelte, Angular, Astro or plain HTML. Do not suggest `next/image` to a Vue app or `React.memo` to a Svelte app. Put the stack in the report header.

## What to check

Treat these as questions. Each yes or no needs evidence from the code or the data.

### Core Web Vitals

- Does the `LCP` element load within 2.5 s? Is it a hero image, a heading or a text block?
- If the `LCP` element is an image, is it eager, never lazy, with `fetchpriority="high"`?
- What shifts the layout? Images, embeds, ads, late fonts or injected banners?
- Do images, `<source>` elements, iframes and embeds carry `width` and `height`, or an aspect ratio, so space is reserved?
- Are there long tasks over 50 ms on the main thread that would delay `INP`?
- Do event handlers do heavy synchronous work before the browser can paint the response?
- Do long loops yield, with `scheduler.yield()` where it exists and a fallback elsewhere, so input can run between chunks?
- In a single page app, are route changes measured? Chrome measures soft navigations only experimentally, so check what your monitoring reports for client-side route changes.
- Is the Long Animation Frames API used in production monitoring to attribute slow interactions? It is available in Chromium browsers.

### Loading

- Is `TTFB` under 0.8 s? If not, look at server time, redirects and missing edge caching.
- Are origins needed early `preconnect`ed, and other known third parties `dns-prefetch`ed?
- Are resources the `LCP` depends on preloaded or given high fetch priority?
- Could likely next pages be prefetched or prerendered with the Speculation Rules API? It works in Chromium browsers and is ignored elsewhere, so it is safe as an enhancement.
- Are fonts self-hosted, preloaded where they paint the `LCP` text, subset with `unicode-range`, few in families and weights, and using `font-display: swap` (or `optional` for fonts that are nice to have)?
- Are images in AVIF or WebP with responsive `srcset` and `sizes`?
- Is the initial script under about 200 KB compressed? That is a common budget, not a standard.
- Are routes and heavy features split into their own chunks?
- Are there blocking scripts in `<head>` without `defer` or `async`?
- Do third-party scripts load async or deferred, with heavy ones such as chat widgets and video embeds behind a facade that loads them on first use?

### Rendering and JavaScript

- Does a small change re-render the whole page? Is state placed where it is used?
- Are long lists virtualized?
- Do animations use only `transform` and `opacity`?
- Is there layout thrashing, reading layout and then writing styles inside a loop?
- Do off-screen sections use `content-visibility: auto` with `contain-intrinsic-size`?
- On route changes, would a view transition hide a jarring swap?
- Does the page stay eligible for the back and forward cache? No `unload` handlers, and no `Cache-Control: no-store` on the HTML unless it truly must not be stored.

Patterns that generated code often brings, by stack. Fold each into the Rendering or Network area of the report, not into a separate category.

| Stack | Pattern to look for |
| --- | --- |
| Any | Duplicated state kept in sync instead of one source of truth |
| React | `React.memo`, `useMemo` and `useCallback` on everything just in case, which costs without helping; effects with broad dependencies that loop or re-render needlessly |
| Vue | `watch` or `watchEffect` with broad dependencies; a `computed` with side effects |
| Angular | Default change detection where `OnPush` would do; subscriptions without `takeUntil` or the `async` pipe, so listeners pile up |
| Svelte | Reactive blocks that run expensive work more often than needed |
| Plain JavaScript | `touchstart`, `touchmove` or `wheel` listeners without `{ passive: true }`; `scroll` or `resize` handlers that do work on every event instead of throttling or batching it in `requestAnimationFrame` (a `scroll` event cannot be cancelled, so `passive` changes nothing there); DOM writes inside a loop that force repeated layout |

### Network

- Are static files cached for a long time with content hashes in their names?
- Is HTTP/2 or HTTP/3 on, and is text compressed with gzip or brotli?
- Are there redirects that could go?
- Are API lists paginated? Any unbounded fetch or `SELECT *` behind the page?
- Are bulk endpoints used instead of a loop of single calls?
- Over-fetching data just in case, sequential `await`s where `Promise.all` would do, and the same request fired twice by two components.

## Work on the metric that is poor

Fix what the data says is poor, on the route where it is poor. A generic "improve Web Vitals" item helps nobody.

| Poor metric | Look at first |
| --- | --- |
| `LCP` | Server response time, then the critical media. Is the `LCP` element an image? Then its size, priority and caching come before any JavaScript work |
| `INP` | Heavy client JavaScript, hydration cost and the interaction handlers themselves |
| `CLS` | Missing dimensions, font swaps and content injected above existing content |

When you recommend a change, name the poor 75th percentile value, where it came from, the element or script behind it, and the exact line to change.

Start from the signal, not from a search. When you have measurements, let them pick the routes and files to read, and read those files and their imports, not the whole repository. A scan of the code for known anti-patterns, with no traffic or metric behind the finding, produces long lists nobody acts on. Use such a scan only in quick mode, label every hit potential impact, and drop hits on pages nobody visits unless the pattern hurts every request, such as a build setting or a global script.

Guardrails, so a fix does not cause a new problem.

- Do not optimize a metric that is already good on that route.
- Do not preload several possible `LCP` images. Preload one known image, or none.
- Do not send tiny icons, SVG interface art or animated GIFs through an image optimizer just because they are images.
- Do not change image quality or remote cache lifetimes without knowing how the source images update.
- Do not migrate fonts when the shift comes from images, ads, embeds or injected UI.
- Do not lazy load content needed above the fold for meaning or accessibility.
- Do not delay required scripts such as bot detection, consent, authentication or payment without product agreement.

## Priorities by kind of site

Most sites match one of these shapes. Use the shape to order your checks, never to invent a finding. Every item still needs evidence from the code or the data. When the shape is unclear, skip this section, and in a headless run state which shape you assumed.

| Kind of site | Check first | Common mistakes |
| --- | --- | --- |
| Content (docs, blog, knowledge base) | Prerender every page that can be static, with timed revalidation (an hour suits most docs) or a revalidation hook from the CMS. Framework image and font tools on every page. Prefetch likely next links | A blog index forced dynamic. Markdown parsed on every request instead of at build. Site search that queries the CMS on every keystroke instead of a prebuilt index. Preview routes reachable in production |
| Marketing and landing pages | Long shared caching for pages that change only between campaigns. Hero images sized per viewport. All analytics, pixels, chat and cookie banners after hydration. A/B variants decided before the page, each variant cached | A full-size hero on phones. A cookie banner that blocks first paint. Tracking tags loaded one after another. A contact form endpoint flooded by bots with no rate limit |
| Store (catalog, cart, checkout) | Catalog and product pages static or revalidated (a minute to an hour). Every product image through the image tool. Checkout stays dynamic, but its independent calls to payment, stock and tax run together. Only the interactive cart parts are client code | Raw image tags for hundreds of variants. A store home page left forced dynamic after testing cart state. Payment steps awaited one by one when they do not depend on each other |
| Signed-in app and dashboards | Load user, organization, billing and activity together. Render the shell first and stream each widget. Dedupe repeated queries in one request. Push audit logs and analytics after the response | One query per row in a list. A session check, then a permission check, then the data, all in sequence even where safe to combine. Client polling for state that a refresh after the mutation would cover |
| API with no pages | Public, cache-safe `GET` responses with shared caching headers. Rate limits before the handler. Independent upstream calls in parallel. Slow jobs such as reports or image generation moved off the request path | No caching header on public reads. One profile request that calls five services in sequence |

The caching and parallel-call rules have safety limits. Read the safety rules in [frontend-performance-frameworks.md](frontend-performance-frameworks.md) before you cache anything shared or run an authorization check in parallel with the data it protects.

## Severity

| Severity | Meaning | When to fix |
| --- | --- | --- |
| Critical | Makes a Core Web Vital miss the good line | Before release |
| High | Likely hurts a vital, or causes a clear loading or interaction slowdown | Before release |
| Medium | A weak pattern with a real but contained effect | This cycle |
| Low | A best practice gap with small or uncertain effect | Next cycle |
| Info | An idea with no current evidence of impact | Consider it |

Do not recommend a micro optimization unless there is evidence it moves a vital or another measured number.

## Report template

```markdown
## Web performance audit

### Scorecard
| Metric | Value | Source | Target | Status |
|---|---|---|---|---|
| LCP | not measured | none | 2.5 s or less | none |
| INP | not measured | none | 200 ms or less | none |
| CLS | not measured | none | 0.1 or less | none |
| Lighthouse performance | not measured | none | 90 or more | none |

Artifacts used: none, source analysis only (or list each file or capture)
Stack: Next.js 16 App Router (or what you found)
Unmeasured: (list what stayed unmeasured)

### Summary
Critical 0, High 0, Medium 0, Low 0

### Findings
#### [High] Hero image is lazy loaded
- Area: Core Web Vitals
- Location: app/page.tsx:14
- Description: what is wrong
- Impact: potential impact (or the measured effect and its source)
- Recommendation: the specific fix, with a short code example when it helps

### What is already good
### Further recommendations
### Not investigated in this run
- /search: LCP already good at the 75th percentile, no change
- /admin: no traffic data, skipped
```

Fill the Status column with Good, Needs work or Poor against the published lines, or none when nothing was measured.

Rules for the report.

- Lead with the scorecard and say plainly if nothing was measured.
- Give every finding a specific fix. Say what is already done well. Keep the report at audit level and send the reader to the fix files for the detail.
- Open each recommendation with the verb and the change, such as "Add a shared cache header to /api/products", not "Consider improving caching".
- In the why, give the measured number and the code line, for example "1.2 million requests with no cache hits; route.ts:22 sends no Cache-Control header".
- Give before and after code, under about 20 lines each, and say which metric or command to re-check after the change.
- Use only observed numbers. A projected improvement is a range anchored on the measured baseline, such as "from 850 ms toward 250 to 400 ms, as on similar cached routes". Never promise exact money saved. Hosting cost estimates are too noisy, so speak of rough size at most.
- List what you looked at and chose not to pursue, with the reason, so the reader can trust what is missing.
- Check your own claims before sending. Every count ("three unsized images") matches a search, every before snippet appears in the file you cite, every file you name exists, every sum adds up, and every API exists in the installed version. Drop or fix any claim that fails.
- Plain words. No filler such as leverage, seamless or robust, and no hedged openings.

## Red flags

- A scorecard full of numbers and no tool output behind them.
- A lab run quoted as if it were what users experience.
- "Add `useMemo` everywhere" as a performance fix.
- A list of anti-patterns found by searching the repository, with no traffic or metric behind any of them.
- A recommendation that cites an API the installed framework version does not have.
- A dollar figure for savings.
- `FID` in new monitoring code.

More red flags for Next.js are in [frontend-performance-frameworks.md](frontend-performance-frameworks.md).

## Related

- [frontend-performance-frameworks.md](frontend-performance-frameworks.md), next.js optimization, images, fonts, scripts, bundles and cache safety per framework.
- [../experiment-loop/frontend-performance.md](../experiment-loop/frontend-performance.md), frontend performance, the worked fixes for each bottleneck.
- [../experiment-loop/web-vitals-and-budgets.md](../experiment-loop/web-vitals-and-budgets.md), core web vitals, thresholds, Lighthouse weights and budgets.
- [../experiment-loop/web-page-benchmark.md](../experiment-loop/web-page-benchmark.md), lighthouse, measuring pages before and after a change.
- [../experiment-loop/profiling-tools.md](../experiment-loop/profiling-tools.md), bundle analyzer, how to run the profilers.
- [../seo/speed-and-core-web-vitals.md](../seo/speed-and-core-web-vitals.md), crux, field data and vitals for search.
- [../code-review/performance-review.md](../code-review/performance-review.md), web performance audit, performance findings in a code review.
- [react-perf-waterfalls-and-server.md](react-perf-waterfalls-and-server.md), slow page, request waterfalls, streaming and server rendering in React.
- [react-perf-bundle-and-loading.md](react-perf-bundle-and-loading.md), next/dynamic, bundle and script loading rules for React.
- [react-perf-rendering-and-js.md](react-perf-rendering-and-js.md), inp, rendering and main thread rules.
- [browser-qa-of-ui.md](browser-qa-of-ui.md), page speed, checking the rendered screen in a real browser.
