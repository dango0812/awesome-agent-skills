# Brand application

How to apply an existing brand (colors, type, logo, imagery and voice) to a page, an app screen or another artifact so it looks native to the brand and still meets contrast and usability rules, including how to capture a brand from a site and fill the gaps when only one color is known.

Keywords: brand application, apply brand, on-brand, brand colors, brand fonts, brand palette, brand tokens, brand from website, extract brand, logo usage, accent color contrast, derive palette from one color, white label theme, 브랜드 적용, 브랜드 컬러, 브랜드 폰트, 브랜드 가이드 적용, 로고 사용, 브랜드 일관성, 팔레트 생성

## When to open this

- "Make it match our brand", "use our colors", "on-brand", a white label or client theme, or any artifact for a named company.
- The brand exists in some form (a guide, a site, a logo, a hex code or a description) and the job is to use it, not invent a new look.
- Writing or auditing the brand guide itself, including voice, tone and print rules, lives in `marketing-copy`, see [../marketing-copy/brand-guidelines.md](../marketing-copy/brand-guidelines.md). Building a new look from nothing is [design-consultation-and-design-md.md](design-consultation-and-design-md.md).

## 1. Find the source of truth

1. Ask, or work out, whether you are applying existing guidelines or creating new ones, and the output (web page, app, email, slides, document, social image).
2. Collect what exists: a brand guide, design tokens or a theme file, the live site, logo files, font files and their licenses, and any `DESIGN.md`.
3. When sources disagree, rank them. The owner's explicit words first, then the current brand guide, then the live site, then your inference. Say which you followed in one line.
4. When nothing exists and the owner wants output branded, capture it cheaply (step 2) rather than asking for hex codes or uploads.

## 2. Capture a brand cheaply

Take one of two inputs.

- A website address. Read the site and pull the logo, the main colors (from the stylesheets, theme variables or the social preview image) and the tagline. Measure from computed styles rather than eyeballing screenshots. The measuring method is in [design-exploration-and-variants.md](design-exploration-and-variants.md) under extracting taste from a reference.
- A plain description, such as "forest green and cream" or "like a modern law firm". Translate it into real values yourself and show them.

"Skip" is always allowed and means a clean neutral default. Show what you captured on a small sample (step 9) before using it everywhere.

## 3. Map brand colors to interface roles

A brand palette lists colors. An interface needs roles. Map each brand color to the roles it can safely fill.

| Interface role | Usually filled by | Check |
|---|---|---|
| Page background and surfaces | The brand's light neutral, or a near white tinted toward the brand hue | Text on it meets 4.5 to 1 |
| Body text | The brand's dark neutral | 4.5 to 1 on every surface it sits on |
| Muted text | A mid neutral from the brand ramp | 4.5 to 1, since it is still text |
| Primary action | The main brand color, as a fill | Its label meets 4.5 to 1 on it, and the button edge meets 3 to 1 against the page |
| Links and text accents | A darker shade of the brand color | 4.5 to 1 as text |
| Focus ring | The brand color or a darker shade | 3 to 1 against what it sits on |
| Status (success, warning, error, info) | Separate hues, tuned to sit with the brand | Distinct from each other and from the brand color |
| Charts and illustrations | The accent set, in a fixed order | Adjacent fills meet 3 to 1 or carry labels |

Rules that keep this sane.

- Accents are for actions, highlights and data, never large background fills. High saturation on a big surface overwhelms everything else.
- One accent signals "you can act here". If the brand has three accents, pick one for actions and use the others for charts and illustration.
- For non-text shapes (chart series, decorative marks), cycle the accents in one fixed order, so the same thing always gets the same color.
- When unsure, use the dark and light neutrals with one accent.
- Do not let the brand color stand in for a status. A red brand still needs a separate error color, or errors and the logo blur together.

The full contrast rules are in [color-and-contrast.md](color-and-contrast.md).

## 4. Fix brand colors that fail contrast

Many brand colors are too light to be text on white or too dark to carry white text. Keep the brand color for fills and large display, and derive a text shade of the same hue for links and small text.

The thresholds from `WCAG` 2.2 at level AA. Normal text needs 4.5 to 1. Large text, meaning 24 pixels and up, or about 18.7 pixels and up when bold, needs 3 to 1. Non-text parts that people need to see (input edges, focus rings, icons, chart marks) need 3 to 1 against what is next to them. The thresholds are minimums, so a ratio of 4.49 fails 4.5. A newer perceptual method, `APCA`, is proposed for a future `WCAG` 3, but `WCAG` 2.2 is the standard that laws and audits use today, so meet it first.

Worked numbers, computed with the `WCAG` formula.

| Brand color | On | Ratio | Text shade of the same hue | Ratio |
|---|---|---|---|---|
| Terracotta `#d97757` | `#faf9f5` | 2.96 | `#b55738` | 4.55 |
| Soft blue `#6a9bcc` | `#faf9f5` | 2.78 | `#4575a4` | 4.60 |
| Sage `#788c5d` | `#faf9f5` | 3.49 | `#65794a` | 4.54 |
| Teal `#00d4aa` | `#ffffff` | 1.91 | `#008762` | 4.52 |
| Amber `#f5a623` | `#ffffff` | 2.03 | `#ad6300` | 4.60 |

