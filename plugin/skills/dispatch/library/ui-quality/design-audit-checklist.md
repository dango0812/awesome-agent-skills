# Design audit checklist

The full itemized checklist for judging a rendered page or screen by design quality, in ten categories, with the thresholds, how to check each item, and its impact.

Keywords: design audit checklist, design checklist, visual audit, ui audit, design qa checklist, visual hierarchy, typography check, color contrast check, spacing audit, interaction states, responsive check, motion check, microcopy, ai slop, performance as design, squint test, 디자인 감사, 디자인 체크리스트, 시각 점검, ui 점검, 디자인 검수, 타이포그래피 점검, 간격 점검, 상태 점검

## How to use it

Apply every category to each page in scope during a live audit (see [design-review-live-audit.md](design-review-live-audit.md)). Each finding gets a category and an impact.

- High. Hurts the first impression or trust, or blocks a task.
- Medium. Felt as lost polish.
- Polish. Noted, does not change the grade.

Calibrate against the project's design file first (`DESIGN.md`, a tokens file, `:root` variables, a Tailwind config). A value the design file blesses is never a finding, and a finding that departs from a token names the token. With no design file, use the defaults below and say so in the report.

A source-only version of many items, with grep patterns and an auto-fix list, lives in `code-review` at [../code-review/ui-diff-review.md](../code-review/ui-diff-review.md). Run that on a diff; run this list on the rendered page. When a tool or a linter and your eye both flag the same element, that is one finding. The machine-checkable tells, with thresholds and waiver rules, are in [design-lint-and-build-loop.md](design-lint-and-build-loop.md).

For Persuade pages, redesigns and launch audits, also run the craft audit at the end of this file.

## 1. Visual hierarchy and composition

1. One clear focal point and one primary call to action per view.
2. The eye moves in a natural path, usually top left to bottom right for left to right languages.
3. No visual noise. Elements do not compete for attention.
4. Information density fits the content type. A trading desk can be dense; a sign up page cannot.
5. Nothing overlaps by surprise. Stacking order is clear.
6. Above the fold, the page says what it is for within about 3 seconds.
7. Squint test. Blur the screenshot (or squint) and the hierarchy still reads.
8. White space looks intended, not left over.

## 2. Typography

1. At most 3 font families. More is a finding.
2. The size scale follows a ratio, such as 1.25 (major third) or 1.333 (perfect fourth), not ad hoc sizes.
3. Line height about 1.5 for body text and 1.15 to 1.25 for headings.
4. Measure of 45 to 75 characters per line, about 66 ideal.
5. Heading levels do not skip (no h1 then h3 with no h2).
6. At least two weights carry the hierarchy.
7. No novelty or dated faces in product UI. Papyrus, Comic Sans, Lobster, Impact, Jokerman, Bleeding Cowboys, Permanent Marker, Bradley Hand, Brush Script, Hobo, Trajan, Raleway, Clash Display, Courier New. The design file can override.
8. A heavily used default face as the display voice is a tell (Inter, Roboto, Arial, Helvetica, Open Sans, Lato, Montserrat, Poppins, Space Grotesk, Space Mono, Fraunces, Playfair Display, Cormorant, Lora, Crimson, Newsreader, Syne, IBM Plex Sans, IBM Plex Serif, DM Sans, DM Serif, Outfit, Plus Jakarta Sans, Instrument Sans, Geist). As body or interface text on a tool or reading surface it passes when the design file says so.
9. Headings use `text-wrap: balance`, and paragraphs may use `text-wrap: pretty`. Check with `getComputedStyle(document.querySelector('h1')).textWrap`.
10. Curly quotes, not straight quotes, in display copy.
11. A real ellipsis character, not three dots.
12. Number columns use `font-variant-numeric: tabular-nums`.
13. Body text at least 16px.
14. Captions and labels at least 12px.
15. No letter spacing added to lowercase running text. Tracking is for caps and small labels.

Detail on choosing and pairing type is in [typography.md](typography.md).

## 3. Color and contrast

