# Front-end performance in Next.js and other meta-frameworks

The version-aware specifics for making a Next.js, SvelteKit, Nuxt or Astro page fast, including images, fonts, scripts, bundles, caching and the safety rules that keep a cache from leaking one user's page to another.

Keywords: next.js optimization, next.js performance, next/image, next/font, next/script, next/dynamic, use cache, cachelife, revalidatetag, cache components, route handler caching, s-maxage, proxy matcher, bundle analyzer, usereportwebvitals, sveltekit prerender, nuxt routerules, astro output, 넥스트js 최적화, 넥스트js 캐시, 이미지 최적화, 번들 분석, 캐시 설정, 프리렌더

## When to open this

Open it after [frontend-performance-and-web-vitals.md](frontend-performance-and-web-vitals.md) has told you which metric is poor and on which route, and the project uses Next.js or another meta-framework. That file holds the audit method, the targets and the report. This one holds the framework detail.

Read the framework version in `package.json` before you apply anything here. Behavior changed a lot between Next.js 13, 14, 15 and 16. Advice that is right for one version can be wrong or break the build in another. Never recommend an API the installed version does not have.

Checked against the documentation shipped inside the `next` package, versions 16.2.0 and 16.5.1 (the latest release in December 2026), and against the 16.2.0 source for image defaults.

## Which version has what

| Feature | Available from | Notes |
| --- | --- | --- |
| App Router | 13.0 | The default for new apps since 13.4 |
| `generateStaticParams` | 13.0 | The App Router replacement for `getStaticPaths` |
| `fetch` with `next: { revalidate }` | 13.0 | Since 15, `fetch` is not cached unless you opt in |
| `revalidateTag`, `revalidatePath` | 13.4 | In 16, `revalidateTag` takes a second argument |
| `next/font` | 13.2 | Fonts self-hosted at build time |
| `after` | 15.1 stable | Was `unstable_after` in the 15.0 release candidates |
| Async `cookies()`, `headers()`, `params` | 15.0 | Await them |
| `'use cache'`, `cacheLife`, `cacheTag` | 16.0 stable | Experimental in 15. Needs `cacheComponents: true` in 16 |
| `unstable_cache` | 14 | Still exported in 16, but `'use cache'` replaces it for most uses |
| `preload` prop on `next/image` | 16.0 | `priority` is deprecated from 16.0 |
| `proxy.ts` | 16.0 | `middleware.ts` is deprecated and renamed |
| Turbopack bundle analyzer | 16.1 | `next experimental-analyze` in 16.1 and 16.2, `next analyze` by 16.5 |

One source listed `'use cache'` as available from 15.0 and `unstable_cache` as ending in 15. The shipped docs say `'use cache'` was experimental in 15 and became stable in 16, and `unstable_cache` is still exported in 16.5, so this table follows the docs.

## Server and client components

In the App Router, components are Server Components by default and add nothing to the client bundle. Add `'use client'` only for a component that needs event handlers, state, effects or browser APIs. Keep that boundary small. Put a small interactive button inside a server-rendered page instead of marking the whole page as a client component. A cart drawer is interactive, but the product page around it is not.

## Static, dynamic and cached data

- Since Next.js 15, `fetch` on the server is not cached by default. Opt in with `cache: 'force-cache'` or `next: { revalidate: <seconds> }`. Guides that say fetch caches forever describe Next.js 14.
- Since 15, `GET` route handlers are dynamic by default too.
- `next: { tags: ['products'] }` tags a response so it can be invalidated later.
- In 16, call `revalidateTag(tag, 'max')` for stale while revalidate. The one argument form is deprecated. Inside a Server Action, use `updateTag` when the user must see their own change at once. To expire data at once from a webhook, pass `{ expire: 0 }` as the second argument.
- `revalidatePath('/products/1')` invalidates a page or layout path.
- Without Cache Components, the segment options `export const revalidate`, `dynamic` and `fetchCache` still work. The lowest `revalidate` across the layouts and page of a route sets the interval for the whole route, and a single `fetch` with a lower `revalidate` lowers it too. One forgotten `revalidate: 0` or `cache: 'no-store'` deep in the tree can make a whole route uncached.
- With Cache Components on (`cacheComponents: true`), `dynamic`, `revalidate` and `fetchCache` are removed. The tools are `'use cache'`, `cacheLife` and `cacheTag`, plus `<Suspense>` around the parts that must run per request.
- `generateStaticParams` prerenders known dynamic routes at build time.
- Identical `GET` fetches in one render pass run once and share the result. That is memoization within one request, not a cache between requests.

