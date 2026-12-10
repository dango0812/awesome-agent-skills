# Playwright scripts for checking a web app

How to write a Playwright script, in JavaScript or Python, that opens the app, walks a flow, collects console, network and screenshot evidence, and exits non-zero on any problem, with the server started and stopped around it.

Keywords: playwright, playwright script, browser automation, headless browser, e2e check, end to end, locator, getbyrole, selectors, wait for response, networkidle, webserver, dev server, test server lifecycle, route mock, offline, device emulation, storage state, trace viewer, toHaveScreenshot, python playwright, 플레이라이트, 브라우저 자동화, 자동화 스크립트, 셀렉터, 대기 처리, 서버 실행, 화면 테스트

## Setup

Install the library where you will run the script, not globally.

```bash
npm install playwright                 # the library
npm install -D @playwright/test        # the test runner, when you want expect() and a config
```

A script can use a browser already installed on the machine through a channel, `chrome` or `msedge`, so nothing needs downloading. Otherwise run `npx playwright install chromium` once. To keep downloaded browsers inside a project or a scratch folder, set `PLAYWRIGHT_BROWSERS_PATH` to that folder for both the install and the run.

For Python, `pip install playwright` inside a virtual environment, then either use a channel or run `playwright install chromium`.

Every snippet on this page was run on Windows with Playwright 1.65 for Node 24 and Playwright 1.65 for Python 3.12, using the installed Edge through `channel: 'msedge'`, against a small local page.

## The check script

One script, one flow, evidence collected as it goes, a non-zero exit when anything is wrong.

```js
// check.mjs, run with: node check.mjs
import { chromium } from 'playwright';

const BASE = process.env.BASE_URL ?? 'http://127.0.0.1:8765';
const problems = [];

const browser = await chromium.launch({ channel: 'msedge' }); // drop channel to use the downloaded Chromium
const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
const page = await context.newPage();

// Listeners go on before the first goto, or load-time errors are missed.
page.on('console', (msg) => {
  if (msg.type() === 'error' || msg.type() === 'warning') problems.push(`console ${msg.type()}: ${msg.text()}`);
});
page.on('pageerror', (err) => problems.push(`uncaught: ${err.message}`));
page.on('requestfailed', (req) => problems.push(`request failed: ${req.method()} ${req.url()} ${req.failure()?.errorText}`));
page.on('response', (res) => { if (res.status() >= 400) problems.push(`http ${res.status()}: ${res.url()}`); });

try {
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });

  // Empty submit shows the rule and adds nothing.
  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByRole('status').filter({ hasText: 'Title is required' }).waitFor();

  // Happy path, reading back the value that was set.
  await page.getByLabel('Title').fill('Buy milk');
  if (await page.getByLabel('Title').inputValue() !== 'Buy milk') throw new Error('fill did not stick');
  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByRole('listitem').filter({ hasText: 'Buy milk' }).waitFor();

  // A click that fires a request. Wait for that response, not for a fixed time.
  const [res] = await Promise.all([
    page.waitForResponse((r) => r.url().endsWith('/api/data.json')),
    page.getByRole('button', { name: 'Load from API' }).click(),
  ]);
  console.log('api', res.status(), await res.json());

  await page.screenshot({ path: 'shots/after-flow.png' });
} finally {
  await browser.close();
}

console.log(problems.length ? 'PROBLEMS\n' + problems.join('\n') : 'CLEAN');
process.exitCode = problems.length ? 1 : 0;
```

On the lab page it caught a console warning, a 404 for a missing `API` file and a missing favicon, and exited 1. A favicon 404 is a real finding too.

The same in Python, with the sync `API`.

```python
from playwright.sync_api import sync_playwright

problems = []
with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")  # headless by default
    page = browser.new_page()
    page.on("console", lambda m: problems.append(f"console {m.type}: {m.text}") if m.type in ("error", "warning") else None)
    page.on("pageerror", lambda e: problems.append(f"uncaught: {e}"))
    page.goto("http://127.0.0.1:8765/")
    page.wait_for_load_state("networkidle")
    page.screenshot(path="inspect.png", full_page=True)
    print("buttons", [b.inner_text() for b in page.get_by_role("button").all()])
    page.get_by_label("Title").fill("Buy milk")
    page.get_by_role("button", name="Add").click()
    page.get_by_role("listitem").filter(has_text="Buy milk").wait_for()
    browser.close()
print("\n".join(problems) or "clean")
```

Always close the browser, in a `finally` block or a `with` block.

## Reconnaissance, then action

On a dynamic app, do not guess selectors from the source.

1. Open the page and wait for it to settle, for the network to go quiet or for a known element.
2. Take a full-page screenshot, read `page.content()`, list candidates such as `page.getByRole('button').all()`, or read the accessibility snapshot with `page.locator('body').ariaSnapshot()`.
3. Pick selectors from what is really rendered.
4. Act with them.

## Choosing selectors

In this order, most robust first.

