# Responsive design

How to make a screen work from a 320px phone to a 1920px monitor, with mobile first breakpoints, fluid type and space, container queries, the right viewport units, safe areas, touch and zoom.

Keywords: responsive design, mobile first, breakpoints, media queries, fluid typography, clamp, fluid spacing, container queries, viewport units, dvh, svh, safe area, notch, touch targets, hover media query, reflow, zoom, srcset, horizontal scroll, 반응형 디자인, 모바일 우선, 브레이크포인트, 미디어 쿼리, 유동 타이포그래피, 컨테이너 쿼리, 안전 영역, 터치 영역

## When to open this

- Building any layout people will open on phones and desktops.
- A page scrolls sideways, overlaps, or looks like a squashed desktop on a phone.
- Headings are huge on phones or tiny on monitors, or zoom breaks the page.

## Mobile first

Write the base styles for the narrowest screen, then add `min-width` queries as space grows. Narrow first forces you to decide what matters, and wider screens only add.

```css
.panel { padding: var(--space-2); font-size: var(--text-sm); }
@media (min-width: 640px)  { .panel { padding: var(--space-4); } }
@media (min-width: 1024px) { .panel { padding: var(--space-6); font-size: var(--text-base); } }
```

A phone layout must make design sense on its own, not be the desktop columns stacked. Reorder by importance, collapse secondary panels, and turn wide tables into something a thumb can use.

## Breakpoints

Use the project's breakpoints when they exist. Otherwise use the common set, which matches Tailwind's defaults.

| Name | Min width | Typical screens |
|---|---|---|
| base | 0 | phones |
| sm | 640px | large phones in landscape, small tablets |
| md | 768px | tablets in portrait |
| lg | 1024px | tablets in landscape, small laptops |
| xl | 1280px | laptops and desktops |
| 2xl | 1536px | large desktops |

An optional 480px step helps when large phones need their own layout. One source table shifted every name down one step (sm 480, md 640, lg 768) while its own helper used the set above. This file follows the helper and Tailwind, since that is what most code already uses.

- Breakpoints follow the content, not a device list. Resize slowly from 320 to 1920 and add a breakpoint where the layout actually breaks.
- A paired `max-width` query is off by one. With `min-width: 768px` above, the lower range is `max-width: 767.98px`, or better the range syntax `@media (width < 768px)`, which matched as expected in a Chromium test.

```js
// a helper that keeps min and max queries consistent
const bp = { sm: 640, md: 768, lg: 1024, xl: 1280, '2xl': 1536 };
const up = name => `@media (min-width: ${bp[name]}px)`;
const below = name => `@media (width < ${bp[name]}px)`;
```

### Widths to test

320 (the smallest phones and the WCAG reflow width), 360 and 375 (common phones), 390 to 430 (larger phones), 768 (tablet portrait; the current iPad mini is 744), 834 and 1024 (larger tablets), 1280 and 1440 (laptops), 1920 (desktop). Then drag between them, since bugs live between breakpoints.

## Fluid type and space

`clamp(min, preferred, max)` scales smoothly between two widths. To go from a minimum size at one viewport width to a maximum at another:

```
slope     = (maxSize - minSize) / (maxWidth - minWidth)
intercept = minSize - slope x minWidth
preferred = intercept (in rem) + slope x 100 (in vw)
```

```js
// checked with Node 24; root font size 16px
function fluid(minPx, maxPx, minVw = 320, maxVw = 1200, root = 16) {
  const slope = (maxPx - minPx) / (maxVw - minVw);
  const intercept = minPx - slope * minVw;
  const r = v => +(v / root).toFixed(4);
  return `clamp(${r(minPx)}rem, ${r(intercept)}rem + ${+(slope * 100).toFixed(4)}vw, ${r(maxPx)}rem)`;
}
fluid(32, 64); // 'clamp(2rem, 1.2727rem + 3.6364vw, 4rem)'
```

Exact values for 320 to 1200 wide.

| Style | 320px | 1200px | Exact clamp |
|---|---|---|---|
| h1 | 32px | 64px | `clamp(2rem, 1.2727rem + 3.6364vw, 4rem)` |
| h2 | 28px | 48px | `clamp(1.75rem, 1.2955rem + 2.2727vw, 3rem)` |
| h3 | 24px | 36px | `clamp(1.5rem, 1.2273rem + 1.3636vw, 2.25rem)` |
| h4 | 20px | 28px | `clamp(1.25rem, 1.0682rem + 0.9091vw, 1.75rem)` |
| body | 16px | 18px | `clamp(1rem, 0.9545rem + 0.2273vw, 1.125rem)` |
| small | 14px | 14px | `0.875rem`, fixed |