White on the terracotta is 3.12 to 1, enough for large button text only. The brand's dark `#141413` on it is 5.90 to 1. So a terracotta button wants dark text, or a darker terracotta fill for white text.

A small script that finds the text shade. It keeps the hue and chroma in `OKLCH` and walks lightness until the target is met. Verified with Node 24.

```js
// Usage: node shade.mjs <brand hex> <background hex> [target ratio]
const toLin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toSrgb = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
const hexToRgb = (h) => [0, 2, 4].map((i) => parseInt(h.replace('#', '').slice(i, i + 2), 16) / 255);
const rgbToHex = (rgb) => '#' + rgb.map((c) => Math.round(Math.min(1, Math.max(0, c)) * 255).toString(16).padStart(2, '0')).join('');
const lum = (rgb) => { const [r, g, b] = rgb.map(toLin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
function toOklch(rgb) {
  const [r, g, b] = rgb.map(toLin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [L, Math.hypot(A, B), Math.atan2(B, A)];
}
function fromOklch([L, C, H]) {
  const A = C * Math.cos(H), B = C * Math.sin(H);
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s].map(toSrgb);
}
const [brand, bg, target = '4.5'] = process.argv.slice(2);
const bgRgb = hexToRgb(bg);
let [L, C, H] = toOklch(hexToRgb(brand));
const step = lum(bgRgb) > 0.18 ? -0.005 : 0.005;
let out = null;
for (let i = 0; i < 200 && L > 0 && L < 1; i++, L += step) {
  const hex = rgbToHex(fromOklch([L, C, H]));
  if (contrast(hexToRgb(hex), bgRgb) >= Number(target)) { out = hex; break; }
}
console.log(brand, 'on', bg, contrast(hexToRgb(brand), bgRgb).toFixed(2), 'text shade', out, out && contrast(hexToRgb(out), bgRgb).toFixed(2));
```

Very light, highly saturated colors can fall outside the displayable range as lightness changes. The script clamps, so check the result by eye.

## 5. When the brand gives only one color

Owners often give one hex and expect a finished page. Derive the rest, then check every pair.

1. Neutrals. Tint a gray ramp slightly toward the brand hue (a small chroma, around 0.005 to 0.02 in `OKLCH`), so the page feels related without becoming colored. Avoid pure `#000` and `#fff` as working colors.
2. Surfaces. A section surface one small lightness step from the page background (around 3 to 8 percent), lighter on dark pages and darker on light ones.
3. Accent. If the brand color is a dark ground color, the action color must be brighter or a different hue. If it is a mid tone, it can be the action color directly. Rotating the hue around 150 degrees gives a complementary accent, which can look jarring, so judge it on the sample in step 9.
4. Text shades. Derive as in step 4. If the brand color is light enough to be the page ground, the text must be dark, never the light default.
5. Status hues. Pick them separately and check they are distinguishable from the brand and from each other, including for common color vision deficiencies.
6. Hover and active states. A fixed lightness step of the same hue (around 10 percent), the same step everywhere.

When a pair fails, fix it this way.

| Failure | Fix |
|---|---|
| Body or large text under its threshold on the ground | Darken the ground or lighten the text (the reverse on light pages), then recheck |
| The call to action fill under 3 to 1 against the section ground | A brighter or darker accent, or a darker outline on the button |
| Text on a translucent card fill | Measure against the composited color the eye sees, and lower the fill's opacity if it fails |
| The accent fails as text | Keep it as a fill and use its derived text shade |

Sources disagree on the exact derivation (one suggests lightening the primary by 30 percent in `HSL` lightness and adding 10 percent saturation for the accent, another lightening by 15 percent). Neither guarantees contrast. Tested here, the 30 percent rule on dark navy `#0A1628` gave `#1e57ad` at 2.61 to 1 against the navy, under the 3 to 1 a call to action needs, and the 15 percent rule gave 1.55 to 1. So this guide uses derive, then verify and adjust in `OKLCH` until every pair passes, rather than any fixed percentage.

Two smaller points from the same sources. Muted text made by lowering the opacity of the text color (for example 68 percent) works on one background but shifts on every other one, so prefer solid muted tokens. And on dark pages a slightly warm off white for text (such as `#F7F7F2`) reads a little softer than pure white. That last one is a taste call, not a rule.

## 6. Type

- Use the brand's faces in their stated roles, such as a geometric sans for headings of 24 points and up and a serif for body text. Never use the heading face for body copy if the guide says not to.
- Name a fallback for each face, and pick one with similar proportions (a geometric sans falls back to Arial, a serif to Georgia) so layouts do not jump when the brand font is missing. Email clients, office files and shared documents often lack brand fonts.
- Check the license covers web embedding, apps and the output format you are making. A desktop license usually does not cover web use.
- Load web fonts with a sensible `font-display` and preload only the critical face. More in [typography.md](typography.md).

