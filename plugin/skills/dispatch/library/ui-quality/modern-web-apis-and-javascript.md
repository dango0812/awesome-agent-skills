# Modern web APIs and JavaScript built-ins

How to use the browser and language features that replace router glue, prefetch scripts, date and duration helpers, utility libraries, timeout wrappers and cross-tab hacks, with their Baseline status and a fallback for each.

Keywords: navigation api, navigate event, intercept, speculation rules, prerender, prefetch, intl.durationformat, intl.segmenter, intl.listformat, relativetimeformat, abortsignal.timeout, abortsignal.any, promise.withresolvers, set methods, iterator helpers, tosorted, object.groupby, broadcastchannel, web locks, opfs, storage persist, compression streams, 브라우저 api, 최신 자바스크립트, 내비게이션 api, 프리렌더, 국제화 포맷, 탭 간 통신, 브라우저 저장소

## When to open this

- About to install a package for dates, durations, deep clone, set math, timeouts, routing, prefetching or cross-tab messaging.
- Writing a single page app router by hand, or wiring `history.pushState` and `popstate`.
- Formatting times, durations, lists or relative dates for Korean and English users.
- Storing large files in the browser, or making two tabs of the same app agree on something.

Statuses come from the web-features data, version 3.50.0 published on 10 December 2026, which feeds the Baseline badges on MDN and web.dev, read on 12 December 2026. Newly available means every current major browser has it. Widely available means 30 months have passed since then, so no fallback is needed. The JavaScript examples were run in Node 24.13, whose `Intl` data can differ slightly from a given browser's.

## Navigation API

One `navigate` event fires for every same-document navigation, whether from a link, a form, `back()`, the browser's back button or script. It replaces the old pattern of intercepting clicks on every `<a>`, calling `history.pushState`, listening to `popstate` and restoring scroll by hand.

```js
if ('navigation' in window) {
  navigation.addEventListener('navigate', (event) => {
    if (!event.canIntercept || event.hashChange || event.downloadRequest !== null) return;
    const url = new URL(event.destination.url);
    if (!url.pathname.startsWith('/episodes/')) return; // let the browser load other pages
    event.intercept({
      async handler() {
        const data = await loadEpisode(url.pathname, { signal: event.signal });
        renderEpisode(data);
      },
    });
  });
}
```

- The address bar updates when `intercept` is called, and the handler fills in the page. `event.signal` aborts if the user navigates again before it finishes, so pass it to `fetch`.
- Focus and scroll are handled after the handler settles, by default (`focusReset` and `scroll` both `"after-transition"`). That fixes two accessibility bugs most hand made routers have. Set them to `"manual"` only when you handle both yourself.
- `navigation.navigate(url, { state, history: 'replace' })`, `navigation.back()`, `navigation.entries()` and `navigation.currentEntry.getState()` replace the matching `history` calls with a state per entry.
- `event.navigationType` tells `push`, `replace`, `reload` and `traverse` apart, which is the direction signal a view transition needs.

Status. Baseline newly available since 13 January 2026 (Chrome 102, Firefox 147, Safari 26.2). The `precommitHandler` option for redirecting before the address changes is limited, with no Safari in the data.

When to use it. In a framework with a router (Next.js, React Router, SvelteKit, Nuxt), use the router and do not add a second interceptor. Reach for the Navigation API in plain pages, small apps without a router, or a library that is building one. In older browsers the `if` above skips everything and links do full page loads, which still work.

## Speculation rules

A JSON block asks the browser to prefetch or fully prerender likely next pages, so a click shows the next page at once. It replaces hover prefetch scripts and `<link rel="prerender">`.

```html
<script type="speculationrules">
{
  "prerender": [{
    "where": { "and": [
      { "href_matches": "/*" },
      { "not": { "href_matches": "/logout" } },
      { "not": { "selector_matches": "[data-no-prerender]" } }
    ]},
    "eagerness": "moderate"
  }]
}
</script>
```

- `prefetch` fetches only the document. `prerender` loads and runs the whole page in a hidden tab, which costs more but makes the navigation instant.
- Eagerness decides when. `conservative` starts on pointer or mouse down, `moderate` after the user hovers or focuses a link for a moment, `eager` on the slightest hint, and `immediate` at once. Rules with `where` default to `conservative`, and rules with a `urls` list to `immediate`.
- A page being prerendered has `document.prerendering` set to true, and a `prerenderingchange` event fires when the user actually arrives. Hold analytics page views and anything with side effects until then.

Status. Limited, Chromium only (Chrome and Edge 109 and later). Other browsers ignore the script element, so it is a safe progressive enhancement.

Pitfalls.