1. The palette is coherent, at most about 12 distinct non-gray colors.
2. WCAG AA contrast. Body text 4.5 to 1. Large text 3 to 1, where large means at least 24px, or at least 18.66px bold. Interface parts and graphics that carry meaning 3 to 1. (One source says large is 18px and up. That is wrong; WCAG defines large as 18 point, which is 24 CSS pixels.)
3. Semantic colors are consistent. Success green, error red, warning amber or yellow.
4. Color never carries meaning alone. Add a label, an icon or a pattern.
5. Dark mode shows elevation with lighter surfaces, not a plain inversion.
6. Dark mode text is off white (around `#E0E0E0`), not pure white.
7. The primary accent is desaturated about 10 to 20 percent in dark mode.
8. `color-scheme: dark` is set on the root when a dark theme exists, so form controls and scrollbars follow.
9. No red and green only pairs. About 8 percent of men have a red green color vision deficiency.
10. Neutrals are consistently warm or consistently cool, not mixed.

Contrast math, color spaces and dark themes are in [color-and-contrast.md](color-and-contrast.md) and [theming-and-dark-mode.md](theming-and-dark-mode.md).

## 4. Spacing and layout

1. The grid holds at every breakpoint.
2. Spacing comes from a scale with a 4px or 8px base, not arbitrary values.
3. Alignment is consistent. Nothing floats off the grid.
4. Rhythm. Related items sit closer together, separate sections further apart.
5. Corner radius has a hierarchy, not one bubbly radius on everything.
6. Nested corners match. Inner radius equals outer radius minus the gap.
7. Body text has a max width. No full bleed paragraphs.
8. Notched devices are handled with `env(safe-area-inset-*)`.
9. The `URL` reflects state, such as filters, tabs and pagination in query parameters.
10. Layout uses flex and grid, not script measurement.
11. Checked at mobile 375, tablet 768, desktop 1024 and wide 1440, or the project's own breakpoints.

More in [layout-and-spacing.md](layout-and-spacing.md) and [responsive-design.md](responsive-design.md).

## 5. Interaction states

1. Every interactive element has a hover state.
2. A `:focus-visible` ring exists. Never `outline: none` without a replacement.
3. A pressed state, with a depth shift or a color shift.
4. Disabled looks disabled, with lowered emphasis and `cursor: not-allowed`, and does not rely on opacity alone.
5. Loading skeletons match the shape of the real content.
6. Empty states have a warm message, a primary action and a visual, not just "No items."
7. Error messages are specific and say how to fix it.
8. Success is confirmed with motion or color, and the confirmation goes away on its own when it is a toast.
9. Touch targets are at least 44 by 44 pixels on touch surfaces. WCAG 2.5.8 at AA asks for 24 by 24 (with a spacing exception); 44 is the AAA level and Apple's touch minimum. File under 24 as a failure and 24 to 44 on touch as a finding.
10. `cursor: pointer` on everything clickable.
11. Mindless choice audit. Every decision point (button, link, dropdown, modal choice) is an obvious click. A choice that makes the user stop and think about whether it is right is High.
12. Browser surfaces are themed from the palette, `::selection`, `caret-color`, `accent-color`, `scrollbar-color`, the focus ring, `text-underline-offset`, tabular numerals. Left at defaults, the page reads as assembled, not designed.

The full state list per component is in [components-and-states.md](components-and-states.md).

## 6. Responsive design

1. The mobile layout makes design sense. It is not desktop columns stacked.
2. No horizontal scroll at any width.
3. Images adapt with `srcset` and `sizes`, or CSS containment.
4. Navigation collapses to a fitting pattern, such as a menu button or a bottom bar.
5. Forms work on a phone, with the right input types and no autofocus that pops the keyboard.
6. The viewport meta has no `user-scalable=no` and no `maximum-scale=1`.

## 7. Motion and animation

1. `prefers-reduced-motion` is respected. Check with `matchMedia('(prefers-reduced-motion: reduce)').matches` and by emulating it.
2. One authored motion moment per page. Not the same entrance on every section, not a hover effect on everything. Content never hides behind animation timing.
3. Grade the rest against the motion table in [motion-principles.md](motion-principles.md) (purpose, duration, easing, interruptibility, origin, performance, accessibility). A review of motion alone, on a diff or a screen, follows [motion-review.md](motion-review.md).

