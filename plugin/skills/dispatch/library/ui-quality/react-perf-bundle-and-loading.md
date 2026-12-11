# React performance, bundle and loading

The rules for shipping less JavaScript and loading the rest at the right moment in React and Next.js apps, each with its impact, the fix, and when not to apply it.

Keywords: bundle size, barrel file, barrel imports, optimizepackageimports, tree shaking, code splitting, dynamic import, next/dynamic, react.lazy, preload, preconnect, prefetchdns, preinit, resource hints, third-party scripts, next/script, defer, async, bundle analyzer, size-limit, 번들 크기, 코드 분할, 동적 임포트, 지연 로딩, 배럴 파일, 리소스 힌트, 서드파티 스크립트

## Where this fits

Bundle size is the second of the two critical categories in the React rule set, right after request waterfalls. A smaller first bundle means the page becomes usable sooner and the largest paint arrives earlier, most of all on mid-range phones where parsing and running script is the bottleneck.

Work in this order. Measure the bundle first, fix the import patterns that pull in whole libraries, split out what the first screen does not need, then tell the browser early about what it will need next. Keep a change only when the numbers move.

Request waterfalls and server rules are in [react-perf-waterfalls-and-server.md](react-perf-waterfalls-and-server.md). Rerender rules are in [react-perf-rerender.md](react-perf-rerender.md). Rendering, client data and plain JavaScript rules are in [react-perf-rendering-and-js.md](react-perf-rendering-and-js.md).

## Avoid barrel file imports

Impact critical. A barrel file is an entry point that re-exports many modules, such as an `index.js` full of `export * from './x'`. Some icon and component libraries re-export thousands of modules from their entry. Importing one icon from the entry can make the tool load all of them.

The cost shows up in three places.

- Development. The dev server and hot reload process every module the entry touches.
- Server cold starts. When a library is left external (not bundled), the runtime loads the whole entry at startup, and tree shaking never runs on it.
- Production bundles. Only when the library is CommonJS or has side effects that block tree shaking.

The Next.js team reported, when they built their fix, that a single import from `lucide-react` loaded about 1,500 modules and added close to 3 seconds in development, that `@mui/material` loaded over 2,000, that many React packages took 200 to 800 ms just to import, and that the fix gave 15 to 70 percent faster dev boot, 28 percent faster builds and 40 percent faster cold starts. These are their figures, not measured here.

The fix in Next.js is `optimizePackageImports`, which rewrites `import { Check } from 'lucide-react'` into a direct import at build time, so you keep normal imports and full types.

```js
// next.config.js
module.exports = {
  experimental: {
    optimizePackageImports: ['my-icon-library', '@acme/ui'],
  },
};
```

Next.js already applies this to a long default list. In Next.js 16.5.1 that list includes `lucide-react`, `date-fns`, `lodash-es`, `ramda`, `antd`, `@mui/material`, `@mui/icons-material`, `@headlessui/react`, the `@heroicons/react` solid and outline paths, `@tabler/icons-react`, `recharts`, `react-use`, `rxjs` and the `react-icons/*` subpaths. It also rewrites `lodash` and `@mui/icons-material` member imports on its own. Add only packages that are not on the list. The option still sits under `experimental` in that version.

Outside Next.js, import from the file that holds the thing.

```tsx
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
```

A type trap. Some libraries do not ship type files for their deep paths. A deep import from `lucide-react/dist/esm/icons/check` resolves to an implicit `any` and fails under `strict`. Check that the library exports typed subpaths before you switch, or use the bundler option instead.

Libraries that often cause this: `lucide-react`, `@mui/material`, `@mui/icons-material`, `@tabler/icons-react`, `react-icons`, `@headlessui/react`, `@radix-ui/react-*`, `lodash`, `ramda`, `date-fns`, `rxjs`, `react-use`.

What the lab showed. Bundling with esbuild 0.28 and gzip, `import _ from 'lodash'` to use `debounce` came to 26.3 KB, while `import debounce from 'lodash/debounce'` came to 1.6 KB and `import { debounce } from 'lodash-es'` to 1.7 KB. Tree shaking cannot cut a CommonJS default import.

