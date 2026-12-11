# Generic UI tells you can detect

The machine checkable side of the generic look: every measurable tell with its threshold and fix, how to scan source and rendered pages, a small scan script, and what a clean scan still misses.

Keywords: design lint, slop scan, sloplint, generic ui detector, design tells, ui lint rules, rendered dom lint, hero fold, section gap, word budget, token drift, raw spacing, rule waiver, regression baseline, 디자인 린트, 슬롭 검사, 자동 점검, 디자인 규칙, 화면 측정, 회귀 비교

## When to open this

- You want a fast, repeatable first pass over a page, a stylesheet or a component folder before the human design review.
- You are building or tuning a linter or a review checklist for generated UI.
- The judgment catalog (what each tell means and what to choose instead) is in [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md). Severity words here (blocks, ask, polish) are defined there.

## How to scan

1. Static pass over files. Read HTML, CSS and component files (`.jsx`, `.tsx`, `.vue`, `.svelte`, `.astro`), including Tailwind class strings inside helpers such as `cn()`, `clsx()` and `cva()`. Lint a page together with the stylesheets it links, and a component folder together with the project's global tokens and state styles, so a focus ring declared once in a global file is not reported missing on every component. Skip `node_modules`, build output and anything over a couple of megabytes, which is a bundle, not a page.
2. Rendered pass. Many tells only exist after layout (the fold, gaps, contrast against painted pixels, text painted under other elements). Open the page in a real browser at several widths and measure. When script renders the page and the HTML file is an empty mount node, save the rendered DOM (`document.documentElement.outerHTML`, with linked stylesheets inlined if you can) and lint that, not the source file. Cross origin stylesheets cannot be read, so say so in the report. Delete saved pages afterward, since they can hold session data.
3. A page the scanner could not read or render is not a pass. Report it as unread.
4. Count each tell once per page and report `file:line`, the evidence, and the fix.

Browser mechanics live in `verify-work`, see [../verify-work/browser-checks.md](../verify-work/browser-checks.md).

## The rules by area

Thresholds below come from one widely used design lint ruleset and its house conventions. Where a number is a convention rather than a standard, treat it as a default you may change on the record.

### Color and surface

| Tell | Level | Fix |
|---|---|---|
| Purple to blue, purple to pink, or cyan on dark gradient | blocks | One anchor hue, solid ink |
| Gradient text | ask | Solid ink, emphasis by weight or a display face |
| `#000` or `#fff` used as a color outside the token block | blocks | Tint toward the anchor hue, chroma of 0.005 or more in `OKLCH` |
| A surface token that resolves to pure black or white | ask | Tint the paper |
| `oklch()` neutrals with zero chroma | ask | Chroma of 0.005 or more |
| Accent covering more than about 5 percent of a viewport | ask | Accent on actions and one signal only |
| Blurred orbs, radial halo, zero offset colored glow | ask | Solid or grained surface, shadows with offset and blur |
| Cream paper, serif display, terracotta accent | ask | Move the accent first, the paper second, the display last |
| Framework default palette as tokens or utilities | ask | A palette mixed for the page |
| Color or font family literal outside the token block, or a Tailwind arbitrary value such as `bg-[#0b0b12]` | blocks | Lift it into the tokens |
| Text, icon, focus ring or field edge under its contrast threshold | blocks | Body 4.5 to 1, large text, edges and rings 3 to 1 |
| Button text within a step of its fill, grey text on a colored surface | blocks | The paired ink token |
| No `::selection`, `caret-color` or `scrollbar-color` on a page with a committed palette | polish | Theme the browser surfaces |

### Type

