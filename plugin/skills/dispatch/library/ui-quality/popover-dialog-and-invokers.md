# Popover, dialog and invoker commands

How to build menus, tooltips, modals, drawers and accordions with the browser's own popover, dialog, invoker command, inert and details features instead of script-managed open state, focus traps and z-index stacks.

Keywords: popover api, popovertarget, popover auto, popover manual, popover hint, top layer, dialog element, showmodal, closedby, requestclose, invoker commands, command, commandfor, commandevent, inert, details name, exclusive accordion, hidden until-found, light dismiss, native modal, 팝오버, 모달, 다이얼로그, 드롭다운 메뉴, 툴팁, 아코디언, 네이티브 html, 브라우저 api

## When to open this

- Building a menu, dropdown, tooltip, toast, drawer, confirm dialog or accordion.
- A component library or a hand written hook manages `isOpen`, outside clicks, Escape, focus return and z-index, and you want to know what the browser now does for you.
- An overlay is clipped by `overflow: hidden` or hidden under another layer.
- Reviewing a dialog or popover for keyboard and screen reader behavior.

## Pick the element first

| Need | Use | Why |
|---|---|---|
| A menu, dropdown, picker or small panel that closes when you click away | `popover` (auto) | Light dismiss, Escape, one open at a time, top layer |
| A toast or panel that stays until dismissed, several at once | `popover="manual"` | No light dismiss, no stack |
| A tooltip or hover card that must not close an open menu | `popover="hint"` where supported | Its own stack, falls back to manual |
| A task that blocks the page until done, such as confirm, sign in, edit form | `<dialog>` with `showModal()` | The rest of the page becomes inert, focus moves in, Escape closes |
| A side panel that does not block the page | `<dialog>` with `show()`, or a manual popover | Non-modal, page stays usable |
| Show and hide a section in place | `<details>` and `<summary>` | Built in state, keyboard and semantics |
| One section open at a time | `<details name="group">` | Exclusive accordion with no script |

All of these replace what the old JavaScript way did by hand, which was a state flag, an outside click listener, an Escape listener, a portal to escape clipping, a z-index scale, and focus code. Keep the old way only when the product must support browsers older than the statuses below, or when a house component already does it well.

Statuses come from the web-features data, version 3.50.0 published on 10 December 2026, read on 12 December 2026. Newly available means every current major browser has it, widely available means 30 months have passed since then.

## Popover

```html
<button popovertarget="account-menu">Account</button>
<div id="account-menu" popover>
  <a href="/settings">Settings</a>
  <button popovertarget="account-menu" popovertargetaction="hide">Close</button>
</div>
```

What the browser gives you.

- Top layer. An open popover renders above everything, including elements with high z-index and ancestors with `overflow: hidden`. No portal is needed.
- Light dismiss for `auto`. A click outside or Escape closes it. Opening another auto popover closes the first unless one is nested in the other (a DOM descendant, or opened by a button inside it).
- Focus. When opened by a `popovertarget` button, the popover becomes next in the Tab order, and closing it with Escape returns focus to the button. Still place it right after its button in the DOM so reading order matches.
- Accessibility wiring. The button exposes an expanded state like `aria-expanded`, and the browser links button and popover the way `aria-details` would. Do not add those by hand. `popover` adds no role, so give the content the role its pattern needs, such as `role="menu"` only when you also build arrow key navigation (see [accessibility-screen-readers-and-aria.md](accessibility-screen-readers-and-aria.md)).
- Script control when needed. `el.showPopover()`, `el.hidePopover()` and `el.togglePopover()`. Passing `{ source: button }` to `showPopover` sets the invoker for focus return and anchoring (Baseline newly available since 14 October 2025).
- Events. `beforetoggle` fires before the change and can be cancelled. `toggle` fires after. Both carry `oldState` and `newState` (`"open"` or `"closed"`) and a `source` element. Style the open state with `:popover-open`.

