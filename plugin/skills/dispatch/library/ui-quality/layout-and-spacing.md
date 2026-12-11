# Layout and spacing

How to set a spacing scale, build hierarchy and rhythm, choose density, use grids and containers, and handle radius, shadow and layering so a screen reads in the right order.

Keywords: layout, spacing, spacing scale, 8pt grid, 4px grid, grid system, 12 column grid, css grid, flexbox, whitespace, visual hierarchy, density, alignment, composition, border radius, shadow, elevation, z-index, max width, vertical rhythm, 레이아웃, 간격, 여백, 그리드, 정렬, 시각적 위계, 밀도, 모서리 둥글기, 그림자

## When to open this

- Laying out a new page, panel, form or dashboard.
- A screen feels crowded, empty, flat or random, and nobody can say why.
- Spacing values drift (13px here, 2.3rem there), or cards, radii and shadows look stamped on everything.

## Spacing scale

Pick a base and use only its steps.

- A 4px base gives fine control for dense interfaces. An 8px base (the 8 point grid) gives fewer, clearer choices. Both are fine; mixing is not.
- Why 8 works. It divides evenly into common screen sizes, gives a predictable vertical rhythm, lines touch targets up at 48 (6 x 8), and most design tools default to it. Half steps of 4 cover icon gaps and tight padding.

An 8 point scale, numbered by multiples of 4.

| Token | Value | Typical use |
|---|---|---|
| space-0 | 0 | reset |
| space-1 | 4px | icon to label gap |
| space-2 | 8px | padding inside small controls |
| space-3 | 12px | gaps between related fields |
| space-4 | 16px | default padding, paragraph gap |
| space-5 | 20px | card padding |
| space-6 | 24px | group spacing |
| space-8 | 32px | gaps between components |
| space-10 | 40px | page section dividers |
| space-12 | 48px | major layout sections |
| space-16 | 64px | page level spacing |

Semantic names on top, if the codebase prefers them. xs 4, sm 8, md 16, lg 24, xl 32, 2xl 48, 3xl 64, with an optional 2xs of 2px for hairline gaps.

Rules.

- Every padding, margin and gap uses a token when tokens exist. A raw length next to an existing `--space-*` token is a defect.
- An off-scale value snaps to the nearest step that keeps its role, usually the one below, and a snapped font size takes that step's line height. Snapping never takes body text under 16px or a touch target under 44px, and values measured from a mockup the owner approved stay as they are. Allow at most a few optical nudges a page, each on purpose.
- Stack with `gap` on a flex or grid parent rather than margins on children. It cannot collapse or double.
- Text inside a filled box needs at least 8px (or half an em) from the edge; 16px is a comfortable gutter.
- Layout spacing per breakpoint, as a starting point. Page margin 24px on phones, 32px on tablets, 48px on desktop. Card padding 20px, form field gap 12px, section gap 40px in apps. Fluid versions with `clamp()` are in [responsive-design.md](responsive-design.md).

## Hierarchy and rhythm

- Proximity carries meaning. Related things sit closer together, and separate groups sit further apart. If every gap is the same, nothing groups.
- A heading belongs to what follows it. Put at least twice as much space above a heading as below it. A heading floating midway between two paragraphs belongs to neither.
- One focal point and one primary action per view. Everything else steps down in size, weight, color or position.
- The squint test. Blur your eyes, or the screenshot. The order of importance should still be visible.
- People scan in an F shape on text heavy pages, reading headings and first words. Put the words that matter at the start of headings and lines.
- White space is a decision, not leftover. Oversized padding everywhere flattens hierarchy as much as no padding does.
- Content that does not overlap by surprise. Check every z-index and sticky element at narrow widths.

On marketing pages, a few measured rules from a strict review.

- About 80 words at most in one screen height of about 900px; a hero has a headline, one sentence and the actions.
- Section gaps of at least about 120px at 1440px wide, and not all equal. Six to nine sections a page.
- Section headings below the hero at section size, about 40px or more at 1440, so they do not read as item titles.
- No dead band of empty space between the hero content and the fold; no section that is a narrow column of text on a wide canvas.