1. Role and accessible name, `page.getByRole('button', { name: 'Save' })`.
2. Label, `page.getByLabel('Email')`.
3. Visible text, `page.getByText('Banana', { exact: true })`, scoped to a container when the text repeats.
4. A test id the project already uses, `page.getByTestId('cart-total')`.
5. `CSS` or an id, last, because markup changes.

If a control cannot be found by role, that is often an accessibility bug worth reporting, not only a selector problem. Custom dropdowns built from plain `div` elements with click handlers have no role; open them, then find the items by text inside the menu container.

```js
await page.getByLabel('Fruit').click();
await page.locator('#menu').getByText('Banana', { exact: true }).click();
```

## Waiting

- Locator actions wait for the element to be visible, enabled and stable on their own. Do not add sleeps in front of them.
- Wait for the thing you need. `locator.waitFor()`, `page.waitForResponse(...)`, `page.waitForURL(/dashboard/)`, or an `expect(...)` assertion, which retries until its timeout.
- Start waiting before the action that triggers it, as in `Promise.all([page.waitForResponse(...), button.click()])`, or the event can fire before you listen.
- `waitUntil: 'networkidle'` is useful before a first look at a dynamic page. It never settles on pages that poll or hold a socket open, so prefer waiting for a specific element there.
- A fixed `waitForTimeout` hides races and slows every run. Use it only to let an animation finish before a screenshot, and say so.

## Common interactions

Checked here.

```js
// A native dialog. Register the handler before the click that opens it.
page.once('dialog', async (d) => { console.log(d.type(), d.message()); await d.accept(); });
await page.getByRole('button', { name: 'Delete all' }).click();

// A native select, by label, then read it back.
await page.getByLabel('Color').selectOption({ label: 'Green' });
console.log(await page.getByLabel('Color').inputValue()); // g

// A link that opens a new tab.
const [popup] = await Promise.all([page.context().waitForEvent('page'), page.click('#pop')]);
await popup.waitForLoadState();

// A download.
const [download] = await Promise.all([page.waitForEvent('download'), page.click('#dl')]);
await download.saveAs('shots/' + download.suggestedFilename());

// Keyboard, and which element has focus.
await page.keyboard.press('Tab');
console.log(await page.evaluate(() => document.activeElement?.id));
```

Also useful, from the same `API`. `locator.setInputFiles('file.pdf')` for uploads, `page.frameLocator('iframe#pay')` to reach inside a frame, `locator.press('Enter')` to press a key on an element, `locator.hover()`, `locator.check()`.

## Emulating devices and preferences

```js
import { chromium, devices } from 'playwright';
const { defaultBrowserType, ...iphone } = devices['iPhone 13'];  // the profile names webkit; drop it to use Chromium
const ctx = await browser.newContext(iphone);                    // viewport 390 by 664, touch, mobile user agent
const page = await ctx.newPage();
await page.getByRole('button', { name: 'Add' }).tap();           // tap needs hasTouch, which the profile sets

await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
```

A generic phone without a profile is `browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })`. Device emulation in Chromium is not Safari; for WebKit behavior run `webkit` after `npx playwright install webkit`, and for the real thing use a phone. See `mobile-qa.md`.

## Mocking responses and going offline

Feed the page worst-case data, empty answers or errors at the network boundary, without touching any server.

```js
await page.route('**/api/data.json', (route) =>
  route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ items: [] }) }));
await page.route('**/api/missing.json', (route) => route.abort());
await context.setOffline(true);   // fetch now fails with "Failed to fetch" in Chromium
```

## Errors from the first script on the page

`page.on('console')` sees everything once attached. When a page's own early script logs errors before you can attach, or when driving a session you did not start, install a collector that runs before any page script.

```js
await page.addInitScript(() => {
  window.__errs = [];
  const orig = console.error;
  console.error = (...a) => { window.__errs.push(a.map(String).join(' ')); orig.apply(console, a); };
  addEventListener('error', (e) => window.__errs.push('uncaught: ' + e.message));
  addEventListener('unhandledrejection', (e) => window.__errs.push('unhandled rejection: ' + (e.reason?.message ?? e.reason)));
});
await page.goto(BASE);
console.log(await page.evaluate(() => window.__errs));
```

This catches console errors and uncaught errors. It does not see failed resource loads, which the browser reports on its own; use the network listeners for those.

## Checking links on a local target

```js
const links = await page.evaluate(() => [...new Set([...document.querySelectorAll('a[href]')].map((a) => a.href))]
  .filter((h) => new URL(h).origin === location.origin && !/logout|signout|sign-out|delete|remove|cancel|unsubscribe/i.test(h)));
for (const l of links) {
  const res = await page.request.head(l).catch((e) => ({ status: () => 'error ' + e.message }));
  console.log('link', res.status(), l);
}
```

`page.request` shares the context's cookies, which is why this is for local targets only. Some servers answer `HEAD` with 405; retry those with `GET` before calling them broken.

## Page timing and the slowest resources

Stringify inside the page; performance entries serialize to an empty object otherwise.

