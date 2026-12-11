# Theming and dark mode

How to structure themes with tokens, build a dark mode that keeps hierarchy, support high contrast and forced colors, avoid the theme flash, and apply or create a preset theme, with every preset measured.

Keywords: theming, theme, dark mode, light mode, color scheme, prefers-color-scheme, light-dark, data-theme, theme toggle, high contrast, forced colors, prefers-contrast, windows contrast themes, theme presets, color themes, elevation, 다크 모드, 라이트 모드, 테마, 고대비, 강제 색상 모드, 테마 프리셋, 색상 테마

## When to open this

- Adding dark mode, a theme toggle or a second brand to an interface.
- A page must look right in the operating system's dark setting, in high contrast or in Windows contrast themes.
- Styling a deck, document, report or page with a ready made theme, or inventing one.

## Decide light or dark from the use scene

Write one sentence. Who uses it, where, under what light. A trading desk at night, a clinic under bright lights, a phone in the sun. That decides the default. Picking dark because it is a developer tool, or light because it is about health, decides from the category instead and lands on a stereotype. Light or dark is not a style dial to vary between projects; keep it fixed until the scene changes.

If the product supports both, build both from the start. For generated artifacts that people open on their own machines, ship both, because half of them will see the other theme.

## Structure themes with tokens

Components read semantic tokens only (see [design-tokens-and-systems.md](design-tokens-and-systems.md)). A theme is a set of values for those tokens. Adding a theme then means one more block of values, not edits across components.

The three part pattern, which lets the operating system decide by default and lets an explicit choice win in either direction.

```css
:root {                                   /* light, the default */
  color-scheme: light dark;
  --ink: #17211f; --paper: #f4f3ee; --raised: #ffffff; --line: #dedcd1; --accent: #0b6b5c;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {       /* system dark, unless the user forced light */
    --ink: #edeae2; --paper: #14201c; --raised: #1b2a25; --line: #2c3a34; --accent: #4fbfa5;
  }
}
:root[data-theme="dark"] {                /* user forced dark */
  color-scheme: dark;
  --ink: #edeae2; --paper: #14201c; --raised: #1b2a25; --line: #2c3a34; --accent: #4fbfa5;
}
:root[data-theme="light"] { color-scheme: light; }
```

The dark values appear twice. To avoid that, use `light-dark()`, which picks its first or second value from the element's used color scheme. Both patterns were checked in Chromium 151 for all six combinations of system setting (light, dark) and attribute (none, light, dark). Text and form controls followed the attribute when set and the system otherwise.

```css
:root { color-scheme: light dark; --ink: light-dark(#17211f, #edeae2); --paper: light-dark(#f4f3ee, #14201c); }
:root[data-theme="light"] { color-scheme: light; }
:root[data-theme="dark"]  { color-scheme: dark; }
```

Other parts of the plumbing.

- `color-scheme` also themes form controls, scrollbars and the default canvas. Without it, a dark page shows white inputs. Add `<meta name="color-scheme" content="light dark">` so the browser paints the right background before the stylesheet loads.
- `<meta name="theme-color" content="#f4f3ee" media="(prefers-color-scheme: light)">` and a second one for dark tint the mobile browser bar.
- Stop the flash of the wrong theme. Read the saved choice in a tiny inline script in the head, before the body paints.

```html
<script>
  try { const t = localStorage.getItem('theme'); if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t; } catch (e) {}
</script>
```

- Offer three choices where there is a toggle. Light, dark and system. Store only an explicit choice; remove the key for system.
- With server rendering, either read the choice from a cookie on the server or render nothing theme specific until mount, so the first client render matches the server.
- Tailwind v4 bases its `dark:` variant on `prefers-color-scheme`; to drive it from an attribute, declare `@custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));`. Tailwind v3 uses `darkMode: 'media'`, or `'class'` (`'selector'` from 3.4.1) in the config.
- Images and logos. Serve a dark variant with `<picture><source srcset="logo-dark.svg" media="(prefers-color-scheme: dark)"><img src="logo.svg" alt="Company"></picture>`, and check diagrams with transparent backgrounds, which can vanish on dark.
- Theme the browser surfaces too. `::selection`, `caret-color`, `accent-color` for checkboxes, radios and range inputs, `scrollbar-color`, and `text-underline-offset`. Left at defaults they make a designed page look assembled.
- Preview every component in every theme, with a theme switch in the component workshop (for example Storybook backgrounds or a toolbar toggle).

## Dark mode that keeps hierarchy