Your own barrels. A small `components/ui/index.ts` that re-exports a handful of your own components is fine in a bundled app. The sources disagree here (one shows a barrel as good structure, the other bans barrels). The rule kept is to avoid large barrels and `export *` chains in shared packages, in anything left external on the server, and in modules with side effects, and to judge the rest by the bundle report. Modern bundlers tree shake named imports from ES modules that declare `"sideEffects": false`, so changing import style in your own code rarely helps unless the report shows it.

## Prefer statically analyzable paths

Impact high. Bundlers and file tracers need to see the real path at build time. When the path is built from a variable, the tool either pulls in every file that could match, warns that it cannot analyze the import, or widens the trace to be safe. The cost is larger server bundles, slower builds, slower cold starts and more memory.

For imports, keep an explicit map of loaders.

```ts
// Hidden from the bundler
const PAGES = { home: './pages/home', settings: './pages/settings' } as const;
const Page = await import(PAGES[pageName]);

// Each path is a literal
const PAGES = {
  home: () => import('./pages/home'),
  settings: () => import('./pages/settings'),
} as const;
const Page = await PAGES[pageName]();
```

For file system paths in server or build code, make each final path a literal at the call site, even when the choice has only two values.

```ts
// Widens the traced set
const baseDir = path.join(process.cwd(), 'content/' + contentKind);

// Narrow and predictable
const baseDir = kind === ContentKind.Blog
  ? path.join(process.cwd(), 'content/blog')
  : path.join(process.cwd(), 'content/docs');
```

Next.js analyzes `import`, `require` and `fs` calls to decide which files go into the server output, so `path.join(process.cwd(), someVar)` can drag a whole folder into every deployment. Vite, esbuild, Rollup and webpack have the same limits on dynamic import paths.

## Load heavy components on demand

Impact critical for the first load. Editors, charts, maps, rich text and video players are often hundreds of kilobytes. If the first screen does not show them, do not ship them in the first bundle.

In Next.js, use `next/dynamic`.

```tsx
'use client';
import dynamic from 'next/dynamic';

const MonacoEditor = dynamic(
  () => import('./monaco-editor').then((m) => m.MonacoEditor),
  { ssr: false, loading: () => <EditorSkeleton /> },
);

export function CodePanel({ code }: { code: string }) {
  return <MonacoEditor value={code} />;
}
```

- `.then((m) => m.Name)` picks a named export.
- `loading` returns the placeholder element itself. Do not wrap it in an empty `Suspense`, which shows nothing.
- `ssr: false` skips server rendering for code that needs the browser. Since Next.js 15 it is only allowed inside a client component. In a server component file such as a root layout, move the dynamic call into a small file marked `'use client'` and render that. (From the Next.js docs, not run here.)
- Size the skeleton like the real component so nothing shifts when it arrives.

Outside Next.js, use `React.lazy` with a `Suspense` boundary.

```tsx
const ChartPanel = lazy(() => import('./ChartPanel'));

<Suspense fallback={<ChartSkeleton />}>
  <ChartPanel data={data} />
</Suspense>
```

Routes are the natural split points. Frameworks with file routing (Next.js, Remix, SvelteKit) already split per route. In a hand-built router, lazy load each route component.

When not to. A component that is visible on first paint, or one so small that the extra request costs more than it saves.

## Load modules only when a feature turns on

Impact high. Large data or code that serves one feature should load when that feature is used.

```tsx
function AnimationPlayer({ enabled, setEnabled }: Props) {
  const [frames, setFrames] = useState<Frame[] | null>(null);

  useEffect(() => {
    if (enabled && !frames && typeof window !== 'undefined') {
      import('./animation-frames.js')
        .then((mod) => setFrames(mod.frames))
        .catch(() => setEnabled(false));
    }
  }, [enabled, frames, setEnabled]);

  if (!frames) return <Skeleton />;
  return <Canvas frames={frames} />;
}
```

Always handle the failed import, since a deploy can remove the old chunk while a user still has the old page open. The `typeof window` check matters in Next.js because its compiler replaces `typeof window` with a constant per build (checked in the Next.js 16.5.1 compiler options), so the server build drops the branch and the module never enters the server bundle.

## Preload on intent

Impact medium, lowers felt latency. Start loading a heavy chunk when the user shows they are about to need it.

