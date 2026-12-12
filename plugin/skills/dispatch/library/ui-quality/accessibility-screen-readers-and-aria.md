# Accessibility, screen readers and ARIA

How to give every element the right name, role and state, build custom widgets with the WAI-ARIA authoring patterns, announce changes, and test with real screen readers.

Keywords: aria, wai-aria, aria-label, aria-labelledby, aria-describedby, aria-live, live region, role, accessible name, landmarks, screen reader, nvda, jaws, voiceover, talkback, apg patterns, combobox, listbox, tabs, menu, alt text, sr-only, screen reader accessibility, 스크린 리더, 스크린리더, 대체 텍스트, 보조기기, 아리아, 랜드마크

## Rules of ARIA

1. If a native HTML element does the job, use it. `button`, `a href`, `input`, `select`, `details` and `summary`, `dialog`, `table`, `nav`, `main` all carry roles, states and keyboard behavior.
2. Do not change native semantics unless you must. `<h2 role="tab">` is worse than `<div role="tab"><h2>`.
3. Every ARIA interactive control must work with the keyboard. A role is a promise of behavior.
4. Never put `aria-hidden="true"` or `role="presentation"` on a focusable element. Keyboard users land on something the screen reader says is not there.
5. Every interactive element needs an accessible name.

ARIA is a bridge for what HTML cannot say, not a foundation. Overused ARIA makes pages worse. Native first, then ARIA, then test.

## Accessible names

The browser computes a name in this order. The first one found wins.

1. `aria-labelledby` (ids of visible elements, joined)
2. `aria-label`
3. The native label. `<label for>` or a wrapping label for inputs, `alt` for images, `caption` for tables, `legend` for fieldsets, `title` for SVG
4. The element's text content, for roles that take names from content (buttons, links, headings, tabs, options)
5. `title` and then `placeholder`, as a last resort. A placeholder supplies a fallback name but disappears on input and does not satisfy 3.3.2.

Rules that follow from it.

- Prefer visible text. Use `aria-labelledby` to point at a visible heading rather than repeating words in `aria-label`.
- The visible label must be inside the accessible name, best at the start (2.5.3). A button showing "Submit" with `aria-label="btn1"` fails, and voice control users saying "click Submit" get nothing.
- Icon only buttons need `aria-label` (or visually hidden text), and the icon gets `aria-hidden="true"`.
- `aria-label` on a plain `div` or `span` with no role is ignored by many screen readers. Names belong on interactive elements, landmarks, and named regions.
- `aria-describedby` adds a description read after the name, for hints and errors.

Check names in the browser. Chrome and Firefox devtools have an Accessibility pane that shows the computed name and role of the selected element, and a full accessibility tree view.

## Images and alt text

| Image | alt |
|---|---|
| Conveys information | Say what it means in context, in a short sentence. "Sales doubled from March to June", not "chart". |
| Is a link or button | Say where it goes or what it does. "Home", not "logo". |
| Is decoration, or repeats nearby text | `alt=""`. Do not omit the attribute, since a missing alt makes screen readers read the file name. |
| Complex chart or diagram | A short alt plus a longer description or a data table next to it, linked with `aria-describedby` or a visible "Data as table" link. |
| Text inside the image | The same text, unless it is a logo. |
| Inline SVG icon with meaning | `role="img"` and `aria-label`, or a `title` element as the first child. Decorative SVG gets `aria-hidden="true"` and `focusable="false"`. |

Do not start with "image of". The role already says it is an image.

## Structure screen readers navigate by

- Headings. One `h1` naming the page, then `h2` for sections and `h3` within them, without skipping levels. Most screen reader users scan headings first. Do not pick a heading level for its size; style it.
- Landmarks. `header` (banner, when not inside an article or section), `nav`, `main` (exactly one), `aside` (complementary), `footer` (contentinfo, at page level), `form` with a name, `section` with a name (region), and `search` (the `<search>` element or `role="search"`). When a page has two `nav` elements, give each an `aria-label` such as "Main" and "Footer". Do not add `role="navigation"` to `nav`; it is already implied.
- Lists. Use `ul`, `ol` and `dl` so users hear "list, 5 items". Safari with VoiceOver drops list semantics when CSS removes list markers (`list-style: none`); add `role="list"` back where the count matters.
- Tables. Real `table` with `caption`, `th scope="col"` for column headers and `th scope="row"` for row headers. Never use tables for layout. For complex headers use `id` and `headers`.
- Language. `lang` on `html` and on passages in other languages, so the voice switches.

## Visually hidden text

```css
.sr-only {
  position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border-width: 0;
}
```

