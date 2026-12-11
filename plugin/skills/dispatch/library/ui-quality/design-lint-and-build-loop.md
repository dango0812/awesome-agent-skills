# Design lint rules and the build loop

The design tells a script can catch on a page, a stylesheet or a rendered section, with their thresholds, how severe each is and how a waiver works, plus the short lint and screenshot loop to run while a screen is still being built.

Keywords: design lint, design linter, machine checkable design rules, deterministic design check, lint waiver, house style, blocking rule, render check, section spacing, row crowding, hit area, text clipped, text overlap, full house fixture, build loop, state inventory, ui lint, 디자인 린트, 디자인 규칙 검사, 자동 디자인 점검, 빌드 중 점검, 상태 목록, 간격 검사, 예외 처리

## What a design lint is for

A design lint reads markup, styles and component class strings, and optionally measures the page in a real browser, then prints every machine-checkable design tell with a file, a line, the evidence and a fix. It is fast and repeatable, so it runs on every page of an audit ([design-review-live-audit.md](design-review-live-audit.md)), on every saved state in the build loop below, and on a diff in review (`code-review`, [../code-review/ui-diff-review.md](../code-review/ui-diff-review.md)).

Use whatever lint the project already has. When it has none, the rule catalog below doubles as a checklist you can run by eye or turn into page scripts, such as the collector in [browser-qa-of-ui.md](browser-qa-of-ui.md). The thresholds here are house conventions for a polished page, not standards. Where a rule is also a `WCAG` criterion, the criterion is named and its own threshold wins.

Rules for reading any lint result.

1. A hit is evidence, not a verdict. Confirm it in the rendered page before it counts as a finding.
2. One rule hitting many elements is one finding with a location list, not twenty findings.
3. A value the project's design file blesses is never a finding. Drop it and say why.
4. Read the result file or the printed summary, not only the exit status.
5. A page nobody rendered is never a pass. When the browser, the preview or a stylesheet could not be read, the result is incomplete, and the report says so.
6. A clean lint is not a clean design. The judgment items in [design-audit-checklist.md](design-audit-checklist.md) still need a person.

## Three levels

| Level | Meaning | Waivable |
| --- | --- | --- |
| Blocks | Correctness, access, honesty and the hard bans. A card inside a card, a missing focus ring, contrast under threshold, content hidden until script runs, an invented metric | Never |
| Ask | A default a generator falls into. Fix it, or waive it on the record with a reason about this page | Yes, with a reason |
| Polish | Craft detail you cannot see at arm's length. Printed, never blocks | Yes |

Never add blocking and waived counts together. A summary that says zero blocking findings must be literally true. When a rule can only suspect a blocking problem, such as a number it cannot prove was invented, report it at ask so a person confirms it. Three house rules stay at ask on purpose even where a stricter house would block them. They are the eyebrow label (a figure caption or a plan name above a heading is often right), the 80 word screen (a Read page rightly runs longer) and the dash (the rule is overuse, not a ban).

## Waivers

A waiver is a comment next to the finding that names the rule and gives a reason about this page, for example `<!-- lint-disable section-gap: the ledger separates rows with rules, not air -->`. For a running `URL` with no source comment to carry it, keep a small waiver file listing the rule, a locator and the reason.

Refuse a waiver when any of these is true.

- It names a blocking rule, or a rule nobody knows.
- The reason is short (under about 24 characters) or boilerplate, such as "by design", "intentional" or "looks better".
- The reason is copied word for word from another waiver, or shares no real word with the page it waives.
- It is the second waiver of the same rule on one page.

More than three waivers on one page is a house style. Write it into the design file once instead. A waiver in a shared stylesheet covers only findings located in that stylesheet; a waiver in a page covers that page. Waived placeholder content and proof markers never ship on a live page.

## The rule catalog

### Color

