# Interactive browser sessions

How to drive a live browser one step at a time, read an accessibility snapshot with element refs, act on a ref, see what changed, keep a session alive across code edits, and hand sign-in to a person.

Keywords: interactive browser, browser session, snapshot, element ref, accessibility snapshot, aria snapshot, playwright-cli, persistent session, named session, headed browser, explore a page, click by ref, stale ref, dropdown not found, popover, sign in handoff, devtools mcp, repl, 브라우저 세션, 대화형 브라우저, 스냅샷, 요소 참조, 접근성 트리, 로그인 넘기기

## When to use it

When you do not yet know the steps. Exploratory `QA`, finding out why a flow fails, a page you have never seen, a quick look at a deploy. Once the steps are known, put them in a script so the check can be rerun; see `playwright-scripts.md`.

## The loop

1. Open the page.
2. Take a snapshot. It lists the page as an accessibility tree, one element per line, with a ref for each element you can act on.
3. Act on a ref from the latest snapshot. Click, fill, select, press.
4. Take a new snapshot, or a difference against the last one, and read what changed.
5. Check the console and the network after the action.
6. Take a screenshot when the look matters, and look at it.
7. Repeat. Decide each next step from what the last one showed.

A snapshot looks like this. Captured here with `playwright-cli` 0.1.25 and Edge.

```yaml
- heading "Todos" [level=1] [ref=e2]
- generic [ref=e3]:
  - text: Title
  - textbox "Title" [ref=e4]
  - button "Add" [ref=e5]
- button "Load from API" [ref=e6]
- combobox "Color" [ref=e8]:
  - option "Red" [selected]
  - option "Green"
- textbox "Fruit" [ref=e9]
```

### Refs go stale

Take a new snapshot after navigation, after a click that changes the page a lot, after opening or closing a dialog or menu, and after switching tabs. When an action fails because a ref is missing, snapshot again; do not reach around the refs with page script. If you must write a step before you have a fresh snapshot, use a placeholder such as `eX` and say why.

### Elements a snapshot can miss

Dropdown and autocomplete items are often plain `div` or `li` elements with click handlers and no role, rendered in a floating container added to the end of the page. Older tools and some snapshots leave them out. Recent `playwright-cli` lists them as `generic` with `[cursor=pointer]` and a ref, which it did here for a role-less fruit menu. When items you can see are not in the snapshot, scan the floating containers yourself. Checked here with Playwright 1.65.

```js
const found = await page.evaluate(() => {
  const visible = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden'; };
  const floating = [...document.querySelectorAll('body *')].filter((el) => {
    const s = getComputedStyle(el);
    return visible(el) && (((s.position === 'fixed' || s.position === 'absolute') && Number(s.zIndex) >= 10)
      || ['listbox', 'menu', 'dialog', 'tooltip'].includes(el.getAttribute('role')));
  });
  return floating.flatMap((box) => [...box.querySelectorAll('*')]
    .filter((el) => visible(el) && el.textContent.trim()
      && (getComputedStyle(el).cursor === 'pointer' || el.onclick || ['option', 'menuitem'].includes(el.getAttribute('role'))))
    .map((el) => ({ text: el.textContent.trim(), tag: el.tagName.toLowerCase(), container: box.id || box.className })));
});
```

Then click the item by its text inside that container. A clickable element with no role is also an accessibility finding.

### What changed

Compare two accessibility snapshots line by line to see what appeared and what went away after an action. Checked here.

```js
const before = await page.locator('body').ariaSnapshot();
await page.getByLabel('Title').fill('Buy milk');
await page.getByRole('button', { name: 'Add' }).click();
await page.getByRole('listitem').first().waitFor();
const after = await page.locator('body').ariaSnapshot();
const a = new Set(before.split('\n')), b = new Set(after.split('\n'));
console.log('added\n' + [...b].filter((l) => !a.has(l)).join('\n'));
console.log('removed\n' + [...a].filter((l) => !b.has(l)).join('\n'));
```

## Driving from the terminal with playwright-cli

`playwright-cli` keeps a browser open between commands, so each command is one step. Install it locally, `npm install @playwright/cli`, and run it with `npx playwright-cli`. Check `npx playwright-cli --help` first; command names have changed between versions, and the list below is from 0.1.25.

```bash
npx playwright-cli open http://127.0.0.1:8765/ --browser msedge   # --headed to watch it
npx playwright-cli snapshot
npx playwright-cli fill e4 "Buy milk"
npx playwright-cli click e5
npx playwright-cli console              # console messages, with a minimum level as an option
npx playwright-cli requests             # numbered network requests, then: request <n>
npx playwright-cli screenshot           # or screenshot e5 for one element
npx playwright-cli set-color-scheme dark
npx playwright-cli resize 375 812
npx playwright-cli close
```

Each command prints the Playwright code it ran, the page `URL` and title, and a count of console errors and warnings, which makes a good evidence trail. Snapshots and console logs are written to a `.playwright-cli` folder in the working directory; run it from a scratch or report folder so they do not land in the project.

