# Typography

How to choose and pair typefaces by role, build a type scale, set size, line height, measure and tracking, load web fonts well, and handle numerals and line breaks.

Keywords: typography, typeface, font pairing, font choice, type scale, modular scale, line height, leading, measure, line length, letter spacing, tracking, font weight, web fonts, font loading, font-display, variable fonts, tabular numbers, text-wrap balance, overused fonts, 타이포그래피, 글꼴, 폰트 선택, 폰트 페어링, 행간, 자간, 글줄 길이, 웹폰트

## When to open this

- Picking fonts for a new product, page, document or artifact.
- Setting or fixing a type scale, heading hierarchy, body size or line length.
- A page looks generic, flat or hard to read and type is a suspect.
- Fonts flash, shift the layout or fail to load.

If the project already has fonts and a scale, use them. Everything below is for when it has none, or for judging what it has.

## Choose faces by role

Type has up to four roles. Display (heroes and big headings), body (anything read as prose), label (interface text, captions, buttons) and mono (code and data columns). One face may serve several roles.

A procedure, not a favorite list.

1. Name the reader's world, meaning what they already read (a publication, a notation, an instrument panel, a brand they know), and the surface's mode. Persuade (marketing), operate (a tool), read (long content) or experience (immersive). Match its tone.
2. Shortlist three faces per role.
3. Apply the exclusions below.
4. Verify each family on its official listing (Google Fonts, Fontshare, or the foundry): the exact family name, the weights you need, the license, and the loading address. For a local file, check the file and its license. Drop any face you cannot verify. Never invent a font name or a URL.
5. Write down the loading source and strategy.

When you cannot verify (offline, no search), describe the roles, weights and proportions you want, mark the font choice as pending verification in the design notes, and carry on with color and layout.

### Exclusions

Heavily used defaults read as "nobody chose this" when used as the display voice. Avoid these as display on any surface: Inter, Roboto, Arial, Helvetica, Open Sans, Lato, Montserrat, Poppins, Space Grotesk, Space Mono, Fraunces, Playfair Display, Cormorant, Lora, Crimson, Newsreader, Syne, IBM Plex Sans, IBM Plex Serif, DM Sans, DM Serif, Outfit, Plus Jakarta Sans, Instrument Sans, Geist.

- As body or interface text on an operate or read surface, several are fine when the design notes say so, for example DM Sans, Instrument Sans or IBM Plex Sans.
- Mono for data and code: JetBrains Mono, IBM Plex Mono, Fira Code.
- Never in any role: Papyrus, Comic Sans, Lobster, Impact, Jokerman, Bleeding Cowboys, Permanent Marker, Bradley Hand, Brush Script, Hobo, Trajan, Raleway, Clash Display, Courier New.
- `system-ui` or `-apple-system` as the first face for display or body signals that type was skipped. A system stack is fine as the fallback, or when the owner asks for it, or for a deliberately raw brutalist look.
- A few freely available faces that sit on no default list, last checked in 2026 and worth checking again: Satoshi, General Sans, Clash Grotesk, Cabinet Grotesk (Fontshare), Instrument Serif, Source Sans 3, JetBrains Mono, Fira Code (Google Fonts). Keep such lists short; a long list of good fonts is how every page ends up the same.
- If the owner names a listed face, use it and state the tradeoff once.
- Vary faces across projects. Repeating the last project's pair needs a reason.

Sources disagree here. A document generator recommends Inter, Playfair Display and Lora as safe pairs, while a design review treats them as overused display faces. Both hold. For reports, docs and dense tools, a safe readable pair is the right call. For a page whose job is to persuade or to be remembered, choose a display face nobody would guess from the category.

## Pairing

- Concord, the same family or a superfamily, is always safe. Inter with Inter, IBM Plex Sans with IBM Plex Sans, or the Source family (Source Serif 4, Source Sans 3, Source Code Pro), which was drawn to work as one system.
- Contrast is rewarding when it is deliberate. The pair should share at least one trait (stress angle, x-height or terminal style) and differ clearly in at least one (weight or scale, or serif against sans).
- Conflict, two faces that are similar but not the same, looks like a mistake. Avoid it.
- Body type carries most of the reading load, so choose the body face first and fit the display face to it.
- Two text faces at most, plus a mono for data and code. More than three families is a finding.

Safe pairs for documents and tools.

| Pair | Use for | Why |
|---|---|---|
| Inter with Inter | technical docs, dashboards | one neutral family with rich OpenType features |
| Inter with Source Sans 3 | long reports | sans on sans, Source Sans reads well at body size |
| Source Serif 4 with Source Sans 3 | editorial, narrative | drawn as one system |
| Playfair Display with Lora | magazine style documents | serif display with character over a serif that reads |
| Merriweather with Open Sans | long reading | editorial serif over a neutral sans |
| IBM Plex Sans with IBM Plex Sans | technical and branded docs | designed for documentation, coherent across weights |
| JetBrains Mono with Inter or Source Sans 3 | engineering notebooks | mono headings say code |

