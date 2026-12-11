# Accessibility, WCAG 2.2 A and AA

Every WCAG 2.2 level A and AA success criterion in plain words, with how to meet it in web UI and how to test it.

Keywords: wcag, wcag 2.2, wcag 2.1, success criteria, level a, level aa, aaa, conformance, contrast ratio, target size, focus not obscured, dragging movements, accessible authentication, redundant entry, consistent help, reflow, text spacing, ada, section 508, en 301 549, 접근성, 웹 접근성, 웹접근성 인증, 명도 대비, 접근성 기준, 장애인 접근성

## How to use this file

1. When you build, use the table for the parts of the page you touch. When you audit, walk the whole table and mark each row pass, fail or not applicable.
2. Map every finding to a criterion number. If a problem maps to no criterion, report it as a recommendation, not a violation.
3. WCAG 2.2 became a W3C Recommendation on 5 October 2023. It has 86 criteria in total. Level A has 31 and level AA has 24, so AA conformance means meeting 55 criteria. 4.1.1 Parsing was removed in 2.2 and is now obsolete, so do not report it.
4. Many laws point at WCAG. The European standard EN 301 549 and US Section 508 reference WCAG 2.1 or 2.0 AA today, and the ADA is enforced in practice against WCAG AA. Meeting 2.2 AA also meets 2.1 AA, except for the removed 4.1.1.
5. Automated tools find roughly a third of real problems. The rows marked manual below need a person with a keyboard, a screen reader or a zoomed browser.

Sources disagreed on two numbers. One called 2.4.11 Focus Appearance at AA. That is wrong. 2.4.11 is Focus Not Obscured (Minimum), AA, and Focus Appearance is 2.4.13, AAA. Another listed 44 by 44 pixels as the AA touch target. That is 2.5.5, AAA. The AA rule is 2.5.8 at 24 by 24 CSS pixels. This file follows the W3C text.

## Perceivable