```tsx
function EditorButton({ onClick }: { onClick: () => void }) {
  const preload = () => {
    if (typeof window !== 'undefined') void import('./monaco-editor');
  };
  return (
    <button onMouseEnter={preload} onFocus={preload} onClick={onClick}>
      Open editor
    </button>
  );
}
```

Listen to focus as well as hover so keyboard users get the same head start. Touch screens have no hover, and the focus and mouse events fire at the tap, so there the load starts at the tap. The import is cached, so calling it twice is free. The same idea works for a feature flag, where a provider starts the import in an effect once the flag turns the feature on.

Next.js `Link` already prefetches routes that enter the viewport in production, so you rarely need this for page navigation, only for heavy pieces inside a page.

## Defer third-party scripts

Impact medium. Analytics, logging, error tracking, chat and consent widgets do not need to block the first interaction. Load them after hydration or when the browser is idle.

With `next/script`, pick a strategy. The strategies in Next.js 16.5.1 are these.

| Strategy | When it loads | Use for |
| --- | --- | --- |
| `beforeInteractive` | Before any Next.js code and before hydration. Only allowed in the root layout. | Bot detection or consent managers that must run first. Rarely needed. |
| `afterInteractive` (default) | Early, after some hydration. | Tag managers and analytics that should start soon. |
| `lazyOnload` | When the browser is idle. | Chat widgets, social embeds, anything low priority. |
| `worker` | In a web worker through Partytown. Experimental and not supported with the App Router per the docs. | Avoid unless you have tested it. |

```tsx
import Script from 'next/script';

<Script src="https://analytics.example.com/script.js" strategy="afterInteractive" />
<Script src="https://chat.example.com/widget.js" strategy="lazyOnload" />
```

For a React component that ships an analytics library, load it with `next/dynamic` and `ssr: false` from a client component wrapper, so its code stays out of the first bundle.

For heavy embeds such as chat or video, render a facade. Show a static button or poster image and load the real widget on the first click.

## Use defer or async on script tags

Impact high. A plain `<script src>` in the head stops HTML parsing while it downloads and runs, which delays first paint.

- `defer` downloads in parallel and runs after parsing, in document order. Use it for scripts that touch the page or depend on each other.
- `async` downloads in parallel and runs as soon as it arrives, in any order. Use it for independent scripts such as analytics.
- `type="module"` scripts are deferred by default.

```html
<script src="https://example.com/analytics.js" async></script>
<script src="/scripts/utils.js" defer></script>
```

In Next.js, use `next/script` with a strategy instead of raw tags. A script that needs the page goes in `afterInteractive` or `lazyOnload`, never `beforeInteractive`, which is reserved for the root layout and for code that must run before hydration.

## Use React DOM resource hints

Impact high for the resources on the critical path. React DOM ships functions that tell the browser about resources early. Call them while rendering, including in server components, or in event handlers. React puts the tags in the document head and removes duplicates.

| Function | What it does | Use for |
| --- | --- | --- |
| `prefetchDNS(href)` | Looks up the domain. | Third-party hosts you will contact later. |
| `preconnect(href)` | Opens the connection, with DNS, TCP and TLS. | An API or CDN you will fetch from soon. |
| `preload(href, options)` | Downloads a stylesheet, font, script or image. | Critical resources of the current page. |
| `preloadModule(href, options)` | Downloads an ES module. | Modules for the likely next view. |
| `preinit(href, options)` | Downloads and runs a script or applies a stylesheet. | Styles or scripts that must apply early. |
| `preinitModule(href, options)` | Downloads and runs an ES module. | Modules that must run early. |

```tsx
import { prefetchDNS, preconnect, preload, preinit, preloadModule } from 'react-dom';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  prefetchDNS('https://analytics.example.com');
  preconnect('https://api.example.com');
  preload('/fonts/inter.woff2', { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
  preinit('/styles/critical.css', { as: 'style', precedence: 'high' });
  return <html><body>{children}</body></html>;
}

function DashboardLink() {
  return (
    <a href="/dashboard" onMouseEnter={() => preloadModule('/dashboard.js', { as: 'script' })}>
      Dashboard
    </a>
  );
}
```

Checked with React 19.3.1 server rendering. `preload` of a font produced `<link rel="preload" as="font" crossorigin="" type="font/woff2">` in the head, and `preinit` of a stylesheet produced `<link rel="stylesheet" data-precedence="...">`. Without a `precedence` option it used the value `default`. Fonts must be preloaded with `crossOrigin`, even from the same origin, or the browser downloads them twice.

