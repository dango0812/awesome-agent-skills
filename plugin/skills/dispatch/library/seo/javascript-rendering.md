# JavaScript rendering and SEO

How to tell whether search engines and AI crawlers see the same page people see when a site depends on JavaScript, and how to fix the gaps.

Keywords: javascript seo, rendering, client-side rendering, csr, server-side rendering, ssr, static site generation, ssg, hydration, spa, single page app, dynamic rendering, rendered dom, raw html, view source, prerender, next.js, nuxt, 자바스크립트 SEO, 렌더링, 서버 사이드 렌더링, 클라이언트 렌더링, 싱글 페이지 앱, 프리렌더링

## Why it matters

Google crawls the raw HTML first, then renders the page later in a headless, current version of Chromium and indexes what the rendered DOM shows. Rendering can lag the crawl. Other engines render less reliably, and most AI crawlers do not run JavaScript at all, so content that exists only after scripts run is invisible to them. The safe rule is simple. Everything that matters for search sits in the HTML the server sends.

## What must be in the server HTML

- Title, meta description, canonical, robots meta, hreflang and Open Graph tags.
- The main content: headings, body text, product facts, prices, reviews shown on the page.
- Internal links to every page that should be found.
- Structured data, especially time-sensitive markup such as Product offers.

## Google's documented behaviors (December 2025 update and earlier)

1. Canonical conflicts. If the canonical in the raw HTML differs from the one after JavaScript runs, Google may use either. Make them identical, or put the canonical only in the server HTML.
2. `noindex` and JavaScript. If the raw HTML has `noindex` and a script removes it, Google may still honor the raw `noindex` and may skip rendering. Serve the correct robots directive in the first response. The reverse, adding `noindex` with JavaScript, is unreliable too.
3. Non-200 pages are not rendered. Content or tags injected by script on a page that returns 404 or 5xx are never seen. Return the right status from the server.
4. Structured data added by JavaScript is processed, but can be delayed. Put Product, Article and other important markup in the server HTML.
5. Googlebot is stateless. Each page load starts fresh, with cookies, local storage and session storage cleared between loads. Content that depends on a stored login, a consent choice or a previous page is not seen.
6. Googlebot does not click, scroll for interaction, type or accept prompts. Content behind a tab click, a "load more" button without a URL, or a permission prompt may never be rendered.
7. Links must be `<a>` elements with an `href` holding a resolvable URL. Google does not follow `onclick` handlers, `href="javascript:..."`, or buttons. Fragment URLs (`/#/products`) are treated as the same page; use the History API with real paths.
8. Google does not use service workers or keep a cache between page loads.

## Rendering strategies

| Strategy | Use it for | Notes |
|---|---|---|
| Server-side rendering (SSR) | Public pages with changing data | HTML arrives complete, then hydrates |
| Static generation (SSG), incremental regeneration | Blogs, docs, marketing pages, catalogs that change on a schedule | Fastest and safest |
| Client-side rendering (CSR) | Logged-in app screens only | Keep public SEO pages off pure CSR |
| Dynamic rendering (serving bots a prerendered copy) | Legacy only | Google calls it a workaround, not a recommended solution. Flag it as technical debt and plan a move to SSR or SSG |

Frameworks with solid SSR or SSG include Next.js, Nuxt, Astro, SvelteKit and React Router v7 (formerly Remix). A framework does not guarantee good output; check what each route actually serves.

Hydration problems also hurt users. Heavy hydration delays interaction and worsens INP. See [speed-and-core-web-vitals.md](speed-and-core-web-vitals.md).

## How to test

### Compare raw and rendered

1. Fetch the raw HTML with curl (the smartphone crawler user agent is in [crawl-and-index.md](crawl-and-index.md)) and save it.
2. Get the rendered DOM. Options, from best to simplest:
   - Search Console URL Inspection, live test, View tested page, HTML tab. This is Google's own render.
   - Rich Results Test, which also shows rendered HTML for any public URL without Search Console access.
   - A headless browser you control (Playwright or Puppeteer) saving `document.documentElement.outerHTML` after the network is idle.
   - Browser developer tools, Elements panel, compared with View Source.
