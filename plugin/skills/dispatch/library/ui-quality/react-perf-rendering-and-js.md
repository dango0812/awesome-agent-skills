# React performance, rendering, client data and JavaScript

The rules for cheaper rendering and hydration, client-side data fetching and event listeners, and plain JavaScript speed in hot paths of a React app.

Keywords: hydration, hydration mismatch, suppresshydrationwarning, content-visibility, activity, conditional rendering, svg animation, usetransition, swr, deduplication, passive event listener, localstorage, layout thrashing, reflow, requestidlecallback, set and map lookup, tosorted, flatmap, virtualization, 하이드레이션, 렌더링 성능, 레이아웃 스래싱, 이벤트 리스너, 로컬스토리지, 자바스크립트 성능, 가상 스크롤

## How to use these rules

These are the medium and low impact categories of the React rule set: rendering (medium), client-side data fetching (medium high), and JavaScript speed (low to medium). Apply them after the waterfall and bundle fixes, and only where a profile or a visible bug points at them. Script loading and resource hints, which the rule set files under rendering, are in [react-perf-bundle-and-loading.md](react-perf-bundle-and-loading.md).

## Rendering

### Render conditionally with a ternary when the condition can be a number

Impact low, but a visible bug. `{count && <Badge />}` renders the text `0` when `count` is 0, and `NaN` when it is `NaN`. Checked with React 19.3.1 server rendering, which produced `<div>0</div>` and `<div>NaN</div>`.

```tsx
{count > 0 ? <span className="badge">{count}</span> : null}
```

`&&` is safe when the left side is a real boolean, such as `isOpen && <Menu />` or `items.length > 0 && <List />`.

### Prevent hydration flicker for client-only values

Impact medium. A value that lives only in the browser (a theme in `localStorage`, a dismissed banner) causes one of two problems. Reading it during render crashes on the server, since `localStorage` does not exist there. Reading it in an effect renders the default first and then flips, so the user sees a flash.

The fix is a tiny inline script that sets the value on the DOM before React hydrates.

```tsx
function ThemeScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `(function(){try{var t=localStorage.getItem('theme')||'light';document.documentElement.dataset.theme=t;}catch(e){}})();`,
      }}
    />
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><ThemeScript /></head>
      <body>{children}</body>
    </html>
  );
}
```

- The script runs while the HTML is parsed, so the first paint already has the right theme.
- Put `suppressHydrationWarning` on the element the script changes. React would otherwise warn that the attribute it finds is not the one it rendered. It only silences that one element, one level deep.
- Style from the attribute (`[data-theme='dark']`) with CSS, so no React state is needed for the first paint.
- Keep the script short and free of user input. It runs with full page rights.

Use the same pattern for any preference that must be right on first paint. For values that can wait, read them after mount with `useSyncExternalStore`, whose `getServerSnapshot` gives the server and the first client render the same value.

### Suppress only expected mismatches

Impact low to medium. Some text is meant to differ between server and client, such as a timestamp formatted in the visitor's time zone. Wrap that text in an element with `suppressHydrationWarning`.

```tsx
<time dateTime={iso} suppressHydrationWarning>{new Date(iso).toLocaleString()}</time>
```

Do not use it to hide real bugs. A mismatch you did not expect usually means server and client render from different data, read `Math.random()` or `Date.now()` during render, or check `typeof window` in render. For those, render a stable value first and fill in the client value after mount.

### Defer off-screen rendering with content-visibility

Impact high for long pages and lists. `content-visibility: auto` lets the browser skip layout and paint for sections that are off screen until they come near the viewport.

```css
.message-item {
  content-visibility: auto;
  contain-intrinsic-size: auto 80px;
}
```

Always pair it with `contain-intrinsic-size`, which gives skipped items a placeholder height so the scrollbar does not jump. The `auto` keyword makes the browser remember the real size once an item has rendered. The source estimates a tenfold faster first render for 1,000 messages, with about 990 skipped; that figure was not measured here. Content that is skipped is still in the DOM, so find in page and screen readers still reach it. Check browser support for your audience.

For thousands of rows, or rows that are expensive to keep in the DOM at all, virtualize instead (below).

### Keep hidden UI alive with Activity

Impact medium. For an expensive panel that the user toggles often (a dropdown with a big menu, a tab with a heavy chart), `<Activity>` hides it without unmounting, so state and DOM survive.

```tsx
import { Activity } from 'react';

<Activity mode={isOpen ? 'visible' : 'hidden'}>
  <ExpensiveMenu />
</Activity>
```

