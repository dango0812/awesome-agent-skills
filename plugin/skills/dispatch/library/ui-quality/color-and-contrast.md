# Color and contrast

How to choose a color strategy, assign roles, build ramps, work in `OKLCH`, meet contrast for text and interface parts, design for color blindness and color the states of controls.

Keywords: color palette, color roles, color ramp, color scale, oklch, hsl, color-mix, contrast ratio, color contrast, wcag contrast, link color, semantic colors, accent color, neutral colors, color blindness, color vision deficiency, state colors, 색상 팔레트, 색 대비, 명도 대비, 색약, 색맹, 강조색, 의미 색상, 컬러 시스템

## When to open this

- Picking colors for a screen or a system, or turning one brand color into a palette.
- Text, an icon, a border or a focus ring may be too faint.
- Adding success, warning, error and info colors, or hover and pressed shades.
- Checking a palette for color blind users.

The contrast formula itself, a table of measured grays and the WCAG criteria are in [accessibility-wcag-22.md](accessibility-wcag-22.md). This file is about building colors that pass from the start.

## Pick a color strategy first

| Strategy | What it means | Fits |
|---|---|---|
| Restrained | neutrals plus one accent used rarely, so it means something | tools, dashboards, docs |
| Committed | one hue owns the page and the neutrals are mixed from it | brand pages, a product with a strong identity |
| Full palette | primary, secondary and semantic colors used for hierarchy | complex apps, data heavy products |
| Drenched | color is the main design tool and surfaces carry it | campaigns, portfolios, experience pages |

Write the strategy in one line with the reason. A drenched palette with no decoration to support it, or a restrained one on a page that must feel loud, is a mismatch to flag and either fix or keep on purpose.

## Roles

Name colors by job, not by hue. A working set.

| Role | Job |
|---|---|
| background | the page |
| surface, raised | cards and panels sitting on the page |
| border | hairlines and dividers |
| text | body text |
| text muted | captions and metadata, still at 4.5 to 1 |
| accent | primary actions, selected state, one signal |
| accent soft | tinted backgrounds for highlights and hover |
| link, link hover | links, walked to pass contrast |
| success, warning, error, info | status only, each with a soft background and a text color that reads on it |
| focus | the focus ring, at least 3 to 1 against what surrounds it |

Rules for the set.

- Keep brand and semantic colors apart. Never use the brand color to mean error, and never repurpose red for branding.
- Semantic colors follow convention. Success green, error red, warning amber or yellow, info blue.
- At most about 12 distinct non-gray colors on a page. More reads as noise.
- The accent covers a small share of the screen, roughly 5 percent of a viewport, on actions and one signal. An accent everywhere is no accent.
- Neutrals are all warm or all cool. Tint them slightly toward the main hue (in `OKLCH`, a chroma of 0.005 or more) instead of pure gray, and avoid pure `#000` and `#fff` as page colors.
- Secondary text on a colored surface is tinted from that surface's hue, not gray. Gray on color looks dirty and often fails contrast.
- A framework's default palette used as is (for example Tailwind indigo-500 on slate-900) reads as a template. Mix colors for the product.
- Purple to blue gradients, neon on near black with glows, and cream with a terracotta accent are the most common generic looks. Use them only when the brief asks. The catalog is in [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md).
- A vibrant brand color usually fails as a page background for text. Use it as the accent and pick a calm background. A dark brand color can be the background with off-white text.

## Contrast targets

| Pair | Minimum (WCAG 2.2 AA) |
|---|---|
| Body text and its background | 4.5 to 1 |
| Large text, at least 24px regular or 18.66px bold | 3 to 1 |
| Interface parts that carry meaning (input borders, icons, focus rings, chart lines) | 3 to 1 against adjacent colors |
| Links | 4.5 to 1 against the background, like body text |
| Enhanced (AAA) | 7 to 1 body, 4.5 to 1 large |

Large means 18 point or 14 point bold, which is 24 or about 18.66 `CSS` pixels. A threshold of 18px for large text, seen in some sources, is wrong.

- A link inside a paragraph that differs from the text only by color also needs 3 to 1 against the surrounding text and a non-color cue on hover and focus. An underline is the simplest fix.
- Never round a ratio up. 4.48 fails.
- Measure the color the eye actually sees. Text at reduced opacity, text on a tinted card, or text over an image must be measured as the composited color, over an image at its lightest point under the text. For example, near black `#17211f` at 68 percent opacity on `#f4f3ee` composites to `#5e6461` at 5.44 to 1, which passes, while the same color at 50 percent on white is 3.24 to 1 and fails.
- Placeholder text, disabled text and muted text are still read. Placeholder must meet 4.5 to 1 if it carries information; disabled controls are exempt from contrast, but the user must still be able to tell they are disabled.