Inverting lightness is not a dark mode. These rules make one.

1. Use a dark gray base, not pure black. Material's dark baseline is `#121212`; near black values from `#0c0c0c` to `#1e1e1e` are common. Pure black with white text causes glare and smearing on some screens.
2. Show elevation with lighter surfaces, not shadows. Each raised layer is a little lighter (`#0c0c0c` base, `#141414` card, `#262626` border in one product). One scheme overlays white at rising opacity, about 5 percent at the lowest elevation to 16 percent at the highest.
3. Text is off white. White at 87 percent on `#121212` composites to `#e0e0e0` at 14.19 to 1; 60 percent gives 7.16 to 1 for secondary text; 38 percent gives 3.57 to 1, fine only for disabled text. Pure white body text on near black is harsher than it needs to be.
4. Desaturate and lighten the accent, roughly 10 to 20 percent less chroma, and move to the lighter steps of the ramp (about 200 to 400). Saturated colors vibrate on dark backgrounds.
5. Every token gets its own dark value, including semantic colors and their soft tints, and every pair gets measured again. A muted gray that passes on dark often fails on light: zinc-400 `#a1a1aa` is 7.63 to 1 on `#0c0c0c` but 2.45 to 1 on `#fafaf9`, so muted text must be a theme token, not a fixed color.
6. Accent fills and accent text may need different tokens. In one product, amber-500 `#F59E0B` works for fills on dark (9.11 to 1); on light, amber-600 `#D97706` keeps the fill but measures only 3.05 to 1, so text accents use amber-700 `#B45309` (4.81 to 1).
7. Borders and dividers get lighter on dark, and shadows mostly disappear. A zero offset colored glow around cards on dark is decoration, one of the most common generic looks.
8. Write the decision down in the design notes. How dark surfaces keep hierarchy, which tokens change, and why.

A subtle grain can give flat dark surfaces some material. One product used an `SVG` `feTurbulence` noise as a background on `body::after`, fixed, with `pointer-events: none`, at opacity 0.03 on dark and 0.02 on light. Keep it under any text contrast measurement and off for print.

## High contrast and forced colors

Two different things.

- `@media (prefers-contrast: more)` is a request. You may raise contrast, thicken borders and remove translucency. The setting also has `less` and `custom` values.
- `@media (forced-colors: active)` means the system has replaced your colors with a small user palette, as in Windows contrast themes. You cannot keep your colors; you can only make sure nothing breaks.

What happens in forced colors, checked in Chromium with the mode emulated. Text and background colors are replaced (an `oklch()` brand color computed to `rgb(0, 0, 0)`), `box-shadow` becomes `none`, and an outline set to `transparent` becomes visible in the system color. So:

- Build focus rings from `outline`, or keep `outline: 2px solid transparent` beside a box shadow ring. A ring made only of box shadow vanishes.
- Give buttons, inputs and cards a border, even a transparent one, so their edges appear.
- Draw icons with `currentColor`, so they follow the text color.
- Do not show state with a background color alone. A selected item needs a border, a check or a text change.
- Use the system color keywords when you must style for the mode: `Canvas`, `CanvasText`, `LinkText`, `VisitedText`, `ActiveText`, `ButtonFace`, `ButtonText`, `ButtonBorder`, `Field`, `FieldText`, `Highlight`, `HighlightText`, `SelectedItem`, `SelectedItemText`, `Mark`, `MarkText`, `GrayText`, `AccentColor`, `AccentColorText`.
- `forced-color-adjust: none` opts an element out. Use it only where the real colors are the content, such as a color swatch picker or a chart legend sample.

Test with Chrome DevTools (Rendering panel, emulate the `forced-colors` and `prefers-contrast` media features), with a Playwright context option such as `forcedColors: 'active'`, and once on Windows with a real contrast theme if the audience includes it.

## Email

Dark mode in email works through a `prefers-color-scheme` media query in the head, with `!important` on each rule, because email styles are inlined. Several clients ignore it or invert colors on their own, so check the template in the major clients, use logos with a transparent background and a light outline that survives both. The rest of email layout belongs to the email template work, not here.

## Preset themes

A preset is a named palette with font pairing for quick styling of a deck, document, report or page. The procedure.

1. Show the options visually (a showcase page or slide with each preset) and ask which to apply. Wait for an explicit choice. In a headless run, pick the preset whose mood and best use fit the content, and say which and why in the report.
2. Apply the colors and fonts consistently on every page or slide.
3. Check contrast for every text pair you use. The presets below were measured, and several pairs fail.
4. Keep the theme's identity across the whole artifact.
5. If none fits, create a custom theme the same way. Choose colors and fonts from the owner's description, give it a name that says its mood, show it for review, then apply it.

