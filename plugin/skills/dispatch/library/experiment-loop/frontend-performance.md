# Frontend performance fixes

The checklist and worked fixes for page speed in the browser, by layer, covering images, JavaScript and the main thread, CSS, fonts, network and rendering.

Keywords: frontend performance, image optimization, srcset, fetchpriority, lazy loading, code splitting, dynamic import, tree shaking, long tasks, scheduler.yield, web worker, re-render, react.memo, usememo, font loading, font-display, woff2, layout thrashing, virtualization, content-visibility, bfcache, third-party scripts, 프론트엔드 성능, 이미지 최적화, 지연 로딩, 코드 분할, 리렌더링, 폰트 최적화, 메인 스레드

Open the section that matches the bottleneck you measured. Do not apply the whole list blindly. Each item costs effort or code, so pick by evidence. See `performance-workflow.md` for how to find the bottleneck first.

## Images

Checklist.

- [ ] Modern formats, AVIF and WebP, through `<picture>` with a fallback.
- [ ] Responsive sizes with `srcset` and `sizes`.
- [ ] Every `<img>` and every `<source>` with explicit `width` and `height`, so the browser reserves space and nothing shifts (CLS). This includes art directed sources with a different aspect ratio.
- [ ] The LCP image has `fetchpriority="high"` and is never lazy loaded.
- [ ] Images below the fold use `loading="lazy"` and `decoding="async"`.

Worked example for a hero image that changes crop between mobile and desktop.

```html
<picture>
  <!-- Mobile, portrait crop 8:10 -->
  <source media="(max-width: 767px)"
    srcset="/hero-mobile-400.avif 400w, /hero-mobile-800.avif 800w"
    sizes="100vw" width="800" height="1000" type="image/avif" />
  <source media="(max-width: 767px)"
    srcset="/hero-mobile-400.webp 400w, /hero-mobile-800.webp 800w"
    sizes="100vw" width="800" height="1000" type="image/webp" />
  <!-- Desktop, landscape crop 2:1 -->
  <source srcset="/hero-800.avif 800w, /hero-1200.avif 1200w, /hero-1600.avif 1600w"
    sizes="(max-width: 1200px) 100vw, 1200px" width="1200" height="600" type="image/avif" />
  <source srcset="/hero-800.webp 800w, /hero-1200.webp 1200w, /hero-1600.webp 1600w"
    sizes="(max-width: 1200px) 100vw, 1200px" width="1200" height="600" type="image/webp" />
  <img src="/hero-desktop.jpg" width="1200" height="600" fetchpriority="high" alt="Describe the hero image" />
</picture>

<!-- Below the fold -->
<img src="/content.webp" width="800" height="400" loading="lazy" decoding="async" alt="Describe the image" />
```

Two techniques are combined here. The `media` attribute does art direction (a different crop per breakpoint). `srcset` with `sizes` does resolution switching (the right file for the screen density).

## JavaScript, bundles and the main thread

Bundle checklist.

- [ ] Initial load under about 200 KB of compressed script.
- [ ] Route level code splitting and dynamic `import()` for heavy, rarely used features.
- [ ] Tree shaking works. The dependency ships ES modules and declares `"sideEffects": false` in its `package.json`.
- [ ] No blocking scripts in `<head>`. Use `defer` or `async`.
- [ ] Third-party scripts load with `async` or `defer`, are audited for size, and heavy widgets (chat, video embeds) sit behind a facade that loads them on first use.

Modern bundlers such as Vite and webpack 5 tree shake named ES module imports on their own. Changing import styles rarely helps. The real gains come from splitting and lazy loading. Profile before changing imports.

```tsx
import { lazy, Suspense } from 'react';

// A heavy, rarely used feature
const ChartLibrary = lazy(() => import('./ChartLibrary'));

// A route split into its own chunk
const SettingsPage = lazy(() => import('./pages/Settings'));

function App() {
  return (
    <Suspense fallback={<Spinner />}>
      <SettingsPage />
    </Suspense>
  );
}
```

Main thread checklist (the main lever for INP).

- [ ] Long tasks, over 50 ms, broken into smaller chunks.
- [ ] Long loops yield to the main thread between chunks so input can run.
- [ ] Non-urgent work in event handlers (analytics, logging) moved out of the handler so the visual response comes first.
- [ ] Deferrable work (analytics flush, prefetch, warmup) scheduled with `requestIdleCallback`.
- [ ] Heavy computation moved to a Web Worker where it fits.
- [ ] `scheduler.postTask()` with priorities where available.

Yielding with a fallback. `scheduler.yield()` is the preferred API. It is not in every browser (MDN lists it as limited availability, with Safari missing), so feature detect it.

```js
function yieldToMain() {
  if (globalThis.scheduler?.yield) return scheduler.yield();
  return new Promise((resolve) => setTimeout(resolve, 0));
}

async function processAll(items) {
  for (const item of items) {
    process(item);
    await yieldToMain();
  }
}
```

The `setTimeout` fallback yields but sends the rest of the work to the back of the task queue. `scheduler.yield()` resumes ahead of other queued tasks. Yielding after every item is costly when items are tiny. Check the clock instead and yield once the current chunk has run for close to 50 ms.

`navigator.scheduling.isInputPending()` was once suggested for yielding only when input is waiting. Chrome's documentation no longer recommends conditional yielding on input, and MDN marks the method as superseded by the Scheduler API. Do not add it to new code.

## React re-renders

- An object or function created during render is a new reference every time, so every child that receives it re-renders. Hoist constants out of the component.
- Use `React.memo` for components the profile shows are costly and re-render with equal props.
- Use `useMemo` and `useCallback` only where profiling shows a benefit. Overuse adds its own cost and noise.