In the lab with React 19.3.1, hidden mode kept the element in the DOM with `display: none !important`, the child's state survived a hide and show, and its effect was cleaned up on hide and set up again on show. So subscriptions stop while hidden and must not hold anything the hidden UI needs. Use it where remounting is costly or loses state the user cares about, not for every conditional.

### Animate a wrapper, not the SVG element

Impact low. Some browsers do not hardware accelerate CSS transforms on SVG elements. Put the animation on a wrapping `div` instead.

```tsx
<div className="animate-spin">
  <svg width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" /></svg>
</div>
```

This applies to `transform`, `opacity`, `translate`, `scale` and `rotate`. Behavior varies by browser and version, so confirm with the Performance panel that frames are smooth.

### Hoist static JSX

Impact low. Static JSX, such as a large inline SVG or a fixed skeleton, can live in a module constant so it is not rebuilt every render.

```tsx
const loadingSkeleton = <div className="animate-pulse h-20 bg-gray-200" />;

function Container({ loading }: { loading: boolean }) {
  return <div>{loading ? loadingSkeleton : null}</div>;
}
```

React Compiler does this on its own when enabled.

### Reduce SVG precision

Impact low. Coordinates with six decimals bloat icon files for no visible gain. One decimal is usually enough; the right number depends on the `viewBox` size.

```bash
npx svgo --precision=1 --multipass icon.svg
```

Compare the icon before and after at its real size, since very small `viewBox` values need more decimals.

### Use useTransition for loading state

Impact low, clearer code. `useTransition` gives a pending flag for an update without a separate `isLoading` state.

```tsx
const [query, setQuery] = useState('');
const [results, setResults] = useState<Result[]>([]);
const [isPending, startTransition] = useTransition();

function handleSearch(value: string) {
  setQuery(value);   // urgent, the input updates now
  startTransition(async () => {
    const data = await fetchResults(value);
    startTransition(() => setResults(data));
  });
}
```

Points the source left out, from the React docs.

- A state update after an `await` inside the transition is not treated as part of the transition. Wrap it in `startTransition` again, as above.
- Async transitions are not cancelled when a new one starts, and responses can arrive out of order. Guard against stale results (compare the query, or use an abort signal), or use `useActionState` or a data library that orders them.
- If the function throws, the error goes to the nearest error boundary and `isPending` resets.

## Client-side data fetching

### Deduplicate requests with a data library

Impact medium high. Several components that each `fetch` the same URL in an effect make several requests and keep separate copies. A client cache such as SWR or TanStack Query shares one request and one cached result, revalidates in the background, and handles focus and reconnect.

```tsx
import useSWR from 'swr';
import useSWRImmutable from 'swr/immutable';
import useSWRMutation from 'swr/mutation';

const { data: users } = useSWR('/api/users', fetcher);
const { data: config } = useSWRImmutable('/api/config', fetcher);   // never revalidates
const { trigger } = useSWRMutation('/api/user', updateUser);
```

Checked against SWR 2.5.1: `swr/immutable`, `swr/mutation` and `swr/subscription` export their hook as the default export. One source imports `useSWRMutation` as a named export and a `useImmutableSWR` from a project file; neither matches the package. On a framework that fetches on the server, prefer server fetching for the first render and use the client cache for what changes after load.

### Share one global listener

Impact low. A hook that adds a `keydown` listener per instance adds N listeners for N components. Keep one listener and a registry of callbacks.

```tsx
import useSWRSubscription from 'swr/subscription';

const keyCallbacks = new Map<string, Set<() => void>>();

function useKeyboardShortcut(key: string, callback: () => void) {
  useEffect(() => {
    if (!keyCallbacks.has(key)) keyCallbacks.set(key, new Set());
    keyCallbacks.get(key)!.add(callback);
    return () => {
      const set = keyCallbacks.get(key);
      set?.delete(callback);
      if (set?.size === 0) keyCallbacks.delete(key);
    };
  }, [key, callback]);

  useSWRSubscription('global-keydown', () => {
    const handler = (e: KeyboardEvent) => {
      if (e.metaKey) keyCallbacks.get(e.key)?.forEach((cb) => cb());
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  });
}
```

Every hook using the same subscription key shares one listener. Pass a stable `callback` (wrapped in `useCallback`), or the set churns on every render. A plain module-level reference count does the same job without SWR.

### Mark scroll, touch and wheel listeners passive

