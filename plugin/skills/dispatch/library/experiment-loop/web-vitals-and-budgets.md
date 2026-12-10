# Web vitals thresholds and performance budgets

The published thresholds for Core Web Vitals and related metrics, how they are assessed, and the budget values to enforce in CI.

Keywords: core web vitals, cwv, lcp, inp, cls, ttfb, fcp, tbt, total blocking time, largest contentful paint, interaction to next paint, cumulative layout shift, 75th percentile, p75, lighthouse score, performance budget, bundle budget, crux, field data, lab data, 코어 웹 바이탈, 웹 바이탈, 성능 예산, 로딩 성능, 레이아웃 이동, 상호작용 지연, 라이트하우스 점수

## Core Web Vitals

Checked against web.dev in December 2026.

| Metric | Measures | Good | Needs improvement | Poor |
|---|---|---|---|---|
| LCP, Largest Contentful Paint | Loading. When the largest image or text block in the viewport painted | 2.5 s or less | Over 2.5 s up to 4.0 s | Over 4.0 s |
| INP, Interaction to Next Paint | Responsiveness. Delay from a click, tap or key press to the next frame | 200 ms or less | Over 200 ms up to 500 ms | Over 500 ms |
| CLS, Cumulative Layout Shift | Visual stability. Unexpected movement of visible content | 0.1 or less | Over 0.1 up to 0.25 | Over 0.25 |

How they are assessed.

- At the 75th percentile of real page loads, split into mobile and desktop. A page passes when all three are good at the 75th percentile.
- LCP candidates are images (including the poster of a video and the first frame of an animated image), `<image>` inside SVG, elements with a CSS `url()` background image, and block elements with text. The browser stops reporting new candidates once the user taps, scrolls or presses a key.
- INP counts only clicks, taps and key presses. Hover and scroll are not interactions. The value is roughly the worst interaction on the page, ignoring one outlier per 50 interactions.
- CLS is the largest burst of shifts. A burst (session window) groups shifts less than 1 s apart, up to 5 s in total. Shifts within 500 ms of a tap, click or key press are excluded. Shifts after scrolling still count.

## Other web vitals

| Metric | Good | Poor | Notes |
|---|---|---|---|
| TTFB, Time to First Byte | 0.8 s or less | Over 1.8 s | A rough guide, not a Core Web Vital. Measured from navigation start, so it includes redirects, DNS, connection and TLS |
| FCP, First Contentful Paint | 1.8 s or less | Over 3.0 s | First text or image painted |
| TBT, Total Blocking Time | Under 200 ms on average mobile hardware | | Lab only. The sum of the part of each main thread task beyond 50 ms, after FCP. The lab stand-in for INP |

Time to Interactive was removed from the Lighthouse score in version 10. Do not set new budgets on it. Older budget lists that say "under 3.5 s on 4G" refer to it.

## The Lighthouse performance score

Lighthouse 10 and later weight five lab metrics. TBT 30 percent, LCP 25 percent, CLS 25 percent, FCP 10 percent, Speed Index 10 percent. Scores of 90 to 100 are good, 50 to 89 need improvement, 0 to 49 are poor. The score moves between runs because of network routing, A/B tests or ads on the page, browser extensions, antivirus and the test device. Run it several times and use the median, or gate on the underlying metrics.

## Lab and field

| Kind | Tools | Good for |
|---|---|---|
| Lab (synthetic) | Lighthouse, DevTools Performance panel, a scripted browser run | Reproducible checks, CI gates, isolating one issue |
| Field (real users) | The `web-vitals` library sending to your analytics, the Chrome UX Report (CrUX) | Proving users got faster. Core Web Vitals are judged on field data |

Use both. A lab win that does not show in the field at the 75th percentile did not help users. CrUX data is a rolling 28 day window, so treat it as confirmation, not as an alert.

## Budgets to enforce

Two sources gave different numbers. The stricter set is the default for new work. The looser set is a ceiling for a whole page.

| Budget | Default target | Loose page ceiling |
|---|---|---|
| JavaScript on initial load | Under about 200 KB compressed (gzip or brotli) | Under 500 KB total script transfer |
| CSS | Under about 50 KB compressed | Under 100 KB |
| Each above-the-fold image | Under about 200 KB | |
| Fonts | Under about 100 KB total | |
| Total transfer | | Under 2 MB |
| Requests | | Under 50 |
| API response time | Under 200 ms at p95 | |
| Lighthouse performance score | 90 or more | |
| LCP, INP, CLS | Good at p75 (table above) | |
| FCP | 1.8 s or less | |

The byte budgets and the 200 ms API target are common rules of thumb, not standards. Prefer a ratchet against your own baseline (no build may grow the initial script by more than a set amount) over a fixed number that does not fit the app.

## Enforcing in CI

```bash
# Lighthouse CI. The package is @lhci/cli. The unscoped npm package named lhci is something else.
npx --package=@lhci/cli lhci autorun

# Bundle size checks. size-limit is actively maintained. bundlesize still works but its last release was in March 2024.
npx size-limit
npx bundlesize --config bundlesize.config.json
```

Gate on numbers that do not depend on network noise (bytes) wherever you can. For timing gates, repeat runs and compare medians or trends so normal variance does not make the gate flaky. Add field monitoring that alerts on a real move in the p75 value, using the attribution build of `web-vitals` to locate the cause.

## Related

- [web-page-benchmark.md](web-page-benchmark.md), shared keyword lcp, measuring these numbers on your own pages.
- [frontend-performance.md](frontend-performance.md), shared keyword inp, the fixes for each metric.
- [profiling-tools.md](profiling-tools.md), shared keyword lighthouse score, how to run the tools.
- [performance-workflow.md](performance-workflow.md), shared keyword performance budget, the guard step that uses these budgets.
- [../seo/audit-checklist.md](../seo/audit-checklist.md), shared keyword core web vitals, vitals as a search ranking signal.