Status. Popover is Baseline newly available since 27 January 2025, when iOS Safari 18.3 completed it. Desktop Chrome 114, Firefox 125 and Safari 17 had the core API from April 2024. `popover="hint"` is limited, with no Safari in the data, and falls back to `manual`, so a hint tooltip still opens and closes from your own hover and focus handlers.

Positioning and animation are CSS jobs. Tether the popover to its button with anchor positioning and animate it with `@starting-style`, both in [modern-css-platform.md](modern-css-platform.md). With anchor positioning, the `popovertarget` link also makes the button the popover's implicit anchor.

Pitfalls.

- A popover is not a modal. It does not trap focus or make the page inert. If the user must finish something first, use a modal dialog.
- Do not put a popover attribute on something that must stay visible. A closed popover is `display: none`.
- Showing or hiding a popover from inside a `beforetoggle` listener while another popover is mid-change throws `InvalidStateError`.
- A popover left open while a view transition runs is captured with the page and flickers. See [view-transitions-patterns-and-recipes.md](view-transitions-patterns-and-recipes.md).

## Dialog

`<dialog>` opened with `showModal()` is widely available and covered for focus handling in [accessibility-keyboard-and-focus.md](accessibility-keyboard-and-focus.md). Two newer pieces decide how it closes.

```html
<dialog id="confirm-delete" closedby="any" aria-labelledby="confirm-title">
  <form method="dialog">
    <h2 id="confirm-title">Delete this playlist?</h2>
    <button value="cancel" autofocus>Cancel</button>
    <button value="delete">Delete</button>
  </form>
</dialog>
```

```js
const dialog = document.getElementById('confirm-delete');
dialog.addEventListener('close', () => {
  if (dialog.returnValue === 'delete') deletePlaylist();
});
// Block a close the user did not mean, such as with unsaved edits.
dialog.addEventListener('cancel', (event) => {
  if (hasUnsavedChanges()) event.preventDefault();
});
```

- `closedby` sets which user actions close it. `any` allows Escape, platform back gestures and a click on the backdrop. `closerequest` allows Escape and back gestures but not backdrop clicks. `none` allows only your own code and buttons. Without the attribute, a modal dialog acts as `closerequest` and a non-modal one as `none`.
- `dialog.requestClose(value)` closes it the way Escape does. It fires `cancel` first, so the same guard runs, then `close`. The argument becomes `returnValue`. Use it for your own close buttons that should respect the guard. `dialog.close(value)` closes without asking.
- A form with `method="dialog"` closes the dialog on submit and puts the submit button's `value` in `returnValue`, with no script.
- Put `autofocus` on the element the user most likely wants, or on the safe choice in a destructive confirm.

Status. `requestClose()` is Baseline newly available since 27 May 2025 (Chrome 134, Firefox 139, Safari 18.4). `closedby` is limited, Chrome 134 and Firefox 141 with no Safari in the data.

Fallback for backdrop click where `closedby` is missing. Give the dialog `padding: 0` and put the padding on an inner wrapper, so a click whose target is the dialog itself can only be on the backdrop.

```js
if (!('closedBy' in HTMLDialogElement.prototype)) {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.requestClose('cancel');
  });
}
```

Pitfalls.

- Never show a dialog by setting the `open` attribute. That makes it non-modal, not inert behind, and Escape does nothing.
- Lock page scroll while a modal is open with `body:has(dialog:modal) { overflow: hidden; }`, not with script.
- The `cancel` guard is not a lock. Browsers limit how often a page may block a close request without the user interacting in between, so check `event.cancelable` and never rely on it to keep someone in a dialog.
- Light dismiss on a dialog that holds a form loses the user's input on a stray click. Use `closedby="any"` only for dialogs with nothing to lose.

## Invoker commands

`command` and `commandfor` let a `<button>` open, close or toggle a dialog or popover with no script, and send your own named commands to any element. `commandfor` is the general form of `popovertarget`.

