# Modern CSS platform features

How to replace script-driven positioning, entry animations, auto-growing fields, custom selects and selector hacks with the CSS features browsers now share, and how to ship them safely to browsers that lack them.

Keywords: modern css, anchor positioning, position-area, starting-style, allow-discrete, interpolate-size, calc-size, container queries, style queries, :has, css nesting, cascade layers, @layer, @scope, light-dark, field-sizing, customizable select, base-select, baseline, tailwind v4, 최신 css, 앵커 포지셔닝, 컨테이너 쿼리, 스타일 쿼리, 셀렉트 커스터마이징, 등장 애니메이션, 캐스케이드 레이어, 자동 높이 입력창

## When to open this

- About to install a positioning library, write a resize observer, or measure heights in script for something CSS might now do.
- Styling a popover, dialog, menu, tooltip or select and wanting it to animate in and out.
- Organizing a large stylesheet, or one that fights a third party stylesheet.
- Deciding whether a newer CSS feature is safe to use for the browsers the product supports.

## How to read the status lines

Each feature below gives its Baseline status from the web-features data, version 3.50.0 published on 10 December 2026, which is the source of the Baseline badges on MDN and web.dev. It was read on 12 December 2026.

- Baseline newly available means the latest Chrome, Edge, Firefox and Safari, on desktop and mobile, all support it. People on older versions do not, so give them a fallback.
- Baseline widely available means 30 months have passed since then. Use it without a fallback.
- Limited means at least one engine is missing it. Use it only as an enhancement that the page does not need.

Write the fallback first and the enhancement on top, either with `@supports` or by letting the browser ignore what it does not understand.

| Feature | Replaces | Status | Without it |
|---|---|---|---|
| Anchor positioning | Floating UI, Popper, measuring in script | Newly available, 8 December 2026 (core properties since 13 January 2026) | The popover opens centered, or use a polyfill |
| `@starting-style` and `allow-discrete` | `requestAnimationFrame` toggles, animation libraries for enter and exit | Newly available, 6 August 2024 | No animation, the element just appears |
| `interpolate-size`, `calc-size()` | Measuring `scrollHeight` to animate height | Limited, Chromium only | Instant open, or the grid rows trick |
| Container size queries | `ResizeObserver` and class toggles | Widely available | Not needed |
| Container style queries | Prop drilling a variant class | Newly available, 19 May 2026 | The default variant |
| `:has()` | Parent classes toggled by script | Widely available, 19 June 2026 | Not needed |
| Nesting | Sass for nesting alone | Widely available, 11 June 2026 | Not needed |
| `@layer` | Specificity wars and `!important` | Widely available | Not needed |
| `@scope` | BEM prefixes, CSS modules for proximity | Newly available, 24 March 2026 | Unscoped rules, so keep names distinct |
| `light-dark()` and `color-scheme` | Two full sets of dark tokens | Widely available | Not needed |
| `field-sizing: content` | Auto-grow textarea scripts | Newly available, 16 June 2026 | A fixed height with `rows` |
| Customizable `<select>` | Hand built listbox widgets | Limited, Chromium and Safari 27 | The native select, still usable |

## Anchor positioning

Anchor positioning tethers one element to another in CSS. It replaces the job a positioning library did in script, which meant reading the trigger's rectangle, placing the panel, flipping it when it would overflow, and repeating on every scroll and resize.

Use it for menus, tooltips, popovers, select pickers and any label that must sit next to a moving thing.

```html
<button class="menu-trigger" popovertarget="row-menu">Options</button>
<div id="row-menu" popover>
  <button>Rename</button>
  <button>Delete</button>
</div>
```

```css
.menu-trigger { anchor-name: --row-menu-trigger; }

#row-menu {
  position-anchor: --row-menu-trigger;
  position-area: bottom span-right;   /* below, extending to the right */
  position-try-fallbacks: flip-block; /* go above when there is no room below */
  margin: 4px 0 0;                    /* the popover default margin: auto centers it */
  inset: auto;
}
```