| Tell | Level | Fix |
|---|---|---|
| Overused display face or a system stack as the display | ask | A display face chosen for the page |
| A face on the avoid list in any role | ask | A chosen face, the body face for labels |
| Running prose outside 45 to 75 characters a line | ask | `max-width: 65ch` |
| More than three families | ask | Display, body and one outlier |
| One italic word inside a roman heading | blocks | A line break, or the whole head one way |
| An italic display system | ask | Roman display, or declare it on purpose |
| One word in a heading set apart by color, weight, highlight or underline | ask | The whole head one way |
| A capitals display head that can wrap with line height under 1.0 | blocks | 1.0 at least, 1.02 to 1.08 recommended |
| A single line capitals lockup under 1.02 | ask | 1.02, or make sure it cannot wrap at 320 pixels |
| Monospace on labels or captions that are not code | ask | Body face, a step smaller, normal case |
| A kicker or eyebrow, short inert type before a heading that only announces it | ask | Open the section another way, or let the label become the heading |
| Running text under 12 pixels, functional text under 11, or prose leaded under 1.3 | ask | Body 16 pixels at 1.5 to 1.65 |
| Small text in capitals or tracked past 0.03em | blocks | Body face, a step smaller, sentence case, untracked |
| Median section heading under 40 pixels at 1440 wide, below the hero | ask | Real section sizes |
| More than three weights in running use | polish | Three weights |
| Display head without `text-wrap: balance` | polish | Add it |
| Display figures without tabular numerals | polish | `font-variant-numeric: tabular-nums` |
| Straight quotes and three dots in prose | polish | Curly quotes and the ellipsis character |
| Justified text without `hyphens: auto` | polish | Hyphenate, or align left |
| Tracking tighter than -0.04em, or an h1 past 6rem on a non poster page | judged by eye | Loosen, or size down |

### Layout, spacing and overflow

| Tell | Level | Fix |
|---|---|---|
| Three equal icon over heading tiles, an icon in a rounded tile, a thick colored side stripe | ask | Vary widths and heights, inline icons, hairline or no border |
| A card inside a card | blocks | One containment layer |
| A hero sized in `vh` | blocks | `dvh` or `svh`, which respect mobile browser bars |
| A raw padding, margin or gap where a `--space-*` token exists | blocks | The token |
| Spacing off the page's scale (a 4 pixel scale by default) | ask | The scale, three optical nudges at most |
| No `overflow-x` handling on html and body, or a `100vw` width | ask | `overflow-x: clip` on both, `width: 100%` |
| Horizontal scroll at any width from 320 to 1920 | blocks | Find the wide element and cap it |
| The headline bottom or first action below an 800 pixel fold at 1280 wide | blocks | Smaller display clamp, tighter leading, shorter lede, less padding |
| Hero content off center for its screen, or its visual standing apart from the text | ask | Center the content in its screen, put the visual beside the text |
| At 1920 by 1080, a container with no max width, gutters under 120 pixels, or a grid that gains columns | blocks | Cap near 1360 to 1520 pixels and center, hold column counts |
| An image bearing grid track on bare `1fr` | blocks | `minmax(0, 1fr)` |
| A display head without `overflow-wrap: break-word` and `min-width: 0` | blocks | Add both (avoid `anywhere` on display type) |
| Two `position: sticky; top: 0` elements | blocks | Offset the second by the first one's height |
| CSS only radio tabs at `position: absolute; top: 0` | blocks | Radios in flow at zero size, or a handler with `preventScroll` |
| More than about 80 words in one 900 pixel window, or a hero with more than two text blocks before its actions | ask | Headline, one sentence, actions |
| Section gaps under 120 pixels at 1440, all gaps equal, or more than nine sections | ask | Varied gaps of 120 pixels or more, six to nine sections |
| A heading nearer to what precedes it than to what it heads | ask | At least twice the space above as below |
| Text closer than 8 pixels or half an em to the side of its filled box | ask | Pad the box, 16 pixel gutters |
| A thin section, narrow body on a wide canvas | ask | Widen, add a visual, or merge |
| More than 160 pixels of nothing between the hero content and the fold | ask | Grow the visual or the head, never fill with copy |
| More than five empty image slots on a page, or four in one row | ask | Set the set in type, real images only |
| One fact (a price, a count) printed in four or more sections | ask | Say it once, where it works |
| A grid row leaving one item alone, a text block squeezed into a sliver, a slot under 40 pixels | polish | Change counts or columns, size the slot |
| Page invariants drifting (button style, container width, column gap, radius) | polish | One recipe each |
| The reflex navigation (wordmark left, inline links, a button right, a hairline under) or the reflex footer (four link columns, a social row, a copyright) | ask | Decide it and build another shape, or keep it on the record |
| One container recipe on six or more selectors, or pill radius on five or more non controls | polish | Vary the recipe, pills on controls and tags only |

