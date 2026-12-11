# Accessibility, testing and audit

How to audit a page or a design for accessibility, which tools to run and what they miss, how to rate and report findings, and how to keep regressions out with CI.

Keywords: accessibility audit, a11y audit, axe, axe-core, pa11y, lighthouse, eslint-plugin-jsx-a11y, playwright axe, storybook a11y, wave, accessibility report, severity, ci accessibility, manual testing, vpat, 접근성 점검, 접근성 감사, 접근성 테스트, 접근성 진단, 웹 접근성 검사

## When to run an audit

- Before shipping any user facing change.
- When someone reports that a screen reader cannot read something or the keyboard gets stuck.
- When a page, a component library or a design is handed over.
- On a schedule for live products, since content and dependencies drift.

Building new UI from scratch is construction work. Use [accessibility-keyboard-and-focus.md](accessibility-keyboard-and-focus.md) and [accessibility-screen-readers-and-aria.md](accessibility-screen-readers-and-aria.md) while building, then return here to check.

## The audit in five phases

### 1. Scope

Name the pages, states and flows. Include the error, empty and loading states, the dialogs, and the logged in areas. State the target, which is WCAG 2.2 AA unless the owner said otherwise, and the browser and assistive tech pairs you will use.

### 2. Automated scan

Run tools first because they are cheap, then treat their output as a smoke test, not proof. Automated checks catch about a third of real problems, mostly missing names, missing alt, contrast, and invalid ARIA.

```bash
# axe rules from the command line (the axe-core package itself ships no CLI). Pin a version for repeatable results.
npx --yes @axe-core/cli http://localhost:3000 --exit
npx --yes @axe-core/cli http://localhost:3000 --dir ./a11y-reports --save axe.json

# pa11y runs HTML_CodeSniffer rules for WCAG2AA by default and can run axe too
npx --yes pa11y http://localhost:3000
npx --yes pa11y --runner axe http://localhost:3000
```

In the browser, run Lighthouse (Accessibility category), the axe DevTools extension, or WAVE, and open the Accessibility tree in devtools.

Static checks in the editor and CI catch issues before render.

- `eslint-plugin-jsx-a11y` for React and JSX (missing alt, click handlers without key handlers, invalid ARIA, positive tabindex).
- `eslint-plugin-vuejs-accessibility` for Vue.
- Angular ESLint template accessibility rules (`@angular-eslint/template`), which replaced the old codelyzer rules.
- The Svelte compiler prints accessibility warnings at build time.

For every automated finding, open the element and confirm it is real before you report it. Tools raise false positives on text over images, on hidden content, and on custom widgets.

A scanner that fails to run must never count as a clean result. If a tool errors out or produces no report, say so.

### 3. Manual passes

Keyboard. Follow the test script in [accessibility-keyboard-and-focus.md](accessibility-keyboard-and-focus.md).

Screen reader. Follow the checks in [accessibility-screen-readers-and-aria.md](accessibility-screen-readers-and-aria.md), with a named browser and reader pair.

Visual.

1. Contrast for text (4.5 to 1, large 3 to 1) and for controls and graphics (3 to 1), on the rendered page, in every state including hover, focus, disabled and placeholder.
2. Zoom to 200 percent. Nothing overlaps or is cut off.
3. Set the viewport to 320 CSS pixels. No sideways scrolling except tables, maps and diagrams.
4. Apply text spacing overrides (line height 1.5, paragraph spacing 2, letter spacing 0.12, word spacing 0.16) and look for clipping.
5. Turn on forced colors (Windows contrast themes, or the devtools Rendering pane emulation of `forced-colors: active`). Focus rings, borders, icons and selected states must remain visible.
6. Turn on reduced motion (OS setting, or devtools emulation of `prefers-reduced-motion: reduce`). Large motion and parallax stop.
7. Grayscale screenshot. Meaning carried only by color shows up as lost information.

Content and forms.