Preload only what the current page needs in the first seconds. Every preload competes for bandwidth with the largest paint. For fonts and images in Next.js, `next/font` and the `Image` component add their own hints, covered in [frontend-performance-and-web-vitals.md](frontend-performance-and-web-vitals.md).

## Swap heavy dependencies

A date library or a utility belt can outweigh the rest of a small app. Sizes measured in the lab with esbuild 0.28, minified then gzipped, for one typical call. Your bundler and usage will differ, so measure your own.

| Import | Version | Gzipped | Lighter choice |
| --- | --- | --- | --- |
| `moment` default import | 2.31.0 | 20.3 KB | `dayjs` at 3.3 KB, or a `date-fns` function at 7.2 KB for `format`, or `Intl.DateTimeFormat` at 0 KB |
| `lodash` default import | 4.18.1 | 26.3 KB | `lodash/debounce` at 1.6 KB or `lodash-es` named import at 1.7 KB |
| `axios` | 1.22.0 | 23.2 KB | the built-in `fetch`, or `ky` at 11.3 KB |
| `jquery` | 4.1.0 | 27.8 KB | the DOM APIs the browser already has |

The moment figure is without locales. Under webpack, moment's locale loading can pull in every locale unless you limit it, which is how it reaches several hundred kilobytes in older apps.

A large component library can be fine when the product uses it everywhere. Replace it only when the report shows it dominates and a headless library would do.

## Measure and hold a budget

1. See the bundle. In Next.js, wrap the config with `@next/bundle-analyzer` and run the build with `ANALYZE=true`. In Vite, use `rollup-plugin-visualizer`. For any build with source maps, `source-map-explorer` works.
2. Look for the largest modules in the first-load chunks, duplicate copies of one library, and polyfills you no longer need.
3. Fix, rebuild, compare. Keep the change if the first-load size or the measured paint improved.
4. Hold the line. Add `size-limit` or `bundlewatch` to CI with a per-route budget in gzipped kilobytes and fail the build when it is crossed. A team without a budget grows the bundle a few kilobytes per feature until the paint target is out of reach.

Budget starting points used by one of the sources, per route, gzipped: about 150 KB for a server-rendered product app, 80 KB for a low-JavaScript app aimed at phones on 4G, 200 KB initial plus 80 KB per route for an app behind login used on desktops, and 30 KB per page for a static marketing or docs site. These are house defaults, not a standard. Set your own from the paint target, and see [../experiment-loop/web-vitals-and-budgets.md](../experiment-loop/web-vitals-and-budgets.md) for the published thresholds.

## Checklist

- [ ] The bundle report was read before and after the change.
- [ ] No whole-library imports from barrels or CommonJS utility belts on the client.
- [ ] Heavy components that are not on the first screen load on demand, with a sized fallback.
- [ ] Imports and file paths are literal or come from an explicit map.
- [ ] Third-party scripts use a deferred strategy or a facade.
- [ ] No render-blocking script tags in the head.
- [ ] Critical fonts and connections are hinted early, and nothing else is preloaded.
- [ ] A per-route budget runs in CI.

## Related

- [react-perf-waterfalls-and-server.md](react-perf-waterfalls-and-server.md), react performance, the other critical category and the server rules.
- [react-perf-rerender.md](react-perf-rerender.md), react performance, client rerender rules.
- [react-perf-rendering-and-js.md](react-perf-rendering-and-js.md), rendering and script loading, hydration, client data and JavaScript rules.
- [frontend-engineering.md](frontend-engineering.md), bundle budget, setting the per-route budget during stack decisions.
- [frontend-performance-and-web-vitals.md](frontend-performance-and-web-vitals.md), lcp and fonts, measuring the effect and image and font loading.
- [../experiment-loop/frontend-performance.md](../experiment-loop/frontend-performance.md), code splitting, the general bundle and main thread checklist.
- [../experiment-loop/web-vitals-and-budgets.md](../experiment-loop/web-vitals-and-budgets.md), performance budget, thresholds and CI budgets.
- [../code-review/performance-review.md](../code-review/performance-review.md), bundle size, what to flag in a diff.