## 8. Content and microcopy

1. Button labels are specific ("Save API key", not "Continue" or "Submit").
2. No placeholder or lorem ipsum text in production.
3. Truncation is handled with `text-overflow: ellipsis`, `line-clamp` or wrapping.
4. Active voice ("Install the CLI", not "The CLI will be installed").
5. Loading labels end with an ellipsis character ("Saving…").
6. Destructive actions have a confirmation or an undo window.
7. Happy talk. Welcome paragraphs and self praise. Flag them and report "This page has X words. Y (Z percent) are happy talk."
8. Instructions longer than one sentence mean the design failed. Flag the instructions and the interaction they make up for.

Copy rules in depth are in [ux-copy.md](ux-copy.md).

## 9. Generic look and AI slop

The test. Would a designer at a respected studio ship this? The catalog with the replacement for each pattern is in [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md). Check every item.

The eleven classic patterns.

1. Purple, violet or indigo gradient backgrounds, or blue to purple schemes.
2. The three column feature grid. Icon in a colored circle, bold title, two line description, three times. The most recognizable generated layout.
3. Icons in colored circles as section decoration.
4. Everything centered.
5. One large bubbly radius on every element.
6. Decorative blobs, floating circles, wavy dividers. An empty section needs better content.
7. Emoji as design elements, in headings or as bullets.
8. A colored left border on cards.
9. Generic hero copy ("Welcome to", "Unlock the power of", "Your all in one solution").
10. Cookie cutter section rhythm, hero, three features, testimonials, pricing, call to action, all the same height.
11. `system-ui` or `-apple-system` as the primary display or body face.

Patterns a detector can catch. A border accent on a rounded card. A default display face. A flat type hierarchy. Gradient text. The cream default palette. Cards inside cards. An illustration assembled from plain shapes. A glow on dark surfaces. A radial halo or spotlight glow. A logo marquee. An icon tile above every heading. Italic serif display. A hero eyebrow chip. A kicker label above a heading. Marketing buzzwords. Aphoristic cadence in copy. An oversized h1 (over 6rem on a page that is not a poster). Launch theater phrases.

Judgment tells, where you are the detector.

1. A gradient primary button. Use one solid color the palette owns.
2. A stock photo hero, or a gray placeholder box for one. Show the product or nothing.
3. Rounded cards with drop shadows as the container for everything.
4. A testimonial row with avatars, five stars and quotes nobody said.
5. The template hero, headline left, screenshot right, two buttons.
6. "Get Started" and "Learn More" as the only calls to action.
7. Three big numbers with tiny labels under the hero.
8. A grid of identical cards for content of unequal weight.
9. Frosted glass panels as the default surface.
10. Generated doodles and mascots in place of art direction.
11. Every secondary action in a modal.
12. Sparklines, progress rings and fake avatars filling space.
13. Dark because it is a developer tool, light because it is health. Light or dark comes from the use scene.
14. Only the happy path designed.

Polish level tells, note but do not grade. Monotonous spacing, bounce easing, a pulsing dot, a blinking cursor, ease-in on interface motion, entrance from `scale(0)`, a popover scaling from its own center, keyframes on a rapidly fired element, hover motion with no hover media query, motion on a high frequency action, slow control motion, numbered section labels, dash overuse in copy, extreme negative tracking, a thin border with a wide shadow, repeating stripe gradients, a grid paper background, image zoom on hover, monospace as costume, unthemed browser surfaces.

Calibration, the three looks. Generated interfaces land in one of three looks whatever the product. Cream ground, high contrast serif display, terracotta or signal red accent. Near black, one neon accent, glowing edges. Broadsheet hairlines, italic display serif, tiny tracked mono labels. Each is fine when the brief asks for it. If the brief left the look open and the page landed in one anyway, nobody kept looking. Could someone guess the look from the product category alone, or from the category with the obvious choice avoided? Either way it fails, so start over. "It is about books, so cream and a serif" fails this test; book cloth and jackets come in every saturated color there is.