### What `'use cache'` does and does not do

- `cacheLife` profiles in 16.2, in seconds of server revalidation: `seconds` 1, `minutes` 60, `hours` 3600, `days` 86400, `weeks` 604800, `max` 30 days. A cached scope without `cacheLife` uses `default`, which revalidates every 15 minutes and never expires. `cacheLife` sets Next.js cache behavior. Do not claim it writes a `Cache-Control` header for your CDN.
- A cached function or component cannot read `cookies()`, `headers()` or `searchParams`, even through a helper it calls. Read them outside and pass the values in as arguments. On a dynamic route this error can pass `next build` and only appear under `next start`.
- The default store is in memory. On serverless hosting, entries usually do not survive between requests, so runtime caching barely helps there. `'use cache: remote'` puts entries in a shared store the platform provides, at the cost of a network lookup and usually a fee. Use it for data many visitors share. Never for per-user data.
- `Date.now()`, `new Date()` and `Math.random()` give a new value on each run. Baked into cached output, they make every regeneration produce new output even when the data did not change. Use a build-time constant (a footer year), render the live value in a client component after mount, or call `connection()` and wrap the part in `<Suspense>` when it must be per request.
- One source warns that the same cached call made from several separate `<Suspense>` boundaries on one page runs once per boundary. The fix it gives is to start the promise once at the page level and pass it down. Not verified here. Measure before relying on it either way.
- `React.cache` values set outside a `'use cache'` scope are not visible inside it. Pass data in as arguments.

## Caching safety rules

A fast wrong page is worse than a slow right one. Before you add any shared cache, prove all of these.

1. The route is a `GET` that every visitor may see the same way. No cookies, session, authorization header, draft mode, geolocation or device switch changes the output.
2. You can name the policy in full. The mechanism, who may store it, how long it stays fresh, and what it varies on.
3. Mutations, dashboards, account pages, carts, checkout, search with per-user parameters, webhooks and streaming responses stay dynamic.
4. `private` never sits next to shared-cache directives such as `s-maxage` in one header.
5. Pricing, inventory and anything with a legal or money meaning keep short freshness unless the owner agrees stale reads are fine.
6. If the output changes by country or region, `Vary` on a coarse geography header. Never vary on exact coordinates or postal codes, which split the cache into near-useless pieces.
7. Not-found and error responses stay uncached or very short, and a route with many server errors gets those fixed or excluded before any cache advice.
8. `immutable` goes only on URLs whose bytes never change, such as files with a content hash in the name.
9. No empty directives, such as a trailing comma in the header value.

If the honest answer is `no-store`, say so and recommend nothing.

On headers. In HTTP, `max-age` applies to shared caches too, and `s-maxage` overrides it for shared caches only. Some CDNs cache only when `s-maxage` or their own header is present, so check your CDN's rules. A common shape for a public page is `Cache-Control: public, max-age=60, s-maxage=600, stale-while-revalidate=86400`.

### Do not move private data ahead of its guard

Running independent awaits together with `Promise.all` is the usual fix for a slow server route, and [react-perf-waterfalls-and-server.md](react-perf-waterfalls-and-server.md) has the patterns. The exception is a check that protects data. If a private record is fetched after `getSession()`, an ownership query or a tenant check, do not start that fetch in parallel with the check. Combine the guard and the lookup into one query constrained by the user or tenant instead. Some sources say session and data loads can often run in parallel. This file sides with the stricter rule, because a leak costs far more than the milliseconds saved.

Never wrap dependent operations in `Promise.all`, and keep `Promise.allSettled` where partial failure is handled on purpose. Running work together only helps when it waits on the network or disk. CPU-bound work does not overlap, so do not promise a speedup unless timings show waiting. Do not promise a drop equal to a helper's duration unless that helper was measured.