Use it for extra context ("Delete <span class="sr-only">invoice 1042</span>"), for live region containers, and for headings that structure a page whose design has none. Tailwind ships it as `sr-only`. Do not use `display: none` or `visibility: hidden` to hide text meant for screen readers, since those hide it from everyone.

## Live regions

| Use | Markup | Notes |
|---|---|---|
| Status, saved, results count, loading done | `role="status"` (implies `aria-live="polite"` and `aria-atomic="true"`) | Waits for the user to pause. |
| Urgent error, session expiring | `role="alert"` (implies `aria-live="assertive"`) | Interrupts. Use rarely. |
| Chat, activity log | `role="log"` | New entries are read in order. |
| Countdown | `role="timer"` | Not announced by default; avoid constant updates. |
| Progress | `role="progressbar"` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax` | Or native `<progress>`. |

Rules that make announcements actually happen.

1. The live region must be in the DOM, empty, before you put text into it. A region created together with its text is often not announced.
2. Change the text content of the existing region. Clear it, then set the new message, so a repeated message is read again.
3. Keep messages short and specific. "3 results for chairs", not "Content updated".
4. Do not announce every keystroke. Debounce search result counts.
5. `aria-busy="true"` on a region that is loading tells screen readers to wait for the final content.
6. A toast that is visible and also a live region can be read twice. Put the message in one live region and mark the visual copy `aria-hidden="true"` when you render both.

## Widget patterns and their keys

Follow the WAI-ARIA Authoring Practices Guide (APG) pattern for each custom widget. Summary of roles, states and keys.

| Pattern | Roles and states | Keys |
|---|---|---|
| Button | native `button`; toggle uses `aria-pressed` | Enter, Space |
| Disclosure (show and hide) | `button` with `aria-expanded` and `aria-controls` | Enter, Space toggles |
| Accordion | each header is a `button` inside a heading, with `aria-expanded`, `aria-controls`; panel may be `role="region"` with `aria-labelledby` | Enter or Space toggles; optional Down and Up arrows between headers, Home, End |
| Dialog (modal) | `dialog` or `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, optional `aria-describedby` | Tab cycles inside, Escape closes, focus returns to opener |
| Alert dialog | `role="alertdialog"` | As dialog; initial focus on the safest action |
| Menu button and menu | trigger `button` with `aria-haspopup="menu"` and `aria-expanded`; `role="menu"` with `menuitem`, `menuitemcheckbox`, `menuitemradio` | Enter, Space or Down opens and focuses the first item; Up and Down move; Right opens a submenu, Left closes it; Escape closes and returns focus; Home, End; typing a letter jumps |
| Menubar | `role="menubar"` | Left and Right between menus, Down opens |
| Tabs | `tablist` with a name, `tab` with `aria-selected` and `aria-controls`, `tabpanel` with `aria-labelledby` | Left and Right (Up and Down if vertical) move; Home, End; automatic activation on focus, or manual with Enter or Space when panels load slowly; Tab moves into the panel |
| Combobox (autocomplete, select only) | input with `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-autocomplete`, `aria-activedescendant`; popup `listbox` with `option` and `aria-selected` | Down opens or moves, Up moves, Enter selects, Escape closes (then clears), typing filters; Alt Down opens without moving |
| Listbox | `role="listbox"` with `option`, `aria-selected`; `aria-multiselectable` for many | Up and Down, Home, End, type ahead; Space toggles in multi select; Shift with arrows extends |
| Radio group | native radios in a `fieldset`, or `radiogroup` with `radio` and `aria-checked` | Arrows move and select; Tab enters and leaves the group |
| Checkbox | native, or `role="checkbox"` with `aria-checked` (true, false, mixed) | Space toggles |
| Switch | `role="switch"` with `aria-checked`, or a button with `aria-pressed` | Space, and Enter on buttons |
| Slider | native `input type="range"`, or `role="slider"` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, `aria-valuetext` for readable values | Arrows step, Page Up and Page Down jump, Home and End to the limits |
| Spin button | `role="spinbutton"` with value attributes | Up and Down step |
| Tree view | `tree`, `treeitem` with `aria-expanded`, `aria-level`, `aria-selected` | Up and Down move, Right opens or moves to the first child, Left closes or moves to the parent, Home, End, type ahead, `*` expands siblings |
| Grid (interactive table) | `grid`, `row`, `gridcell`, `columnheader`, `rowheader` | Arrows move by cell, Home and End by row, Ctrl Home and Ctrl End to the corners, Page Up and Page Down; Enter or F2 edits a cell |
| Toolbar | `role="toolbar"` with a name and `aria-orientation` if vertical | One Tab stop; Left and Right between controls; Home, End |
| Tooltip | `role="tooltip"`, trigger has `aria-describedby` pointing to it | Shows on focus and hover; Escape hides; never holds interactive content |
| Carousel | region with `aria-roledescription="carousel"` and a name; slides as groups with `aria-roledescription="slide"` and a label like "3 of 8"; rotation control | Previous and next buttons; a pause button for auto rotation; auto rotation stops on hover and focus |
| Alert | `role="alert"` | No keys; does not move focus |
| Feed | `role="feed"` with `article` items, `aria-setsize`, `aria-posinset`, `aria-busy` while loading | Page Down and Page Up between articles |
| Breadcrumb | `nav` with `aria-label="Breadcrumb"`, an ordered list, the current page link with `aria-current="page"` | Ordinary links |
| Link | native `a href`; `aria-current="page"` on the current nav item | Enter |

