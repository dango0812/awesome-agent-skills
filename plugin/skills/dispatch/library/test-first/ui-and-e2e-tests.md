# UI and end-to-end tests

How to write component tests and browser end-to-end tests that find elements the way users do, wait for conditions instead of time, stay independent, and catch real regressions.

Keywords: component test, ui test, testing library, getbyrole, user-event, jsdom, end to end test, e2e test, playwright test, cypress, locator, web-first assertion, auto-wait, storagestate, webserver, visual regression, toHaveScreenshot, page.route, 컴포넌트 테스트, UI 테스트, E2E 테스트, 종단 간 테스트, 플레이라이트, 셀렉터, 시각적 회귀 테스트

## Which kind for which behavior

| Behavior | Kind |
|---|---|
| A formatter, a validator, a reducer, a hook's logic | unit test, no DOM |
| A component's states and interactions (empty, loading, error, filled, disabled, validation messages) | component test in a simulated DOM or a browser component mode |
| A whole flow across pages, with the real server and real routing | end-to-end test in a real browser, only for critical flows |
| How it looks | visual comparison, sparingly, or a person looking at screenshots. See `../verify-work/screenshots-and-visual-evidence.md` |
| Whether it is accessible | automated checks plus keyboard and screen reader checks. See `../ui-quality/accessibility-testing-and-audit.md` |

Write end-to-end tests after the behavior works, not as the first red. They are too slow for the red, green rhythm. Drive the behavior with unit and component tests, then add one browser test per critical flow.

## Finding elements

Find elements the way a user or assistive technology does. This makes tests resilient to markup changes and checks accessibility for free.

Priority, from best to last resort.

1. By role and accessible name. `getByRole('button', { name: 'Create' })`.
2. By label. `getByLabelText('Email')` in Testing Library, `getByLabel('Email')` in Playwright.
3. By placeholder, then by visible text, then by display value.
4. By alt text or title.
5. By test ID. Only when nothing a user perceives identifies the element, and then a stable, meaningful one.

Never by `CSS` class, `XPath` or DOM position. Those change with styling and layout.

If an element cannot be found by role or label, that is often an accessibility bug. A button made of a `div`, an input with no label. Fix the markup rather than adding a test ID.

Hidden elements are not found by role. In a verified test, an alert with the `hidden` attribute was not found by `getByRole('alert')` until the code showed it. That is the right behavior. Assert what the user can perceive.

## Component tests

Verified with Vitest 5, jsdom, Testing Library DOM 10 and user-event 14.

```js
// @vitest-environment jsdom
import { test, expect } from 'vitest';
import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';

test('submits the trimmed title', async () => {
  const user = userEvent.setup();
  const submitted = [];
  mountTaskForm((value) => submitted.push(value));   // render the component under test
  await user.type(screen.getByRole('textbox', { name: 'Title' }), '  Buy milk ');
  await user.click(screen.getByRole('button', { name: 'Create' }));
  expect(submitted).toEqual([{ title: 'Buy milk' }]);
});

test('shows an error for an empty title', async () => {
  const user = userEvent.setup();
  mountTaskForm(() => { throw new Error('should not submit'); });
  await user.click(screen.getByRole('button', { name: 'Create' }));
  expect(screen.getByRole('alert').textContent).toBe('Title is required');
});
```

With a framework, use its Testing Library package (`@testing-library/react`, `vue`, `svelte`, `angular`) and its `render`. The queries are the same.

- Prefer `user-event` over `fireEvent`. It types key by key, focuses, and fires the events a real user causes.
- For async UI, use `findBy*` queries or `waitFor`, which retry until a timeout. Never a fixed sleep.
- A simulated DOM has no layout, no real `CSS` and no real scrolling. Anything about size, position, overflow or visibility from stylesheets needs a real browser.
- Assert the rendered result, not component internals, state variables or how many times something rendered.
- The `onSubmit` spy above is fine, since the call to the parent is the component's contract. Asserting internal method calls is not.
- Cover each state. Empty, loading, error, long content, disabled, and the validation message for each rule.

## End-to-end tests with Playwright

Verified with `@playwright/test` 1.65, using the installed Microsoft Edge through `channel: 'msedge'`, so no browser download was needed.

```js
// playwright.config.mjs
import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './e2e',
  use: { baseURL: 'http://127.0.0.1:4173', channel: 'msedge', trace: 'on-first-retry' },
  webServer: { command: 'npm run start:test', url: 'http://127.0.0.1:4173', reuseExistingServer: !process.env.CI },
});
```