- `anchor-name` takes a name that starts with two dashes. `position-anchor` on the positioned element picks that anchor. The positioned element must be `position: absolute` or `fixed`, and a popover is already fixed.
- `position-area` places the element in a 3 by 3 grid around the anchor, which covers most menus and tooltips. For finer control use the `anchor()` function in inset properties, as in `top: calc(anchor(bottom) + 4px)`, and `justify-self: anchor-center` to center on the anchor.
- `anchor-size(width)` sizes the element from the anchor, such as a picker as wide as its field.
- `position-try-fallbacks` lists other placements to try when the first overflows. `flip-block` and `flip-inline` mirror the placement. `@position-try` defines a named option.
- A button with `popovertarget` or `commandfor` also creates an implicit anchor. Relying on it needs the newer `position-anchor` behavior, which the data lists as Baseline only from 14 September 2026, so name the anchor explicitly for wider reach.

Status. web-features marks the whole feature Baseline newly available on 8 December 2026. The core pieces (`anchor-name`, `anchor()`, `anchor-size()`, `position-area`, `position-try-fallbacks`, `anchor-scope`) reached every engine on 13 January 2026, with Chrome and Edge 125 to 131, Firefox 147 and Safari 26.

Fallback. Without support the popover opens where its default styles put it, centered in the viewport, which is usable. Guard extra layout with `@supports (anchor-name: --a)`. If an older browser must get the tethered position, the OddBird CSS anchor positioning polyfill exists, or keep a positioning library loaded only when `CSS.supports('anchor-name', '--a')` is false.

Pitfalls.

- Several anchors with the same name resolve to the last one in source order. In a list where each row has its own menu, add `anchor-scope: --row-menu-trigger` (or `all`) on each row so the name only matches inside it, or set a unique name per row with an inline style.
- The anchor must be rendered. With `display: none` on the anchor, the element is placed against its containing block instead.
- A plain length on an inset, such as `bottom: 50px`, overrides the anchoring for that side.
- Mixing logical and physical values in one `position-area`, as in `start top`, invalidates the whole declaration.
- Without an explicit width a `position-area` element sizes as if `max-content`, so long text may overflow. Give tooltips a `max-inline-size`.

## Animating in and out with `@starting-style`

An element that goes from `display: none` to visible has no previous style to transition from, which is why entry animations used to need a script that waited a frame before adding a class. `@starting-style` gives the browser that previous style. `allow-discrete` lets `display` and `overlay` change at the right end of the transition, so the exit animation plays before the element disappears.

```css
[popover], dialog {
  opacity: 1;
  transform: translateY(0);
  transition:
    opacity 180ms ease-out,
    transform 180ms ease-out,
    overlay 180ms allow-discrete,
    display 180ms allow-discrete;
}

/* closed state, where the exit animates to */
[popover]:not(:popover-open), dialog:not([open]) {
  opacity: 0;
  transform: translateY(-4px);
}

/* where the entry animates from */
@starting-style {
  [popover]:popover-open, dialog[open] { opacity: 0; transform: translateY(-4px); }
}

dialog::backdrop { background: rgb(0 0 0 / 0.4); transition: opacity 180ms ease-out; }
@starting-style { dialog[open]::backdrop { opacity: 0; } }

@media (prefers-reduced-motion: reduce) {
  [popover], dialog, dialog::backdrop { transition: none; }
}
```

Status. `@starting-style` and the `allow-discrete` keyword inside the `transition` shorthand are Baseline newly available since 6 August 2024 (Chrome 117, Firefox 129, Safari 17.5). The compat data lists the separate `transition-behavior` longhand without Firefox, so write `allow-discrete` inside the shorthand as above. The `overlay` property, which keeps a closing popover or dialog in the top layer while it fades, is Chromium only. Elsewhere the exit still runs but the element can drop below other content for those few frames.

Fallback. Browsers without support show and hide with no animation, which is fine.

Pitfalls.

- Put `@starting-style` after the rule it overrides, or wrap it inside that rule with nesting. Same specificity and earlier source order means it loses.
- Durations and easing for menus and dialogs, and the rule that a popover grows from its trigger side, are in [motion-principles.md](motion-principles.md).

## Animating to and from `auto` height