- Exclude every link whose GET request changes something, such as sign out, add to cart or a one time token link.
- Prerender is same site only. Cross site links get at most a prefetch.
- A strict Content Security Policy blocks the inline script unless `script-src` allows `'inline-speculation-rules'` with a hash or nonce.
- Measure the gain with the method in [frontend-performance-and-web-vitals.md](frontend-performance-and-web-vitals.md). `fetchpriority` and `content-visibility` are also covered there.

## `Intl` for Korean and English

Plural rules, numbers, dates and grapheme counting are covered in [i18n-and-rtl.md](i18n-and-rtl.md). These are the parts that matter most for a media or learning app.

| Job | Replaces | Code | English | Korean |
|---|---|---|---|---|
| Duration in words | Hand built "1h 5m" strings | `new Intl.DurationFormat(l, { style: 'long' }).format({ hours: 1, minutes: 5, seconds: 30 })` | 1 hour, 5 minutes, 30 seconds | 1시간 5분 30초 |
| Player time | `padStart` math | `new Intl.DurationFormat(l, { style: 'digital', hoursDisplay: 'auto' }).format({ minutes: 3, seconds: 7 })` | 03:07 | 03:07 |
| Relative date | moment, date-fns `formatDistance` | `new Intl.RelativeTimeFormat(l, { numeric: 'auto' }).format(-1, 'day')` | yesterday | 어제 |
| A list | `join(', ')` plus "and" | `new Intl.ListFormat(l, { type: 'conjunction' }).format(items)` | apples, pears, and oranges | 사과, 배 및 귤 |
| Sentences | Splitting on `.` | `new Intl.Segmenter(l, { granularity: 'sentence' })` | `Hi there.`, `How are you?`, `Fine.` | `안녕하세요.`, `잘 지내요?`, `네!` |
| Words | Splitting on spaces | `new Intl.Segmenter(l, { granularity: 'word' })` with `isWordLike` | words | 오늘, 영어, 문장을, 들어요 |

- `DurationFormat` with `style: 'digital'` shows hours as `0:03:07` unless you pass `hoursDisplay: 'auto'`.
- Korean `ListFormat` with `conjunction` uses the formal 및. For casual copy, `type: 'unit'` gives 사과 배 귤, or write the sentence by hand.
- The sentence segmenter handles `?`, `!` and abbreviations better than a regular expression, which matters when you cut text into chunks for text to speech (see [in-browser-ml-and-audio.md](in-browser-ml-and-audio.md)).
- Korean word segments keep particles attached (문장을), so do not use them as dictionary words without stemming.

Status. `DurationFormat` is Baseline newly available since 4 March 2025 (Chrome 129, Firefox 136, Safari 16.4). `Segmenter` is widely available since 16 October 2026. `RelativeTimeFormat` and `ListFormat` are widely available. For `DurationFormat` in older browsers, fall back to `NumberFormat` with `style: 'unit'` and `unit: 'minute'` per part. `Temporal` is still limited (no Safari in the data), so keep `Date` plus `Intl.DateTimeFormat` with an explicit `timeZone` for now.

## Language built-ins that replace utility code

| Built-in | Replaces | Status |
|---|---|---|
| `arr.toSorted()`, `toReversed()`, `toSpliced()`, `with(i, v)` | `[...arr].sort()`, lodash, accidental mutation of state | Widely available |
| `Object.groupBy(items, fn)`, `Map.groupBy` | lodash `groupBy`, reduce boilerplate | Widely available |
| `structuredClone(value)` | `JSON.parse(JSON.stringify())`, lodash `cloneDeep` | Widely available |
| `a.union(b)`, `intersection`, `difference`, `symmetricDifference`, `isSubsetOf` | Hand written set math | Newly available since 11 June 2024 |
| Iterator helpers, `.map`, `.filter`, `.take`, `.drop`, `.toArray` on iterators, `Iterator.from` | Converting to arrays first, generator utility packages | Newly available since 31 March 2025 |
| `Promise.withResolvers()` | `let resolve; new Promise(r => resolve = r)` | Widely available since 5 September 2026 |
| `Array.fromAsync(iterable)` | Manual `for await` collection | Widely available |
| `Promise.try(fn)` | Wrapping sync throws into a promise | Newly available since 7 January 2025 |
| `RegExp.escape(str)` | Hand written escape functions | Newly available since 1 May 2025 |

```js
const done = new Set(['ep1', 'ep2']);
const queue = new Set(['ep2', 'ep3']);
queue.difference(done);              // Set { 'ep3' }

const { promise, resolve } = Promise.withResolvers();
audio.addEventListener('ended', resolve, { once: true });
await promise;

function* naturals() { let n = 0; while (true) yield n++; }
// Lazy: only the first three odd numbers are computed.
naturals().filter((n) => n % 2).map((n) => n * 10).take(3).toArray(); // [10, 30, 50]
```

In React state, `toSorted` and `with` give a new array, so they are the right default over `sort` and index assignment. For targets older than the statuses above, `core-js` has polyfills for these, added through your build tool's polyfill setting rather than by hand.