| Tell | Level | Fix |
| --- | --- | --- |
| Purple to blue, purple to pink, or cyan on dark gradient | Blocks | One anchor hue and solid ink |
| Gradient text | Ask | Solid ink; carry emphasis with weight or a display face |
| Pure `#000` or `#fff` used as a color outside the token block | Blocks | Tint toward the anchor hue, a chroma of 0.005 or more in `OKLCH` |
| A surface token that resolves to pure black or white, or zero chroma `oklch()` neutrals | Ask | Tint the paper and the neutrals |
| The accent covering more than about 5 percent of a viewport | Ask | Keep the accent for actions and one signal |
| Glow and wash: blurred orbs, a radial halo, a zero offset colored glow | Ask | A solid or grained surface; elevation by lightness; shadows with offset and blur |
| The cream paper, serif display and terracotta accent look | Ask | Move one axis, the accent first, then the paper, then the display |
| A framework's default palette used as is (an indigo 500, a slate 900) | Ask | A palette mixed for this page |
| A color or font literal outside the token block, or an arbitrary Tailwind value such as `bg-[#0b0b12]` | Blocks | Lift it into the tokens |
| Text, an icon, a focus ring or a field edge under its contrast threshold | Blocks | Body 4.5 to 1, large text and edges 3 to 1 (`WCAG` 1.4.3 and 1.4.11) |
| Button text within a step of its fill, or gray text on a colored surface | Blocks | The paired ink token |

### Type

| Tell | Level | Fix |
| --- | --- | --- |
| A heavily used display face, or a system stack as the display | Ask | A display face chosen for this page |
| A face banned in any role (Papyrus, Comic Sans, Impact, Lobster and the like) | Ask | A chosen face; the body face for body and labels |
| Running prose outside 45 to 75 characters a line | Ask | `max-width: 65ch` |
| More than three families, or more than three weights in running use | Ask, polish | Display, body and one outlier; three weights |
| One italic word in an otherwise roman heading | Blocks | A line break, or the whole heading set one way |
| An italic display system, or one word set apart by color, weight or highlight | Ask | The whole heading one way; a second line at a second size |
| An uppercase display heading that can wrap with `line-height` under 1.0 | Blocks | 1.0 at least, 1.02 to 1.08 reads best |
| A single line caps lockup set under 1.02 | Ask | 1.02, or make sure it cannot wrap at 320px |
| The eyebrow, short inert type above a heading that only announces it | Ask | Open the section another way; when the heading is figurative, the label becomes the heading |
| Small text set uppercase or tracked past 0.03em (the tracked caps label) | Blocks | The body face, a step smaller, sentence case, no tracking |
| Monospace on labels and captions when the content is not code | Ask | Labels in the body face |
| Running text under 12px, functional text under 11px, or prose leaded under 1.3 | Ask | Body 16px at 1.5 to 1.65 |
| Straight quotes, three dots, a display heading without `text-wrap: balance`, display figures without `tabular-nums`, justified text without `hyphens: auto` | Polish | Curly quotes, the ellipsis character, balance, tabular numerals, hyphens or left aligned |

### Layout and spacing

| Tell | Level | Fix |
| --- | --- | --- |
| A hero sized in `vh` | Blocks | `svh` or `dvh`, which allow for the mobile browser's own bars, unlike `vh` |
| A raw padding, margin or gap where a spacing token exists | Blocks | The token |
| Spacing off the page's scale (a 4px scale by default) | Ask | The scale; three optical nudges at most |
| `overflow-x` not clipped on `html` and `body`, or a `100vw` width | Ask | `overflow-x: clip` on both, `width: 100%` |
| Horizontal scroll at any width from 320 to 1920 | Blocks | Find the element wider than the viewport and cap it |
| An image grid track on a bare `1fr` | Blocks | `minmax(0, 1fr)`, since a bare `1fr` will not shrink below its content |
| A display heading without `overflow-wrap: break-word` and `min-width: 0` | Blocks | Add both |
| At 1920 by 1080, a container with no max width, gutters under 120px, or a grid that gains columns | Blocks | Cap at 1360 to 1520px, centered; hold the column count |
| Two `position: sticky; top: 0` elements | Blocks | Offset the second by the first one's height |
| `CSS` only radio tabs positioned absolutely at the top, which make the page jump | Blocks | Radios in flow at zero size, or a script with `preventScroll` |
| Gaps under 120px between sections at 1440, every gap equal, or more than nine sections | Ask | Vary the gaps; six to nine sections a page |
| A heading nearer to what comes before it than to what it heads | Ask | At least twice the space above as below |
| Text closer than 8px, or half an em, to the edge of its filled box | Ask | Pad the box |
| A thin section, a narrow body on a wide canvas | Ask | Widen it, add a visual, or merge it |
| Median section heading under 40px at 1440 | Ask | Size section heads as section heads |
| A grid row leaving one item alone, or a text block squeezed into a sliver | Polish | Change the count or the columns |

### Hero, page and copy