### Imagery and media

| Tell | Level | Fix |
|---|---|---|
| An inline SVG drawing of 120 pixels or more with curves and no text | ask | A photograph, the product, or type at scale |
| An empty picture slot or gradient block of 300 by 200 pixels or more | ask | A real image or the product |
| 24 or more identical marks standing for a quantity | ask | Set the number in type |
| Photographs over a third of the page below the hero | ask | Keep the strongest, set big |
| Drawn browser chrome or OS title bar | blocks | A real screenshot in a figure |
| A phone, laptop, terminal or editor frame | ask | One frame with real content, or none |
| Styled divs imitating a product or an object | ask | The real thing, or nothing |
| Broken image or no source | blocks | The real file |
| Stock photo hotlink, fake avatar hotlink | blocks | The owner's images, initials, or nothing |
| A stock photo address found by a person keyword | polish | The owner's photograph |
| Video autoplaying without `muted` | blocks | `autoplay muted loop playsinline` |
| `loading="lazy"` on the first image or hero video | blocks | `fetchpriority="high"` on the hero image |
| Video without a poster | ask | Add one |

### Components, states and interaction

| Tell | Level | Fix |
|---|---|---|
| Interactive element with no `:focus-visible` ring, or outline removed with nothing in its place | blocks | A ring at 3 to 1 or better, shown instantly |
| A focus ring that fades in | blocks | Exclude outline and shadow from the transition |
| A tooltip whose focus delay equals its hover delay | blocks | Hover delay 800 to 1000 ms, focus delay 0 |
| Auto rotating content with no pause on hover and focus | blocks | Pause on both, a visible pause control past 5 seconds |
| No `:active` or `:disabled` state | ask | Every state the control can be in |
| Input states that shift layout (border width changes, ring built from border, disabled by opacity alone) | blocks | Constant border, outline for focus, disabled shown three ways |
| Control height outside 44 to 52 pixels on a marketing page | ask | A fixed control height |
| A button label or primary nav link that wraps | blocks | Shorten it, `white-space: nowrap` |
| A footer link, tab or breadcrumb that wraps | ask | Shorten it |
| Two filled primary buttons | polish | One primary |
| An icon inside a colored coin | polish | Icon inline |
| A hairline border under a wide soft shadow | polish | One or the other |

### Motion

| Tell | Level | Fix |
|---|---|---|
| `transition: all`, or animating width, height, top or left | blocks | Name properties, transform and opacity |
| Transitioning margin or padding | ask | Transform |
| The same lift on every card, two hover effects on one element, image zoom on hover, hover on something inert | ask | One signal per element, on the container |
| Bounce or overshoot easing on interface state | ask | An exponential ease-out |
| Ease-in on an interface transition | ask | Ease-out |
| Entrance from `scale(0)` | ask | From `scale(0.95)` and opacity 0 |
| Hover motion without `(hover: hover) and (pointer: fine)` | ask | Move it under that media query |
| A control transition over 300 ms (dialogs, drawers, sheets and toasts excepted) | ask | 150 to 250 ms |
| `will-change` declared statically or on broad selectors | ask | Only during active interaction |
| `blur()` or `backdrop-filter` animated in an infinite loop | ask | Pre-render the blur, animate opacity or transform |
| Keyframes or transforms with no `prefers-reduced-motion` fallback | blocks | Add the reduced motion rule |
| A reveal class that hides content until script runs | blocks | Visible by default, hide only under a script set class, or animate from visible with `@starting-style` |
| More than one scroll choreography pattern | polish | One per page |
| A scroll event listener | ask | `IntersectionObserver`, or read scroll inside `requestAnimationFrame` |