## Density by kind of screen

| Kind | Density | Layout cues |
|---|---|---|
| Operate (dashboards, admin, tables) | dense but readable, comfortable rather than cramped | a primary workspace, navigation, secondary context, one accent, minimal chrome; headings say what the area is ("Plan status") |
| Read (docs, articles, reports) | one reading column, 65 to 75 characters | quiet chrome, wayfinding (where am I, what is next, how do I search), no hero on a docs index |
| Persuade (landing, pricing) | generous, one composition per screen | brand, headline, body, then the action, in that order of weight; one job per section |
| Experience (portfolio, game, brand piece) | the work fills the first screen | chrome earns every pixel; never crop the work to fit a template |

Long documents need extra structure to stay navigable past a hundred lines or so.

- Make hierarchy visible with the type scale, and a hairline under each top level section.
- A sticky table of contents beside the text for documents over about 800 words, with the current section marked `aria-current="location"` as the reader scrolls. Inline contents for short reads.
- An `id` on every heading so sections can be linked.
- Tables for comparisons, `<details>` for content readers can skip, and callouts (an `aside` with a role label such as note or warning) for things that must interrupt.
- A search box that filters sections, and a copy button on code blocks, for reference documents.

## Grids and alignment

- Use flex and grid for layout, never script measurement.
- A 12 column grid on wide screens, one column on phones, holds most layouts. Everything aligns to it; nothing floats off.

```css
.grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: var(--space-4); }
.span-4 { grid-column: span 4; }  .span-8 { grid-column: span 8; }  .span-12 { grid-column: 1 / -1; }

/* cards that wrap on their own and never overflow a narrow screen */
.auto-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: var(--space-6); }

/* sidebar and content */
.with-sidebar { display: grid; grid-template-columns: 1fr; gap: var(--space-6); }
@media (min-width: 768px) { .with-sidebar { grid-template-columns: 280px minmax(0, 1fr); } }

/* header, three columns, footer; children in the order header, nav, main, aside, footer */
.page { display: grid; grid-template-rows: auto auto 1fr auto auto; min-height: 100dvh; }
@media (min-width: 1024px) {
  .page { grid-template-columns: 200px minmax(0, 1fr) 200px; grid-template-rows: auto 1fr auto; }
  .page > header, .page > footer { grid-column: 1 / -1; }
}
```

The single column needs one row track per child. A common version declares only `auto 1fr auto` for both layouts, and on a phone the stretching row then goes to the nav (716px of nav above 21px of main in a 375 by 800 test here) instead of the main content.

Two traps, both reproduced in a browser here.

- `minmax(280px, 1fr)` forces a 280px column even on a 260px screen and scrolls sideways. `minmax(min(100%, 280px), 1fr)` does not.
- A bare `1fr` track or a flex child refuses to shrink below its content. A long word or wide image then pushes the page sideways. Use `minmax(0, 1fr)` for tracks, and on a flex child `min-width: 0` together with `overflow-wrap: break-word`, or `overflow-wrap: anywhere` alone. An icon that gets squeezed needs `flex-shrink: 0`.

Other checks.

- When a wrapping grid leaves one item alone on its last row, change the count or the columns.
- Do not size anything `100vw`. On systems with classic scrollbars, such as Windows desktop browsers, it includes the scrollbar and causes sideways scroll; use `width: 100%`. A safety net of `overflow-x: clip` on `html` and `body` hides the symptom, so still find the wide element.
- Two `position: sticky; top: 0` elements cover each other. Offset the second by the first one's height.

## Containers and width

| Container | Max width | Use |
|---|---|---|
| sm | 640px | narrow forms, sign in |
| md | 768px | articles, blog posts |
| lg | 1024px | standard pages |
| xl | 1280px | wide layouts |
| 2xl | 1536px | full width dashboards |