1. Page title and `lang`.
2. Headings outline and link text out of context.
3. Every field has a visible label, required state shown in text, errors specific and tied to the field, an error summary that takes focus, and `autocomplete` on personal fields.
4. Media has captions, transcripts and pause controls. Nothing autoplays with sound.
5. Time limits can be extended. Login allows paste and password managers.
6. Empty states say what to do, not a blank screen.

Design files, before code. Check contrast of every text and control pair from the spec, touch target sizes, the documented keyboard order and focus states, the alt text and labels in the handoff, and that no meaning rides on color alone. Fixing a design is cheaper than fixing code.

### 4. Fix

1. Fix the root cause in markup first. Swap a `div` for a `button`, add the `label`, write the `alt`.
2. Add ARIA only when HTML cannot express the pattern.
3. Re-run the automated check and the manual check that found the issue. Check that nothing near it regressed.

### 5. Report

Map every finding to a WCAG criterion. Findings that map to none are recommendations. Name the tool or the pair that reproduces each one.

## Severity

Sources used three scales. This one merges them, ranked by user impact and legal risk rather than how easy a finding was to detect.

| Severity | Meaning | Examples | Action |
|---|---|---|---|
| Critical | Blocks a task for a group of users | Keyboard trap, unlabeled required fields, `div` buttons, missing alt on information images, a screen reader cannot complete checkout | Fix now, block release |
| Serious (High, Major) | Content very hard to reach or understand | Low contrast text, missing form labels, no heading structure, errors not announced | Fix before release |
| Moderate (Medium) | Confusion or extra effort | Skipped heading level, redundant ARIA, vague link text | Fix this cycle |
| Minor (Low) | Small best practice gap | Missing `lang` on an inner passage, live region placement | Schedule |
| Info | Enhancement, not a violation | An extra label that improves clarity | Consider |

## Report template

```markdown
## Accessibility audit: <page or flow>
Standard: WCAG 2.2 AA. Date: <date>. Pairs tested: <NVDA 2024 with Firefox, VoiceOver with Safari 18>. Tools: <axe CLI version, pa11y version, Lighthouse>.

### Summary
Critical <n>, Serious <n>, Moderate <n>, Minor <n>. Not tested: <what and why>.

### Scorecard
| Area | Status | Notes |
|---|---|---|
| Keyboard | Pass, Fail or Partial | |
| Screen reader | | |
| Contrast | | |
| Forms and errors | | |
| Structure and content | | |
| Zoom, reflow and spacing | | |
| Motion and media | | |

### Findings
#### [Critical] <title>
- Criterion: 2.1.1 Keyboard (A)
- Location: src/components/Card.tsx:12, or the page and element
- What happens and who it affects: <user impact, which assistive tech>
- Reproduce: <tool or steps>
- Fix: <specific change, with a short code example>
- Verified: <yes, with what, or manual and untested>

### Contrast table
| Element | Foreground | Background | Ratio | Needed | Pass |

### Keyboard table
| Element | Tab order | Enter or Space | Escape | Arrows |

### Screen reader table
| Element | Announced as | Problem |

### What works well
### Recommendations
```

A short per file scan format also works for code reviews. Group by severity and give file and line, the offending code, the criterion with its level, and the exact fix.

## Worked example

Before.

```tsx
function ProductCard({ product }) {
  return (
    <div onClick={() => navigate(`/product/${product.id}`)}>
      <img src={product.image} />
      <div style={{ color: '#aaa', fontSize: '12px' }}>{product.name}</div>
      <span style={{ color: '#999' }}>${product.price}</span>
    </div>
  );
}
```

Findings. 1.1.1 missing alt (Critical). 2.1.1 clickable `div` with no keyboard access (Critical). 1.4.3 `#aaa` on white is 2.32 to 1 and `#999` is 2.85 to 1, both under 4.5 (Serious). 4.1.2 the control has no role and no name (Serious).

After.