## 7. Components in brand colors

- Every color in code goes through a variable or token (`var(--brand-accent)`), never a raw hex outside the token block and never `color: #FFF` inline. That keeps the brand overridable and the theme swappable.
- Primary button. Brand accent fill, the paired ink for its label (dark or light, whichever passes), and hover and active states made by a fixed lightness step of the same hue.
- Cards and panels. Neutral surfaces with a hairline in a tint of the brand, not accent colored boxes.
- At most one or two accents in use on one screen. Three or more reads as a demo gone wrong.
- Some brand systems specify a glow shadow under the call to action, a lift on card hover and a tracked capitals label above headings. This guide does not adopt them, because they are among the most common generic tells (see [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md)). Use them only when the brand guide explicitly requires them, and note it.

## 8. Logo and imagery on screen

- Use an approved logo variation for the background: full color on light, inverted on dark, single color where color is limited, the mark alone at small sizes. A dark theme needs the inverted variation, not the light one on a dark surface.
- Respect the guide's minimum size and clear space. Never stretch, recolor, rotate, outline or add effects to it.
- The logo's alt text is the company name. If it links home, the link's name says so.
- Make the favicon from the mark, as an SVG where possible.
- Photography and illustration follow the guide's style. Use the owner's images or licensed ones, never hotlinked stock, and no invented people.

## 9. Preview and confirm

Before applying the brand everywhere, show it on one small sample with real components: a title, a stat, a short table, a status label, primary and secondary buttons, an input with an error, and the logo in the header. Ask one question, "Does this match?", and adjust. When storing a brand for later use, save only the brand fields (colors, faces, logo, voice notes), show them, and wait for a yes. Never restyle past deliverables without being asked.

## 10. Voice in the interface

Buttons, errors, empty states and confirmations carry the brand's voice, but clarity comes first. Keep the voice in word choice and warmth, never in vagueness. Error messages stay calm and say what happened and what to do, whatever the brand's personality. The voice attributes and tone by context come from the brand guide, see [../marketing-copy/brand-guidelines.md](../marketing-copy/brand-guidelines.md) and [../marketing-copy/brand-review.md](../marketing-copy/brand-review.md). Interface wording rules are in [ux-copy.md](ux-copy.md).

## 11. Per medium

- Web and apps. Brand values become tokens or `CSS` custom properties at the root, with light and dark values. See [design-tokens-and-systems.md](design-tokens-and-systems.md) and [theming-and-dark-mode.md](theming-and-dark-mode.md).
- Email. Inline styles, fallbacks named for every face, the logo as a linked image with alt text, and colors that still read if a client darkens the message.
- Slides and documents. Apply colors by exact RGB values, embed fonts or set named fallbacks, cover slides in the brand's dark and light neutrals with one accent, and body slides on a light background. See `slides` and `document`.
- Print. CMYK and spot values, bleed and trim rules are in the brand guide topic in `marketing-copy`.

## Check before you finish

1. Every color comes from the brand palette or a documented derivation, through tokens.
2. Every text pair passes 4.5 to 1 (3 to 1 for large text) and every needed non-text part passes 3 to 1, in light and dark.
3. Correct faces and weights, with fallbacks named.
4. The right logo variation, at or above minimum size, with clear space.
5. Status colors are distinct from the brand color.
6. Imagery is supplied or licensed and on style.
7. The owner saw a sample and said it matches, or, headless, the report lists every assumption and derived value.
8. Hairlines and card edges are visible but quiet, and the sample was looked at in bright and in dim surroundings when it will be used in both.

## Headless defaults

Take the most authoritative source available, derive missing values by the method above, put every derived value and its contrast in the report, and do not invent brand assets (logos, photographs, testimonials). If a needed font cannot be verified or licensed, use the named fallback and say so.

## Related

- [../marketing-copy/brand-guidelines.md](../marketing-copy/brand-guidelines.md), brand guidelines, writing the brand guide, voice, logo and print rules.
- [../marketing-copy/brand-review.md](../marketing-copy/brand-review.md), brand audit, checking content against the guide.
- [color-and-contrast.md](color-and-contrast.md), contrast, the math and the palette roles in depth.
- [design-tokens-and-systems.md](design-tokens-and-systems.md), brand tokens, turning brand values into tokens.
- [theming-and-dark-mode.md](theming-and-dark-mode.md), white label theme, brand themes and dark mode.
- [typography.md](typography.md), brand fonts, fallbacks and loading.
- [design-direction.md](design-direction.md), direction, where a brand fixes some dials and leaves others free.
- [design-exploration-and-variants.md](design-exploration-and-variants.md), extract brand, measuring a reference site.
- [design-consultation-and-design-md.md](design-consultation-and-design-md.md), design system, writing the applied brand into `DESIGN.md`.
