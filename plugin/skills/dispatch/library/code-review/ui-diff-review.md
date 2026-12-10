# UI diff review

How to review the frontend source in a diff, meaning styles, markup and components, for the generic machine-made look, weak typography and spacing, missing interaction states, design system drift and view code that is slow or unsafe.

Keywords: ui review, frontend review, design review, css review, design checklist, ai generated look, generic ui, typography, font size, spacing scale, focus state, outline none, important, transition, animation easing, hover, touch target, design system, design.md, 프론트엔드 리뷰, 디자인 리뷰, ui 리뷰, 디자인 시스템, 타이포그래피, 포커스, 애니메이션, css 검토

## Scope

This pass reads source code in the diff, not the rendered page. Run it only when the diff touches frontend files, such as CSS, SCSS, styled components, HTML, JSX, TSX, Vue or Svelte templates. When no frontend file changed, skip it and say nothing.

Read each changed frontend file in full, not only the hunks. A rule in one hunk interacts with selectors elsewhere in the file.

What this pass does not cover. Checking the running page in a browser belongs to `verify-work`, see [../verify-work/qa-process.md](../verify-work/qa-process.md). Full accessibility review belongs to `ui-quality`, see [../ui-quality/accessibility-wcag-22.md](../ui-quality/accessibility-wcag-22.md) and its sibling files. This pass catches what source alone shows.

## Procedure

1. Confirm the diff touches frontend files. If not, stop.
2. Look for the project's design rules. A `DESIGN.md` or `design-system.md` at the root, a tokens file, a theme, a Tailwind config. Read it first. Every finding is judged against it, and a pattern the project blesses there is never a finding. With no design file, use the defaults in this card and say so in the report.
3. Run the mechanical pass. If the project has a style or design linter, such as Stylelint or an accessibility lint plugin, run it on the changed files and keep its rule ids. Then grep the added lines for the high-confidence patterns below.
4. Read each changed file for the medium and low-confidence items.
5. Classify each finding as fix now, ask, or possible.
6. Write the report in the format at the end.

A grep of the added lines catches several high-confidence items at once.

```
git diff -U0 <base> -- '*.css' '*.scss' '*.tsx' '*.jsx' '*.vue' '*.html' |
  grep -nE '^\+.*(outline:[[:space:]]*(none|0)|!important|transition:[[:space:]]*all)'
git diff -U0 <base> -- '*.css' '*.scss' '*.tsx' '*.jsx' '*.vue' | grep -nE '^\+.*ease-in([^-]|$)'
```

The patterns were checked with GNU grep in Git Bash on a sample diff.

When a linter hit and a checklist hit land on the same `file:line`, they are one finding. Keep the linter's rule id. If the diff adds ignore rules to the linter config for the very patterns it introduces, that is a finding, not a decision.

## Confidence tiers

- High. A grep or pattern finds it reliably. Report it as a finding.
- Medium. Found by counting or a heuristic. Report it, and expect some noise.
- Low. Needs a judgment about visual intent. Report it as "Possible. Check it in the running page."

## Classification

Fix now, only for mechanical CSS fixes at high confidence with no design judgment.

- `outline: none` or `outline: 0` with no replacement. Use `outline: revert`, or add `:focus-visible { outline: 2px solid currentColor; }`.
- `!important` in new rules. Remove it and fix the specificity.
- `transition: all`, or transitions on width, height, top or left. Animate `transform` and `opacity` instead.
- Justified body text, which leaves uneven gaps. Left-align it.
- Body text under 16px. Raise it to 16px.
- Paragraphs set in uppercase. Caps are for short labels.

Ask, for everything else that needs a design opinion. The generic look, typography structure, spacing choices, missing interaction states, design system violations.

Possible, for low-confidence items. Never fix these without someone looking at the page.

## 1. The generic machine-made look

These patterns mark a UI as produced by default settings rather than designed. They are the highest-priority group. Treat them as taste defaults. The project's design file overrides any of them.

High confidence.

