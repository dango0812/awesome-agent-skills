# Benchmarking web pages for regressions

How to measure real page load numbers in a browser, keep a baseline, compare a branch against it, and report regressions, budgets and trends.

Keywords: web performance benchmark, page speed, page load time, performance regression, ttfb, fcp, lcp, dom interactive, full load, navigation timing, resource timing, performance.getEntries, bundle size, transfer size, request count, slowest resources, third-party scripts, performance trend, playwright, 페이지 속도, 웹 성능 측정, 성능 회귀, 로딩 시간, 번들 크기, 성능 추세, 벤치마크

## The idea

Performance rarely dies in one change. Each pull request adds 50 ms here and 20 KB there until the page takes eight seconds and nobody knows when it got slow. The defense is to measure real numbers from a real browser, keep a baseline, compare every branch with it, and watch the trend.

This procedure is read only. It produces a report and changes no code unless the owner asked for fixes.

## Modes

| Mode | What it does |
|---|---|
| Full audit | Measure the pages, compare with the baseline, check budgets, save the report |
| Baseline | Measure before a change and save the result as the baseline |
| Quick | One run per page, absolute numbers and budgets only, no comparison verdict |
| Pages | Measure a given list of paths, such as `/`, `/dashboard`, `/api/health` |
| Diff | Measure only pages the current branch touches |
| Trend | Show the last few saved runs per page |

## Step 1. Prepare

- Make a reports folder in the project, for example `perf-reports/` with a `baselines/` folder inside, and keep it out of the build.
- In a git worktree used for timing, run `git update-index --refresh` before anything is timed. A stale index makes the first git call (a version stamp in the dev server, a build step) pay a full refresh inside the timed region.
- Build and serve the app the way production does. A dev server with hot reload measures the dev server.

## Step 2. Pick the pages

- Use the list the owner gave.
- Otherwise open the start URL, collect same-origin links, skip anything that looks like logout, delete or unsubscribe, and propose the home page plus up to five main navigation targets. Confirm the list if someone can answer. Headless, use that list and state it in the report.
- Diff mode. List files changed against the base branch (`git diff <base>...HEAD --name-only`) and map them to the routes they serve.

## Step 3. Collect the numbers

Open each page in a fresh browser context, wait for the load event, then run one function inside the page that returns every metric. A fresh context per run keeps runs independent. Any automation tool works. This Playwright version was run for this card against a local page with Microsoft Edge through `playwright-core`.

```js
import { chromium } from 'playwright-core';

// Runs inside the page and returns one plain object.
const collect = async () => {
  const nav = performance.getEntriesByType('navigation')[0];
  // Paint and LCP entries can arrive after the load event, so observe them buffered and wait.
  const observeLast = (type) => new Promise((done) => {
    let last = null;
    new PerformanceObserver((list) => {
      const e = list.getEntries().filter((x) => type !== 'paint' || x.name === 'first-contentful-paint').at(-1);
      if (e) last = e.startTime;
    }).observe({ type, buffered: true });
    setTimeout(() => done(last), 3000);
  });
  const [fcp, lcp] = await Promise.all([observeLast('paint'), observeLast('largest-contentful-paint')]);
  const res = performance.getEntriesByType('resource');
  const sum = (list) => list.reduce((s, r) => s + (r.transferSize || 0), 0);
  // A stylesheet <link> reports initiatorType "link", not "css".
  const isCss = (r) => r.initiatorType === 'link' && /\.css$/.test(new URL(r.name).pathname);
  return {
    ttfb_ms: nav.responseStart,                       // from navigation start, the standard TTFB
    server_wait_ms: nav.responseStart - nav.requestStart,
    fcp_ms: fcp,                                      // null means missing, never zero
    lcp_ms: lcp,
    dom_interactive_ms: nav.domInteractive,
    dom_complete_ms: nav.domComplete,
    full_load_ms: nav.loadEventEnd,
    total_requests: res.length + 1,
    total_transfer_bytes: nav.transferSize + sum(res),
    js_bytes: sum(res.filter((r) => r.initiatorType === 'script')),
    css_bytes: sum(res.filter(isCss)),
    slowest: res.map((r) => ({ name: r.name, type: r.initiatorType, bytes: r.transferSize, ms: Math.round(r.duration) }))
      .sort((a, b) => b.ms - a.ms).slice(0, 15),
  };
};

const browser = await chromium.launch({ channel: 'msedge' }); // or 'chrome', or a bundled Chromium
for (let i = 0; i < 5; i++) {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await page.goto(process.argv[2], { waitUntil: 'load' });
  console.log(JSON.stringify(await page.evaluate(collect)));
  await ctx.close();
}
await browser.close();
```