## Accidental dynamic rendering

- `cookies()`, `headers()` and `draftMode()` make the segment that reads them dynamic. Read in a root layout, they can make every page dynamic. Move the read into a small child Server Component inside `<Suspense>`, so the rest stays static.
- `export const dynamic = 'force-dynamic'` is often a habit left from development, for example to test cart state on a store home page. If the dynamic behavior comes from `cookies()` or `searchParams`, Next.js already infers it. Check whether part of the route could be prerendered or cached.
- Keep dynamic rendering for auth, personalization, draft mode, per-request redirects and request-specific data. Prove a route can tolerate static output before you change it.

## Images with `next/image`

- Give `width` and `height`, or use `fill` inside a sized parent with a `sizes` value. Without `sizes`, a `fill` image may download a width suited to the whole viewport.
- For the known `LCP` image, use `loading="eager"` so it is not lazy loaded, and add `fetchPriority="high"` to put it ahead of other images. In 16.5, `fetchPriority` alone does not turn off lazy loading.
- `preload` (16.0 and later) adds a preload link in the head, so the request starts before the image is found in the body. Do not combine it with `loading`. Do not use it when different images are the `LCP` element at different widths. `preload` together with `priority` is an error. On Next.js 15 and earlier, `priority` is the prop for the hero image.
- Defaults read from the 16.2 and 16.5.1 source. `deviceSizes` 640, 750, 828, 1080, 1200, 1920, 2048, 3840. `imageSizes` 32 to 384, used only for images that set `sizes`. `formats` is WebP only, and `qualities` is `[75]` since 16.0. `minimumCacheTTL` is 14400 seconds, 4 hours.
- `images.formats: ['image/avif', 'image/webp']` adds AVIF where the browser accepts it. Order matters, since the first match wins.
- A `quality` value missing from `qualities` is snapped to the closest allowed value, and development builds warn. Add the value to `qualities` if you really need it.
- Next.js never resizes or compresses SVG. With the default loader, a `src` ending in `.svg` is treated as `unoptimized` automatically and served straight from its source. `dangerouslyAllowSVG` only makes the optimizer pass SVGs through your own domain unchanged, which brings script injection risk, so leave it off. One source said SVGs need `unoptimized` added by hand, which is not true for the default loader.
- There is no command to purge the optimized image cache. Change the `src`, or on a self-hosted server delete `<distDir>/cache/images` (normally `.next/cache/images`). Do not raise `minimumCacheTTL` or change quality settings without knowing how the source images get updated.
- Do not send tiny icons, interface SVGs or animated GIFs through the optimizer just because they are images.
- Allow remote hosts with `images.remotePatterns`. `domains` is deprecated.
- `placeholder="blur"` works with no extra data for a statically imported image.
- Raw `<img>` tags in a catalog or feed are the most common image waste on store pages. Use `next/image`, or the framework equivalent such as `enhanced:img` in SvelteKit, `<Image />` in Astro and `<NuxtImg>` in Nuxt.
- Files over about 500 KB in `public/` ship as they are. Compress them, convert to AVIF or WebP, transcode video, or load them only when needed.

## Splitting client code

- Server Components are split automatically. Lazy loading is for Client Components and libraries.
- `next/dynamic(() => import('./Chart'), { loading: () => <ChartSkeleton /> })` splits a heavy client component and shows a placeholder of the same size.
- `ssr: false` works only inside a Client Component. A Server Component that uses it gets an error. Use it for a module that touches `window` or `document` on import.
- Good candidates are menus, search overlays, personalization widgets, maps, editors and charts that are below the fold or opened on demand. Never lazy load content needed above the fold for meaning or accessibility.
- For something few visitors open, such as a chat box or a modal, load it on interaction and set the state inside `startTransition`, so the current screen stays while the code loads. For something most visitors open, start the import on hover or focus of its trigger.
- Every lazy chunk is another request. Lazy load code that is large or rarely needed, and import small components normally.
- Code that only turns data into markup, such as syntax highlighting or Markdown parsing, can run in a Server Component so it never reaches the client.
- Parallel route slots, each in its own `Suspense`, let independent parts of a dashboard stream in on their own.