| Tell | Level | Fix |
| --- | --- | --- |
| The headline bottom or the first action below an 800px fold at 1280 wide | Blocks | Smaller display clamp, tighter leading, two line lede, less padding |
| Hero content off center for its screen, or its visual far from the text | Ask | Center it; put the visual beside the text |
| More than 160px of nothing between the hero content and the fold | Ask | Grow the visual or the heading, never add copy |
| More than about 80 words in one 900px window, or more than two text blocks before the hero actions | Ask | Headline, one sentence, actions |
| The same fact (a price, a time, a count) printed in four or more sections | Ask | Say each fact once |
| A filler opener ("Built for the modern team", "Welcome to", "all in one solution") in the hero | Blocks | Say what the product does in its own nouns |
| The rebuttal cadence three or more times ("Not a feature. A platform.") | Blocks | Plain statements |
| A stock second action beside the primary (Learn more, Get started) | Ask | One action, or a second that names where it goes |
| Dashes carrying the prose; a stock footer line | Ask | Commas, full stops, line breaks; the page's own line |
| Placeholder people or brands, lorem ipsum, round invented numbers, a leftover proof marker, "Oops", buzzwords | Ask | Supplied content, or drop the claim |
| An invented metric, testimonial, logo wall or case study count | Blocks | The owner's number, a marked slot, or nothing |
| A page that ends on an email sign up when the visitor came to buy, book or try | Ask | End on what the visitor came to do |
| The reflex nav (wordmark left, links, button right) or the reflex four column footer | Ask | Decide its shape, or keep it on the record |

### Components and imagery

| Tell | Level | Fix |
| --- | --- | --- |
| A card inside a card | Blocks | One containment layer |
| Three equal icon over heading tiles, an icon in a rounded tile, a thick colored side stripe | Ask | Varied sizes, inline icons, hairline or no border |
| One container recipe stamped on six or more selectors, or the pill radius on five or more non-controls | Polish | Vary it; pills on controls, tags and badges only |
| Drawn browser chrome (traffic lights, a fake address bar) | Blocks | A real screenshot in a `figure`, or no chrome |
| A device frame, or styled boxes imitating a product or a photo | Ask | Real content in one frame, a real asset, or nothing |
| A large inline drawing of curves with no text, an empty gradient image slot, more than five empty slots on a page or four in one row | Ask | A photograph, the product built, or type at scale |
| A slot rendering under 40px either way | Polish | Size the slot for what it will hold |
| 24 or more identical marks standing for a quantity | Ask | Set the number in type |
| Photographs covering more than a third of the page below the hero | Ask | Keep the strongest, set big |
| Middle dot meta strings, an arrow glued to link text, decorative status dots | Blocks | Line breaks, columns, a verb as the label |
| An emoji standing in for an icon; two icon libraries on one page | Blocks, ask | One icon library or type |
| A broken image, a hotlinked stock photo, a fake avatar | Blocks | The real file, or no portrait |
| A stock photo of a person picked by keyword | Polish | The owner's photograph |
| Two filled primary buttons on one page; an icon in a colored coin | Polish | One filled primary |
| A form that shows success with no request behind it | Blocks | Validate, and say plainly that nothing was sent until the endpoint exists |
| Button labels or primary nav links that wrap | Blocks | Shorter label, `white-space: nowrap` |
| A footer link, tab or breadcrumb that wraps | Ask | Shorten it |
| Page invariants drifting, such as the primary button style, container width, column gap or radius changing from section to section | Polish | One recipe for each |
| Control height outside 44 to 52px on a marketing page | Ask | Pick the number |

### Motion

| Tell | Level | Fix |
| --- | --- | --- |
| `transition: all`, or animating width, height, top or left | Blocks | List the properties; animate transform and opacity |
| Transitioning margin or padding | Ask | Transform |
| The same lift on every card, two hover effects on one element, an image scaling on hover, hover on something inert | Ask | One signal per element |
| Bounce or overshoot easing on interface state; ease-in on interface motion; entrance from `scale(0)` | Ask | Exponential ease-out; start from `scale(0.95)` with opacity 0 |
| Hover motion outside `@media (hover: hover) and (pointer: fine)` | Ask | Gate it so a tap on touch does not trigger it |
| A control transition longer than 300ms (dialogs, drawers, sheets and toasts excepted) | Ask | 150 to 250ms |
| `will-change` declared statically or on a broad selector; blur animated continuously | Ask | Only during the interaction; animate opacity over a static blur |
| A keyframe or transform transition with no `prefers-reduced-motion` fallback | Blocks | Add the reduced motion rule |
| A reveal class that hides content until script runs | Blocks | Visible by default; animate from visible, or with `@starting-style` |
| Auto rotating content with no pause on hover and focus | Blocks | Pause on hover and focus; a visible pause control past 5 seconds (`WCAG` 2.2.2) |
| Video autoplaying unmuted | Blocks | `autoplay muted loop playsinline` |
| More than one scroll choreography pattern on a page | Polish | One pattern |