```js
// e2e/tasks.spec.mjs
import { test, expect } from '@playwright/test';

test('a user can add a task', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Title').fill('Buy milk');
  await page.getByRole('button', { name: 'Add task' }).click();
  await expect(page.getByRole('list', { name: 'Tasks' }).getByRole('listitem')).toHaveText(['Buy milk']);
});
```

The page in that run added the item after a 300 ms delay. The test passed twenty of twenty repeated runs with no explicit wait, because locators and `expect` assertions retry until their timeout.

### Rules for browser tests

- Web-first assertions. `await expect(locator).toHaveText(...)`, `toBeVisible()`, `toHaveURL(...)`. They wait. A plain `expect(await locator.textContent())` reads once and flakes.
- No `waitForTimeout` except to show a bug. Wait for a locator, a `URL`, a response (`page.waitForResponse`) or a load state.
- `webServer` in the config starts the app before the tests and waits for its `URL`. Point it at a production-like build when you can.
- Each test gets a fresh browser context, so cookies and storage do not leak. Do not make one test depend on another.
- Log in once and reuse the session. A setup project logs in and saves `storageState` to a file, and the other tests load it. Never type real passwords into tests, use a test account from environment variables.
- Create test data through the `API` or a seed script, not through the UI of another flow. Clean it up after, or make it unique per test.
- Filter lists by content when items have no accessible name, such as `page.getByRole('listitem').filter({ hasText: /buy groceries/i })`.
- Mock only third parties. `page.route('**/api/quote', (route) => route.fulfill({ status: 503, body: 'down' }))` is a good way to show the error state when an outside service fails (verified). Do not mock your own backend in an end-to-end test, or it is no longer end to end.
- Keep traces for failures. `trace: 'on-first-retry'` or `'retain-on-failure'`, then open them with `npx playwright show-trace`.
- Run the flows that matter on the browsers your users use, with projects for Chromium, Firefox, WebKit and a mobile viewport when the product needs them.

### Useful runner flags

`-g "title"` to run by name, `--project=chromium`, `--repeat-each=N` to hunt flakes, `--workers=1` to rule out parallel interference, `--last-failed` to rerun failures, `--ui` and `--debug` to watch a run. All checked against `npx playwright test --help` for 1.65.

## Visual comparisons

`await expect(locator).toHaveScreenshot('heading.png')` compares with a stored image. Verified behavior on 1.65: the first run fails and writes the actual image as the new baseline, the next run passes.

- Baselines are per platform. The stored name carried a `-win32` suffix here, so a baseline made on Windows will not match a Linux CI runner. Make baselines in the same environment as CI, often a container.
- Mask or freeze what changes, such as times, avatars and animations (`mask`, `animations: 'disabled'`).
- Compare small, stable regions, not whole pages that change for unrelated reasons.
- Review every baseline update as a code change.

## Cypress and others

Cypress, WebdriverIO and Selenium follow the same rules. Find by role or label (Cypress uses Testing Library through `@testing-library/cypress`), rely on built-in retrying assertions, avoid fixed waits, isolate tests, and seed data through the `API`. Use the tool the repo already has. None of these were run here.

## Checking a page by hand versus a test

A test runs on every change. A manual browser check proves the current state once. Both have a place. Before calling work done, also open the page and use it. See `../verify-work/browser-checks.md`. When a manual check finds a bug, turn it into a test. See `bug-regression-tests.md`.

## Related

- [test-levels.md](test-levels.md) shares "e2e, component test". Where these tests sit in the suite.
- [flaky-tests.md](flaky-tests.md) shares "auto-wait, fixed sleep". The most common cause of browser test flakes.
- [test-data-and-fixtures.md](test-data-and-fixtures.md) shares "seed data". Data for end-to-end runs.
- [../verify-work/playwright-scripts.md](../verify-work/playwright-scripts.md) shares "playwright, locator". Scripts that check a page once rather than tests that stay in the suite.
- [../verify-work/browser-checks.md](../verify-work/browser-checks.md) shares "browser test". Using the page by hand before calling it done.
- [../ui-quality/accessibility-testing-and-audit.md](../ui-quality/accessibility-testing-and-audit.md) shares "playwright axe, accessibility test". Automated accessibility checks in the suite.