Impact medium. A browser has to wait for a `touchstart`, `touchmove` or `wheel` listener to finish before scrolling, in case it calls `preventDefault()`. A passive listener promises not to, so scrolling starts at once.

```ts
document.addEventListener('touchstart', onTouch, { passive: true });
document.addEventListener('wheel', onWheel, { passive: true });
```

Chrome, and other browsers for some of these events, already treat them as passive by default when the listener is on `window`, `document` or `body`, but not on other elements, so say it explicitly. Do not use passive when the listener must block scrolling, as in a custom swipe, a pinch zoom or a drawing canvas.

### Version and minimize what goes into localStorage

Impact medium. Stored data outlives deploys. Put a version in the key, store only the fields the UI needs, migrate old versions, and wrap every access in `try` and `catch`, since storage throws when it is full, disabled, or blocked in some private modes.

```ts
const VERSION = 'v2';

function saveConfig(config: { theme: string; language: string }) {
  try { localStorage.setItem(`userConfig:${VERSION}`, JSON.stringify(config)); } catch {}
}

function loadConfig() {
  try {
    const raw = localStorage.getItem(`userConfig:${VERSION}`);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

function migrate() {
  try {
    const v1 = localStorage.getItem('userConfig:v1');
    if (v1) {
      const old = JSON.parse(v1);
      saveConfig({ theme: old.darkMode ? 'dark' : 'light', language: old.lang });
      localStorage.removeItem('userConfig:v1');
    }
  } catch {}
}
```

Never store tokens, personal data or internal flags there. Anything in `localStorage` is readable by any script that runs on the page.

## Long lists

Render only the visible rows when a list has many hundreds of items or each row is costly. TanStack Virtual is a common headless choice.

```tsx
import { useVirtualizer } from '@tanstack/react-virtual';

function VirtualList({ items }: { items: Item[] }) {
  const parentRef = useRef<HTMLDivElement>(null);
  const virtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 50,
    overscan: 5,
  });
  return (
    <div ref={parentRef} style={{ height: 400, overflow: 'auto' }}>
      <div style={{ height: virtualizer.getTotalSize(), position: 'relative' }}>
        {virtualizer.getVirtualItems().map((row) => (
          <div key={row.key} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: row.size, transform: `translateY(${row.start}px)` }}>
            {items[row.index].name}
          </div>
        ))}
      </div>
    </div>
  );
}
```

Virtualized rows are not in the DOM, so find in page misses them and screen readers see only part of the list. Give the list its total count (for example `aria-rowcount` on a grid) and a search or filter, and keep keyboard focus on a row that stays rendered. Give each row a stable key from the data, never the index.

## JavaScript in hot paths

These matter in code that runs often: render loops over large arrays, scroll and pointer handlers, and code on the server per request. Elsewhere, prefer the clearer version.

| Rule | Do this | Why |
| --- | --- | --- |
| Batch layout reads and writes | Do all style writes, then read layout once, or toggle a class | A layout read (`offsetWidth`, `getBoundingClientRect()`, `getComputedStyle()`) after a write forces a synchronous reflow |
| Index for repeated lookups | Build `new Map(users.map((u) => [u.id, u]))` once | `find` in a loop is a nested loop |
| Use `Set` and `Map` for membership | `allowed.has(id)` | `includes` scans the whole array |
| Cache repeated pure calls | A module-level `Map` keyed by input | Same input, same result, computed once |
| Cache storage reads | Read `localStorage` or cookies once into memory, keep the copy in sync on write | Storage access is synchronous |
| Combine iterations | One loop that pushes into three arrays | Three `filter` calls walk the array three times |
| Map and filter in one pass | `flatMap((u) => (u.active ? [u.name] : []))` | No intermediate array |
| Return early | Exit the loop on the first failure | Later items cannot change the answer |
| Check length before deep compare | `if (a.length !== b.length) return true` | Sorting and joining is the expensive part |
| Min and max in one loop | Track both in a single pass | Sorting is O(n log n) and copies |
| Hoist regular expressions | Module constant, or `useMemo` keyed on the pattern | Building a `RegExp` each render or iteration |
| Copy instead of mutate | `toSorted`, `toReversed`, `toSpliced`, `with` | `sort` mutates props and state in place |
| Cache property access in tight loops | Read `obj.config.settings.value` once before the loop | Repeated lookups in a hot loop |
| Defer non-critical work | `requestIdleCallback` with a `timeout` | Keeps the main thread free for input |

Details and traps for the ones that bite.