| SC | Level | What it asks | How to meet it | How to test |
|---|---|---|---|---|
| 1.1.1 Non-text Content | A | Every image, icon, chart and control has a text alternative that serves the same purpose. Decoration is hidden from assistive tech. | Meaningful `img` gets `alt` that says what it conveys, not what it looks like. Decorative images get `alt=""`. Icon buttons get an accessible name. Charts get a text summary or a data table. `CAPTCHA` gets an alternative form. | axe flags missing alt. A person judges whether the alt is right. Read the page with images off. |
| 1.2.1 Audio-only and Video-only (Prerecorded) | A | Audio-only has a transcript. Video-only has a transcript or an audio track. | Publish a transcript next to the media. | Check each media file has one. |
| 1.2.2 Captions (Prerecorded) | A | Video with sound has synchronized captions. | `<track kind="captions">` or burned-in captions with speaker names and sound cues. | Play with sound off. |
| 1.2.3 Audio Description or Media Alternative (Prerecorded) | A | Visual information in video is available as audio description or a full text alternative. | Provide a described version or a text alternative. | Listen without watching. |
| 1.2.4 Captions (Live) | AA | Live video with audio has captions. | Live captioning (human or reviewed automatic). | Check the live stream setup. |
| 1.2.5 Audio Description (Prerecorded) | AA | Prerecorded video has audio description. A text alternative alone is not enough at AA. | Add a description track or a described version. | Listen without watching. |
| 1.3.1 Info and Relationships | A | Structure that is shown visually is also in the code. | Real headings, lists, tables with `th` and `scope`, `label` tied to inputs, `fieldset` and `legend` for groups, landmarks such as `header`, `nav`, `main`, `footer`. | Screen reader heading and landmark lists. axe for tables and labels. |
| 1.3.2 Meaningful Sequence | A | The reading order in the code makes sense. | Keep DOM order equal to visual order. Avoid CSS `order`, `flex-direction: row-reverse` or grid placement that reorders meaning. | Read with a screen reader or with CSS off. |
| 1.3.3 Sensory Characteristics | A | Instructions do not rely only on shape, color, size, position or sound. | Write "Select Continue" rather than "click the green button on the right". | Read the instructions alone. |
| 1.3.4 Orientation | AA | Content works in both portrait and landscape unless one is essential. | Do not lock orientation in CSS or the manifest. | Rotate a phone or emulate both. |
| 1.3.5 Identify Input Purpose | AA | Fields that collect personal data say their purpose in code. | `autocomplete` tokens such as `name`, `email`, `tel`, `street-address`, `postal-code`, `cc-number`, `current-password`, `new-password`, `one-time-code`. | Inspect each personal field. |
| 1.4.1 Use of Color | A | Color is never the only way to carry meaning. | Add text, an icon, an underline or a pattern. Links inside text need an underline or a 3 to 1 contrast with the text plus another cue on hover and focus. | Grayscale screenshot. |
| 1.4.2 Audio Control | A | Audio that plays more than 3 seconds on its own can be paused, stopped or turned down. | No autoplay with sound, or a control at the top of the page. | Load the page with sound on. |
| 1.4.3 Contrast (Minimum) | AA | Text has at least 4.5 to 1 against its background. Large text needs 3 to 1. | Large means at least 18 point (24 CSS pixels) or 14 point bold (about 18.66 CSS pixels at weight 700). Logos and disabled controls are exempt. Measure the color as rendered, after opacity and overlays. | Contrast checker on the rendered colors. Check hover, focus, placeholder and text on images. |
| 1.4.4 Resize Text | AA | Text can be zoomed to 200 percent without losing content or function. | Use `rem` and `em` for type, avoid fixed heights on text boxes, never set `maximum-scale=1` or `user-scalable=no`. | Browser zoom 200 percent. |
| 1.4.5 Images of Text | AA | Use real text, not pictures of text, unless the look is essential (a logo). | Style live text with CSS. | Search for text baked into images. |
| 1.4.10 Reflow | AA | Content works at 320 CSS pixels wide (1280 pixels at 400 percent zoom) without scrolling in two directions. Vertical text works at 256 CSS pixels tall. | Responsive layout, wrapping, no fixed widths. Data tables, maps, diagrams and toolbars may scroll. | Set the viewport to 320 pixels, or zoom 400 percent at 1280. |
| 1.4.11 Non-text Contrast | AA | Parts of controls needed to see them (borders of inputs, focus rings, toggles, checkboxes) and meaningful graphics have 3 to 1 against neighbors. | Check input borders, icon buttons, chart lines and states. | Contrast checker on each control state. |
| 1.4.12 Text Spacing | AA | Nothing is lost when a user sets line height 1.5, paragraph spacing 2 times the font size, letter spacing 0.12 times and word spacing 0.16 times. | No fixed heights on text containers, allow overflow to grow. | Apply a text spacing bookmarklet or user style and look for clipping. |
| 1.4.13 Content on Hover or Focus | AA | Popups that appear on hover or focus can be dismissed without moving the pointer (Escape), can be hovered themselves, and stay until dismissed or no longer relevant. | Tooltips close on Escape, stay open while the pointer moves onto them, and do not vanish on a timer. | Hover, move onto the tooltip, press Escape. |

## Operable