## Walk a color until it passes

When a brand color fails as text, move it toward black on a light background, or toward white on a dark one, in small steps until it passes. Keep the original for large display text, fills and decoration, and use the walked one for text and links.

```js
// Runs on Node 24. Mixes in sRGB in 1 percent steps; good enough to find a passing neighbor.
const lum = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
  .map(c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  .reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const mix = (hex, toward, t) => '#' + [1, 3, 5].map(i => {
  const c = parseInt(hex.slice(i, i + 2), 16);
  return Math.round(c + (toward - c) * t).toString(16).padStart(2, '0');
}).join('');
function walk(fg, bg, target = 4.5) {
  const toward = lum(bg) > 0.18 ? 0 : 255;
  for (let t = 0; t <= 1; t += 0.01) {
    const c = mix(fg, toward, t);
    if (ratio(c, bg) >= target) return { color: c, ratio: +ratio(c, bg).toFixed(2) };
  }
  return null;
}
walk('#00D4AA', '#ffffff'); // { color: '#00866b', ratio: 4.54 }
walk('#B9781F', '#F6EBDA'); // { color: '#946019', ratio: 4.51 }
walk('#0066ff', '#1e1e1e'); // { color: '#2e82ff', ratio: 4.57 }
```

Walking in `OKLCH` lightness instead keeps the hue truer; the same teal walked that way lands on `#008762` at 4.52. Either is fine; check the result by eye.

## Build a ramp

A ramp is one hue in about ten steps, named 50 to 900, used for backgrounds (50 to 200), borders (200 to 400), the base fill (500 or 600), hover and pressed (600, 700), and text (700 to 900).

### The `HSV` method and its problems

One common generator keeps the hue, fixes brightness at 95 percent for steps 50 to 400, then lowers it for 500 to 900 (`V x (1 - (step - 500) / 500)`), while saturation rises with the step (`S x (0.3 + 0.7 x step / 900)`). It also makes a secondary color by adding 180 degrees of hue. Run on `#0066cc` it produces this.

| Step | `HSV` ramp | On white | `OKLCH` ramp | On white |
|---|---|---|---|---|
| 50 | #a0c9f2 | 1.73 | #dff7ff | 1.11 |
| 100 | #97c4f2 | 1.83 | #cdeaff | 1.25 |
| 200 | #84bbf2 | 2.02 | #b3d7ff | 1.49 |
| 300 | #71b2f2 | 2.25 | #8bbaf9 | 2.00 |
| 400 | #5ea8f2 | 2.51 | #609ae6 | 2.89 |
| 500 | #3f86cc | 3.82 | #327ad4 | 4.31 |
| 600 | #2665a3 | 6.05 | #005fc5 | 6.10 |
| 700 | #13477a | 9.50 | #00499f | 8.56 |
| 800 | #062c52 | 14.10 | #00347b | 11.82 |
| 900 | #001429 | 18.55 | #002059 | 15.55 |

Three problems show up. The light steps are bunched together (1.73 to 2.51), so 50 and 400 barely differ, and 50 is too dark for a subtle background. Step 500 is not the brand color the generator claims, because saturation was cut to 70 percent. And the jumps in the dark half are uneven. The complementary secondary (hue plus 180) often clashes; an analogous hue or a neutral is usually the safer second color.

### The `OKLCH` method

`OKLCH` describes a color as lightness (0 to 100 percent), chroma (colorfulness, 0 up to about 0.37 for vivid colors) and hue (degrees). Its lightness tracks what the eye sees far better than `HSL`, so equal lightness steps look like equal steps and the contrast of a step is predictable. Fix the lightness targets, keep the hue, and ease chroma down toward the very light and very dark ends.

```css
:root {
  --blue-50:  oklch(97% 0.052 256);
  --blue-100: oklch(93% 0.063 256);
  --blue-200: oklch(87% 0.079 256);
  --blue-300: oklch(78% 0.103 256);
  --blue-400: oklch(68% 0.129 256);
  --blue-500: oklch(58% 0.156 256);
  --blue-600: oklch(50% 0.177 256);  /* first step to pass 4.5 to 1 on white */
  --blue-700: oklch(42% 0.156 256);
  --blue-800: oklch(34% 0.135 256);
  --blue-900: oklch(26% 0.113 256);
}
```

These values were converted and measured in a script; the table above shows their hex and contrast. As a rule of thumb, text on white needs an `OKLCH` lightness of about 55 percent or less, and text on black about 60 percent or more, but always measure, since hue shifts the exact point.