3. Compare these fields between the two: title, meta description, canonical, robots meta, H1, word count of the main content, number of internal links, JSON-LD blocks, hreflang.
4. Report every difference. A changed title, canonical or robots tag is a conflict between served and rendered page, and is at least High. Main content or links that exist only after rendering are High for public pages.

Any "significant gap" threshold you apply (for example, rendered text more than 20 to 30 percent longer than raw text) is your own heuristic, not a Google rule. Say so.

A quick raw check with no browser:

```bash
curl -s "https://example.com/page" | grep -o -i -E "<title>[^<]*</title>|rel=\"canonical\"[^>]*|name=\"robots\"[^>]*" 
curl -s "https://example.com/page" | sed -e 's/<[^>]*>/ /g' | wc -w
```

If no browser is available, report the raw word count and say the rendered page was not compared.

### Signs of a client-rendered shell

- The raw body holds little more than `<div id="root"></div>` or `<div id="app"></div>` and script tags.
- `__NEXT_DATA__` or a similar state blob with the content inside a script, but little visible text in the HTML.
- Title is the same on every URL in the raw HTML.
- Internal links missing from the raw HTML.

### Other checks

- Resources the render needs (JS bundles, CSS, API endpoints) are not blocked in robots.txt. URL Inspection lists blocked page resources.
- The page does not depend on a slow API call that may time out during rendering.
- Lazy-loaded content uses a method that works without scrolling, such as the native `loading="lazy"` attribute or IntersectionObserver, and the main content is never lazy-loaded. See [images-and-video.md](images-and-video.md).
- Error routes in a single page app return a real 404 status from the server, or a `noindex` plus a redirect to a URL that does return 404. A 200 "not found" view is a soft 404.
- Content hidden inside tabs or accordions that is in the HTML is indexed, but keep the most important content visible on load. Content that only loads on click is often never seen.
- Shadow DOM content is flattened by Google's renderer and indexed. Content inside iframes is generally credited to the iframe's own URL.

## AI crawlers and agents

Most AI crawlers and many agent fetchers read only the server HTML. A page that is fine for Google after rendering can still be empty for them. Treat missing main content in raw HTML as a finding for AI visibility as well. See [ai-crawler-access-and-llms-txt.md](ai-crawler-access-and-llms-txt.md) and [agent-readiness.md](agent-readiness.md).

## Measurement in single page apps

Core Web Vitals in the Chrome field data are measured on full page loads. Route changes inside a single page app (soft navigations) were long invisible to the field data. A source reports that Chrome exposes soft navigation measurement by default from version 151 and that the Chrome UX Report added experimental soft navigation metrics in late 2026, with no ranking use yet (unverified). Warn that SPA field data may not reflect in-app route changes.

## Report lines

- Name the route or template, show the raw versus rendered difference, the impact (not indexed, wrong canonical, invisible to AI crawlers) and the fix (SSR or SSG for that route, move tags into server HTML, real links, real status codes).
- If rendering could not be tested, say which tool was missing and which checks were skipped.

## Related

- [crawl-and-index.md](crawl-and-index.md) shares "noindex". Robots directives, status codes and canonicals in the first response.
- [crawl-budget-facets-and-logs.md](crawl-budget-facets-and-logs.md) shares "infinite scroll". Paginated URLs behind load more.
- [speed-and-core-web-vitals.md](speed-and-core-web-vitals.md) shares "hydration". Script cost and INP.
- [structured-data.md](structured-data.md) shares "json-ld". Markup injected by scripts and how to validate it.
- [ai-crawler-access-and-llms-txt.md](ai-crawler-access-and-llms-txt.md) shares "ai crawlers". Crawlers that do not run scripts.
- [agent-readiness.md](agent-readiness.md) shares "server-rendered content". Pages agents can read and use.
- [navigation-and-internal-links.md](navigation-and-internal-links.md) shares "crawlable links". Link markup rules.
- [frontend performance](../experiment-loop/frontend-performance.md) shares "hydration". Engineering fixes for script cost.