One widely copied table rounds these to `clamp(2rem, 1rem + 3.6vw, 4rem)` and similar. Computed, that h1 is only 59px at 1200 and reaches 64px at 1333; the h3 is 33px at 1200; and its example of "16 to 24px between 320 and 1200", `clamp(1rem, 0.5rem + 2vw, 1.5rem)`, actually tops out at 800px. Use the formula, not rounded guesses.

Spacing can be fluid the same way. Section padding from 48px on a 375 phone to 120px at 1440 is `clamp(3rem, 1.4155rem + 6.7606vw, 7.5rem)`. A responsive spacing table, if you prefer steps:

| Token | Mobile | Tablet | Desktop |
|---|---|---|---|
| space-xs | 4px | 4px | 4px |
| space-sm | 8px | 8px | 8px |
| space-md | 12px | 16px | 16px |
| space-lg | 16px | 24px | 32px |
| space-xl | 24px | 32px | 48px |
| space-2xl | 32px | 48px | 64px |
| space-section | 48px | 80px | 120px |

### Fluid type and zoom

WCAG 1.4.4 asks that text can be resized to 200 percent. Browser zoom scales `rem` but not `vw`, so fluid text grows less than the zoom level.

- Never use pure `vw` for font size. `font-size: 5vw` does not grow with zoom at all at many widths.
- Always keep a `rem` term in the preferred value, as the formula does.
- Keep the maximum at no more than 2.5 times the minimum. A simulation here, over window widths from 320 to 3840 and zoom up to 500 percent (the maximum in Chromium browsers and Firefox; Safari stops lower), found that such a clamp always lets text reach twice its size, while a 3 times range does not. This relies on the common reading that zoom past 200 percent may be used to meet the criterion.
- At 200 percent zoom alone, a 2rem to 4rem heading grows only about 1.3 times on a 1200px window. Body text with a narrow range (1 to 1.125rem) grows about 1.85 times. Keep body text ranges narrow.

## Container queries

A media query asks about the window. A container query asks about the space a component actually has, so the same card can be a row in a wide column and a stack in a sidebar.

```css
.card-slot { container-type: inline-size; container-name: card; }
.card { display: grid; gap: var(--space-3); }
@container card (min-width: 400px) { .card { grid-template-columns: 120px minmax(0, 1fr); } }
@container card (min-width: 600px) { .card { gap: var(--space-6); } }
.card h3 { font-size: clamp(1rem, 0.8rem + 2cqi, 1.5rem); } /* cqi is 1 percent of the container's inline size */
```

Checked in Chromium 151, the card switched layout at the container's width, not the window's. Use container queries for components that appear in different slots; keep media queries for page level layout.

## Viewport units

| Unit | Meaning |
|---|---|
| `vw`, `vh` | 1 percent of the viewport width, height |
| `vmin`, `vmax` | 1 percent of the smaller, larger dimension |
| `svh` | small viewport height, with mobile browser toolbars shown |
| `lvh` | large viewport height, with toolbars hidden |
| `dvh` | dynamic, changes as toolbars show and hide |

- A full height hero in `vh` hides content behind mobile toolbars. Use `min-height: 100svh` for a stable height or `100dvh` to track the toolbars; use `min-height`, never a fixed `height`, so content can grow.
- Avoid `100vw` for widths; with classic scrollbars it is wider than the page. Use `100%`.

## Safe areas