```tsx
// Before. A new object on every render re-renders TaskFilters every time.
function TaskList() {
  return <TaskFilters options={{ sortBy: 'date', order: 'desc' }} />;
}

// After. A stable reference.
const DEFAULT_OPTIONS = { sortBy: 'date', order: 'desc' } as const;
function TaskList() {
  return <TaskFilters options={DEFAULT_OPTIONS} />;
}

// Memo for a costly component
const TaskItem = React.memo(function TaskItem({ task }: Props) {
  return <div>{/* costly render */}</div>;
});

// Memo for a costly computation
function TaskStats({ tasks }: Props) {
  const stats = useMemo(() => calculateStats(tasks), [tasks]);
  return <div>{stats.completed} / {stats.total}</div>;
}
```

For React and Next.js request waterfalls and server rendering, see the `ui-quality` card's topic on that.

## CSS

- [ ] Critical CSS inlined or preloaded.
- [ ] No render blocking CSS for non-critical styles.
- [ ] No runtime CSS-in-JS cost in production. Extract to static CSS at build time.

## Fonts

- [ ] Two or three families at most, two or three weights each. Every extra weight is another request.
- [ ] WOFF2 only. It is the smallest and is supported everywhere current. Skip WOFF, TTF and EOT.
- [ ] Self hosted when possible. A third-party font host adds DNS, TCP and TLS round trips.
- [ ] Fonts needed for the LCP text preloaded with `<link rel="preload" as="font" type="font/woff2" crossorigin>`. The `crossorigin` attribute is required even for same-origin fonts, or the preload is wasted.
- [ ] `font-display: swap`, or `optional` for non-critical fonts, so text is not invisible while fonts load.
- [ ] Subsets with `unicode-range` so each page ships only the glyphs it needs.
- [ ] A variable font when several weights or styles are needed. One file replaces many.
- [ ] The fallback font tuned with `size-adjust`, `ascent-override` and `descent-override` so the swap shifts less (CLS).
- [ ] A system font stack considered before any custom font.

## Network

- [ ] Static assets cached with a long `max-age` and content hashed file names.
- [ ] API responses cached where right, with `Cache-Control`.
- [ ] HTTP/2 or HTTP/3 on.
- [ ] `<link rel="preconnect">` for known third-party origins needed early.
- [ ] `fetchpriority` on critical non-image resources too, such as a key preload or an above the fold script.
- [ ] No needless redirects.
- [ ] Text responses compressed with gzip or brotli.

TTFB over 800 ms. Check each phase in the DevTools Network waterfall.

- [ ] Slow DNS. Add `dns-prefetch` or `preconnect` for known origins.
- [ ] Slow TCP or TLS handshake. Turn on HTTP/2, consider edge hosting, check keep-alive.
- [ ] Slow server processing. Profile the backend, check slow queries, add caching (see `backend-performance.md`).

## Rendering

- [ ] No layout thrashing. Batch DOM reads, then batch writes, instead of alternating them in a loop.
- [ ] Animations use `transform` and `opacity`, which the compositor can run without layout.
- [ ] Long lists virtualized, for example with `react-window`.
- [ ] No full page re-renders where a part would do.
- [ ] Off-screen sections use `content-visibility: auto` with `contain-intrinsic-size` so the browser skips their layout and paint.
- [ ] The page stays eligible for the back and forward cache. No `unload` handlers, and no `Cache-Control: no-store` on HTML unless the page truly must not be stored.

## INP investigation

1. Check field data first, in CrUX or your own real user data.
2. Record a DevTools Performance trace while you click and type. Look for long tasks started by the interaction.
3. Test on a mid range Android phone, or with DevTools CPU throttling at 4 to 6 times slowdown. INP problems often appear only on slower hardware.
4. Collect attribution in the field to see which part of the interaction was slow.

```js
// The attribution build exports the same names, so alias it if both builds share a module.
import { onINP as onINPWithAttribution } from 'web-vitals/attribution';
onINPWithAttribution(({ value, attribution }) => {
  const { interactionTarget, inputDelay, processingDuration, presentationDelay } = attribution;
  console.log({ value, interactionTarget, inputDelay, processingDuration, presentationDelay });
});
```

Long input delay means something else was running when the user acted. Long processing means the handler itself is slow. Long presentation delay means the render after the handler is costly.

## Common frontend anti-patterns

| Anti-pattern | Effect | Fix |
|---|---|---|
| Layout thrashing | Jank, dropped frames | Batch reads, then writes |
| Unoptimized images | Slow LCP, wasted bytes | Modern formats, responsive sizes, lazy loading |
| Large bundles | Slow start and interactivity | Split, tree shake, audit dependencies |
| Blocked main thread | Poor INP | Chunk long tasks with yielding, move work to a worker |
| Memory leaks | Growing memory, eventual crash | Remove listeners, clear intervals, drop references |

## Related

- [performance-workflow.md](performance-workflow.md), shared keyword frontend performance, find the bottleneck before using this list.
- [web-vitals-and-budgets.md](web-vitals-and-budgets.md), shared keyword lcp, the thresholds each fix aims at.
- [web-page-benchmark.md](web-page-benchmark.md), shared keyword bundle size, measure before and after.
- [caching.md](caching.md), shared keyword cache-control, HTTP and application caching.
- [profiling-tools.md](profiling-tools.md), shared keyword long tasks, traces and bundle analyzers.
- [../ui-quality/react-perf-waterfalls-and-server.md](../ui-quality/react-perf-waterfalls-and-server.md), shared keyword re-render, React and Next.js rules for waterfalls and server rendering.
- [../seo/audit-checklist.md](../seo/audit-checklist.md), shared keyword image optimization, page speed checks in a search audit.
