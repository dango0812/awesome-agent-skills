# HTML and CSS craft

The rules a careful front-end engineer applies to every interface: semantic HTML, the full web interface guideline list to build and review against, CSS details that separate finished work from almost finished, and the floor every HTML page ships with.

Keywords: semantic html, modern css, web interface guidelines, ui review, focus-visible, text-wrap balance, tabular-nums, min-width 0, overflow-wrap, dvh, safe area, overscroll-behavior, touch-action, color-scheme, hydration, anti-patterns, file:line findings, ship floor, meta tags, skip link, 시맨틱 HTML, CSS 기법, 웹 인터페이스 가이드라인, UI 코드 리뷰, 포커스 스타일, 줄바꿈, 마크업

## Semantic HTML first

Native elements bring keyboard support, focus, roles and states for free. Reach for ARIA only when no element says what you mean.

- `<button>` for actions, `<a href>` (or the framework's link) for navigation. Never a `<div>` or `<span>` with a click handler.
- `<label>` tied to every form control, `<fieldset>` and `<legend>` for groups.
- Headings in order, one `<h1>` per page, no skipped levels, and heading styles only on real headings.
- Landmarks: `<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`, `<search>`.
- Lists for lists, `<table>` for tabular data, `<dialog>` for dialogs, `<details>` and `<summary>` for simple disclosure.
- `<time datetime>` for dates, `<abbr>` for abbreviations users may not know.

The accessibility files hold the depth: [accessibility-screen-readers-and-aria.md](accessibility-screen-readers-and-aria.md) and [accessibility-keyboard-and-focus.md](accessibility-keyboard-and-focus.md).

## The web interface guideline list

Use this list two ways: while building, and as a review pass over UI code. In a review, read each file and check it against every rule below.

### Accessibility

- Icon-only buttons have an `aria-label` (or visually hidden text).
- Every form control has a `<label>` or an `aria-label`.
- Custom interactive elements have keyboard handlers. Native `<button>` and `<a>` already do, which is the main reason to use them.
- `<button>` for actions and `<a>` or `<Link>` for navigation, never `<div onClick>`.
- Images have `alt`, or `alt=""` when decorative.
- Decorative icons have `aria-hidden="true"`.
- Async updates such as toasts and validation messages are announced through a polite live region.
- Semantic HTML before ARIA.
- Headings are hierarchical, and a skip link leads to the main content.
- Heading anchors have `scroll-margin-top` so a sticky header does not cover them.
- Meaningful media has captions, transcripts or descriptions as it needs.
- Media controls work with the keyboard, and decorative media is hidden from assistive technology.

### Focus

- Every interactive element has a visible focus style, such as a ring.
- Never `outline: none` (or a utility like `outline-none`) without a replacement.
- Use `:focus-visible` rather than `:focus`, so a mouse click does not draw a ring.
- Use `:focus-within` to show focus on compound controls.
- Sticky headers, footers and overlays never cover the focused element (WCAG 2.4.11 Focus Not Obscured).

### Forms

- Inputs have `autocomplete` and a meaningful `name`.
- The right `type` (`email`, `tel`, `url`, `number`) and `inputmode`.
- Never block paste.
- Labels are clickable, through `for` and `id` or by wrapping the control.
- Spellcheck is off on emails, codes and usernames.
- Checkboxes and radios share one hit target with their label, no dead zones.
- The submit button stays enabled until the request starts, then shows progress.
- Errors sit inline next to their fields, and submit moves focus to the first error.
- Placeholders show an example pattern and end with `…`.
- `autocomplete="off"` on fields that are not about the user, so password managers do not pop up on them.
- Leaving with unsaved changes asks first (`beforeunload` or a router guard).

Full form method in [forms.md](forms.md).

### Animation

- Honor `prefers-reduced-motion` with a reduced variant or no animation.
- Animate `transform` and `opacity`, which the compositor can handle without layout.
- Never `transition: all`. List the properties.
- Set the right `transform-origin`, for example a menu grows from its trigger.
- On SVG, transform a `<g>` wrapper with `transform-box: fill-box` and `transform-origin: center`.
- Animations can be interrupted by user input midway.
- Autoplaying motion longer than five seconds next to other content has pause, stop or hide controls (WCAG 2.2.2).
- Muted decorative loops stop under reduced motion.

Motion timing, easing and when motion earns its place are in [motion-principles.md](motion-principles.md).

### Typography

- The ellipsis character `…`, not three dots.
- Curly quotes, not straight ones.
- Non-breaking spaces between numbers and units and inside names that must not split: `10&nbsp;MB`, `⌘&nbsp;K`.
- Loading labels end with `…`: "Loading…", "Saving…".
- `font-variant-numeric: tabular-nums` on number columns and on numbers that change in place.
- `text-wrap: balance` on headings and `text-wrap: pretty` on body text, to avoid a lone word on the last line.

### Content handling

- Text containers handle long content with truncation, line clamping or breaking long words.
- Flex children get `min-width: 0` so their text can shrink and truncate.
- Empty strings and empty arrays render an empty state, not broken UI.
- User content is tested short, average and very long.

### Images

- `<img>` has explicit `width` and `height` (or an `aspect-ratio`), which prevents layout shift.
- Images below the fold have `loading="lazy"`.
- The critical image above the fold has `fetchpriority="high"` (or the framework's priority flag).

### Performance

- Large lists are virtualized or use `content-visibility: auto`. The source list flags anything over 50 items; measure before you add virtualization, see [data-display-and-tables.md](data-display-and-tables.md).
- No layout reads in render (`getBoundingClientRect`, `offsetHeight`, `offsetWidth`, `scrollTop`).
- Batch DOM reads and writes instead of interleaving them.
- Prefer uncontrolled inputs; a controlled input must be cheap per keystroke.
- `<link rel="preconnect">` to asset and font origins.
- Critical fonts preloaded (`<link rel="preload" as="font" type="font/woff2" crossorigin>`) with `font-display: swap`.
- `<video autoplay muted loop playsinline>` instead of an animated GIF, with a still image alternative.
- Short decorative loops can be a `<picture>` whose `<source type="video/mp4">` points at an H.264 MP4 (Safari plays video inside an image element; other browsers skip that source), with `media="(prefers-reduced-motion: no-preference)"` on it, and a still `<img>` as the fallback.

Measuring and fixing performance is in [frontend-performance-and-web-vitals.md](frontend-performance-and-web-vitals.md) and [../experiment-loop/frontend-performance.md](../experiment-loop/frontend-performance.md).

### Navigation and state

- The `URL` reflects state: filters, tabs, pagination, expanded panels.
- Links are real links, so Cmd or Ctrl click and middle click work.
- Stateful UI can be deep linked. If it lives in `useState` and someone would share it, sync it to the `URL`.
- Destructive actions need a confirmation or an undo window, never immediate effect.

More in [navigation-and-information-architecture.md](navigation-and-information-architecture.md).

### Touch and interaction

- `touch-action: manipulation` on controls, which removes double tap to zoom on them.
- Set `-webkit-tap-highlight-color` on purpose.
- `overscroll-behavior: contain` in modals, drawers and sheets, so scrolling inside does not scroll the page behind.
- To stop the rubber band bounce of the whole page, set `overscroll-behavior: none` on `<html>` only inside `@media (pointer: fine)`, keeping pull to refresh on touch. `pointer` describes the primary input only, so test hybrid devices, and know that `none` also disables scroll chaining and swipe navigation.
- During a drag, disable text selection and mark dragged elements `inert`.
- Drag, swipe, pinch and path gestures have a tap or click and keyboard alternative unless the gesture is essential (WCAG 2.5.1 and 2.5.7).
- `autoFocus` sparingly: desktop only, one primary input, never on mobile where it pops the keyboard.

### Safe areas and layout

- Full bleed layouts use `env(safe-area-inset-*)` for notches, which needs `viewport-fit=cover` in the viewport meta tag.
- No unwanted scrollbars. Fix the overflow at its source; hide horizontal overflow on a container only as a last resort.
- Flexbox and grid instead of measuring in script.

### Dark mode and theming

- `color-scheme: dark` on `<html>` for dark themes (or `light dark` for both), which fixes scrollbars and form controls.
- `<meta name="theme-color">` matches the page background.
- Native `<select>` gets explicit `background-color` and `color`, or it can render light on Windows in dark mode.

Theme structure is in [theming-and-dark-mode.md](theming-and-dark-mode.md).

### Locale and i18n

- Dates and times through `Intl.DateTimeFormat`, numbers and currency through `Intl.NumberFormat`, never hardcoded formats.
- Detect language from `Accept-Language` or `navigator.languages`, not from the IP address.
- Brand names, code and identifiers carry `translate="no"` so browser translation does not garble them.

More in [i18n-and-rtl.md](i18n-and-rtl.md).

### Hydration safety

- Inputs with `value` have `onChange`, or use `defaultValue`.
- Dates and times are guarded against server and client mismatch (render them after mount or pass a fixed locale and time zone).
- `suppressHydrationWarning` only where it is truly needed. It works one element deep.

### Hover and interactive states

- Buttons and links have a hover state.
- Hover, active and focus states raise contrast compared to rest, never lower it.

### Content and copy

- Active voice.
- One case style for headings and buttons. The source list asks for title case; this library defaults to sentence case (reasons in [ux-copy.md](ux-copy.md)). Follow the house style when there is one.
- Numerals for counts.
- Specific button labels ("Save API key", not "Continue").
- Errors include the fix or next step.
- Second person, not first.
- An ampersand in place of "and" only where space is tight.

### Anti-patterns to flag on sight

- `user-scalable=no` or `maximum-scale=1`, which block zoom (WCAG 1.4.4).
- `onPaste` with `preventDefault`.
- `transition: all`.
- `outline: none` with no focus-visible replacement.
- Navigation by `onClick` without an `<a>`.
- `<div>` or `<span>` with click handlers.
- Images without dimensions.
- Big arrays mapped to DOM without virtualization.
- Inputs without labels.
- Icon buttons without an accessible name.
- Hardcoded date or number formats.
- `autoFocus` without a reason.
- An animated GIF where a compressed video would do.
- A gesture-only action with no tap, click or keyboard alternative.

### Review output

Group findings by file, one line each, in `file:line` form so editors can jump to them. State the issue and the location; explain only when the fix is not obvious. Mark clean files as passing.

```text
## src/Button.tsx
src/Button.tsx:42 icon button missing aria-label
src/Button.tsx:55 animation ignores prefers-reduced-motion
src/Button.tsx:67 transition: all, list the properties

## src/Modal.tsx
src/Modal.tsx:12 missing overscroll-behavior: contain
src/Modal.tsx:34 "..." should be "…"

## src/Card.tsx
pass
```

The wider review method for UI diffs, with severity, is in [../code-review/ui-diff-review.md](../code-review/ui-diff-review.md).

## CSS details that finish the work

- Every font size, space and radius is a step on the system's scale, chosen by role. An off scale value snaps to the nearest step that keeps its role, usually the one below, with that step's line height. Two floors never move: 16 pixel body text on the web and 44 pixel touch targets on touch screens. The 44 pixel floor is a house rule stricter than the law; WCAG 2.5.8 Target Size (Minimum) asks only 24 by 24 at AA, while 44 matches 2.5.5 at AAA and Apple's guidance. Measured values from an approved mockup stand.
- Nested rounded shapes. When a rounded shape sits inside another with a gap under about 32 pixels, give the inner one `inner radius = outer radius - gap`, as long as that is more than 2 pixels. Equal radii on both look pinched at the corners.
- Break display lines where the thought breaks, and never leave one word alone on the last line of a heading.
- Full height sections use `min-height: 100dvh`, not `100vh`, which on mobile includes the area under the browser toolbar.
- Words with no break points (long emails, URLs, German compounds) need `overflow-wrap: anywhere` where they must wrap.
- An icon that gets squashed in a flex row needs `flex-shrink: 0`.
- Use logical properties (`margin-inline-start`, `padding-block`, `inset-inline-end`) so layouts flip correctly right to left.
- Container queries let a component adapt to its own width instead of the viewport. See [responsive-design.md](responsive-design.md).
- Hover effects belong inside `@media (hover: hover) and (pointer: fine)`, so touch devices do not get stuck hover states.

## The floor for a full HTML page

These apply to a full document, not to a component or a fragment.

1. `<!doctype html>`, `<html lang="...">` and, for right to left languages, `dir="rtl"`.
2. `<meta charset="utf-8">` and `<meta name="viewport" content="width=device-width, initial-scale=1">`, with no zoom blocking.
3. A `<title>` and a meta description. A favicon, which can be an inline SVG data `URI` made from the brand mark when no file is supplied.
4. On a page meant for sharing, `og:title` and `og:description`; `og:image` (and `twitter:image`) only from a real, absolute (`https://`) image address, and `og:url` matching `link rel="canonical"`. A page with a form validates required fields and email format inline, wired with `aria-invalid` and `aria-describedby`, and a marketing footer links privacy and terms at the addresses supplied.
5. A skip link as the first focusable element, hidden until focused, pointing at the `id` of `<main>`.
6. Landmarks, one `<h1>`, sections starting at `<h2>`.
7. Alt text on meaningful images and `alt=""` on decorative ones.
8. Every link goes somewhere real; current page links carry `aria-current="page"`.
9. Content is visible without script. Script may add a hidden start state for an entrance animation only after it has set up its observer, so a script failure or a crawler still sees everything.
10. Colors and sizes come from custom properties, and text passes contrast.
11. Real content. No lorem ipsum, no "Your text here", and no invented claims, names, logos or numbers. Missing proof is marked as needed, never made up. The full content rules are in [design-audit-checklist.md](design-audit-checklist.md).

Building a self-contained one-file page or artifact, turning a mockup into HTML, and measuring text in script are in [single-file-html-and-artifacts.md](single-file-html-and-artifacts.md).

## Check

1. The page or component passes every rule in the guideline list that applies, or each exception has a reason.
2. Semantic elements are used before ARIA.
3. Focus is visible everywhere and never hidden behind sticky elements.
4. Values come from the scale and tokens.
5. Long content, empty content and right to left text were tried.
6. Findings, if this was a review, are in `file:line` form grouped by file.

## Related

- [single-file-html-and-artifacts.md](single-file-html-and-artifacts.md), single file html, self-contained pages, artifacts, mockup to HTML and text measurement.
- [forms.md](forms.md), form rules, the complete form method.
- [components-and-states.md](components-and-states.md), hover and focus, all interaction states.
- [accessibility-wcag-22.md](accessibility-wcag-22.md), wcag, the criteria behind many rules here.
- [motion-principles.md](motion-principles.md), animation, timing, easing and reduced motion.
- [typography.md](typography.md), typography, type scales, text wrapping and numerals.
- [../code-review/ui-diff-review.md](../code-review/ui-diff-review.md), ui review, reviewing UI changes in a diff.
- [../verify-work/browser-checks.md](../verify-work/browser-checks.md), browser check, opening the page and proving the rules hold when rendered.