## 10. Performance as design

1. Largest contentful paint fast. Google's "good" line is 2.5 s at the 75th percentile; the design audit uses a stricter house target of under 2.0 s for web apps and 1.5 s for content sites.
2. Cumulative layout shift under 0.1. No visible jumps while loading.
3. Skeletons match the real layout and use a gentle shimmer.
4. Images have `loading="lazy"` below the fold, `width` and `height` set, and modern formats such as WebP or AVIF.
5. Fonts use `font-display: swap` and preconnect to font origins.
6. No visible font swap flash on critical text. Preload critical fonts.

Measuring these is covered in `experiment-loop`, see [../experiment-loop/web-vitals-and-budgets.md](../experiment-loop/web-vitals-and-budgets.md).

## Trunk test, on every page

Dropped on the page with no context, can you answer at once? What site is this? What page am I on? What are the major sections? What are my options here? Where am I (a "you are here" mark, breadcrumbs)? How do I search? Pass means all six, partial means 4 or 5, fail means 3 or fewer. A fail is a High finding however polished the page looks.

## Reflexes no detector catches

Check these by hand every time.

- Depth has an offset. Shadows are an offset plus a soft blur. A zero offset colored halo is decoration.
- Secondary text on a colored surface is tinted from that hue, never neutral gray.
- More space above a heading than below it. Read the computed margins.
- Light or dark comes from the use scene. Who, where, under what light, in one sentence.
- Visited links look different from unvisited links.
- A field never relies on its placeholder as its only label.
- A heading never floats halfway between two sections.

## Universal hard rules

- Colors are defined as CSS variables.
- No default font stack as the display voice.
- One job per section.
- If deleting 30 percent of the copy improves it, keep deleting.
- Cards earn their place. No decorative card grids.
- No small, low contrast body text (under 16px, or under 4.5 to 1).

## Category weights and grades

Each category starts at A. Each High finding drops a full letter, each Medium drops half a letter, Polish changes nothing, and the floor is F. The design score is the weighted average.

| Category | Weight |
| --- | --- |
| Visual hierarchy | 15% |
| Typography | 15% |
| Spacing and layout | 15% |
| Color and contrast | 10% |
| Interaction states | 10% |
| Responsive | 10% |
| Content quality | 10% |
| Generic look | 5% |
| Motion | 5% |
| Performance feel | 5% |

The generic look also gets its own headline grade. Grade meanings. A intentional and polished. B solid with small inconsistencies. C works but generic, no point of view. D noticeable problems, feels careless. F actively hurts the user.

## Craft audit, for Persuade pages and redesigns

Run this on every audited page when the page is Persuade (see the surface modes in [design-review-live-audit.md](design-review-live-audit.md)), or when the owner asked for a redesign or a craft audit.

### Lint first

Save the rendered page's HTML (`document.documentElement.outerHTML`) to a temporary folder and run whatever design or HTML linter the project has on it. With no running app, lint the page's HTML file in the repo. When script renders the page (an empty mount node in the file), lint the saved DOM, not the repo file. A saved page loses its linked CSS, so judge CSS items by eye. A saved page can hold session data, so delete it when done and never copy it into the report folder. A hit that real content explains (a customer actually named Nexus) is noted, not filed. A hit the page waived on the record is listed with its reason and not filed, except placeholder text and proof markers, which a live page can never carry. When no linter exists or it printed no summary, say so for that page and judge the tells below by eye.

### Claims come from the owner, never from you

Testimonials, customer names and logos, results, uptime, prices and guarantees appear only when supplied. When proof is missing, leave the slot out or mark it `[Needs proof: what is missing]` in the warning color so it cannot ship by accident. A believable invented claim is worse than an obvious placeholder. Never cut or rewrite a claim because a rule says so; defer it and ask for the proof.

### Illustrative content looks real

Sample data in product shots and UI (table rows, chart values, people in a demo inbox):