### Accessibility floor

| Tell | Level | Fix |
|---|---|---|
| Emoji as an icon | blocks | One icon library or SVG |
| Two icon libraries | ask | One |
| Decorative SVG, canvas or CSS art with neither `aria-hidden="true"` nor a label | blocks | Hide it or name it |
| Icon only button with no text, `aria-label`, `aria-labelledby` or title | blocks | Name it |
| Positive `tabindex` | ask | 0 or -1 and DOM order |
| Clickable div or span with no role and no keyboard handler | ask | A real button or link |
| An element with its own `cursor: pointer` or click handler but no interactive role or `tabindex="0"` (rendered check) | ask | A native `<button>` or `<a href>`, or a role plus `tabindex="0"` and key handling |
| Controls in one container sharing a name but doing different things | ask | Unique names |
| Form control without a label | ask | A label element or an accessible name |
| Image without `alt` | blocks | Alt text, `alt=""` when decorative |
| A skipped heading level | polish | Step one level at a time |
| No skip link to `<main>` | ask | A skip link first in the body |
| Route navigation without `aria-current` | ask | `aria-current="page"` on the current link |
| Text painted under another element | blocks | Give it its own space |
| An interface redesign that dropped a working control, form or destination | blocks | Restore it, or record the retirement |

The full criteria are in [accessibility-wcag-22.md](accessibility-wcag-22.md).

### Copy and content realism

| Tell | Level | Fix |
|---|---|---|
| The rebuttal cadence three or more times | blocks | Say what it does in its own nouns |
| Template punctuation (meta strings joined by middle dots, an arrow glyph glued to link text, decorative status dots) | blocks | Line breaks, columns or hairlines, and a verb as the label |
| Invented proof (a metric, testimonial, logo wall or case study count nobody supplied) | blocks | The owner's number, a marked text slot, or nothing |
| A form that shows success with no request behind it | blocks | Validate, send nowhere, and say plainly it is not connected until the endpoint exists |
| Filler hero opener ("Built for the modern team", "In today's landscape", "Welcome to", "all in one solution") | blocks in the hero, ask further down | The product's own nouns |
| A stock second action beside the primary (Learn more, Get started, Book a demo) | ask | One action, or one that names where it goes |
| Dashes carrying the prose (a dash between two digits is a range and is fine) | ask | Comma, colon, full stop, line break |
| Stock footer line | ask | The page's own line, or nothing |
| Placeholder names or brands, lorem ipsum, round invented numbers, a leftover `[Needs proof]` marker | ask | Supplied names and figures, or remove the claim |
| Marketing buzzwords | ask | The specific thing |
| "Oops" errors, `alert()` for messages | ask | Inline messages that say what happened |
| A dead `href="#"` | ask | Link it or render it disabled |
| An email sign up as the page's close when the visitor's job is buy, book, hire or try | ask | End on that job |

### Document head

| Tell | Level | Fix |
|---|---|---|
| No `<title>` | blocks | Add one |
| Duplicate title, description, canonical or robots tags | blocks | One per slot |
| `og:image` or `twitter:image` as a relative address | blocks | Absolute `https://` address |
| Invalid JSON inside a JSON-LD script | blocks | Fix the syntax |
| No meta description, `og:url` disagreeing with the canonical link | ask | Add or align |
| No `lang` on html, no favicon | polish | Add them |

## App screen spacing checks

For a section of an app screen (a list of rows, a settings panel), measure at 1440 by 900 and 375 by 812 at least, after the data has loaded.