## Data and streaming

Start independent requests together with `Promise.all`, and wrap slow parts such as reviews or recommendations in `Suspense` so the rest of the page streams first. Work the user does not wait for, such as audit logs and analytics events, goes in `after()` (15.1 and later). Do not move work that decides the response, must fail the request, or needs a guaranteed retry. That belongs in a queue. The full rule set is in [react-perf-waterfalls-and-server.md](react-perf-waterfalls-and-server.md).

## Bundles

- 16.1 added an analyzer for Turbopack builds. Run `npx next experimental-analyze` on 16.1 and 16.2, or `npx next analyze` on 16.5. Add `--output` to write the result to `.next/diagnostics/analyze`, then copy that folder so you can compare before and after.
- For webpack builds, wrap the config with `@next/bundle-analyzer` and run `ANALYZE=true npm run build`.
- `experimental.optimizePackageImports` loads only the modules you use from a package with many exports. Many common packages, such as `lucide-react`, `date-fns`, `lodash-es` and several icon libraries, are already on the default list, so check before adding one.
- `serverExternalPackages` keeps a package out of the server bundle. It was `experimental.serverComponentsExternalPackages` before 15.
- `transpilePackages: ['ui-library', 'shared-utils']` compiles and bundles a dependency, such as an internal package in a monorepo that ships untranspiled source, instead of treating it as ready-made runtime code. It takes package names only, not paths or globs.
- Prefer imports that tree shake, such as `import debounce from 'lodash/debounce'` or `import { debounce } from 'lodash-es'`, over all of `lodash`.
- `productionBrowserSourceMaps: true` publishes your source maps. Browsers fetch them only when developer tools are open, so they do not slow normal visitors. One source claimed they add 30 to 100 percent to every transfer, which is wrong. The real cost is exposing source code. Upload maps to the error tracker at build time instead.
- The edge runtime is marked deprecated in the 16.5 docs. A heavy or Node-only import, such as `sharp`, `pg` or a full cloud SDK, inside a route with `export const runtime = 'edge'` fails or slows cold starts. Remove the `runtime` export so the route runs on Node.

## Fonts with `next/font`

`next/font` downloads font files at build time and serves them from your own domain, so the browser makes no request to a font host. It also sizes a fallback font to reduce the shift when the real font arrives. Use it when the project loads fonts from an external stylesheet and the route's `CLS` comes from text swapping. Do not migrate fonts when the shift comes from images, ads, embeds or injected UI.

```tsx
// app/layout.tsx
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
```

## Third-party scripts with `next/script`

| Strategy | When it loads | Typical use |
| --- | --- | --- |
| `beforeInteractive` | Before any Next.js code. Must sit in the root layout | Bot detection, consent managers |
| `afterInteractive` (default) | After some hydration | Tag managers, analytics |
| `lazyOnload` | In browser idle time, after everything else | Chat widgets, social embeds |
| `worker` | In a web worker, experimental | Does not work in the App Router |

Move a script later only when it lines up with the poor metric on that route. Never delay bot detection, consent, authentication or payment scripts without product agreement. Load several analytics tags in parallel after hydration rather than in a chain.

## Proxy, formerly middleware

Since 16.0 the file is `proxy.ts`, and `middleware.ts` is deprecated. Run `npx @next/codemod@canary middleware-to-proxy .` to rename it. Without a `matcher`, the proxy runs on every request, including static files and image requests. Scope it to the paths that need it.

```js
// proxy.js
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
};
```

Do not narrow the matcher so far that required auth, locale or redirect logic is skipped.

## Heavy computation

Move work that blocks the main thread for long, such as parsing a large file, into a Web Worker created with `new Worker(new URL('./worker.js', import.meta.url))`, and terminate it on unmount.

## Measuring real users

`useReportWebVitals` from `next/web-vitals` reports `TTFB`, `FCP`, `LCP`, `INP` and `CLS`. It must run in a Client Component. Put it in its own small file with `'use client'` and render that from the root layout. Pass a callback defined outside the component so its reference never changes, or metrics get reported twice. Send results with `navigator.sendBeacon`, falling back to `fetch` with `keepalive: true`. New code should never look for `FID`.