Things the lab run showed.

- Reading paint entries right after the load event can miss FCP on a fast page. The buffered observer with a short wait fixed it.
- The first run after the browser starts was about four times slower to first byte than the next four. Add one unrecorded warmup run per page.
- `transferSize` is 0 for resources served from cache and for cross-origin resources without a `Timing-Allow-Origin` header. Their sizes then read low. Count third-party bytes with a network log or the DevTools Network panel if they matter.

Metric definitions.

| Metric | How it is computed |
|---|---|
| TTFB | `responseStart` of the navigation entry, measured from navigation start. It includes redirects, service worker startup, DNS, connection and TLS, and the request until the first byte. `responseStart - requestStart` is only the server wait part, so label it separately |
| FCP | The `first-contentful-paint` paint entry |
| LCP | The last `largest-contentful-paint` entry before the user interacts. The browser stops reporting new candidates after the first tap, scroll or key press |
| DOM interactive, DOM complete, full load | `domInteractive`, `domComplete` and `loadEventEnd` from the navigation entry |
| Requests, transfer, JS, CSS | Counts and `transferSize` sums from resource entries plus the document |

Rules.

- Run five times per page, plus one warmup. Use each metric's median and keep the range.
- A missing metric is not available. Never record it as zero.
- A page that failed to load is a failure, not a slow page.
- Lab numbers are a single device on a single network. Field data at the 75th percentile is what Core Web Vitals are judged on (see `web-vitals-and-budgets.md`).

## Step 4. Save a baseline

Save one JSON object per run. Each `_ms` value is the median of `runs` runs. `range_ms` holds the min and max of each timing.

```json
{
  "url": "https://example.test",
  "timestamp": "2026-12-09T10:00:00Z",
  "branch": "main",
  "runs": 5,
  "pages": {
    "/": {
      "ttfb_ms": 120, "fcp_ms": 450, "lcp_ms": 800,
      "dom_interactive_ms": 600, "dom_complete_ms": 1200, "full_load_ms": 1400,
      "total_requests": 42, "total_transfer_bytes": 1250000,
      "js_bundle_bytes": 450000, "css_bundle_bytes": 85000,
      "range_ms": { "lcp": [760, 840], "full_load": [1350, 1480] },
      "largest_resources": [
        { "name": "main.js", "size": 320000, "duration": 180 },
        { "name": "vendor.js", "size": 130000, "duration": 90 }
      ]
    }
  }
}
```

Write it as `baselines/baseline.json` and also keep an immutable copy named with a UTC timestamp, such as `20261209T100000Z-baseline.json`, for trends. Only the baseline mode overwrites `baseline.json`.

## Step 5. Compare

Run `vet-the-number.md` before reporting any delta. A stored baseline ran earlier, so the two sides cannot alternate. Compare each delta with both sides' ranges instead, and name the limiter from the slowest resources. A baseline without a run count counts as one run. One run on either side, or no named limiter, makes the verdict inconclusive. Say which, and recommend a fresh baseline.

Without a baseline, report absolute numbers and budgets only, mark the comparison as unavailable and recommend taking one.

Thresholds, applied per metric, regression first, then warning, otherwise fine.

| Metric kind | Regression | Warning |
|---|---|---|
| Timing | Up more than 50 percent, or up more than 500 ms | Up more than 20 percent |
| Bundle size and total transfer | Up more than 25 percent | Up more than 10 percent |
| Request count | None | Up more than 30 percent |

- A delta smaller than either side's spread (max minus min) is fine, with no measurable difference, whatever threshold it crosses.
- A zero baseline makes the percentage change not available. Absolute timing thresholds still apply.
- Negative deltas are improvements.
- Thresholds are relative on purpose. 2 s is fine for a complex dashboard and terrible for a landing page. Compare against your own baseline.

Report shape.