- A colored left border on cards, callouts or list items as decoration, such as `border-left: 3px solid` with an accent color.
- `system-ui` or `-apple-system` as the first face for body or display type, which reads as no typographic choice at all. Pick a real typeface.
- Gradient text, `background-clip: text` over a gradient. Emphasis comes from weight or size.
- Bounce or overshoot easing on UI motion, a `cubic-bezier` with a control point above 1, or "bounce" in an animation name. Use a strong ease-out.
- `ease-in` on a menu, button or dialog. It starts slowly, right when the user is watching. Use ease-out to enter and exit, and ease-in-out to move something on screen.
- An element that grows from nothing, `scale(0)` in a starting keyframe or closed state. Enter from about 95 percent scale with opacity 0. Only lines and bars grow from zero.
- A glow on dark surfaces, a `box-shadow` with zero offset, a large blur and a saturated color. Real depth has an offset.
- Display type above 6rem or 96px on a page that is not a poster. Size is not hierarchy.
- Letter spacing below -0.04em on display type.

Medium confidence.

- Purple, violet or indigo gradient backgrounds, or blue-to-purple schemes, such as `linear-gradient` with values around `#6366f1` to `#8b5cf6`.
- Centered everything. Flag when more than about 60 percent of text containers use `text-align: center`.
- One large radius on everything. Flag when more than about 80 percent of `border-radius` values share one value of 16px or more. Pill shapes on every element are the extreme case.
- Emoji used as icons or bullets in headings, list items or buttons.
- Generic hero copy, such as "Welcome to", "Unlock the power of", "Your all-in-one solution", "Revolutionize your", "Streamline your workflow".
- A font from the common defaults used as the display voice, meaning the first face on h1, h2, hero or display selectors. The list is Inter, Roboto, Arial, Helvetica, Open Sans, Lato, Montserrat, Poppins, Space Grotesk, Space Mono, Fraunces, Playfair Display, Cormorant, Lora, Crimson, Newsreader, Syne, IBM Plex Sans, IBM Plex Serif, DM Sans, DM Serif, Outfit, Plus Jakarta Sans, Instrument Sans and Geist. Several are fine for body or interface text in a tool or reading surface. Say which case applies.
- A small dot pulsing forever next to "Live" or "Online". After the first loop it says nothing new.
- A popover, menu, dropdown or tooltip that scales from its own center instead of from the control that opened it. Set `transform-origin` at the trigger. Modals stay centered.
- Keyframe animations on toasts, toggles, switches, checkboxes or counters, which a user can fire twice in a second. A second trigger restarts from zero. Use transitions so motion picks up from where it is.
- `:hover` rules that move an element, with transform, translate, scale or rotate, outside `@media (hover: hover) and (pointer: fine)`. On a touch screen a tap fires them and they stick.
- A transition longer than 300ms on a button, menu, dropdown, tab or tooltip. Controls should answer in about 150 to 250ms. Dialogs, drawers, sheets and toasts may take longer.
- A small uppercase, letter-spaced label right above a heading. The heading carries itself, so remove the label. If the user wants it anyway, keep it and name the tradeoff once.
- Marketing buzzwords in visible copy. Seamless, effortless, supercharge, streamline, revolutionize, unlock, empower, elevate. Say what the product does.
- Launch-theater phrases. "Built for the way you work", "Designed for teams like yours", "Meet your new", "Ship faster", "The future of".
- Images that scale on hover. Motion with no information in it.
- A gradient on the primary call to action button. Use one solid color from the palette.
- "Get Started" and "Learn More" as the only calls to action. Name what the click gets the user.
- Frosted glass, `backdrop-filter: blur`, on more than one container. Use one translucent layer only where it explains depth.
- Monospace on labels and body copy to look technical. Mono is for code and data columns.
- Selection color, caret, scrollbars, focus rings, underline offset and tabular numbers all left at browser defaults. Look for `::selection`, `caret-color`, `accent-color`, `scrollbar-color`, `text-underline-offset` and `font-variant-numeric`. None present means none themed.

Low confidence.

- The three-column feature grid. An icon in a colored circle, a bold title and a two-line description, repeated three times. The most recognizable generated layout.
- Icons in colored circles as section decoration.
- Decorative blobs, floating circles and wavy dividers. An empty-looking section needs better content, not decoration.
- A cookie-cutter page rhythm. Hero, three features, testimonials, pricing, call to action, every section the same height.
- An open or close animation on something used many times a day or opened from the keyboard, such as a command palette, a shortcut menu or list navigation. Make it instant.

## 2. Typography