```css
.container { width: 100%; max-width: 1200px; margin-inline: auto; padding-inline: var(--space-4); }
.prose { max-width: 65ch; }
```

- Running text always has a max width; full width paragraphs are hard to read.
- On very wide screens (1920 and up) cap the container at about 1360 to 1520px and center it, with gutters of at least 120px a side at 1920 wide, rather than adding columns or stretching.

## Cards and containers

- A card earns its place when the card itself is the interaction (a selectable item, a draggable tile) or truly groups unlike content. Stacks of identical cards as the container for everything are not layout.
- Never a card inside a card. One containment layer.
- Equal boxes for content of unequal weight hide priority. Vary size by importance.
- A flat panel with a hairline border is often enough. Use a border or a shadow on one surface, not both.
- A small back office style that works. Panels in the raised color on the page color, a 1px line border, a modest 6px radius, `1.5rem` padding, stacked with `gap: 1.25rem` in an 840px column, and wide tables in their own `overflow-x: auto` wrapper so the page never scrolls sideways.

## Radius

- Radius has a hierarchy, not one bubbly value on everything. An example set: 4px for badges and bars, 8px for buttons and inputs, 12px for cards and panels, full (9999px) for pills.
- Pills belong on controls, tags and badges, not on every container.
- Nested corners. When a rounded shape sits inside another with a gap smaller than about 32px, set the inner radius to the outer radius minus the gap, so the curves stay parallel. A 16px card with 12px padding gives the inner image 4px. Skip it when the result would be 2px or less.

## Shadow and elevation

- A shadow scale from none through sm, md, lg, xl and 2xl, plus an inner shadow, is plenty. Most screens use two levels.
- Depth has an offset. A shadow is a vertical offset plus a soft blur, such as `0 1px 2px` for a resting card and `0 8px 24px` for a dialog. A colored glow with zero offset is decoration, not depth.
- Heavy layered shadows compete with content and cost rendering time on low end devices. Prefer subtle or none unless the system specifies them.
- In dark themes, show elevation with lighter surfaces instead (see [theming-and-dark-mode.md](theming-and-dark-mode.md)).

## Layering

Define a z-index scale once and use only its names. The sources name the layers (base through notification) without numbers; this is one workable example.

```css
:root { --z-base: 0; --z-dropdown: 100; --z-sticky: 200; --z-overlay: 300; --z-modal: 400; --z-popover: 500; --z-toast: 600; }
```

A component reaching for `z-index: 9999` means the scale is missing or ignored. A full page grain or texture overlay is the one place a top value is fine, with `pointer-events: none`.

## Checklist

- One spacing scale, every gap a token, stacks built with `gap`.
- Related items closer, groups further, headings closer to their content.
- One focal point and one primary action per view; the squint test passes.
- Density matches the kind of screen.
- Grid tracks use `minmax(0, 1fr)` or `min(100%, ...)`; no element wider than the viewport from 320px up.
- Prose has a max width; the page container is capped on wide screens.
- No nested cards; radius follows a hierarchy; inner radius equals outer minus gap.
- Shadows have an offset; no glows; a named z-index scale.

## Related

- [responsive-design.md](responsive-design.md), breakpoints, fluid spacing and how the layout changes with width.
- [typography.md](typography.md), vertical rhythm, line length and heading spacing.
- [design-tokens-and-systems.md](design-tokens-and-systems.md), spacing tokens, radius and shadow tokens.
- [design-audit-checklist.md](design-audit-checklist.md), spacing audit, the audit items for spacing and layout.
- [generic-ui-detectable-tells.md](generic-ui-detectable-tells.md), spacing lint, machine checkable spacing, section gap and overflow tells.
- [data-display-and-tables.md](data-display-and-tables.md), dashboard layout, tables, cards and dense data.
- [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md), card grids, generic layouts to avoid.
- [landing-pages.md](landing-pages.md), page composition, sections and hero layout.
- [../slides/design.md](../slides/design.md), grid and alignment, grids and guides on slides.