`interpolate-size: allow-keywords` on `:root` lets height and width transition to keywords such as `auto` and `fit-content`. `calc-size(auto, size)` does the same for a single property. They replace measuring `scrollHeight` in script.

```css
:root { interpolate-size: allow-keywords; }
details::details-content {
  block-size: 0;
  overflow: clip;
  transition: block-size 200ms ease-out, content-visibility 200ms allow-discrete;
}
details[open]::details-content { block-size: auto; }
```

Status. Limited, Chromium only (Chrome 129). `::details-content` itself is Baseline newly available since 16 September 2025. Other browsers open the section instantly, which is an acceptable fallback. When the animation must run everywhere, use the grid rows trick, a wrapper with `display: grid` whose `grid-template-rows` transitions from `0fr` to `1fr` around a child with `overflow: hidden`.

## Container queries and style queries

Size queries are covered in [responsive-design.md](responsive-design.md), with naming and units. Use them for any component that lives in more than one slot, instead of viewport breakpoints.

Style queries are the newer half. A container can expose a custom property, and children style themselves from its value, so a parent can set a variant without passing a class to every child.

```css
.card-list { --density: compact; }
@container style(--density: compact) {
  .card { padding: var(--space-2); gap: var(--space-1); }
}
```

Status. Style queries for custom properties are Baseline newly available since 19 May 2026 (Chrome 111, Safari 18, Firefox 151). Range comparisons inside `style()` are limited. Only custom properties can be queried, not ordinary properties such as `display`. Any element is a style container by default, so no `container-type` is needed for style queries alone.

## `:has()`

`:has()` selects an element by what it contains or what follows it. It replaces script that adds a class to a parent when a child changes.

```css
.field:has(input:user-invalid) { --field-border: var(--danger); }
.card:has(img) { grid-template-rows: auto 1fr; }
body:has(dialog[open]) { overflow: hidden; }
```

Widely available since 19 June 2026. Keep `:has()` arguments simple and specific. A broad selector such as `body:has(*:hover)` makes the browser recheck a lot on every change.

## Nesting, layers and scope

Three tools for stylesheet structure, each replacing something a build step or a naming convention did.

- Nesting (widely available since 11 June 2026) puts child rules and `&:hover` inside the parent rule, which removes the main reason to use Sass on a new project. A nested selector that starts with a letter, such as `p { }`, works in current engines.
- `@layer` (widely available) orders whole groups of rules regardless of specificity. Declare the order once, and later layers win. Unlayered styles beat all layers, so put third party CSS inside a low layer to make your own styles win without `!important`.

```css
@layer reset, vendor, base, components, utilities;
@import url("datepicker.css") layer(vendor);
@layer components { .button { padding: var(--space-2) var(--space-4); } }
```

- `@scope` (Baseline newly available since 24 March 2026, Chrome 118, Firefox 146, Safari 26.4) limits rules to a subtree and can stop at an inner boundary. When two rules tie, the one whose scope root is closer to the element wins.

```css
@scope (.card) to (.card-body) {
  img { border-radius: var(--radius-2); } /* card media only, not images inside the body */
  :scope { container-type: inline-size; }
}
```

Fallback for `@scope`. An older browser drops the whole block, so the rules inside must not be the only styling for something essential. For a design system that must reach older browsers, keep class names distinct and treat `@scope` as a tidier way to write them later.

## Color scheme, field sizing and text wrap

- `light-dark()` and `color-scheme` are covered in [theming-and-dark-mode.md](theming-and-dark-mode.md). The short version is `:root { color-scheme: light dark; }`, which also gives native controls and scrollbars the matching look.
- `field-sizing: content` makes an input, textarea or select size itself to its content, so a textarea grows as the user types. Baseline newly available since 16 June 2026 (Chrome 123, Safari 26.2, Firefox 152). Always cap it with `max-block-size` and keep `rows` as the starting size, since older browsers keep the fixed size, which is the fallback.

```css
textarea { field-sizing: content; min-block-size: 3lh; max-block-size: 12lh; }
```

- `text-wrap: balance` for headings is widely available. `text-wrap: pretty` is limited (no Firefox in the data) and only an enhancement. Details are in [typography.md](typography.md).

## Customizable `<select>`