```tsx
function ProductCard({ product }) {
  return (
    <a href={`/product/${product.id}`} className="product-card">
      <img src={product.image} alt={product.imageAlt ?? ''} />
      <span className="name" style={{ color: '#595959' }}>{product.name}</span>
      <span className="price" style={{ color: '#767676' }}>${product.price}</span>
    </a>
  );
}
```

The link's name now comes from its visible text, which keeps 2.5.3 Label in Name intact. The image alt is empty when the product name already says the same thing.

## Automated tests in the suite

Playwright with axe.

```ts
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('checkout has no detectable WCAG A or AA violations', async ({ page }) => {
  await page.goto('/checkout');
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(results.violations).toEqual([]);
});
```

Also scan each important state (dialog open, error shown, empty list), not only the first load. Unit level options are `jest-axe` or `vitest-axe` with Testing Library, and the Storybook accessibility addon, which runs axe on every story.

Testing Library queries such as `getByRole('button', { name: 'Save' })` double as accessibility checks, since they fail when the role or name is wrong. Prefer them over test ids.

## CI gates

Fail the build on Critical and Serious findings. Report the rest.

```yaml
# .github/workflows/a11y.yml
name: Accessibility
on: [pull_request]
jobs:
  a11y:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22 }
      - run: npm ci
      - run: npm run build && (npm run start &) && npx --yes wait-on http://localhost:3000
      - run: npx --yes @axe-core/cli http://localhost:3000 --exit
      - run: npx playwright install --with-deps && npx playwright test tests/a11y
```

Other options are `pa11y-ci` with a list of URLs, and Lighthouse CI with an accessibility score assertion. A score is a smoke signal. A green 100 does not mean the page is usable with a screen reader.

A pre-commit hook can run the linter on staged files only. Keep it fast or people will skip it.

## Excuses and the answer

| Excuse | Answer |
|---|---|
| We will fix it later | Debt compounds across components and can create legal exposure. Audit before shipping. |
| The tools found nothing | Tools cannot prove keyboard or screen reader behavior. Manual passes are required. |
| Screen reader users are few | Accessibility is a requirement, not a usage share. Keyboard paths, captions and clear structure help everyone. |
| It is an internal tool | Employees and contractors with disabilities need it, and the same laws apply. |
| I will add aria-label everywhere | ARIA is a bridge. Semantic HTML first. Extra ARIA often makes things worse. |
| The design system handles it | It gives accessible parts. How you put them together decides the result. |

## What generated UI gets wrong most often

Check these first in any code an AI or a template produced. Clickable `div` and `span` elements. Missing alt. Color only states. `outline: none` with no replacement. Icon buttons with no name. No `h1`, or several. Inputs with only a placeholder. No focus handling in dialogs. No live region for status and errors. Fixed pixel heights that clip at 200 percent zoom.

## Done when

- The automated scan shows no Critical or Serious findings, and every scan actually ran.
- Every control works with Tab, Enter, Space, Escape and arrows as its pattern expects, focus is visible, and focus order matches visual order.
- Headings, landmarks and links were checked with a named screen reader pair, or marked manual and untested.
- Contrast passes in every state, forms have labels and announced errors, images have the right alt.
- The page works at 200 percent zoom and 320 pixels wide.
- Targets meet 24 by 24 CSS pixels or an exception.
- The report lists what was not tested.

## Related

- [accessibility-wcag-22.md](accessibility-wcag-22.md), wcag criteria, the full list to audit against.
- [accessibility-keyboard-and-focus.md](accessibility-keyboard-and-focus.md), keyboard testing, the keyboard script.
- [accessibility-screen-readers-and-aria.md](accessibility-screen-readers-and-aria.md), screen reader testing, readers and keys.
- [accessibility-by-framework.md](accessibility-by-framework.md), lint rules and fixes, per framework.
- [browser-qa-of-ui.md](browser-qa-of-ui.md), browser qa, rendered checks and screenshots in the same pass.
- [design-audit-checklist.md](design-audit-checklist.md), design audit, the wider visual audit that includes accessibility items.