On phones with notches and rounded corners, opt in with `viewport-fit=cover` and pad with the inset variables.

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
```

```css
.app-bar { padding-left: max(var(--space-4), env(safe-area-inset-left)); padding-right: max(var(--space-4), env(safe-area-inset-right)); }
.bottom-nav { padding-bottom: max(var(--space-2), env(safe-area-inset-bottom)); }
```

Never add `user-scalable=no` or `maximum-scale=1` to the viewport tag. It blocks pinch zoom, which people with low vision rely on.

## Touch and pointer

- Targets at least 44 by 44 pixels on touch, with WCAG 2.2 AA requiring at least 24 by 24 (or enough spacing). Small controls can keep their look and extend the hit area with padding.
- Put hover effects behind `@media (hover: hover) and (pointer: fine)`, so a tap on a phone does not trigger a stuck hover. Never hide information or actions behind hover only.
- Inputs at 16px or larger, since iOS Safari zooms into a focused field with smaller text.
- The right input type, `inputmode` and `autocomplete` for each field, and no `autofocus` on mobile, which throws up the keyboard on load. More in [forms.md](forms.md).
- Do not lock orientation unless the task needs it (WCAG 1.3.4).

## Reflow and overflow

- At 320 `CSS` pixels wide, which equals a 1280 window at 400 percent zoom, ordinary content must fit without sideways scrolling (WCAG 1.4.10). Data tables, maps and diagrams may scroll in their own box.
- Put a wide table in a wrapper with `overflow-x: auto`. If it scrolls, make the wrapper reachable by keyboard (`tabindex="0"`, `role="region"` and an `aria-label`). Or switch to stacked rows on narrow screens.
- Long words, URLs and email addresses need `overflow-wrap: anywhere`. Flex and grid children that hold them need `min-width: 0` or `minmax(0, 1fr)` (see [layout-and-spacing.md](layout-and-spacing.md)).
- Navigation collapses into a menu button with `aria-expanded`, or a bottom bar of three to five destinations in apps.
- Images get `width` and `height` or `aspect-ratio`, `srcset` and `sizes`, lazy loading below the fold, and the main image loads eagerly with `fetchpriority="high"`. Budgets and image formats are in [../experiment-loop/frontend-performance.md](../experiment-loop/frontend-performance.md) and [../experiment-loop/web-vitals-and-budgets.md](../experiment-loop/web-vitals-and-budgets.md).

## Check it in a browser

This script lists elements wider than the viewport and takes a full page screenshot at each width. It ran when this was written with Playwright and Chromium against a test page and flagged an unshrinkable flex child at 320px.

```js
// node widths.mjs <url>   (needs the playwright package and a Chromium it can launch)
import { chromium } from 'playwright';
const url = process.argv[2];
const browser = await chromium.launch();
for (const width of [320, 375, 768, 1024, 1440, 1920]) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  await page.goto(url);
  const wide = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    return [...document.querySelectorAll('body *')]
      .filter(el => el.getBoundingClientRect().right > vw + 1)
      .slice(0, 5)
      .map(el => {
        const cls = (el.getAttribute('class') || '').trim().split(/\s+/)[0]; // works for SVG elements too
        return el.tagName.toLowerCase() + (cls ? '.' + cls : '') + ' ' + Math.round(el.getBoundingClientRect().width) + 'px';
      });
  });
  console.log(width, wide.length ? 'too wide: ' + wide.join(', ') : 'ok');
  await page.screenshot({ path: `shot-${width}.png`, fullPage: true });
  await page.close();
}
await browser.close();
```

It also lists the contents of a box that scrolls on purpose, such as a wide table inside an `overflow-x: auto` wrapper; check whether the page itself scrolls (`document.documentElement.scrollWidth` greater than `clientWidth`) before treating a hit as a bug. Then look at every screenshot yourself. A script finds overflow; only eyes find a layout that fits but makes no sense. Also check 200 and 400 percent zoom, a phone in landscape, and a real device for touch. The broader browser pass is in [browser-qa-of-ui.md](browser-qa-of-ui.md) and [../verify-work/mobile-qa.md](../verify-work/mobile-qa.md).

## Checklist

- Base styles are for phones; `min-width` queries add layout.
- The phone layout reorders by importance instead of stacking desktop columns.
- No sideways scroll at any width from 320 to 1920; wide tables scroll in their own box.
- Fluid type keeps a `rem` term and a max no more than 2.5 times the min.
- Components that move between slots use container queries.
- Full height sections use `svh` or `dvh` with `min-height`; nothing uses `100vw`.
- Safe areas are padded on notched phones; zoom is never disabled.
- Touch targets are big enough, hover is gated, inputs are 16px or more.
- Screenshots at each width were looked at, plus zoom and landscape.

## Related

- [layout-and-spacing.md](layout-and-spacing.md), grids, containers, flex and grid overflow fixes.
- [typography.md](typography.md), fluid type, the type scale and rem units.
- [browser-qa-of-ui.md](browser-qa-of-ui.md), screenshots at widths, the full browser check of a screen.
- [accessibility-wcag-22.md](accessibility-wcag-22.md), reflow and target size, criteria 1.4.4, 1.4.10 and 2.5.8.
- [forms.md](forms.md), mobile forms, input types, autocomplete and keyboards.
- [react-native-ui-patterns.md](react-native-ui-patterns.md), safe area, safe areas and layout in native apps.
- [../verify-work/mobile-qa.md](../verify-work/mobile-qa.md), mobile qa, testing on phones and emulators.
- [../verify-work/screenshots-and-visual-evidence.md](../verify-work/screenshots-and-visual-evidence.md), screenshots, capturing and comparing widths.
- [../experiment-loop/web-vitals-and-budgets.md](../experiment-loop/web-vitals-and-budgets.md), responsive images, layout shift and image budgets.