```html
<button commandfor="settings" command="show-modal">Settings</button>
<dialog id="settings">
  <button commandfor="settings" command="request-close">Close</button>
</dialog>

<button commandfor="player" command="--skip-back">Back 10 seconds</button>
<audio id="player" src="/episode.mp3"></audio>
```

```js
document.getElementById('player').addEventListener('command', (event) => {
  if (event.command === '--skip-back') event.target.currentTime -= 10;
});
```

- Built in values are `show-modal`, `close` and `request-close` for dialogs, and `show-popover`, `hide-popover` and `toggle-popover` for popovers.
- A custom command starts with two dashes. The target receives a `command` event whose `command` is the string and whose `source` is the button.
- This replaces an `onClick` that looks up an element by id and calls a method. It works before your script loads, so the button is live as soon as the HTML arrives.

Status. Baseline newly available since 12 December 2025 (Chrome 135, Firefox 144, Safari 26.2).

Fallback. In older browsers the button does nothing. Where that matters, check `'command' in HTMLButtonElement.prototype` and attach a click handler only when it is missing. In React, a lowercase `commandfor` attribute is passed to the DOM; if your TypeScript types do not know it yet, keep the click handler.

## `inert`

The `inert` attribute removes a subtree from focus, clicks and the accessibility tree. It replaces focus trap code and the habit of adding `aria-hidden` plus `tabindex="-1"` to everything behind an overlay. It is widely available.

- Use it on off-screen drawers and carousel slides, on the steps of a wizard that are not current, and on the page behind a custom overlay that cannot be a modal dialog.
- A modal dialog already makes the rest of the page inert, so do not add it there.
- Inert content is still visible. Dim it on purpose so people know it is not available.
- The `inert:` variant in Tailwind styles it.

## Details, accordions and find in page

- `<details name="faq">` on several elements makes them an exclusive accordion where opening one closes the others. Baseline newly available since 3 September 2024. Older browsers let several stay open, which is harmless.
- The `::details-content` pseudo-element styles and animates the hidden part (see [modern-css-platform.md](modern-css-platform.md)).
- `hidden="until-found"` keeps content collapsed but lets the browser's find in page and fragment links reveal it, firing a `beforematch` event first. It is limited (Chrome 102 and Firefox 148, no Safari in the data). Use it only as an enhancement, since unsupported browsers hide the content like plain `hidden`, so content behind it needs another way to open.

## Tailwind v4

- `open:` matches `[open]`, `:popover-open` and `:open`, so one variant styles an open dialog, details or popover.
- `backdrop:` styles `::backdrop`, `starting:` gives the entry state, `inert:` styles inert subtrees, and `details-content:` styles the panel of a details element.
- There are no Tailwind attributes for popovers or commands, they are plain HTML.

## Check

1. Every overlay uses the element from the table, and any custom open state, outside click listener or z-index for it has a reason.
2. Keyboard pass. Open each one from the keyboard, Tab into it, close it with Escape, and confirm focus lands back on the button.
3. A screen reader announces the button's expanded state and the dialog's name.
4. Modal dialogs block the page and scroll, popovers do not, and stray clicks cannot discard a filled form.
5. In a browser without `closedby` or invoker commands, every dialog can still be opened and closed.

## Related

- [accessibility-keyboard-and-focus.md](accessibility-keyboard-and-focus.md), focus trap and dialog focus, what moves where on open and close.
- [accessibility-screen-readers-and-aria.md](accessibility-screen-readers-and-aria.md), menu and tooltip roles, the patterns a popover's content follows.
- [modern-css-platform.md](modern-css-platform.md), anchor positioning and starting-style, placing and animating these elements.
- [components-and-states.md](components-and-states.md), open and closed states, every state an overlay must show.
- [motion-principles.md](motion-principles.md), popover and dialog timing, durations and transform origin.
- [view-transitions-patterns-and-recipes.md](view-transitions-patterns-and-recipes.md), popover during a transition, keeping open overlays from flickering.