```tsx
'use client';
import { useReportWebVitals } from 'next/web-vitals';

const report = (metric: { name: string; value: number; rating: string; id: string }) => {
  const body = JSON.stringify(metric);
  if (navigator.sendBeacon) navigator.sendBeacon('/api/vitals', body);
  else fetch('/api/vitals', { body, method: 'POST', keepalive: true });
};

export function WebVitals() {
  useReportWebVitals(report);
  return null;
}
```

Not verified here. The Next.js snippets in this file were checked against the shipped docs but not run in a Next.js app.

## Other meta-frameworks

### SvelteKit

- `export const prerender = true` in `+page.js`, `+page.server.js` or a layout turns a route into static files. Marketing pages, docs and posts often run on every request only because nobody added it.
- In a `load` function, start independent fetches together, or return promises in the result, which a server `load` streams to the page as they resolve.
- A data fetch in `+layout.server.js` makes every child route wait for it. Load the user only in the routes that need it.
- Inside `load`, call your own endpoints with the `fetch` that `load` receives and a relative URL. On the server, SvelteKit then calls the handler directly, while a full `https://` URL makes a real HTTP request.
- Heavy work in the `handle` hook of `hooks.server.js` runs for every request. Move it into the route that needs it.

### Nuxt

Route-level rendering lives in `routeRules` in `nuxt.config`. Use `prerender: true` for static pages, `isr` or `swr` with a number of seconds for shared content, and leave request-specific views as server rendered. Never cache auth, cart, checkout, preview or per-user routes.

### Astro

Astro builds static pages by default. `output: 'server'` renders pages on demand, and `export const prerender = true` or `false` changes one route. Change one route rather than the whole app when only one needs it. Never prerender personalized, preview, cart or auth-gated pages.

Not verified here. The SvelteKit, Nuxt and Astro notes come from the frameworks' documented behavior as known in December 2026 and were not run in the lab.

## Priorities that pay most often

| Area | Do this | Impact |
| --- | --- | --- |
| Images | `next/image` with `sizes`, the `LCP` image eager and high priority | High |
| Rendering | Server Components by default, small client islands | High |
| Code | `next/dynamic` for heavy client parts, loaded on interaction | High |
| Data | Parallel requests, `Suspense` around slow parts | High |
| Fonts | `next/font` | Medium |
| Cache | Explicit caching per data source, inside the safety rules | Medium |
| Bundle | Analyze, then remove or split the largest modules | Medium |

## Red flags

- `priority` on several images, or a preload for an image that is not the `LCP` element.
- `fetchPriority="high"` on an image that is still lazy loaded.
- `ssr: false` in a Server Component.
- A chat widget or tag manager loaded with `beforeInteractive`.
- `cookies()` read in the root layout of a site that is mostly public pages.
- `s-maxage` on a route that reads the session.
- `'use cache'` advice for a Next.js 14 app, or `export const revalidate` advice for a 16 app with Cache Components on.
- `Promise.all` around an ownership check and the private fetch it guards.
- A proxy file with no `matcher`.

## Related

- [frontend-performance-and-web-vitals.md](frontend-performance-and-web-vitals.md), web performance audit, the method, targets and report this file serves.
- [react-perf-waterfalls-and-server.md](react-perf-waterfalls-and-server.md), next.js optimization, waterfalls, streaming and server rules for React.
- [react-perf-bundle-and-loading.md](react-perf-bundle-and-loading.md), next/dynamic, bundle and script loading rules.
- [frontend-engineering.md](frontend-engineering.md), cache components, rendering choices per Next.js version.
- [../experiment-loop/caching.md](../experiment-loop/caching.md), cache key, layers, keys and invalidation in general.
- [../experiment-loop/frontend-performance.md](../experiment-loop/frontend-performance.md), image optimization, the worked fixes for each bottleneck.
- [../experiment-loop/profiling-tools.md](../experiment-loop/profiling-tools.md), bundle analyzer, how to run the profilers.
- [../code-review/security-nextjs.md](../code-review/security-nextjs.md), proxy matcher, security side of Next.js config.