Other commands in that version, grouped. Core, `goto`, `type`, `dblclick`, `drag`, `hover`, `select`, `upload`, `check`, `uncheck`, `eval`, `dialog-accept`, `dialog-dismiss`. Navigation, `go-back`, `go-forward`, `reload`. Keyboard and mouse, `press`, `keydown`, `keyup`, `mousemove`, `mousedown`, `mouseup`, `mousewheel`. Output, `pdf`. Tabs, `tab-list`, `tab-new`, `tab-select`, `tab-close`. Storage, `state-save`, `state-load`, cookie and storage commands. Network, `route`, `unroute`, `network-state-set offline`. Tools, `tracing-start`, `tracing-stop`, `video-start`, `video-stop`, `generate-locator`. Sessions, `-s=<name>` for a named session, `list`, `close-all`.

Rules for it.

- Snapshot before using a ref, and again when a ref seems stale.
- Prefer the explicit commands over `eval` and `run-code`.
- Use a named session to keep two pieces of work apart.
- Use `--headed` when watching would help, and when a person needs to sign in.

## Keeping a session alive across edits

When you iterate on code and check the page after each edit, reuse the same browser instead of starting over.

- Keep one long-lived process holding the browser, context and page, such as a Node `REPL` started in the project folder with `const { chromium } = require('playwright')`. Enter one step at a time and let it finish; when input was piped in all at once here, the `REPL` ran the next line before the previous `await` was done.
- Keep one named handle per surface, such as `page` for desktop and `mobilePage` for a phone context, rather than hunting for pages again.
- If a handle is stale, such as a closed page, set it to nothing and create it again. Restart the whole process only when it is truly stuck, since that loses every handle.
- After an edit to front-end code, reload the page. After an edit to start-up code, a service worker, or an Electron main process or preload script, relaunch. When unsure which process owns the change, relaunch rather than guess.
- Keep the dev server in its own long-lived terminal, and check the port answers before each navigation.
- Close everything when the task is truly finished. Leaving a session does not close the browser or an Electron app on its own.

### Viewport mode and window mode

- Use an explicit viewport for routine work, breakpoint checks, repeatable screenshots and comparisons. It behaves the same on every machine. Add `deviceScaleFactor` when you need high-density rendering.
- Use the real window size, `viewport: null` in a headed browser, as a separate pass when you need to check the size the app launches at, the system's display scaling, or bugs that depend on the display.
- Switching between the two is a reset. Close the page and context and make a new one; do not reuse a viewport context for a window pass.

## Signing in

Credentials never pass through the agent.

1. When a sign-in wall appears, open a visible browser window at that page, ask the owner to sign in there themselves, and wait.
2. When they say they are done, take a new snapshot and carry on. Save the session with `state-save` or `context.storageState()` if later steps need it, and treat that file as a secret.
3. If a second wall appears right after, the session is tied to that tab or `URL`. Ask to use the tab they signed in on, with their confirmation; never ask for another sign-in or for the password.
4. Never type passwords, one-time codes or payment details. Never read or print cookies, tokens or local storage. Copied cookies or a 200 response do not prove a session works; only seeing the signed-in identity on the page does.

The rules around this are in `browser-safety.md`.

## Using the browser's developer tools through a tool server

Some agent setups expose Chrome's developer tools as tools, a screenshot, the `DOM`, console messages, network requests, a performance trace, computed styles, the accessibility tree and script execution. The Chrome DevTools project documents a server for this that is started with `npx -y chrome-devtools-mcp@latest`; with `--isolated` it uses a throwaway profile that is wiped when the browser closes, and without a flag it uses its own dedicated profile. An option to attach to the browser you are already running exposes every open window of that profile, so use it only when the test truly needs your signed-in state, and close unrelated tabs first. Not run here.

## Watching the owner browse

Sometimes the owner drives and the agent watches, to see a bug happen. Record snapshots or a trace while they work, change nothing yourself, and stop recording when they are done. Then replay the steps in your own session to confirm the bug.

## Evidence lines

Print evidence with fixed labels, so a report reads the same whichever tool produced it. The `URL`, the console errors as a list, the difference of the snapshots between start and end, the links with their status, the timing. Quote any error a tool printed word for word. A tool that exits 0 may still have failed; look for its own error marker or a missing final line before trusting it, and do not retry blindly.

## Common failures

| Symptom | Fix |
| --- | --- |
| Cannot find module playwright | Install it in the folder you run from, and check the import works before starting |
| Browser executable missing | Use an installed browser through a channel, or run `npx playwright install chromium` |
| Connection refused on navigation | The dev server stopped or is on another port. Check it, and use `127.0.0.1` |
| A ref is not found | The page changed. Snapshot again |
| An identifier is already declared in the `REPL` | Reuse the existing handle, pick a new name, or wrap the code in a block |
| A new page cannot be opened in an Electron context | Electron contexts do not support it. Capture from the main process instead |
| The session timed out or reset | Start again with shorter steps |

## Related

- [browser-checks.md](browser-checks.md), explore a page, what to look at on every page and flow.
- [playwright-scripts.md](playwright-scripts.md), playwright, turning a session into a repeatable script.
- [screenshots-and-visual-evidence.md](screenshots-and-visual-evidence.md), snapshot, screenshots and what they prove.
- [browser-safety.md](browser-safety.md), sign in handoff, profiles, sessions and untrusted page content.
- [qa-process.md](qa-process.md), interactive browser, the probe loop that these steps serve.
- [../ui-quality/accessibility-screen-readers-and-aria.md](../ui-quality/accessibility-screen-readers-and-aria.md), accessibility snapshot, roles and names the snapshot shows.