Useful functions, all computed correctly in Chromium 151 in a test here.

- `color-mix(in oklch, var(--brand) 50%, white)` mixes two colors for tints and shades.
- Relative color syntax, `oklch(from var(--brand) calc(l + 0.1) c h)`, derives a lighter or darker variant from one token.
- `@media (color-gamut: p3)` lets you offer more saturated colors on wide gamut screens, with an sRGB fallback outside it.

Check browser support for the products you target before relying on these; older browsers ignore the declaration, so put an sRGB hex fallback on the line before.

### Which steps can carry text

Measure per palette, but for a ramp like the ones above a usable guide is this. Each row holds for both ramps in the table, measured step against step.

| Background step | Text step for 4.5 to 1 | Large text only |
|---|---|---|
| 50 or 100 | 700 and darker | 600 |
| 200 | 800 and darker (700 passed on both ramps here, but only just) | 700 |
| 300 | 800 and darker | 700 |
| 500 fill | none; white measured 3.82 and 4.31 | white |
| 600 fill | white | 50 |
| 700 and darker | white or 50 to 200 | 300 |

A generator that labels white as the text color for its 500 step is wrong for this hue. Text on a mid fill usually needs the 600 or 700 step as the fill.

Semantic colors need the same measuring. A generator that pairs white text with a mid green such as `#10B981` gives 2.54 to 1, which fails even for large text. White passes on `#047857` (5.48 to 1) but not on `#059669` (3.77 to 1, large text only). Pick the semantic fill step that carries white text, or put dark text on the lighter fill.

## Color blindness

- About 8 percent of men (fewer in some populations) and about 0.5 percent of women have a red green color vision deficiency.
- Never let color alone carry meaning. Pair it with a label, an icon, a pattern, a position or a text change. Red and green as the only difference between good and bad is the classic failure.
- Error fields get an icon and a message, not just a red border. Charts get direct labels or patterns, not a legend matched by hue alone.
- Simulate. Chrome DevTools, under Rendering, can emulate protanopia, deuteranopia, tritanopia and achromatopsia, as well as blurred vision and reduced contrast. Look at the page under each.
- A grayscale screenshot is a fast check that hierarchy and status survive without hue.

## Colors for states

| State | Typical treatment |
|---|---|
| Hover | one step darker on light themes (500 to 600), one lighter on dark themes, or an accent soft background |
| Pressed | two steps (700), optionally a slight scale down |
| Focus | a visible ring, at least 3 to 1 against adjacent colors, never removed without a replacement |
| Selected | accent background or a check plus a label, not color alone |
| Disabled | lower emphasis through color, plus the disabled attribute; opacity alone is a weak signal |
| Error, success, warning | the semantic color on the border or icon, a message in text, and a soft background if needed |

Status tags put semantic text on a soft tint, and that pair is where palettes quietly fail. In one house palette, amber text `#B9781F` on its tint `#F6EBDA` measured 3.09 to 1 and green `#2E7D4F` on `#E4F0E8` measured 4.31 to 1, both failing for 12px labels. Walking them to `#946019` and `#2d794d` fixes it. Measure every text on tint pair, in every theme.

## Checklist

- The strategy is written down with a reason.
- Every color in components is a role token; semantic and brand colors are separate.
- Body text, muted text, links and placeholders reach 4.5 to 1; large text and meaningful interface parts reach 3 to 1, measured as composited.
- Links in text are underlined or meet 3 to 1 against surrounding text with a hover and focus cue.
- Each status color has a text color that passes on its soft background.
- Nothing relies on color alone; the page was checked under simulated color blindness.
- At most about 12 non-gray colors, consistent warm or cool neutrals, no pure black or white surfaces.
- Every pair was checked again in the dark theme.

## Related

- [accessibility-wcag-22.md](accessibility-wcag-22.md), contrast ratio, the formula, criteria and measured grays.
- [theming-and-dark-mode.md](theming-and-dark-mode.md), dark mode colors, high contrast and theme presets.
- [design-tokens-and-systems.md](design-tokens-and-systems.md), color tokens, primitive and semantic layers.
- [typography.md](typography.md), text contrast, size and weight that decide large text.
- [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md), generic palettes, gradients and glows to avoid.
- [generic-ui-detectable-tells.md](generic-ui-detectable-tells.md), palette lint, machine checkable color tells such as pure black and accent footprint.
- [data-display-and-tables.md](data-display-and-tables.md), chart colors, color in dashboards and tables.
- [brand-application.md](brand-application.md), brand colors, applying and extracting a brand palette.
- [../marketing-copy/brand-guidelines.md](../marketing-copy/brand-guidelines.md), color system, color inside a brand book.