The motion numbers and the reasons behind them are in [motion-principles.md](motion-principles.md).

### Focus, access and metadata

| Tell | Level | Fix |
| --- | --- | --- |
| An interactive element with no `:focus-visible` ring, or an outline removed with nothing in its place | Blocks | A ring at 3 to 1 or better, shown instantly |
| A focus ring that fades in | Blocks | Leave outline and box shadow out of the transition |
| A tooltip whose focus delay equals its hover delay | Blocks | Hover delay about 800 to 1000ms, focus delay 0 |
| No `:active` or `:disabled` state | Ask | Every state the control can be in |
| Input states that shift: a border that changes width, a focus ring made of border, disabled by opacity alone | Blocks | Constant border, outline for focus, shared height, three disabled cues |
| A decorative `svg`, `canvas` or `CSS` art with neither `aria-hidden="true"` nor a label | Blocks | Hide it or name it |
| An icon only button with no name; an `img` with no `alt` | Blocks | `aria-label` or hidden text; `alt=""` when decorative |
| A form control with no label; a positive `tabindex`; a clickable `div` with no role or key handler; two controls in one group with the same name doing different things | Ask | Real labels, DOM order, native `button` or `a`, distinct names |
| `loading="lazy"` on the first image or hero video | Blocks | `fetchpriority="high"` on the `LCP` image |
| A video with no poster | Ask | Add a poster |
| Text painted under another element | Blocks | Give the text its own space |
| No `<title>`, duplicate title or description tags, a relative `og:image`, invalid `JSON-LD` | Blocks | One tag per slot, absolute `https` image, valid structured data |
| No meta description, no skip link to `main`, no `aria-current` in route navigation, `og:url` not matching the canonical link | Ask | Add them |
| A dead `href="#"`, `alert()` for a message, a scroll event listener | Ask | A real target or a disabled control, an inline message, `IntersectionObserver` |
| No `lang` on `html`, no favicon, a skipped heading level, unthemed browser surfaces, a hairline border under a wide soft shadow | Polish | Add or remove as named |

### Redesign guard

When a page is redesigned, every working control of the old page must survive. List the primary navigation targets, forms with their fields and submit wiring, action buttons and links before the change, and match each one to the new page. A missing control, or one whose outcome broke, blocks, unless the owner retired it on the record or renamed it in a written map. A blank or not yet hydrated page is inconclusive, never a pass.

## Checking one section of an app screen

Page rules grade a whole page. For one section of a working app, such as a settings panel with a list of rows, measure these instead, at 1440 by 900 and 375 by 812 by default.

| Check | Fails when | Fix |
| --- | --- | --- |
| Row crowding | A row whose text runs to two or more lines sits under 8px from a drawn row edge, or under 16px from the next row's text | 8px inside the row, 16px between rows |
| Copy flush under a list | The first text block after a list starts under 12px below it | 12px or more |
| Note at row weight | A note inside a row with no icon or surface of its own, nearly as dark (within 0.15 `OKLCH` lightness) and as large (0.9 or more) as the row's name; or a note of three or more lines at 1200px and wider | Mute it, or give it an icon or a callout |
| Small hit area | At 480px and narrower, a control in a row under 32px either way (a link inside running text is exempt) | A 32px target, glyph unchanged |
| Section overflow | Anything inside the section passing the right edge of the viewport outside a scroller | Wrap, shrink, or give it a scroller |

For a screen filled to its limits (the most rows, the longest names, the widest numbers), add two more, run against a fixture state that seeds those limits, since an empty screen hides both.

- Text clipped. A box that hides horizontal overflow holds text wider than itself by more than 1px, with no accessible way to read the rest (a disclosure control or a show more button).
- Text overlap. Two text runs from different elements overlap by more than 2px both ways, unless one sits on a real opaque surface above the other, such as a dialog, a toast or a sticky bar.

Each state is a `URL` with its own fixture data and a selector that only that state renders, which proves it rendered with its data. A state that never rendered is incomplete, and incomplete beats open: partial coverage never reports clean. Redact tokens, keys, codes and session values from every `URL` you print.

## What a lint cannot see