The fonts in these presets are DejaVu Sans, DejaVu Serif, FreeSans and FreeSerif, free families common on Linux and safe for documents and slides rendered without web fonts. On a web page, either load them or substitute a face with similar proportions (FreeSans is close to Helvetica and Arial in shape). Ratios below were computed with the WCAG formula.

| Preset and mood | Palette and roles | Fonts, headers and body | Best for | Text pairs that pass 4.5 to 1 | Watch out |
|---|---|---|---|---|---|
| Ocean depths, calm and professional, maritime | deep navy `#1a2332` background, teal `#2d8b8b` accent, seafoam `#a8dadc` light accent, cream `#f1faee` text and light background | DejaVu Sans Bold, DejaVu Sans | corporate decks, financial reports, consulting decks, trust building content | cream on navy 14.77, seafoam on navy 10.32 | teal on navy 3.89 and teal on cream 3.80 are large text only; walk teal to `#197d7e` for text on cream |
| Sunset boulevard, warm and vibrant, energetic | burnt orange `#e76f51` primary accent, coral `#f4a261` secondary, warm sand `#e9c46a` highlights, dark slate `#264653` text and contrast | DejaVu Serif Bold, DejaVu Sans | creative pitches, marketing, lifestyle brands, event promotions, inspirational content | sand on slate 6.03, coral on slate 4.89 | orange on slate 3.26 is large only; orange, coral and sand never carry text on each other (1.2 to 1.9). The preset names `#264653` deep purple; the hex is a dark blue green |
| Forest canopy, natural and grounded earth tones | forest green `#2d4a2b` primary dark, sage `#7d8471` muted accent, olive `#a4ac86` light accent, ivory `#faf9f6` background and text | FreeSerif Bold, FreeSans | environmental and sustainability reports, outdoor brands, wellness, organic products | ivory on forest 9.38 | sage on ivory 3.69 and olive on forest 4.15 are large only |
| Modern minimalist, clean grayscale, versatile | charcoal `#36454f` primary dark, slate gray `#708090` accents, light gray `#d3d3d3` backgrounds and dividers, white `#ffffff` | DejaVu Sans Bold, DejaVu Sans | tech, architecture portfolios, design showcases, modern business proposals, data visualization | charcoal on white 9.90, charcoal on light gray 6.61 | slate on white 4.05 is large only; walk to `#677787` for small text |
| Golden hour, rich and warm, autumnal | mustard `#f4a900` bold accent, terracotta `#c1666b` warm secondary, warm beige `#d4b896` backgrounds, chocolate `#4a403a` text and anchors | FreeSans Bold, FreeSans | restaurants, hospitality, autumn campaigns, cozy lifestyle content, artisan products | chocolate on beige 5.32, mustard on chocolate 5.04 | terracotta on chocolate 2.58 fails; mustard on beige 1.05 is invisible |
| Arctic frost, cool and crisp, clear and precise | ice blue `#d4e4f7` light backgrounds, steel blue `#4a6fa5` primary accent, silver `#c0c0c0` metallic accents, crisp white `#fafafa` backgrounds | DejaVu Sans Bold, DejaVu Sans | healthcare, clean tech, pharmaceutical, winter sports | steel on crisp white 4.90, crisp white on steel 4.90 (5.11 with pure white) | there is no dark text color; steel on ice is 3.95. Add a dark ink, or walk steel to `#40659a` for text on ice |
| Desert rose, soft and sophisticated, muted | dusty rose `#d4a5a5` soft primary, clay `#b87d6d` earthy accent, sand `#e8d5c4` neutral backgrounds, deep burgundy `#5d2e46` dark contrast | FreeSans Bold, FreeSans | fashion, beauty, weddings, interior design, boutiques | burgundy on sand 7.58, burgundy on rose 5.00 | clay on sand 2.38 and rose on sand 1.52 are decoration only |
| Tech innovation, bold and high contrast | electric blue `#0066ff` primary accent, neon cyan `#00ffff` highlights, dark gray `#1e1e1e` backgrounds, white `#ffffff` text | DejaVu Sans Bold, DejaVu Sans | startups, software launches, innovation showcases, AI and data talks, digital transformation | white on dark 16.67, cyan on dark 13.30, blue on white 4.83 | blue on dark 3.45 is large only (walk to `#2e82ff`); cyan on white 1.25 is invisible. Neon on near black is a generic look, so use it on purpose |
| Botanical garden, fresh and organic | fern green `#4a7c59` natural green, marigold `#f9a620` floral accent, terracotta `#b7472a` warm tone, cream `#f5f3ed` backgrounds | DejaVu Serif Bold, DejaVu Sans | garden centers, food, farm to table, botanical brands, natural products | terracotta on cream 4.79 | fern on cream 4.38 just fails (walk to `#477956`); marigold on cream 1.80; fern and terracotta together 1.09, never pair them |
| Midnight galaxy, dramatic and cosmic | deep purple `#2b1e3e` dark base, cosmic blue `#4a4e8f` mid tone, lavender `#a490c2` soft accent, silver lavender `#e6e6fa` highlights and text | FreeSans Bold, FreeSans | entertainment, gaming, nightlife, luxury, creative agencies | silver on purple 12.57, silver on cosmic 6.14, lavender on purple 5.41 | cosmic on purple 2.05 is decoration only |