```
PERFORMANCE REPORT  https://example.test
Verdict: slower. LCP 800 ms to 1600 ms at the median, outside both ranges, bound by the hero image decode
Branch: feature/x against baseline (main)
Runs: 5 per side (medians, ranges in the JSON report)

Page: /
Metric            Baseline   Current   Delta     Status
TTFB              120ms      135ms     +15ms     OK
FCP               450ms      480ms     +30ms     OK
LCP               800ms      1600ms    +800ms    REGRESSION
DOM Interactive   600ms      650ms     +50ms     OK
DOM Complete      1200ms     1350ms    +150ms    OK
Full Load         1400ms     2100ms    +700ms    REGRESSION
Total Requests    42         58        +16       WARNING
Transfer Size     1.2MB      1.8MB     +0.6MB    REGRESSION
JS Bundle         450KB      720KB     +270KB    REGRESSION
CSS Bundle        85KB       88KB      +3KB      OK

Regressions: 4
  1. LCP 800 ms to 1600 ms, a large new image or a blocking resource
  2. Transfer 1.2 MB to 1.8 MB, new script bundles
  3. JS 450 KB to 720 KB, a new dependency or lost tree shaking
  4. Full load 1400 ms to 2100 ms, see the slowest resources
```

## Step 6. Slowest resources

List the ten slowest resources with type, size and duration. Mark third-party ones (any host other than the page's origin). Each recommendation names one resource from this list or from a regression, the metric it moves, and one remedy (split, defer, compress, lazy load, cache).

```
#  Resource               Type     Size    Duration
1  vendor.chunk.js        script   320KB   480ms
2  main.js                script   250KB   320ms
3  hero-image.webp        img      180KB   280ms
4  analytics.js           script   45KB    250ms   third-party
5  fonts/inter-var.woff2  font     95KB    180ms

- vendor.chunk.js. Code split, 320 KB on the initial load.
- analytics.js. Load with async or defer, it blocks rendering for 250 ms.
- hero-image.webp. Add width and height to stop layout shift.
```

Third-party scripts are context. Flag them, since the team often cannot fix a slow analytics vendor, and lead with first-party fixes.

## Step 7. Budget check

For each available metric, fail at or above the budget, warn from 90 percent up to the budget, otherwise pass. Missing metrics are excluded. Grade by the share of metrics below budget (pass or warning). A means all, B at least two thirds, C at least half, D fewer than half. With nothing measured the grade is not available.

```
Metric          Budget    Actual   Status
FCP             < 1.8s    0.48s    PASS
LCP             < 2.5s    1.6s     PASS
Total JS        < 500KB   720KB    FAIL
Total CSS       < 100KB   88KB     PASS
Total Transfer  < 2MB     1.8MB    WARNING (90%)
HTTP Requests   < 50      58       FAIL

Grade: B (4 of 6 below budget, 3 pass, 1 warning, 2 fail)
```

These page level budgets are a loose ceiling. The stricter initial load targets in `web-vitals-and-budgets.md` (for example about 200 KB of compressed script on first load) are the better goal for a new app.

## Step 8. Trends

Load every saved run and baseline file, order them by timestamp and show the last five per page. FCP and LCP medians, script bytes, request count and grade (a dash for baseline files). End with one line naming the direction and rate, for example "degrading, LCP doubled in eight days, script bundle up about 50 KB a week".

## Step 9. Save the report

Write the comparison, slowest resources, budget and trend sections as a Markdown file named with a UTC timestamp, and a JSON file beside it holding the baseline shape plus each page's grade and, with a baseline, the verdict and each metric's status.

## Rules of thumb

- Measure, do not estimate. Use the browser's own timing entries.
- Bundle size is the leading indicator. Load time varies with the network. Bytes are deterministic. Track them on every build.
- A baseline is essential. Without one you can report numbers but detect no regression.

## Related

- [web-vitals-and-budgets.md](web-vitals-and-budgets.md), shared keyword lcp, the official thresholds and budget values.
- [vet-the-number.md](vet-the-number.md), shared keyword performance regression, the check before any verdict.
- [noise-and-baselines.md](noise-and-baselines.md), shared keyword median, baselines and spread.
- [frontend-performance.md](frontend-performance.md), shared keyword bundle size, fixes for what this finds.
- [profiling-tools.md](profiling-tools.md), shared keyword page speed, Lighthouse and DevTools for deeper traces.
- [../seo/audit-checklist.md](../seo/audit-checklist.md), shared keyword core web vitals, page speed as part of a search audit.
- [../ui-quality/react-perf-waterfalls-and-server.md](../ui-quality/react-perf-waterfalls-and-server.md), shared keyword waterfall, request chains in React apps.