- Row crowding. In a list of rows, a row whose text wraps to two or more lines sits under 8 pixels from a drawn row edge, or under 16 pixels from the next row's text.
- Copy flush under a list. The first text block after a list starts less than 12 pixels below it.
- Note at full weight. A note inside a row with no icon or surface, nearly the same lightness (within 0.15 in `OKLCH`) and at 90 percent or more of the name's size. Mute it or give it an icon or callout.
- Small hit areas. At 480 pixels wide and narrower, a control inside a row under 32 pixels in either dimension. Links inside running text are exempt.
- Section overflow. Anything whose right edge passes the viewport outside a scroller.
- With the fullest realistic data (the longest names, the most items, the widest numbers), also check text clipped without a way to read the rest and text runs overlapping by more than 2 pixels. An empty screen hides both bugs, so seed a full state first.

Treat measurements within 0.05 pixels of a threshold as meeting it, so subpixel rounding never fires a rule. Do not rely on test ids to find rows. A list is two or more adjacent siblings of the same tag and classes, similar width, stacked.

## A small scan script

A first pass you can run with Node on any machine. It is a coarse grep, not a parser, so read each hit before filing it. Verified with Node 24 on sample CSS, TSX and HTML files.

```js
// Usage: node tells-scan.mjs <file> [<file> ...]
import { readFileSync } from 'node:fs';
const checks = [
  ['gradient text', /background-clip\s*:\s*text|bg-clip-text/i],
  ['transition all', /transition\s*:\s*all\b|\btransition-all\b/i],
  ['system font as first face', /font-family\s*:\s*(system-ui|-apple-system)/i],
  ['purple or indigo gradient', /gradient\([^)]*#(6366f1|4f46e5|8b5cf6|7c3aed|a855f7)|\b(from|via|to)-(purple|violet|indigo|fuchsia|pink)-\d{3}/i],
  ['grows from scale 0', /scale\(\s*0\s*\)|\bscale-0\b/i],
  ['zero offset colored glow', /box-shadow\s*:\s*0(px)?\s+0(px)?\s+\d{2,}px\s+(#|rgba?\()/i],
  ['frosted glass', /backdrop-filter\s*:\s*blur|\bbackdrop-blur/i],
  ['accent stripe on a card edge', /border-left\s*:\s*[2-6]px\s+solid|\bborder-l-[2-8]\b/i],
  ['card kit', /\brounded-(xl|2xl|3xl)\b.*\bshadow-(md|lg|xl)\b|\bshadow-(md|lg|xl)\b.*\brounded-(xl|2xl|3xl)\b/],
  ['tracked capitals label', /\buppercase\b.*\btracking-(wide|wider|widest)\b|\btracking-(wide|wider|widest)\b.*\buppercase\b/],
  ['entrance motion on scroll', /fade-in-up|data-aos="fade-up"|initial=\{\{\s*opacity:\s*0,\s*y:/],
  ['hover lift', /hover:-translate-y-\d|hover:scale-10[2-5]/],
  ['focus ring removed', /outline\s*:\s*none|\boutline-none\b/],
  ['dead link', /href="(#|)"|href="javascript:/],
  ['placeholder copy', /lorem ipsum|\bTBD\b|your text here|\[Insert/i],
  ['card kit shadow', /box-shadow\s*:[^;]*rgba\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0?\.1\s*\)/i],
  ['arrow glued to link text', /\u2192\s*<\/|&rarr;\s*<\//],
  ['middle dot meta string', /\s\u00b7\s.*\s\u00b7\s|&middot;.*&middot;/],
  ['numbered marker', />\s*0[1-9]\s*</],
  ['hero cliche', /unlock the power|supercharge|revolutioni[sz]e|seamless|elevate your|next-gen|all-in-one|effortless/i],
];
for (const file of process.argv.slice(2)) {
  const src = readFileSync(file, 'utf8');
  src.split('\n').forEach((line, i) => {
    for (const [name, re] of checks) if (re.test(line)) console.log(`${file}:${i + 1} ${name}`);
  });
  for (const m of src.matchAll(/cubic-bezier\(([^)]*)\)/gi)) {
    const [, y1, , y2] = m[1].split(',').map(Number);
    if (y1 > 1 || y2 > 1 || y1 < 0 || y2 < 0) console.log(`${file}: overshoot easing ${m[0]}`);
  }
  if ([...src.matchAll(/\{[^{}]*\}/g)].some((m) => /text-transform\s*:\s*uppercase/i.test(m[0]) && /letter-spacing\s*:\s*0?\.\d/i.test(m[0]))) console.log(`${file}: tracked capitals label in CSS`);
  if ([...src.matchAll(/font-size\s*:\s*([\d.]+)rem/gi)].some((m) => Number(m[1]) > 6)) console.log(`${file}: display type above 6rem`);
  if ([...src.matchAll(/letter-spacing\s*:\s*(-[\d.]+)em/gi)].some((m) => Number(m[1]) < -0.04)) console.log(`${file}: tracking tighter than -0.04em`);
  const align = [...src.matchAll(/text-align\s*:\s*(\w+)|\btext-(center|left|right)\b/gi)].map((m) => (m[1] || m[2]).toLowerCase());
  const centered = align.filter((a) => a === 'center').length;
  if (align.length >= 5 && centered / align.length > 0.6) console.log(`${file}: ${centered} of ${align.length} alignments are center`);
  const hexes = new Set([...src.matchAll(/#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3})\b/gi)].map((m) => m[0].toLowerCase()));
  if (!/token|theme|colors|tailwind\.config/i.test(file) && hexes.size > 12) console.log(`${file}: ${hexes.size} distinct raw hex colors, token drift`);
}
```