| SC | Level | What it asks | How to meet it | How to test |
|---|---|---|---|---|
| 2.1.1 Keyboard | A | Everything works with a keyboard alone, without timing. | Native `button`, `a href`, inputs. Custom widgets follow the authoring practices key model. Path drawing may be exempt. | Unplug the mouse and do every task. |
| 2.1.2 No Keyboard Trap | A | Focus can always leave a component with standard keys, or the way out is explained. | Modal dialogs hold focus on purpose but close with Escape. Embedded players and editors need an exit. | Tab through everything, including embeds. |
| 2.1.4 Character Key Shortcuts | A | Single character shortcuts (a letter, number or symbol with no modifier) can be turned off, remapped, or only work when the component has focus. | Use modifiers, or offer a setting. | Try typing into the page with a speech tool in mind. |
| 2.2.1 Timing Adjustable | A | Time limits can be turned off, adjusted to at least ten times the default, or extended (warn before time runs out, give at least 20 seconds to extend with a simple action, and allow at least ten extensions), unless real time or essential or longer than 20 hours. | Session timeout warning with an extend button. | Wait for timeouts. |
| 2.2.2 Pause, Stop, Hide | A | Moving, blinking or scrolling content that starts automatically, lasts more than 5 seconds and sits beside other content can be paused, stopped or hidden. The same for auto-updating content. | Carousel pause button, no endless marquee, a control for live tickers. | Load the page and watch for motion. |
| 2.3.1 Three Flashes or Below Threshold | A | Nothing flashes more than three times in any one second, or flashes stay under the general and red flash thresholds. | Avoid flashing. | Watch video and animation. Tools such as PEAT can analyze video. |
| 2.4.1 Bypass Blocks | A | A way to skip repeated blocks. | A skip link to `main`, plus landmarks and headings. | Tab once from page load. |
| 2.4.2 Page Titled | A | Each page has a title that describes its topic or purpose. | Unique `title` per page and per route in a single page app, specific part first. | Read the browser tab and the screen reader announcement after navigation. |
| 2.4.3 Focus Order | A | Focus moves in an order that keeps meaning. | DOM order follows visual order. Never `tabindex` above 0. Move focus into opened dialogs and back on close. | Tab through and watch. |
| 2.4.4 Link Purpose (In Context) | A | The purpose of each link is clear from its text plus its context. | Avoid lone "click here" and "read more", or add context in the link. | Screen reader links list. |
| 2.4.5 Multiple Ways | AA | More than one way to find a page in a set, unless it is a step in a process. | Navigation plus search or a site map. | Check the site has two routes to pages. |
| 2.4.6 Headings and Labels | AA | Headings and labels describe their topic or purpose. | Specific headings and field labels. | Read the heading list alone. |
| 2.4.7 Focus Visible | AA | Any keyboard operable UI has a visible focus indicator. | Keep or restyle the outline with `:focus-visible`. Never `outline: none` without a replacement. | Tab through on light and dark backgrounds. |
| 2.4.11 Focus Not Obscured (Minimum) | AA, new in 2.2 | When an element has focus it is not entirely hidden by author content such as sticky headers, cookie banners or chat launchers. | `scroll-padding-top` equal to the sticky header height, non-modal banners that do not cover focus, or that close. | Tab through with sticky parts present. Partly hidden passes AA, fully hidden fails. |
| 2.5.1 Pointer Gestures | A | Anything done with a multipoint or path gesture (pinch, swipe along a path) also works with a single pointer without a path. | Zoom buttons next to pinch, arrows next to swipe. | Use only single taps and clicks. |
| 2.5.2 Pointer Cancellation | A | Single pointer actions do not fire on the down event, or can be aborted or undone. | Act on `click` or up events. Allow moving off the target to cancel. | Press, drag off, release. |
| 2.5.3 Label in Name | A | For controls with visible text, the accessible name contains that text, ideally at the start. | Do not override a visible "Search" with `aria-label="Find products"`. | Compare visible label to the computed name in the accessibility tree. Try voice control. |
| 2.5.4 Motion Actuation | A | Actions triggered by moving the device (shake, tilt) also work with normal controls and motion can be turned off. | Add a button and a setting. | Check every motion feature. |
| 2.5.7 Dragging Movements | AA, new in 2.2 | Anything done by dragging also works with a single pointer without dragging, unless dragging is essential. | Move up and move down buttons on sortable lists, click to place on maps, a track click on sliders. | Do every drag task with clicks only. |
| 2.5.8 Target Size (Minimum) | AA, new in 2.2 | Pointer targets are at least 24 by 24 CSS pixels, with exceptions. | Exceptions: spacing (a 24 pixel circle centered on each small target touches no other target or circle), an equivalent larger control on the page, inline targets in a sentence, browser default controls left unstyled, and essential presentation. Aim for 44 by 44 on touch anyway. | Measure rendered boxes. Check icon buttons and close buttons. |

