# Building the landing page from the copy

How finished landing copy becomes a page. Section variants, visual styles, the single-file showcase page, brand palette and contrast, motion, sharing tags, performance and the checks before delivery. Deep front-end work belongs to `ui-quality`.

Keywords: landing page build, landing page generator, section variants, hero variant, pricing table, faq accordion, single file html, one-pager html, brand palette, color contrast, scroll animation, parallax, reduced motion, open graph, core web vitals, 랜딩페이지 제작, 랜딩 페이지 만들기, 원페이지, 섹션 변형, 색 대비, 스크롤 애니메이션, 페이지 속도

## Order of work

1. Finish the copy first, using [copy-landing-pages.md](copy-landing-pages.md). Layout follows the argument, not the other way round.
2. Pick the page kind. A conversion page (built in the project's own stack, often components) or a showcase one-pager (often one self-contained HTML file). If the project already has a design system and a framework, use them. `ui-quality` decides the build approach.
3. Pick a visual style or apply the brand's.
4. Build the sections in order. Hero, features or benefits, pricing, FAQ, testimonials, final call to action, footer. Skip any section the product does not need.
5. Add sharing tags and page meta.
6. Run the checks at the end of this file, open the page in a browser at phone and desktop widths, and look at it before you report.

## Section variants

| Section | Variants | Notes |
|---|---|---|
| Hero | Centered, split (copy beside product image), gradient background, video background, minimal | Use one structure and swap layout, background and image position for the others |
| Features | Grid, alternating rows (image and text swap sides on every other row), cards with icons | Images get explicit width and height so the layout does not jump |
| Pricing | Two to four tiers, monthly and annual toggle | Each plan has a name, price, one-line description, feature list, button and a highlighted flag. A plan with no price shows "Custom". The highlighted plan gets a stronger border and background |
| FAQ | Accordion, one item open at a time | Questions and answers come from the copy. FAQ structured data is `seo` work |
| Testimonials | Grid of three, carousel, single large quote | Avatar, name, role, company, quote |
| Final call to action | Banner, full section, inline | Headline, subhead, a primary and a quieter secondary button, trust signals right below (guarantee, logo strip) |
| Footer | Simple, mega, minimal | Logo, navigation columns, social links, legal links |

Anatomy of a strong hero:

1. An optional small badge above the headline for real news ("Now in public beta").
2. The headline. One heading per page.
3. The subhead, one or two sentences.
4. A primary button and a quieter secondary one ("See how it works").
5. Microcopy under the buttons with the risk reducers that are true ("No card required. 14-day trial.").

Watch the sample copy that build templates ship with. Lines such as "Ship faster. Break less." or "Zero config. Instant rollbacks. Real-time monitoring." are fragment rows, a tell listed in [copy-ai-tells.md](copy-ai-tells.md#structural-patterns). Replace template copy with the real copy.

## Visual styles

Four starting styles when the brand has none. Each is a set of choices for background, accent, cards and the primary button.

| Style | Background and text | Accent | Cards | Primary button |
|---|---|---|---|---|
| Dark SaaS | Near-black background, white text | Violet | Dark grey card with a thin darker border | Violet, lighter on hover |
| Clean minimal | White background, near-black text | Blue | Very light grey card, light border, large rounded corners | Blue, darker on hover |
| Bold startup | White background, near-black text, extra heavy tight headings | Orange | Large shadow, very rounded corners | Orange with white text |
| Enterprise | Very light slate background, dark slate text | Dark slate | White card, light border, small shadow | Near-black slate with white text |

A starting pairing between voice and style. Formal and professional voices suit Enterprise. Casual and friendly voices suit Bold startup. Professional and authoritative voices suit Dark SaaS. Casual and conversational voices suit Clean minimal. The brand's own guide always wins. A Tailwind-style utility set or design tokens can encode each style. Implementation is `ui-quality`.

## The showcase one-pager

Use this when the brief asks for a single polished page where the page is the experience.

### Single-file discipline

- One HTML file. All CSS in a `<style>` block in the head, all scripts in `<script>` blocks at the end of the body.
- At most two outside requests. A web font and one animation library from a CDN. No CSS frameworks, no icon libraries (use inline SVG), no tracking scripts unless the owner asks for them.
- Hero shapes from CSS gradients, icons as inline SVG, no base64 images. Photos, if any, from a CDN.
- The page still shows all its content with scripts turned off. Animation is extra.
- Readable, unminified code so the owner can edit it.
- Size targets. About 30 to 80 KB for the HTML file uncompressed (keep it under about 100 KB), under about 200 KB total on the first visit.
- Name the file in lowercase kebab case from the product name, such as `quill-notes.html`. If a file with that name exists, add a date suffix rather than overwrite it.

The trade. One file is easy to ship, inspect and fork, and has almost no supply-chain risk. It caches worse across pages and gets unwieldy when large. Choose something else for a multi-page site, heavy interactivity (forms with state, sign-in), a lead-gen page that must rank and use the project's components, several languages, or server rendering.

### Structure

- **Hero.** Full viewport height, content centered. Optional small uppercase label above the headline. Headline around 68 to 82 px on desktop, weight 800. Subtitle 17 to 19 px, one or two sentences. One button. A small bouncing chevron hinting at the scroll. Optional depth layers of soft blurred shapes behind the text.
- **Features.** Three columns by default, two below about 900 px, one below about 580 px. Each card has a 28 px line icon, a 22 px title and a 15 to 16 px muted description. Four cards by default, six at most.
- **Closing section.** Full width, a slightly lighter section background, generous padding (about 120 px top and bottom), a large closing headline (52 to 62 px), one or two sentences of muted text, and the button with a soft glow behind it.
- **Layout.** Content max width about 1200 px, centered. Section padding about 120 px vertical and 24 px horizontal, less on mobile. Headline scales down to about 52 px on phones. Viewport meta tag present.
- **Type.** One family is enough (a clean sans such as Inter). Weights 400 body, 500 labels, 600 links, 700 subtitles, 800 headings.

### Brand palette

The default when the owner says "default" is dark navy with a teal accent:

```css
:root {
  --bg:          #0A1628;   /* page background */
  --bg-raised:   #0D1F38;   /* section background, slightly lighter */
  --accent:      #00D4AA;   /* buttons, highlights */
  --accent-glow: rgba(0, 212, 170, 0.12);
  --accent-2:    #F5A623;   /* occasional second accent */
  --text:        #F7F7F2;   /* warm off-white */
  --text-muted:  rgba(247, 247, 242, 0.68);
  --card-bg:     rgba(0, 212, 170, 0.06);
  --card-border: rgba(0, 212, 170, 0.15);
}
```

Mapping an override. The owner's primary color becomes the page background, the accent becomes the button and highlight color, an optional background color becomes the raised section color, and an optional text color replaces the off-white. If the primary is light, the text must turn dark.

When only one color is given, derive the rest and then check contrast:

- Raised section background. The primary lightened by about 8 points of HSL lightness.
- Accent. For a dark primary, raise lightness by about 15 to 30 points and saturation by about 10, keeping the hue. A complementary hue (rotate about 150 degrees) is the other option but often clashes. Start with the lighter version.
- Glow. The accent at 12% opacity. Lower disappears on dark backgrounds, higher dominates.
- Muted text. The text color at about 68% opacity.
- Button hover. Accent lightness up about 12 points.

Rules. Every color lives in a CSS custom property, never as a raw hex value in a component. No more than two accents on a page. Avoid pure black backgrounds and pure white text on dark (near-black and off-white read better). Saturated accents go on buttons and highlights, not big surfaces.

### Contrast

WCAG 2.2 level AA needs 4.5 to 1 for body text and 3 to 1 for large text (about 24 px regular or about 18.7 px bold and up) and for the parts of controls people need to see. Compute it, do not eyeball it.

```js
// WCAG contrast ratio between two hex colors
const lin = c => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = hex => { const n = parseInt(hex.slice(1), 16);
  return 0.2126 * lin(n >> 16) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255); };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
console.log(ratio('#F7F7F2', '#0A1628').toFixed(2)); // 16.87, passes AAA
console.log(ratio('#0A1628', '#00D4AA').toFixed(2)); // 9.49, dark text on the teal button
```

Tested in Node. White on black gives 21.00 and #777777 on white gives 4.48, which match the published reference values.

When a check fails:

| Failure | Fix |
|---|---|
| Body text under 4.5 to 1 | Darken the background or lighten the text, then recheck |
| Large text under 3 to 1 | Same |
| Text on a card under the threshold | Lower the card background opacity so more of the dark page shows through |
| Button color under 3 to 1 against its section | Brighten the accent or add a darker outline |

### Motion

Motion should explain and delight, not turn the page into a demo reel. Up to five patterns on a page.

| Pattern | How | Numbers that work |
|---|---|---|
| Hero entrance | A timeline that fades and lifts the label, headline, subtitle, button and chevron in sequence, each overlapping the one before | About 1.5 s in total, a strong ease-out curve. Set every element's starting state in script before the timeline runs, or the final state flashes for a frame |
| Mouse parallax in the hero | Background shapes, middle shapes and the text block follow the pointer at different strengths | Roughly 45, 22 and 8 px of travel for the three layers, about 0.8 s of lag. Turn it off on touch devices (media query `(hover: none)`) |
| Feature cards on scroll | Each card fades up with a small 3D tilt when its top passes about 80% of the viewport height | Start about 55 px lower and tilted about 18 degrees, about 0.8 s, 0.11 s between cards |
| Floating shapes | CSS keyframes, not script, since continuous motion is cheaper in CSS | Different durations (about 10, 12 and 16 s) and small rotations so the shapes never move in step |
| Scroll hint | CSS bounce on the chevron | About 8 px every 2 s |

Limits. Stagger over about 0.2 s feels slow. Tilt over about 30 degrees looks gimmicky. A bounce over about 16 px looks anxious. Linear easing on entrances looks mechanical. Script libraries for triggered and interactive motion, CSS for ambient motion and simple hover transitions. If you use the `GSAP` library, pin a version from the CDN and check its current license and version before shipping.

Reduced motion is required, not optional. Wrap entrance, parallax and scroll animations so they run only when the visitor has not asked for less motion, and show the final state otherwise.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
```

In script, check `window.matchMedia('(prefers-reduced-motion: reduce)').matches` before starting timelines and parallax.

### Accessibility minimums

- `lang` on the html element and the viewport meta tag.
- Semantic regions (header, main, section, footer). One h1, sections start with h2.
- Buttons and links for actions, never a clickable div. Keyboard reachable with a visible focus style.
- `aria-label` on icon-only controls, alt text on images that carry meaning.
- Contrast as above, and reduced motion as above.

## Page meta and sharing

- A title tag and a meta description written as copy (benefit plus a reason to click). Common length guidance is about 50 to 60 characters for the title and 150 to 160 for the description, but search engines cut by pixel width. Keyword placement, canonical URLs, robots rules, sitemaps and structured data (FAQ, product, organization, review) are `seo` work.
- Open Graph tags (title, description, image, URL) and the matching card tags for X so shared links look right. A 1200 by 630 px image with the product name and tagline is the common size. Check each platform's current spec.
- Descriptive image file names and alt text, under about 125 characters.
- Internal links from the landing page to pricing and docs where the page is part of the site, with descriptive anchor text.

## Performance

Google's current "good" thresholds for Core Web Vitals, measured at the 75th percentile of real visits, are LCP within 2.5 s, INP within 200 ms (INP replaced FID in March 2024) and CLS of 0.1 or less. A fast static landing page can aim tighter, such as LCP near 1 s and under about 100 KB of script.

- Preload the hero image and mark it high priority. Serve modern formats (WebP or AVIF) at the displayed size with `srcset`.
- Give every image and video explicit width and height. Reserve space for embeds. Never insert content above what is already shown.
- Use `font-display: swap` for web fonts.
- Defer non-critical scripts, lazy-load images below the first screen, keep third-party scripts to a minimum, break up long tasks.
- Serve static or pre-rendered pages where the stack allows.
- Mobile. Base font at least 16 px, no sideways scroll at any width, correct input types and autocomplete on forms, tap targets as in [copy-headlines-and-ctas.md](copy-headlines-and-ctas.md#design-notes-for-whoever-builds-it).

Measuring and fixing performance in depth is `ui-quality`.

## Checks before delivery

- [ ] Every section in the plan is present, in order, with the real copy (no template text, no lorem ipsum).
- [ ] The first screen shows the headline, the button and one trust element at 375 px wide.
- [ ] Inferred content is marked in the source or the notes.
- [ ] Colors come from custom properties and pass contrast.
- [ ] Animated elements have starting states set before motion runs, and reduced motion is respected.
- [ ] Breakpoints work at phone, tablet and desktop widths with no sideways scroll.
- [ ] Only the allowed outside requests are present (single-file page).
- [ ] Viewport meta, `lang`, one h1, alt text, keyboard focus all present.
- [ ] Title, description and sharing tags are written.
- [ ] Prices, plan names, guarantees and dates match the source exactly.
- [ ] The page was opened in a browser and looked at, at more than one width.

When a check fails, fix only the failing section. Do not throw away the file and start over.

## Related

- [copy-landing-pages.md](copy-landing-pages.md), landing page, the copy and conversion method this build follows
- [copy-page-types.md](copy-page-types.md), page template, section orders to build from
- [copy-headlines-and-ctas.md](copy-headlines-and-ctas.md), button, tap target and button wording rules
- [launch-site-qa.md](launch-site-qa.md), page qa, checking a page before launch
- [../ui-quality.md](../ui-quality.md), front-end build, design systems, accessibility and performance in depth
- [../seo.md](../seo.md), meta tags, titles, structured data and indexing