Layout thrashing. Writes followed by one read cost one layout. A read between writes costs a layout each time. In React, prefer toggling a class through `className` over writing styles in an effect.

```ts
element.style.width = '100px';
element.style.height = '200px';
const { width, height } = element.getBoundingClientRect();   // one reflow
```

The index map, measured. With 1,000 orders and 1,000 users on Node 24, `find` per order took about 5.8 ms and building a `Map` then looking up took about 0.17 ms.

Global regular expressions keep state. A regex with the `g` flag remembers `lastIndex`. In the lab, with `const re = /foo/g`, calling `re.test('foo')` twice returned `true` and then `false`. Two separate `/foo/g` literals each start fresh, so the bug appears only when one regex object is reused, as with a module constant. Do not share a global regex across calls that use `test` or `exec`, or reset `lastIndex` first. When building a regex from user input, escape it.

Spreading into `Math.max`. `Math.max(...arr)` throws a range error on large arrays. On Node 24.13 the limit was about 124,800 elements; the source reports about 124,000 in Chrome 143 and 638,000 in Safari 18. Use a loop for arrays that can be large.

Immutable array methods. `toSorted`, `toReversed`, `toSpliced` and `with` exist in Chrome 110, Safari 16, Firefox 115 and Node 20 or later, and were confirmed on Node 24. For older targets use `[...arr].sort()`. Calling `arr.sort()` on a prop inside `useMemo` mutates the parent's array, which is a bug, not just slow.

Cookie parsing. Splitting each pair on every `=` drops part of values that contain `=`, such as base64 tokens. In the lab the naive split turned `token=abc==` into `abc`. Split at the first `=` and decode.

```ts
function parseCookies(header: string) {
  return Object.fromEntries(
    header.split('; ').filter(Boolean).map((pair) => {
      const i = pair.indexOf('=');
      return [pair.slice(0, i), decodeURIComponent(pair.slice(i + 1))];
    }),
  );
}
```

Cached reads go stale. Invalidate a storage cache on the `storage` event (another tab wrote) and when the page becomes visible again. Clear a cached auth check when auth changes.

```ts
window.addEventListener('storage', (e) => { if (e.key) storageCache.delete(e.key); });
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') storageCache.clear();
});
```

Idle callbacks. Use `requestIdleCallback` for analytics, saving drafts, prefetching and warming caches, never for work the user is waiting on. Pass `{ timeout: 2000 }` when the work must happen eventually. For big jobs, process items while `deadline.timeRemaining() > 0` and schedule the rest. Safari has long lacked this API, so feature detect. A `setTimeout` fallback does not pass a deadline object, so code that reads `timeRemaining` needs its own time budget in the fallback. For yielding inside long tasks, `scheduler.yield()` is covered in [../experiment-loop/frontend-performance.md](../experiment-loop/frontend-performance.md).

Heavy computation. Move parsing, sorting and number crunching over large data into a web worker, and post the result back.

## Checklist

- [ ] No number on the left of `&&` in JSX.
- [ ] Client-only preferences are applied before hydration, with no flash and no unexpected mismatch warnings.
- [ ] Long pages use `content-visibility` with an intrinsic size, or the list is virtualized with accessible counts.
- [ ] Repeated client requests go through one cache.
- [ ] Scroll, touch and wheel listeners are passive unless they must block.
- [ ] Stored data is versioned, minimal and wrapped in error handling, and holds no secrets.
- [ ] Hot loops avoid layout reads between writes and repeated linear lookups.

## Related

- [react-perf-rerender.md](react-perf-rerender.md), usetransition and usedeferredvalue, the rerender rules.
- [react-perf-bundle-and-loading.md](react-perf-bundle-and-loading.md), script defer and resource hints, loading rules.
- [react-perf-waterfalls-and-server.md](react-perf-waterfalls-and-server.md), server rendering, server side rules that pair with hydration.
- [theming-and-dark-mode.md](theming-and-dark-mode.md), dark mode, the theme the no-flicker script applies.
- [data-display-and-tables.md](data-display-and-tables.md), virtualization and tables, list and table UI.
- [accessibility-screen-readers-and-aria.md](accessibility-screen-readers-and-aria.md), aria, how virtualized lists stay usable with a screen reader.
- [../experiment-loop/frontend-performance.md](../experiment-loop/frontend-performance.md), layout thrashing and main thread, the general checklist.
- [../experiment-loop/profiling-tools.md](../experiment-loop/profiling-tools.md), performance panel, finding the hot path first.