- Body text `font-size` under 16px, or under 1rem when the base is 16px. High.
- More than three font families introduced across the changed files. High.
- Heading levels that skip, such as an h1 followed by an h3 with no h2 in the same file or component. High. Skipped levels also confuse screen reader navigation.
- Fonts that read as novelty or dated in product UI. Papyrus, Comic Sans, Lobster, Impact, Jokerman, Bleeding Cowboys, Permanent Marker, Bradley Hand, Brush Script, Hobo, Trajan, Raleway, Clash Display, Courier New. High, overridden by the design file.

## 3. Spacing and layout

- Spacing values off the project's scale, such as a 4px or 8px grid. Medium. Flag only when the design file defines a scale.
- Fixed pixel widths on containers with no `max-width` and no breakpoint. Medium. They cause sideways scrolling on phones.
- Text containers with no `max-width`, so lines run past about 75 characters. Medium.
- `!important` in new rules. High.

## 4. Interaction states

- New buttons, links or inputs with no `:hover` and no `:focus` or `:focus-visible` style. Medium.
- `outline: none` or `outline: 0` with no replacement focus indicator. High. Keyboard users lose their place.
- Touch targets that look smaller than 44 by 44 CSS pixels. Low, since the effective size comes from several properties. For reference, WCAG 2.2 asks for at least 24 by 24 at level AA (2.5.8) and 44 by 44 at level AAA (2.5.5).

For focus order, focus traps and keyboard access in depth, see [../ui-quality/accessibility-keyboard-and-focus.md](../ui-quality/accessibility-keyboard-and-focus.md).

## 5. Design system violations

Only when a design file exists. If it holds tokens, such as YAML front matter or a tokens JSON, read them into a flat list. A value in the tokens is never a finding.

- Colors outside the stated palette. Medium.
- Fonts outside the stated typography. Medium.
- Spacing outside the stated scale. Medium.

## View code items found on the way

These belong to other passes. Note them and hand them over.

- An inline `<style>` block inside a partial or component that renders often. It is parsed again on every render. See [performance-review.md](performance-review.md).
- Lookups inside a loop in a view, such as `Array.find` per row, which makes the render quadratic. Build a map by id once. See [performance-review.md](performance-review.md).
- Filtering database rows in view or controller code where a `WHERE` clause could do it. See [data-and-migrations.md](data-and-migrations.md).
- Raw HTML from user data, such as React `dangerouslySetInnerHTML`, Vue `v-html`, Django `|safe` or Rails `html_safe`. That is an XSS finding for [security-review.md](security-review.md).

## Report format

```
Design review. N issues (X fixed, Y need input, Z possible)

Fixed
- src/button.css:14 outline removed with no focus style. Added :focus-visible outline.

Needs input
- src/hero.tsx:8 [rule-id] Purple to violet gradient hero background.
  Recommended fix. One solid surface from the palette.

Possible, check in the running page
- src/features.tsx:20 Three-column icon grid. Check whether it reads as a template.
```

Write the linter's rule id in brackets when there is one. Add a test sketch when a finding can be tested, such as a visual or accessibility check. With no issues, write "Design review. No issues found." With no frontend files, write nothing.

## Do not flag

- Patterns the design file documents as deliberate.
- Vendor and third-party CSS, such as anything under node_modules or a vendor folder.
- CSS resets and normalize sheets.
- Test fixtures.
- Generated or minified CSS.

## Related

- [../ui-quality/accessibility-keyboard-and-focus.md](../ui-quality/accessibility-keyboard-and-focus.md) shares "focus state". Keyboard access and visible focus in depth.
- [../ui-quality/accessibility-wcag-22.md](../ui-quality/accessibility-wcag-22.md) shares "touch target". The WCAG criteria behind several checks here.
- [../ui-quality/accessibility-testing-and-audit.md](../ui-quality/accessibility-testing-and-audit.md) shares "audit". Running automated and manual accessibility checks.
- [../verify-work/qa-process.md](../verify-work/qa-process.md) shares "ui review". Checking the running page instead of the source.
- [security-review.md](security-review.md) shares "xss". Raw HTML rendered from user data.
- [performance-review.md](performance-review.md) shares "render". Slow view code and bundle size.
- [maintainability-and-simplification.md](maintainability-and-simplification.md) shares "native". CSS or platform features instead of a library.