## Understandable

| SC | Level | What it asks | How to meet it | How to test |
|---|---|---|---|---|
| 3.1.1 Language of Page | A | The page language is in the code. | `<html lang="en">`, or the right code such as `ko`. | Inspect the root element. |
| 3.1.2 Language of Parts | AA | Passages in another language are marked. | `lang` on the element, for example `<span lang="fr">`. Proper names and technical terms are exempt. | Listen with a screen reader. |
| 3.2.1 On Focus | A | Focus alone does not change context (no submit, no new window, no big focus jump). | Act on activation, not on focus. | Tab through. |
| 3.2.2 On Input | A | Changing a setting does not change context unless the user was told first. | No navigation on `select` change without a Go button or a warning. | Change every select, radio and checkbox. |
| 3.2.3 Consistent Navigation | AA | Repeated navigation keeps the same relative order across pages. | One shared nav component. | Compare pages. |
| 3.2.4 Consistent Identification | AA | Things with the same function are named the same way across pages. | Same icon and label for the same action everywhere. | Compare pages. |
| 3.2.6 Consistent Help | A, new in 2.2 | If help (contact details, a human contact method, self help, a chat) repeats on pages, it sits in the same relative place. | Put help in the same header or footer spot on every page. | Compare pages. |
| 3.3.1 Error Identification | A | Input errors that are detected are identified and described in text. | Text message next to the field, `aria-invalid="true"`, linked with `aria-describedby`. Color alone fails. | Submit bad data and listen. |
| 3.3.2 Labels or Instructions | A | Inputs have labels or instructions. | Visible `label`, required markers explained, format hints. A placeholder alone fails because it disappears. | Look at every field. |
| 3.3.3 Error Suggestion | AA | When the fix is known, the error says how to fix it, unless that harms security. | "Enter a date like 31/12/2025" rather than "Invalid". | Trigger each error. |
| 3.3.4 Error Prevention (Legal, Financial, Data) | AA | For legal commitments, money, or changes to stored data, the submission is reversible, or checked, or confirmed. | Review step before payment, undo after delete. | Walk the flow. |
| 3.3.7 Redundant Entry | A, new in 2.2 | Information the user already gave in the same process is filled in or offered to select. Exceptions are when re-entry is essential, for security, or the data is no longer valid. | "Same as billing address" checkbox, carry values across steps. | Walk multi step flows. |
| 3.3.8 Accessible Authentication (Minimum) | AA, new in 2.2 | Login does not require a cognitive function test (remembering a password, solving a puzzle, transcribing characters) unless there is an alternative or a helper. | Allow paste and password managers (`autocomplete="current-password"`), offer passkeys, email links or one time codes that can be pasted. Recognizing objects or the user's own content is allowed at AA. | Try to log in with a password manager and with paste. Check `CAPTCHA` alternatives. |

## Robust

| SC | Level | What it asks | How to meet it | How to test |
|---|---|---|---|---|
| 4.1.1 Parsing | Obsolete | Removed in WCAG 2.2. Browsers and assistive tech now repair markup. | Do not report it. Duplicate ids still break `aria-labelledby`, so fix them under 1.3.1 or 4.1.2. | Not tested. |
| 4.1.2 Name, Role, Value | A | Every control exposes a name, a role, and its states and values, and changes are announced. | Native elements first. For custom widgets add the right role and states such as `aria-expanded`, `aria-selected`, `aria-checked`, `aria-pressed`. | Accessibility tree in devtools, a screen reader. |
| 4.1.3 Status Messages | AA | Status messages are announced without moving focus. | `role="status"` or `aria-live="polite"` for results counts and saved messages, `role="alert"` for errors. The region must exist before the text is added. | Trigger each message with a screen reader on. |

## AAA criteria that are new in 2.2