```js
console.log(await page.evaluate(() => {
  const n = performance.getEntriesByType('navigation')[0];
  return JSON.stringify({ ttfb: Math.round(n.responseStart), domContentLoaded: Math.round(n.domContentLoadedEventEnd), load: Math.round(n.loadEventEnd) });
}));
console.log(await page.evaluate(() => JSON.stringify(performance.getEntriesByType('resource')
  .map((r) => ({ name: r.name.split('/').pop(), type: r.initiatorType, bytes: r.transferSize, ms: Math.round(r.duration) }))
  .sort((x, y) => y.ms - x.ms).slice(0, 10))));
```

One load is not a benchmark. Repeated runs, baselines and budgets are in `../experiment-loop/web-page-benchmark.md`.

## Sessions, sign-in and traces

- `context.storageState({ path: 'state.json' })` saves cookies and local storage after the owner signs in by hand in a headed window, and `browser.newContext({ storageState: 'state.json' })` reuses them. The file holds live session tokens; keep it out of version control and delete it after.
- `chromium.launchPersistentContext('./profile-qa', { channel: 'msedge' })` keeps a whole separate profile between runs. Never point it at the owner's everyday profile. See `browser-safety.md`.
- `context.tracing.start({ screenshots: true, snapshots: true })` and `context.tracing.stop({ path: 'trace.zip' })` record every step; open it with `npx playwright show-trace trace.zip`.
- `npx playwright codegen <url>` records clicks as code, a quick way to find selectors.

## Server lifecycle

The script needs the app running and must not leave servers behind.

With the test runner, let the config own the server. Checked here, the server started, the tests ran, and the server stopped.

```js
// playwright.config.mjs
import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests',
  use: { baseURL: 'http://127.0.0.1:8766', channel: 'msedge', trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  webServer: {
    command: 'npm run dev -- --port 8766',     // the project's own command
    url: 'http://127.0.0.1:8766/',
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
```

`webServer` also takes an array, for a back end and a front end together.

Without the runner, start the server yourself, wait for the port, run the script, and stop the server in a trap so it dies even when the script fails.

```bash
npm run dev -- --port 5173 > server.log 2>&1 &
server=$!
trap 'kill $server 2>/dev/null' EXIT
for i in $(seq 1 30); do curl -fsS -o /dev/null --max-time 2 http://127.0.0.1:5173/ && break; sleep 1; done
BASE_URL=http://127.0.0.1:5173 node check.mjs
```

Some dev commands start child processes that outlive the parent you killed. Check the port is free afterwards, and stop only processes you started.

## As a test with expect

```js
import { test, expect } from '@playwright/test';

test('adds a todo and keeps the console clean', async ({ page }) => {
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await page.getByLabel('Title').fill('Buy milk');
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByRole('listitem')).toHaveText(['Buy milk']);
  await expect(page.getByRole('status')).toHaveText('Added Buy milk');
  expect(errors).toEqual([]);
});
```

Run with `npx playwright test`. Here it failed on the favicon 404, which is the point of the last line. Visual comparison with `toHaveScreenshot` is in `screenshots-and-visual-evidence.md`. Writing a lasting end-to-end suite belongs to `test-first`.

## Electron apps

Playwright can launch an Electron app with `_electron.launch({ args: ['.'] })` and take its first window with `firstWindow()`. Reload the window for renderer changes and relaunch the app for main process, preload or startup changes. An Electron window has no default viewport, so check the size it launches at before resizing anything. Not run here, since no Electron app was available.

## Things that make a script lie

- Values returned from `page.evaluate` must be serializable. A call made for its side effect that returns an object with cycles still did the side effect and then threw. Return `true` or a string.
- An empty result after an action is about the selector until the screenshot says otherwise.
- A run can pass because it took a skip branch. Log which branch ran.
- A green script with no assertions proves only that nothing threw.
- `page.evaluate` that sets state is staging, not user input. Sign off with real clicks and typing.

## Related

- [browser-checks.md](browser-checks.md), browser testing, what to check on each page.
- [interactive-browser-sessions.md](interactive-browser-sessions.md), playwright, driving a page step by step instead of a script.
- [screenshots-and-visual-evidence.md](screenshots-and-visual-evidence.md), toHaveScreenshot, screenshots and visual comparison.
- [browser-safety.md](browser-safety.md), storage state, profiles, sessions and what a script must not touch.
- [api-cli-and-job-checks.md](api-cli-and-job-checks.md), wait for response, checking the `API` behind the page directly.
- [worst-case-inputs.md](worst-case-inputs.md), route mock, the data to feed through a mocked response.
- [../experiment-loop/web-page-benchmark.md](../experiment-loop/web-page-benchmark.md), playwright, measuring page loads properly.
- [../test-first.md](../test-first.md), e2e check, turning a check into a lasting end-to-end test.
- [../test-first/ui-and-e2e-tests.md](../test-first/ui-and-e2e-tests.md), e2e check, lasting browser tests with selectors and waits.