For a custom select, the native `<select>` is almost always better unless you need rich options. Libraries such as React Aria, Radix, Headless UI, Ark and Angular CDK implement these patterns well; prefer them over hand rolled widgets.

## Common ARIA mistakes

| Mistake | Why it hurts | Fix |
|---|---|---|
| `role="button"` on a `div` with no keys | Announced as a button, does nothing on Enter | Use `button` |
| `aria-hidden="true"` on something focusable | Silent focus stop | Remove it, or also remove focusability |
| `aria-label` overriding visible text | Voice control fails, mismatch confuses | `aria-labelledby` the visible text |
| Redundant roles such as `<nav role="navigation">` | Noise, sometimes double announcements | Drop the role |
| `aria-live` added to a region that already holds content | Content read at load, or nothing read later | Empty region first, inject later |
| Toggle without `aria-expanded` | Users cannot tell whether it is open | Add `aria-expanded` and update it |
| `role="menu"` for site navigation | Forces app menu keys onto ordinary links | Use `nav` with a list of links, and a disclosure button for dropdowns |
| `aria-selected` on navigation links | Wrong state | `aria-current="page"` |
| `title` used for essential info | Not shown on touch, not read reliably | Visible text |
| `tabindex="0"` on non interactive text | Extra Tab stops with nothing to do | Remove; headings get `tabindex="-1"` only when you move focus there |

## Testing with screen readers

Test with at least one desktop pair and one mobile pair. Common pairs are NVDA with Firefox or Chrome on Windows, JAWS with Chrome on Windows, VoiceOver with Safari on macOS and iOS, and TalkBack with Chrome on Android. Record which pair you used. A finding about announcements is only verified when you ran that pair; otherwise mark it manual and untested.

Starter keys.

| Reader | Start | Read and move | Lists of elements |
|---|---|---|---|
| NVDA (free, Windows) | Ctrl Alt N | Down arrow reads on; H next heading, D landmark, K link, F form field, T table, B button | NVDA key F7 elements list; NVDA key Space switches browse and focus mode |
| JAWS (Windows) | from the Start menu | H heading, R region, Tab, Down arrow | Insert F6 headings, Insert F7 links, Insert F5 form fields |
| VoiceOver (macOS) | Cmd F5 | VO keys are Control Option; VO Right arrow next item; VO Cmd H next heading | VO U opens the rotor (headings, landmarks, links, form controls) |
| VoiceOver (iOS) | Settings, Accessibility, VoiceOver, or the side button shortcut | Swipe right and left to move, double tap to activate | Rotate two fingers for the rotor, then swipe up and down |
| TalkBack (Android) | hold both volume keys a few seconds, once the shortcut is enabled | Swipe right and left, double tap to activate | TalkBack menu and reading controls for headings and links |

What to check.

1. Navigate by headings. Is the outline logical and does it name each section?
2. Navigate by landmarks. Is there one `main`, and are multiple navs named?
3. List the links. Does each make sense out of context?
4. Fill a form. Is each label read with its field, required state and hint? Are errors read when they appear?
5. Use each custom widget. Is the role, the state (expanded, selected, checked) and the value announced, and do the keys work in focus mode?
6. Trigger async updates. Are status messages announced once and clearly?
7. Move between routes in a single page app. Is the new page announced?

## Related

- [accessibility-keyboard-and-focus.md](accessibility-keyboard-and-focus.md), keyboard, focus handling for these widgets.
- [accessibility-wcag-22.md](accessibility-wcag-22.md), name role value, the criteria 1.1.1, 1.3.1, 2.5.3, 4.1.2 and 4.1.3.
- [accessibility-by-framework.md](accessibility-by-framework.md), aria in frameworks, React, Vue, Angular and Svelte versions.
- [accessibility-testing-and-audit.md](accessibility-testing-and-audit.md), screen reader testing, where this fits in a full audit.
- [components-and-states.md](components-and-states.md), states, keeping aria states in sync with visual states.
- [data-display-and-tables.md](data-display-and-tables.md), tables, accessible data tables and grids.