## Tracking tells over time

When a page is audited more than once, store the count per rule id with the scan mode (source files or rendered DOM) and the tool version. Next time, report which rule ids appeared and which disappeared, plus the totals ("+ kicker above heading (2), minus gradient text (1), total 14 to 9"). Compare only scans of the same mode, and add a caveat when the tool version changed, since its rule set may differ. Live pages jitter (ads, timestamps, experiments), so count changes are advisory and the appearing and disappearing ids are the real signal.

## What a clean scan does not prove

- Judgment tells stay with a person: the template hero, the cookie cutter section rhythm, unequal content in equal boxes, every secondary action in a modal, a popover scaling from its own center, keyframes on something fired rapidly, motion on a high frequency action, light or dark chosen by category.
- Some items are read narrowly by most tools: `!important` in new CSS, body text under 16 pixels in a static stylesheet, a text container with no max width, a 16 pixel untracked capitals paragraph, a fixed pixel container width with no responsive handling, `system-ui` as the body's first face, a gradient fill on the primary button, centered text density, one large radius on everything, backdrop blur on more than one container.
- A project whose tokens use other names (`--bg`, `--brand` instead of `--color-paper`, `--color-accent`, `--space-*`) silently gets fewer checks.
- Dark theme values scoped under a class are usually not read, so scan each theme.
- A rendered page that answers every probe with nothing passes. Static and rendered passes each stand on their own.

## Related

- [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md), ai slop, what each tell means and the replacement to choose.
- [design-audit-checklist.md](design-audit-checklist.md), design checklist, the full audit these checks feed.
- [design-review-live-audit.md](design-review-live-audit.md), live audit, running the scan inside a review and fix loop.
- [accessibility-testing-and-audit.md](accessibility-testing-and-audit.md), automated tools, accessibility scanners and their limits.
- [motion-principles.md](motion-principles.md), easing and duration, the motion thresholds in context.
- [browser-qa-of-ui.md](browser-qa-of-ui.md), rendered checks, measuring at widths in a real browser.
- [../verify-work/browser-checks.md](../verify-work/browser-checks.md), browser, driving the page to measure it.
- [../code-review/ui-diff-review.md](../code-review/ui-diff-review.md), ui lint, applying these in a diff review.
