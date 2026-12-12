# Accessibility, keyboard and focus

How to make every task work from the keyboard, keep focus visible, and move focus on purpose in dialogs, menus and route changes.

Keywords: keyboard navigation, keyboard accessible, focus management, focus visible, focus-visible, focus ring, focus trap, tab order, tabindex, roving tabindex, skip link, dialog focus, keyboard trap, keyboard shortcut, single key shortcut, hotkey, keydown, iscomposing, 2.1.4, 키보드 접근성, 단축키, 키보드 단축키, 한글 입력, 입력기, 키보드 탐색, 포커스, 포커스 관리

## The baseline

1. Every interactive element is reachable with Tab and Shift Tab, and works with the keys its pattern expects. Buttons take Enter and Space. Links take Enter. Composite widgets (tabs, menus, listboxes, grids, radio groups) take the arrow keys inside, and Tab moves past the whole widget.
2. Focus order follows the visual and reading order. Fix the DOM order rather than patching with `tabindex`.
3. Use only `tabindex="0"` (make a custom control focusable in document order) and `tabindex="-1"` (focusable by script only, for headings and containers you move focus to). Never use a positive `tabindex`. It breaks the natural order for the whole page.
4. Nothing traps focus except an open modal dialog, which must close with Escape.
5. Focus is always visible. Never remove the outline without a replacement that is at least as visible.
6. Focus is never fully hidden behind sticky headers, cookie bars or chat buttons (2.4.11).
7. A single key shortcut (a letter, a digit, a symbol) acts only while its own component has focus, or can be turned off or remapped (2.1.4). A listener on `window` or `document` fails this. See [Shortcuts](#shortcuts) before you write any `keydown` handler.

## Native first

A `<button>` is focusable, fires on Enter and Space, and announces as a button. A `<div onClick>` does none of that. Prefer the native element every time. If you truly must use a non-button element, give it all of the following, and know you are rebuilding what the browser gave you for free.

```tsx
<div
  role="button"
  tabIndex={0}
  onClick={run}
  onKeyDown={(e) => {
    if (e.key === 'Enter') run();
    if (e.key === ' ') e.preventDefault(); // stop page scroll
  }}
  onKeyUp={(e) => { if (e.key === ' ') run(); }} // native buttons fire Space on key up
>
  Save
</div>
```

Use `<a href>` for navigation and `<button type="button">` for actions. A link that runs script, or a button that navigates, confuses screen reader users who chose the element by its role.

## Visible focus

```css
/* Keep a clear ring for keyboard users, hide it for mouse clicks */
:focus-visible {
  outline: 2px solid var(--focus-ring, #005fcc);
  outline-offset: 2px;
}

/* Windows high contrast and other forced color modes repaint colors, so use a system color */
@media (forced-colors: active) {
  :focus-visible { outline: 2px solid CanvasText; }
}
```

- `:focus-visible` shows when the browser decides focus came from the keyboard or needs to be visible (text inputs always match). Script focus after a keyboard action usually matches too.
- Box shadow rings vanish in forced colors mode, since shadows are removed. Use `outline`, or add a transparent outline next to the shadow so one remains.
- Check the ring on every background the control sits on, including images and brand color sections. A focus ring needs 3 to 1 against its neighbors to count as a visible part of the control under 1.4.11, and the AAA rule 2.4.13 asks for a 2 pixel perimeter with 3 to 1 change.
- Disabled styling that only lowers opacity is hard to tell apart. Pair it with a cursor change, a different border, or text.

## Skip links and landmarks

```html
<a href="#main" class="skip-link">Skip to main content</a>
<header>...</header>
<nav aria-label="Main">...</nav>
<main id="main" tabindex="-1">...</main>
```

```css
.skip-link { position: absolute; top: -40px; left: 0; padding: 8px 16px; background: #005fcc; color: #fff; z-index: 1000; }
.skip-link:focus { top: 0; }
```

The skip link is the first focusable element and visible at least when focused. `tabindex="-1"` on `main` makes the jump land reliably in every browser.

## Sticky content and 2.4.11

Sticky headers cover focused items as the page scrolls under them. Add scroll padding equal to their height so focus scrolls into the visible area.

```css
html { scroll-padding-top: var(--header-height, 64px); scroll-padding-bottom: var(--footer-bar-height, 0px); }
```

Cookie banners and chat launchers should not cover content that can take focus, or should be dismissible, or should sit in a region the user can move past.

## Dialogs

Prefer the native `<dialog>` element opened with `showModal()`. It moves focus inside, makes the rest of the page inert, closes on Escape (firing a `cancel` event), and returns focus to the opener in current browsers. Still check focus return yourself, since custom close paths can skip it.

```js
const opener = document.activeElement;
dialog.showModal();
dialog.addEventListener('close', () => opener?.focus(), { once: true });
```

When you build a custom modal:

1. Save the element that had focus.
2. Move focus into the dialog. Pick the first field, or the least destructive button for confirmations, or the dialog itself with `tabindex="-1"` when the content is long text.
3. Give it `role="dialog"` (or `alertdialog` for urgent confirmations), `aria-modal="true"`, and a name with `aria-labelledby` pointing at its heading.
4. Make the background inert. The `inert` attribute on the rest of the page removes it from focus and from the accessibility tree. Hand written Tab wrapping (first and last focusable elements) is the older fallback.
5. Escape closes it. Clicking the backdrop may close it for non critical dialogs.
6. On close, return focus to the saved element. If that element no longer exists (it was deleted), focus a sensible neighbor or the list heading.

Hand written focus wrap, when `inert` is not an option:

```js
const focusables = dialog.querySelectorAll('a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])');
const first = focusables[0], last = focusables[focusables.length - 1];
dialog.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') close();
  if (e.key !== 'Tab') return;
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});
```

Use a well tested library when the project has one (Radix, React Aria, Headless UI, Angular CDK `cdkTrapFocus`, Reach). They encode edge cases that hand written traps miss.

## Composite widgets and roving tabindex

A tab list, toolbar, menu, radio group, listbox or grid is one Tab stop. Arrows move inside. Two ways to do it:

- Roving tabindex. The active item has `tabindex="0"`, all others `tabindex="-1"`. On an arrow key, move `tabindex="0"` to the next item and call `focus()` on it. Use this when items are real focusable elements.
- `aria-activedescendant`. Focus stays on the container or the input (as in a combobox), and `aria-activedescendant` points at the id of the active option. Style the active option yourself. Use this when focus must stay in a text field.

Tabs keyboard handler, a template you can adapt to any horizontal widget:

```js
function onTabKeyDown(e, index, tabs) {
  const keys = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 };
  if (!(e.key in keys)) return;
  e.preventDefault();
  const next = tabs[keys[e.key]];
  tabs.forEach(t => t.setAttribute('tabindex', t === next ? '0' : '-1'));
  next.focus();
  select(next); // automatic activation; omit for manual activation with Enter or Space
}
```

The full key model for each widget is in [accessibility-screen-readers-and-aria.md](accessibility-screen-readers-and-aria.md).

## Focus after things change

- Route change in a single page app. Update `document.title`, then move focus to the new page's `h1` (with `tabindex="-1"`) or to `main`, and announce the new title in a polite live region if focus cannot move. Next.js App Router ships a route announcer that reads the title, and frameworks such as SvelteKit and Nuxt have their own. Check what yours does before adding one.
- Content inserted after an action (an inline form appears). Move focus to its first field after it renders, for example in Vue with `await nextTick()` and then `input.focus()`, or in React in an effect after the state change.
- Content removed (a row deleted). Focus the next row, or the previous one, or the list heading. Never let focus fall to `body`.
- Errors on submit. Move focus to the error summary at the top, or to the first invalid field. See [forms.md](forms.md).
- Loading finished. Do not steal focus. Announce through a live region instead.
- Infinite scroll and load more. Keep focus on the button or move it to the first new item, and make sure the footer stays reachable.

## Hover and focus popups

Tooltips and preview cards that open on hover must also open on focus, close with Escape, stay open while the pointer moves over them, and not vanish on a timer (1.4.13). Do not put interactive content in a tooltip. Use a disclosure or a non modal dialog instead.

## Shortcuts

Single key shortcuts (like j and k in a feed, or 1 to 4 and A to D on a quiz) must be off by default, remappable, or active only while a specific component has focus (2.1.4). Do not hijack browser and screen reader keys. Document shortcuts in a help dialog opened with `?` or a menu entry.

A `keydown` handler for shortcuts gets each of these right, or it breaks for someone:

- Scope. Attach it to the component that owns the shortcut, which can take focus (`tabIndex={-1}` or `0`), not to `window` or `document`. Moving focus to that component when it appears keeps the keys working without a click.
- Fields. Ignore the event when its target is an `input`, `textarea`, `select` or an element with `isContentEditable`, so typing never triggers a shortcut.
- Layout and input method. Read `event.code` (`KeyA`, `Digit1`, `Numpad1`), the physical key, not `event.key`. With a Korean keyboard the A key gives `key` 'ㅁ', or 'Process' with `keyCode` 229 while the input method handles it, so a handler on `key` does nothing for those users.
- Composition. Skip the event while `event.isComposing` is true, so a key that is part of a word being composed does not fire. Do not also drop every `keyCode` 229, or Korean users lose the shortcuts.
- Modifiers. Leave Ctrl, Cmd and Alt combinations alone, so copy, paste and browser keys keep working.
- Tests. Cover each of these with plain event objects: a Korean key by `code`, a composing key, a key typed in a textarea, Ctrl with a letter, and a key pressed while focus is elsewhere.

## Keyboard test script

1. Load the page and press Tab once. The skip link should appear.
2. Tab through the whole page. Write down any element you cannot see focus on, any element reached out of visual order, and any element you could not reach.
3. Activate each control with Enter and Space as its role expects.
4. Open every menu, dialog, popover, combobox and date picker. Use the arrows inside, close with Escape, and check where focus lands after close.
5. Scroll with sticky parts present and check focus is never fully hidden.
6. Do the main task end to end without the mouse.
7. Repeat at 200 percent zoom and at a 320 pixel wide viewport.

## Related

- [accessibility-wcag-22.md](accessibility-wcag-22.md), wcag, the criteria behind each rule here.
- [accessibility-screen-readers-and-aria.md](accessibility-screen-readers-and-aria.md), aria patterns, the key model for every widget.
- [accessibility-by-framework.md](accessibility-by-framework.md), focus management, React, Vue, Angular and Svelte versions of these patterns.
- [components-and-states.md](components-and-states.md), focus state, styling focus, hover, active and disabled together.
- [forms.md](forms.md), focus on errors, moving focus to the error summary.
- [navigation-and-information-architecture.md](navigation-and-information-architecture.md), skip link and route change, focus after navigation.