Check these by eye. `!important` in new CSS, an `h1` past about 6rem, tracking below about -0.04em, body text under 16px in a static stylesheet, a pulsing status dot, a text container with no max width, an uppercase paragraph at body size, a fixed pixel width with no responsive handling, `system-ui` as the body face, a gradient on the primary button, everything centered, one large radius on everything, glass blur on more than one container, a popover scaling from its own center, keyframes on something fired rapidly, and motion on a high frequency action. Copy rules read visible text only, so a page rendered entirely by script (an empty mount node) has to be linted from its saved rendered `HTML`, not the repository file. A saved page loses its linked stylesheets, so judge the style items by eye then, and delete the saved file afterwards since it can hold session data.

Rules that key on tokens can only run when tokens are named by role. Name the ground, the accent, the display face and the spacing steps (`--color-paper`, `--color-accent`, `--font-display`, `--space-*` or the project's equivalents), and keep tokens in `:root`, a theme scope or a tokens file, so a check can tell a literal from a token.

## The build loop, while the screen is being built

A lighter loop for UI still in progress. It lints and screenshots each state on a local preview, fixes, and ends with one outcome line. It never commits, stashes, checks out or resets, and when nobody is there to answer it records the open question instead of asking.

1. Inventory. From the spec and the diff, list every state the change can show, each scenario crossed with each overlay, plus busy, success, error and empty. A state reachable by `URL` gets a fixture parameter such as `?as=owner` and a selector that only that state renders. A state that needs clicks is a screenshot only state, with its steps written down, and is never counted as linted.
2. Preflight. Confirm the browser runs, the targets are loopback addresses (another host only with the owner's written grant), and the preview answers. When you cannot tell whether the preview talks to a live backend, never drive the changed actions.
3. Rounds, three at most. In each, run the lint and read its result file, take a screenshot of every state at every viewport, walk the seven items below on every screenshot, drive each changed action through busy, success, error and recovery, and close it with the keyboard back to its trigger. Fix in source and fixtures and leave the edits uncommitted. A state that fails to render is a harness problem to fix, not a round. Stop after round three, or earlier once a round is clean.
4. Final pass, read only. After the last edit, one pass that changes nothing, then the outcome.

The seven items to walk on each screenshot.

| Item | What to look for | Measured by |
| --- | --- | --- |
| 1 | Row padding holds with one line and with two | Row crowding, the row edge |
| 2 | Adjacent rows have breathing room | Row crowding, the next row |
| 3 | Help copy has space above it and the muted treatment sibling sections use | Copy flush under a list |
| 4 | Status notes sit on their own line with a warning treatment | Note at row weight |
| 5 | Heading over name over hint, the way sibling sections do it | Eye only |
| 6 | Comfortable hit areas | Small hit area |
| 7 | Nothing overflows at 375 pixels | Section overflow |

For items 3 and 5 the repository's house style wins; judge against a sibling section.

| Outcome | Meaning | Next |
| --- | --- | --- |
| Clean or waived | Every state linted at every viewport, every state shot, nothing open | Report it |
| Open | Full coverage, findings still open | Each gets a waiver with its reason, or a line in the pull request |
| Incomplete | A state not linted everywhere, not shot, or stale evidence | Fix the cause, and list the rest as unverified in the pull request |
| Unrendered | The install, browser or preview is missing | Fix that first |
| Stale | The tree changed after the outcome was recorded | Rerun the final pass |

Incomplete never counts as done. There is no fourth editing round without the owner's say so.

None of the thresholds in this file were run against a real lint here. They are conventions to apply by eye or with your own page script, and the owner's design file can override any of them.

## Related

- [browser-qa-of-ui.md](browser-qa-of-ui.md), ui lint, the finish gate and the page collector that measures several of these rules.
- [design-review-live-audit.md](design-review-live-audit.md), design lint, where the lint runs on every audited page.
- [design-audit-checklist.md](design-audit-checklist.md), deterministic design check, the judgment items a lint cannot see.
- [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md), machine checkable design rules, the generic look catalog with replacements.
- [motion-principles.md](motion-principles.md), build loop, the motion numbers behind the motion rules.
- [accessibility-wcag-22.md](accessibility-wcag-22.md), blocking rule, the criteria behind the contrast, focus and target rules.
- [../code-review/ui-diff-review.md](../code-review/ui-diff-review.md), design lint, the same tells found in a source diff.
- [../verify-work/screenshots-and-visual-evidence.md](../verify-work/screenshots-and-visual-evidence.md), state inventory, screenshots per state and viewport.