These are not needed for AA. Use them as stretch goals.

| SC | What it asks |
|---|---|
| 2.4.12 Focus Not Obscured (Enhanced) | No part of the focused element is hidden by author content. |
| 2.4.13 Focus Appearance | The focus indicator is at least as large as a 2 CSS pixel thick perimeter of the unfocused component and has at least 3 to 1 contrast between focused and unfocused states. |
| 3.3.9 Accessible Authentication (Enhanced) | No cognitive function test at all, not even object or personal content recognition. |

Other AAA rules you may meet in briefs are 1.4.6 Contrast Enhanced (7 to 1, large text 4.5 to 1), 2.5.5 Target Size Enhanced (44 by 44 CSS pixels), and 2.3.3 Animation from Interactions (motion triggered by interaction can be turned off, which is what `prefers-reduced-motion` support delivers).

## The contrast formula

Relative luminance of an sRGB color: scale each channel to 0 to 1, linearize it (divide by 12.92 when the value is at or below 0.04045, otherwise raise ((v + 0.055) / 1.055) to the power 2.4), then compute 0.2126 R + 0.7152 G + 0.0722 B. The ratio is (L1 + 0.05) / (L2 + 0.05) with L1 the lighter. It runs from 1 to 21.

```js
function lum(hex) {
  const [r, g, b] = [0, 2, 4].map(i => parseInt(hex.slice(i + 1, i + 3), 16) / 255)
    .map(c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
ratio('#767676', '#ffffff'); // 4.54
```

Never round a failing ratio up. 4.48 fails 4.5.

Measured on white (checked with the formula above):

| Color | Ratio on white | Result |
|---|---|---|
| #aaaaaa | 2.32 | fails text |
| #999999 | 2.85 | fails text |
| #888888 | 3.54 | large text only |
| #777777 | 4.48 | fails text, by a hair |
| #767676 | 4.54 | the lightest gray that passes AA text on white |
| #6b7280 | 4.83 | passes |
| #595959 | 7.00 | passes AAA |
| Tailwind v3 gray-400 #9ca3af | 2.54 | fails; gray-600 #4b5563 is 7.56 |
| Tailwind v3 blue-400 #60a5fa | 2.54 | fails; blue-700 #1d4ed8 is 6.70 |
| Tailwind v3 green-400 #4ade80 | 1.74 | fails; green-700 #15803d is 5.02 |
| Tailwind v3 red-400 #f87171 | 2.77 | fails; red-700 #b91c1c is 6.47 |
| Tailwind v3 yellow-500 #eab308 | 1.92 | fails; yellow-800 #854d0e is 6.85 |

One source printed different ratios for some of these colors. The values above were computed with the WCAG formula, so trust them.

A color that passes on white can fail where it is used. Gray text under `opacity: 0.7`, or on a tinted card, drops in contrast. Measure the composited color on screen, and check text on images or gradients at the lightest point under the text.

When a brand color fails as text, walk it darker (on light backgrounds) or lighter (on dark ones) in small steps until it passes, and keep the original only for large display text or decoration.

## Related

- [accessibility-keyboard-and-focus.md](accessibility-keyboard-and-focus.md), keyboard and focus, how to meet 2.1.1, 2.1.2, 2.4.3, 2.4.7 and 2.4.11 in code.
- [accessibility-screen-readers-and-aria.md](accessibility-screen-readers-and-aria.md), aria and names, how to meet 1.3.1, 4.1.2 and 4.1.3.
- [accessibility-testing-and-audit.md](accessibility-testing-and-audit.md), audit, how to test each row and report findings.
- [color-and-contrast.md](color-and-contrast.md), contrast, building palettes that pass from the start.
- [forms.md](forms.md), form errors, labels and autocomplete for 1.3.5, 3.3.1 to 3.3.8.
- [motion-principles.md](motion-principles.md), reduced motion and flashing, 2.2.2 and 2.3.1.
- [responsive-design.md](responsive-design.md), reflow at 320 pixels and target sizes.