## Cancelling work with `AbortSignal`

```js
const userCancel = new AbortController();
cancelButton.onclick = () => userCancel.abort();

try {
  const res = await fetch('/api/transcript', {
    signal: AbortSignal.any([userCancel.signal, AbortSignal.timeout(8000)]),
  });
} catch (error) {
  if (error.name === 'TimeoutError') showRetry('The server took too long.');
  else if (error.name === 'AbortError') {/* the user cancelled, show nothing */}
  else throw error;
}
```

- `AbortSignal.timeout(ms)` replaces `setTimeout` plus `controller.abort()` and clears itself. It rejects with `TimeoutError`, while a manual abort rejects with `AbortError`, so the two can get different messages (both checked in Node).
- `AbortSignal.any([...])` combines signals, such as a user cancel, a timeout and a component unmount.
- Pass a signal to `addEventListener(type, fn, { signal })` to remove many listeners at once in effect cleanup.

Status. `timeout` widely available since 18 October 2026, `any` widely available since 19 September 2026.

Breaking up long tasks with `scheduler.yield()` is covered in [../experiment-loop/frontend-performance.md](../experiment-loop/frontend-performance.md). It is still limited (Chrome 129 and Firefox 142, no Safari), so keep its `setTimeout` fallback.

## Several tabs of one app

- `BroadcastChannel` sends messages to every tab, window and worker of the same origin. Use it to sync sign out, theme or "now playing" across tabs. It replaces the `storage` event trick. Widely available.
- Web Locks (`navigator.locks`) make sure only one tab does something at a time, such as syncing, refreshing a token or playing audio. Widely available.

```js
// Only one tab holds this lock, others wait in line and take over when it closes.
navigator.locks.request('audio-leader', async () => {
  becomeLeader();
  await new Promise(() => {}); // hold until this tab goes away
});

const channel = new BroadcastChannel('player');
channel.postMessage({ type: 'pause' });
channel.onmessage = ({ data }) => { if (data.type === 'pause') audio.pause(); };
```

Pass `{ ifAvailable: true }` to `request` to skip instead of waiting. A lock is released when its callback's promise settles or the tab closes.

## Storing large data in the browser

- Origin private file system (OPFS) gives each origin a private, fast file system for large binary files such as audio, model weights or a SQLite database. `navigator.storage.getDirectory()` returns the root. In a worker, `createSyncAccessHandle()` gives fast synchronous reads and writes. Widely available since 27 September 2025. `createWritable()` from the main thread is newly available since 15 September 2025.
- `navigator.storage.estimate()` reports usage and quota, and `navigator.storage.persist()` asks the browser not to evict the origin's data under storage pressure. Both widely available. Ask for persistence after the user has saved something they care about, since browsers decide using engagement signals.
- Compression streams (`new CompressionStream('gzip')`) compress data with no library before storing or uploading it. Widely available.

```js
const root = await navigator.storage.getDirectory();
const handle = await root.getFileHandle('episode-42.wav', { create: true });
const writable = await handle.createWritable();
await writable.write(blob);
await writable.close();
```

- Storage Buckets and the File System Access pickers (`showOpenFilePicker`) are Chromium only. Use `<input type="file">` for opening user files.
- Browsers can still clear data that was not made persistent, and Safari applies its own limits to sites that are not used for a while, so always keep a way to download the data again.

## Check

1. No package was added for something in the tables above that the supported browsers already have.
2. Each limited feature (speculation rules, `scheduler.yield`, `precommitHandler`, Storage Buckets) is behind feature detection, and the page works without it.
3. Navigation by link, back, forward and reload was tried, focus and scroll land in the right place, and no second router intercepts navigations.
4. Durations, relative dates and lists were checked in both Korean and English output.
5. Fetches that a user can wait on have a timeout and a cancel path, with different messages for each.

## Related

- [i18n-and-rtl.md](i18n-and-rtl.md), intl formatting and plurals, the rest of the `Intl` toolkit.
- [frontend-performance-and-web-vitals.md](frontend-performance-and-web-vitals.md), speculation rules and fetchpriority, measuring what prerendering buys.
- [navigation-and-information-architecture.md](navigation-and-information-architecture.md), url state and routes, what navigations the app should have.
- [view-transitions.md](view-transitions.md), route transitions, animating the navigations this API intercepts.
- [in-browser-ml-and-audio.md](in-browser-ml-and-audio.md), opfs and model caching, storing large model and audio files.
- [../experiment-loop/frontend-performance.md](../experiment-loop/frontend-performance.md), scheduler.yield and long tasks, yielding with a fallback.
- [../lean-code/choosing-the-approach.md](../lean-code/choosing-the-approach.md), platform before packages, the rule this file applies.