Decorative and script faces tire readers after a few lines. Keep them out of body text and out of documents; use them only for a display moment the brief asks for.

## The type scale

Pick one ratio and derive every size from a base, usually 16px (1rem).

| Ratio | Name | Character | Good for |
|---|---|---|---|
| 1.067 | minor second | very tight | compact interfaces |
| 1.125 | major second | subtle | dense reference and app interfaces |
| 1.2 | minor third | moderate | technical writing, general use |
| 1.25 | major third | balanced | the default for most products and long reading |
| 1.333 | perfect fourth | pronounced | editorial, marketing |
| 1.414 | augmented fourth | bold | editorial headlines |
| 1.5 | perfect fifth | big jumps | magazine pages with bold heads |
| 1.618 | golden ratio | dramatic | headline only pages |

The 1.25 scale from 16px, computed and rounded.

| Step | Size | Calculation |
|---|---|---|
| xs | 10px | 16 / 1.25 squared = 10.24 |
| sm | 13px | 16 / 1.25 = 12.8 |
| base | 16px | base |
| lg | 20px | 16 x 1.25 |
| xl | 25px | 16 x 1.25 squared |
| 2xl | 31px | 31.25 |
| 3xl | 39px | 39.06 |
| 4xl | 49px | 48.83 |
| 5xl | 61px | 61.04 |

The xs step falls under the 12px floor for running text below, so use it only for rare functional labels or drop it.

```js
// sizes for any ratio, checked with Node 24
const scale = (base, ratio, steps) => steps.map(n => +(base * ratio ** n).toFixed(2));
scale(16, 1.25, [-2, -1, 0, 1, 2, 3, 4, 5, 6]); // [10.24, 12.8, 16, 20, 25, 31.25, 39.06, 48.83, 61.04]
scale(16, 1.333, [-1, 0, 1, 2, 3, 4]);          // [12, 16, 21.33, 28.43, 37.9, 50.52]
```

A set of composed text styles to start from. It rounds to friendly numbers rather than following one ratio, which is fine as long as the steps stay clearly apart.

| Style | Size | Weight | Line height | Tracking | Use |
|---|---|---|---|---|---|
| Display | 48px, 3rem | 700 | 1.1 to 1.2 | -0.02em | hero headings |
| H1 | 36px, 2.25rem | 700 | 1.2 to 1.25 | -0.01em | page titles |
| H2 | 28px, 1.75rem | 600 | 1.3 | 0 | section headings |
| H3 | 22px, 1.375rem | 600 | 1.35 | 0 | subsections |
| H4 | 18px, 1.125rem | 500 or 600 | 1.4 | 0 | card titles |
| Body large | 18px, 1.125rem | 400 | 1.6 | 0 | lead paragraphs |
| Body | 16px, 1rem | 400 | 1.5 | 0 | default text |
| Small | 14px, 0.875rem | 400 | 1.5 | 0 | secondary text |
| Caption | 12px, 0.75rem | 400 | 1.4 to 1.5 | 0 to 0.01em | labels, metadata |

Store the scale as tokens and stay on it.

```css
:root {
  --font-display: 'Source Serif 4', Georgia, serif;
  --font-body: 'Source Sans 3', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, Consolas, monospace;
  --text-xs: 0.75rem; --text-sm: 0.875rem; --text-base: 1rem; --text-lg: 1.125rem;
  --text-xl: 1.375rem; --text-2xl: 1.75rem; --text-3xl: 2.25rem;
}
body { font-family: var(--font-body); font-size: var(--text-base); line-height: 1.5; }
h1, h2, h3 { font-family: var(--font-display); }
```

The fallback in every stack keeps the page readable if the web font is blocked.

## Size, leading, measure and weight

| Rule | Value |
|---|---|
| Body text on the web | at least 16px; 1.5 to 1.65 line height |
| Captions and labels | at least 12px; functional text such as a dense table label never under 11px |
| Running text leading | never under 1.3 |
| Headings | line height 1.15 to 1.25 |
| Uppercase display that can wrap | line height at least 1.0, about 1.02 to 1.08, so lines do not collide |
| Measure | 45 to 75 characters a line, about 66 ideal; `max-width: 65ch` on prose |
| Weights | at least two for hierarchy, at most three in running use |
| Families | at most three, usually two |
| Headings | more than one step apart from body; if a heading differs from body only by weight, the scale is too flat |
| Display size | rarely past 6rem unless the page is a poster; size is not hierarchy |

Use `rem` for font sizes so browser text settings and zoom work. WCAG 1.4.4 asks that text can reach 200 percent. Fluid sizes with `clamp()` must keep a `rem` part; the math and the zoom rule are in [responsive-design.md](responsive-design.md).

## Hierarchy and spacing of text

- One `h1` per page, then `h2` and `h3` in order. Never skip a level, and never use heading tags for styling or heading styles for text that is not a heading.
- A heading sits closer to the text it introduces than to the text above. Put at least twice as much space above a heading as below it.
- Emphasis is weight or size. Gradient text, one word in another color, or one italic word inside a roman headline are styling tricks, not hierarchy; set the whole heading one way.
- An eyebrow label above every heading is a default; the heading should carry itself.