### A house style preset with both themes

A back office preset for small business pages (a ledger, not a landing page). Tokens are swapped for the business's own brand colors when known; components never change.

| Token | Light | Dark | Role |
|---|---|---|---|
| `--ink` | `#17211F` | `#EDEAE2` | text |
| `--paper` | `#F4F3EE` | `#14201C` | page |
| `--paper-raised` | `#FFFFFF` | `#1B2A25` | panels |
| `--line` | `#DEDCD1` | `#2C3A34` | hairlines |
| `--accent`, `--accent-soft` | `#0B6B5C`, `#E4EFEC` | `#4FBFA5`, `#1E332C` | primary accent and its tint |
| `--amber`, `--amber-soft` | `#B9781F`, `#F6EBDA` | `#E0A559`, `#362A16` | review this |
| `--good`, `--good-soft` | `#2E7D4F`, `#E4F0E8` | `#6FCB94`, `#1D3226` | on track |
| `--warn`, `--warn-soft` | same as amber | same as amber | caution |
| `--critical`, `--critical-soft` | `#B3392C`, `#FBEAE7` | `#E37B6B`, `#3A211C` | overdue |
| fonts | Zilla Slab display, Public Sans body, IBM Plex Mono for numbers | same | |

Measured. Ink on paper 14.84 light and 13.94 dark; accent on paper 5.78 and 7.44; every dark pair passes. Two light pairs fail for 12px status labels: amber on amber soft 3.09 and good on good soft 4.31. Use `#946019` and `#2d794d` for that text in light mode. The hairline on paper (1.24 light) is decorative, which is fine for dividers but not for input borders.

### A document converter's style settings

A markdown to page converter offers four styles, chosen once per workspace. Technical for specs and reports, editorial for long narratives, minimal for sparse reference, playful for marketing pages. Its code theme is light, dark or auto, and auto follows `prefers-color-scheme`. The lesson that carries over: each style value must visibly change the output, and the layout palette is validated for contrast before it is saved, refusing a pair that fails rather than warning.

## Checklist

- The default theme follows from the use scene, written in one sentence.
- Components read semantic tokens; each theme is one block of values.
- `color-scheme` and the meta tag are set; no flash of the wrong theme on reload.
- Dark mode uses a dark gray base, lighter surfaces for elevation, off-white text and lighter, calmer accents.
- Every text and interface pair passes in every theme, including status tints and muted text.
- Focus rings survive forced colors; controls have borders; icons use `currentColor`.
- Images, logos and diagrams were checked on both backgrounds.
- A chosen preset's failing pairs were walked or avoided.

## Related

- [color-and-contrast.md](color-and-contrast.md), contrast, ramps and the walk procedure for each theme.
- [design-tokens-and-systems.md](design-tokens-and-systems.md), semantic tokens, the layer that themes remap.
- [accessibility-wcag-22.md](accessibility-wcag-22.md), contrast criteria, the requirements every theme must meet.
- [accessibility-keyboard-and-focus.md](accessibility-keyboard-and-focus.md), focus ring, focus styles that survive forced colors.
- [brand-application.md](brand-application.md), brand theme, applying a brand's colors and fonts to a page.
- [design-audit-checklist.md](design-audit-checklist.md), dark mode check, the audit items for color and dark mode.
- [../slides/design.md](../slides/design.md), slide themes, theme colors and fonts in a deck.
- [../marketing-copy/brand-guidelines.md](../marketing-copy/brand-guidelines.md), brand palette, color inside a brand system.