- No placeholder people or brands (John Doe, Jane Doe, Acme, Nexus, SmartFlow). Distinct avatars, varied dates.
- No round sample numbers (99.99%, 50%, 1,000+ customers, 10x). In a claim, a round number signals it was made up. Use the supplied figure or drop it.
- No buzzwords. Elevate, seamless, effortless, supercharge, streamline, revolutionize, unlock, empower, unleash, next-gen, game-changer, delve, tapestry, "in the world of".
- Sentence case headings. Errors say what happened and what to do, never "Oops!". No exclamation marks in success messages.

### Ship floor for a full HTML document

Head tags apply to a full document, not a component.

1. A `<title>`, a meta description, and a favicon (an inline SVG data `URI` from the brand mark when no file is supplied).
2. On a page meant for sharing, `og:title` and `og:description`; `og:image` only from a supplied image. Keep `og:image` and `twitter:image` absolute (`https://`), and match `og:url` to `link[rel="canonical"]`.
3. A skip link as the first focusable element, hidden until focused, pointing at the `id` of `<main>`.
4. Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`). Alt text on meaningful images, `alt=""` on decorative ones.
5. A marketing footer links privacy and terms at supplied addresses.
6. Required fields and email format validate inline, wired with `aria-invalid` and `aria-describedby`. Never block paste in inputs.
7. Every link goes somewhere real. No `href="#"`, no made up path. A control with no target renders disabled.
8. Links to other pages mark the current one `aria-current="page"`; in-page section links do not.
9. Beyond the document. A made up path returns a designed 404 with a way back, every page has a way out, and cookie consent appears where the jurisdiction requires it.

### Motion on Persuade pages

Content shows without script. Reveal with `IntersectionObserver`, not a scroll listener. Bars wipe with `clip-path` over 0.7 to 1.1 s. Stagger 30 to 80 ms inside one section. Loops pause off screen. Use `100dvh`, not `100vh`, for full height sections.

### Five Persuade checks

File each failure as a deferred High, since only the owner can supply the answer.

1. One primary action, named. Nothing competes with it above the fold, and the closing call to action repeats it.
2. Named objections. The visitor's top objections, each answered where it arises (a FAQ of real questions, a comparison, a guarantee).
3. Proof beside each claim. A supplied customer, quote or figure next to the claim it supports, never a detached metric row. An unsupported claim is cut or marked as needing proof.
4. A risk reversal the business really offers (free plan, trial, no card, cancel anytime, refund). Never an invented one.
5. An index decision. An ad only or time bound page is `noindex`; an indexed one has a real title and description, and its FAQ ships as `FAQPage` structured data.

Conversion rules that go with them. A page behind an ad repeats the ad's promise and tone in the hero. Benefits come first and are specific ("Cut weekly reporting from 4 hours to 15 minutes", never "save time"). A high friction offer moves the FAQ up.

### Fix order inside one impact level

Take the biggest visible gain at the least risk first. Type, then color, then hover, active and focus states, then layout and spacing, then motion, then components, then loading, empty and error states, then copy, then type scale polish. Work inside the existing stack. No framework or styling migration, and check the dependency file before importing a library. With Tailwind, write for the installed major version (v3 configures `tailwind.config.*`, v4 configures in CSS with `@import "tailwindcss"` and `@theme`).

## Related

- [design-review-live-audit.md](design-review-live-audit.md), design audit, the phases that apply this checklist and the fix loop.
- [landing-pages.md](landing-pages.md), conversion, building the Persuade pages the craft audit checks.
- [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md), ai slop, each generic pattern and its replacement.
- [design-lint-and-build-loop.md](design-lint-and-build-loop.md), ai slop, the tells a script can catch and their thresholds.
- [plan-design-review.md](plan-design-review.md), design checklist, the same standards applied to a plan before build.
- [../code-review/ui-diff-review.md](../code-review/ui-diff-review.md), design checklist, the source code version with grep patterns.
- [accessibility-wcag-22.md](accessibility-wcag-22.md), color contrast check, the criteria behind the contrast and target items.
- [motion-principles.md](motion-principles.md), motion check, the motion grading table.