`appearance: base-select` turns the native select into a fully stylable control while keeping its keyboard handling, form participation and accessibility. It replaces hand built listbox widgets, which are a frequent source of keyboard and screen reader bugs.

```html
<select class="lang">
  <button><selectedcontent></selectedcontent></button>
  <option value="ko"><img src="/flags/kr.svg" alt=""> 한국어</option>
  <option value="en"><img src="/flags/us.svg" alt=""> English</option>
</select>
```

```css
.lang, .lang::picker(select) { appearance: base-select; }
.lang::picker(select) { border-radius: var(--radius-2); box-shadow: var(--shadow-2); }
.lang::picker-icon { transition: rotate 150ms; }
.lang:open::picker-icon { rotate: 180deg; }
.lang option::checkmark { content: "\2713"; }
```

- The optional `<button>` with `<selectedcontent>` mirrors the chosen option, rich content included, into the closed control.
- The picker is a popover in the top layer, anchored to the select, so the anchor and `@starting-style` patterns above apply.

Status. Limited. Chrome and Edge 135 and Safari 27 support it, Firefox does not in the data read here. Browsers without it ignore the extra markup and show a normal select, which works. That makes it safe to ship today, as long as the design accepts the plain select in Firefox. Never build a custom listbox just to match the look in one browser.

## Tailwind v4

Tailwind 4.3 has utilities or variants for most of these. Checked against the Tailwind docs on 12 December 2026.

| Platform feature | Tailwind v4 |
|---|---|
| `@starting-style` | `starting:` variant, as in `starting:open:opacity-0` |
| `allow-discrete` | `transition-discrete` (sets the longhand, so test it in Firefox) |
| `:popover-open`, `[open]`, `:open` | `open:` variant covers all three |
| `::backdrop` | `backdrop:` variant |
| `::details-content` | `details-content:` variant |
| `:has()` | `has-[...]:`, `group-has-[...]:`, `peer-has-[...]:` |
| `:user-invalid` | `user-invalid:` and `user-valid:` |
| Container size queries | `@container`, `@container/name`, `@md:`, `@max-md:`, `@min-[475px]:` |
| `color-scheme` | `scheme-light`, `scheme-dark`, `scheme-light-dark` |
| `field-sizing` | `field-sizing-content`, `field-sizing-fixed` |
| `text-wrap` | `text-balance`, `text-pretty` |
| `inert` | `inert:` variant |

Gaps. The Tailwind docs read here have no utilities for anchor positioning, style queries, `@scope` or `base-select`. Use arbitrary properties such as `[anchor-name:--trigger]` and `[position-area:bottom_span-right]`, or a few lines of plain CSS in the stylesheet, which is usually clearer. Tailwind v4 itself is built on cascade layers (`theme`, `base`, `components`, `utilities`), so put your own component CSS in `@layer components` to keep utilities winning.

## Check

1. Each new feature has a status line checked against Baseline for the browsers the product supports, and the page was opened in a browser without the feature, or the feature was disabled with DevTools.
2. Nothing essential depends on a limited feature. Layout and content work without it, and only polish is lost.
3. Popovers and selects stay tethered when the page scrolls, the window shrinks and the trigger sits near each edge, and flip as expected.
4. Entry and exit animations respect reduced motion, and closing works mid-animation.
5. No positioning library, auto-grow script or custom listbox was added where the native feature covers the supported browsers.

## Related

- [responsive-design.md](responsive-design.md), container queries, size queries, naming and units in depth.
- [motion-principles.md](motion-principles.md), popover and dialog timing, transform origin and reduced motion.
- [theming-and-dark-mode.md](theming-and-dark-mode.md), light-dark and color-scheme, the full theme structure.
- [html-css-craft.md](html-css-craft.md), modern css details, the interface rule list these features serve.
- [forms.md](forms.md), field sizing and user-invalid, where form styling meets validation.
- [popover-dialog-and-invokers.md](popover-dialog-and-invokers.md), popover and dialog markup, the HTML side of the same components.
- [scroll-patterns.md](scroll-patterns.md), scroll-driven animations, `animation-timeline`, now Baseline since 27 October 2026.