## Tracking

- Never add letter spacing to lowercase running text.
- Uppercase needs a little positive tracking, about 0.04 to 0.08em, and works for short stamps such as status tags and table headers.
- Large display type can take slight negative tracking, about -0.01 to -0.02em. Below -0.04em letters crush.
- A strict review treats small text set in tracked capitals as a tell when it is used as a decorative label over headings. Keep tracked capitals for real labels, and set ordinary labels in the body face, a step smaller, in sentence case.
- Monospace on labels or captions to look technical is a costume. Mono is for code and data.

## Numerals and punctuation

- `font-variant-numeric: tabular-nums` on table columns, prices, timers, counters and any number that updates, so digits line up and do not jitter. Display figures in a stat tile want it too.
- Right align numbers in columns.
- Curly quotes and apostrophes, a real ellipsis character, and the right dash for ranges in display copy (this library's own prose avoids dashes, but a product's copy follows its own style guide).
- More micro typography rules are in [html-css-craft.md](html-css-craft.md).

## Line breaks

- `text-wrap: balance` on headings evens out line lengths. `text-wrap: pretty` on paragraphs avoids a lone word on the last line. Both computed correctly in Chromium 151 in a test here; check support for the browsers you target, since older versions ignore them, which is harmless.
- Break display lines where the thought breaks, and never leave one word alone on the last line of a display heading.
- Long words, addresses and URLs need `overflow-wrap: anywhere` (or `break-word` with `min-width: 0` on a flex child), or they push the layout sideways.
- Korean text breaks between any syllables by default. For headings and short lines, `word-break: keep-all` keeps words whole. More on scripts and right to left in [i18n-and-rtl.md](i18n-and-rtl.md).

## Loading web fonts

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;600&family=Source+Serif+4:wght@600&display=swap">
```

- Google Fonts serves the stylesheet from fonts.googleapis.com and the font files from fonts.gstatic.com. Preconnect to both, the second with `crossorigin`.
- Load only the weights you use. A `wght@400;600` slice covers body and bold headings. Variable fonts give every weight in one file when you need many.
- `font-display: swap` shows fallback text at once and swaps when the font arrives. `optional` avoids the swap entirely on slow connections. Pick swap for brand faces, optional where layout stability matters most.
- Self host when privacy, a content security policy or speed calls for it. Serve `woff2`, and preload only the one or two files the first screen needs, with `crossorigin` on the preload or the browser fetches it twice.
- Reduce the jump when the font swaps by matching the fallback's metrics with `size-adjust`, `ascent-override` and `descent-override` in an `@font-face` rule for the fallback.
- If a brand font cannot load in the target environment (a sandbox that only allows one font host, for example), use a close face that does load. A working substitute beats a font that silently falls back.
- Large scripts such as Korean, Japanese and Chinese have big font files. Use a host that splits them with `unicode-range`, or subset.
- Check the result in a browser. No visible flash of fallback text on the first screen, and no layout shift when the font arrives. Performance budgets for fonts are in [../experiment-loop/frontend-performance.md](../experiment-loop/frontend-performance.md).

## Checklist

- Faces chosen per role with a reason tied to the reader, verified to exist with the needed weights and license.
- No banned face; no overused face as the display voice unless the owner chose it.
- One ratio, sizes as tokens in `rem`, body at least 16px, labels at least 12px.
- Line height 1.5 or more for body, 1.15 to 1.25 for headings; measure 45 to 75 characters.
- At most three families and three weights; headings clearly apart from body.
- Heading levels in order, more space above than below.
- Tabular numerals on numbers that align or update.
- `text-wrap: balance` on headings; long strings wrap.
- Only the weights in use are loaded, with preconnect, `display=swap` or `optional`, and a fallback stack.

## Related

- [layout-and-spacing.md](layout-and-spacing.md), vertical rhythm, heading spacing and the spacing scale around text.
- [responsive-design.md](responsive-design.md), fluid type, clamp math and the zoom rule for text.
- [color-and-contrast.md](color-and-contrast.md), text contrast, measuring muted and colored text.
- [design-tokens-and-systems.md](design-tokens-and-systems.md), type tokens, storing the scale as tokens.
- [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md), overused fonts, the full catalog of generic defaults.
- [generic-ui-detectable-tells.md](generic-ui-detectable-tells.md), font lint, machine checkable thresholds for fonts, tracking and leading.
- [design-audit-checklist.md](design-audit-checklist.md), typography check, the audit items for type.
- [i18n-and-rtl.md](i18n-and-rtl.md), text expansion, scripts, line breaking and right to left text.
- [../marketing-copy/brand-guidelines.md](../marketing-copy/brand-guidelines.md), brand typography, type inside a brand system.
- [../slides/design.md](../slides/design.md), theme fonts, type in slide masters and themes.
