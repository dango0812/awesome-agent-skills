# Browser QA of a UI

How to check a built screen in a real browser for finish before anyone calls it done, with a source pass for unfinished work, a state matrix, measured rendered checks, a build loop while you work, and a signed finish sheet.

Keywords: browser qa, ui qa, design qa, finish gate, done check, rendered audit, state matrix, unfinished work, placeholder copy, dead link, inert handler, measured contrast, focus visible, focus not obscured, reflow 320, target size 24, accessible name, tab pass, build loop, sign off, ui regression, 디자인 QA, 화면 검수, 렌더링 점검, 완료 기준, 상태 매트릭스, 명도 대비 측정, 포커스 표시, 브라우저 검수, 출시 전 점검

## When to use it

A screen, page or component is about to be called done, handed off or shipped. Or a generated interface looks generic or half finished. This gate checks the build, not the design file and not the taste.

Screens get reviewed as one populated, happy path screenshot. Then they ship with a button wired to an empty function, lorem ipsum in the empty state, no error state, and a focus ring someone removed. Each pass below catches one class of these before a user does.

Where the neighbors sit.

- Proving the page works, flows, console, network, widths and keyboard, is `verify-work`. Its mechanics are in [../verify-work/browser-checks.md](../verify-work/browser-checks.md), [../verify-work/playwright-scripts.md](../verify-work/playwright-scripts.md) and [../verify-work/screenshots-and-visual-evidence.md](../verify-work/screenshots-and-visual-evidence.md). This file adds the finish and design layer on top.
- A graded design audit of a live site with a fix loop is [design-review-live-audit.md](design-review-live-audit.md).
- A source diff review is [../code-review/ui-diff-review.md](../code-review/ui-diff-review.md).

## The rules

1. A state nobody wrote down was not built. Unlisted counts as missing.
2. Measure the render, not the `CSS`. Contrast on the real background beats a declared color pair.
3. Broken blocks. A template default only warns, because the brief may ask for that look. Never block on taste.
4. A waiver names the `WCAG` exception it relies on, or a ticket. A waiver with no reason is rejected.
5. Unverified is not pass. Text on a gradient, or focus you could not prove, is checked by hand and reported as unverified until then.
6. This is not an accessibility conformance claim. It covers what can be measured. A screen reader pass and a source accessibility scan cover the rest ([accessibility-testing-and-audit.md](accessibility-testing-and-audit.md)).
7. Run the checks before giving an opinion, and quote what they printed. Say "the Send button's handler is an empty function", not "the interactions feel incomplete".

## What to ask for first

Not "does it look good?" but "show me the empty state, the error state and the 320 pixel view." Then gather four things.

- The source folder of the screen.
- A running `URL`, local if possible.
- Which surfaces load data, which are forms, and which start async actions.
- The brief, if any. It decides whether a gradient is a choice or a default.

With no running `URL`, do the source pass and the state matrix, say the rendered pass is still owed, and do not call the screen done. Headless with nobody to ask, draft the state matrix from the source yourself, mark as done only what you can see, and state that in the report.

## Pass 1. Source, for unfinished work

Look for scaffolding that looks finished in every screenshot.

| Finding | What it looks like | Impact |
| --- | --- | --- |
| Inert handler | `onClick={() => {}}`, `onClick={undefined}`, a handler that only logs or alerts, `@click=""`, a `TODO` inside the handler | Blocks |
| Dead link | `href="#"`, `href=""`, `href="javascript:..."` with no handler. If it performs an action it should be a `<button>` | Blocks |
| Placeholder copy | lorem ipsum, TODO, TBD, `[Insert ...]`, "your text here", `$XX`, "Coming soon". Empty and error states are where it survives | Blocks |
| Focus removed | `outline: none` or Tailwind `outline-none` with no `:focus-visible`, ring or box shadow in its place. The most common way to fail `WCAG` 2.4.7 | Blocks |
| Button with no action | A `<button>` with no handler, no submit or reset type and no enclosing form | High, not a blocker, since it is often wired elsewhere through a ref or a parent handler |
| Sample data | Fake names, round numbers, demo rows left in | Warns |
| Token drift | Many raw hex values in component files, outside files named tokens, theme, colors or the Tailwind config. More than about 12 means the screen drifted from the system | Warns |

These searches find the blocking patterns. Checked with `GNU` grep in Git Bash on a sample component, where each one hit its planted defect and nothing else. Replace `src` with the screen's folder.

```bash
# Inert handlers
grep -rnE 'on[A-Z][a-zA-Z]*=\{\(\) => (\{ *\}|console\.)|on[A-Z][a-zA-Z]*=\{undefined\}|@click=""' src
# Dead links
grep -rnE 'href="#?"|href="javascript:' src
# Placeholder copy
grep -rniE 'lorem ipsum|\bTODO\b|\bTBD\b|\[insert|your text here|\$XX|coming soon' src
# Focus removed, as outline: none, outline: 0, a JSX style object or the Tailwind class. For each hit, look in the same file or stylesheet for a :focus-visible, ring or box-shadow replacement
grep -rnE "outline: *(['\"]?none|0( *[;},!\"]|\$))|outline-none" src
```

A search hit is a lead. Open the line, confirm it, and fix it, `file:line` and one line of fix each. When a hit is intentional, suppress it on that line with a reason a reviewer can check, such as `legal copy pending, ticket LEG-12`. A suppression without a reason is a defect deferred.

### Template defaults, a warning with a count

Generated interfaces cluster around a few looks. Count how many of these traits the screen has.

- A purple, violet, indigo, fuchsia or pink gradient wash.
- The card kit. Identical rounded cards, one large radius, the same soft gray shadow.
- A small tracked label in capitals above every heading.
- An arrow glyph appended to links and buttons.
- Meta strings joined with middle dots.
- Numbered markers such as 01, 02, 03 on things that are not a sequence.
- A fade and slide up on every section, a lift or scale on hover on every card.
- Hero cliches such as unlock the power, supercharge, seamless, next-gen, all-in-one, effortless, or the hero made of one big number, a small label and a row of supporting stats.
- Other template chrome, such as a monospace face for small labels or labels built as a capitalized word, a dash and a fragment.

Rate the generic risk low for 0 or 1 traits, medium for 2 or 3, high for 4 or more. The thresholds are a convention, not research. They tell you when to stop and ask whether anyone chose this look. On a high rating, compare with the brief. If the brief asks for the look, record that and move on. If not, pick one trait and replace it with a choice specific to the subject, such as the product's own data, its users' words, or a real photograph. Changing one deliberate thing beats sanding down nine. The full catalog and replacements are in [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md).

## Pass 2. The state matrix

List every surface, its kind, and the states its kind owes the user. A state is done when it is designed, built and has evidence, a screenshot, a story or a test that renders it. "We will handle it" is missing.

| Kind | States, blocking ones marked | Why the marked ones block |
| --- | --- | --- |
| Data view | loading (blocks), empty (blocks), error (blocks), populated, long content | Data arrives late, arrives empty and fails, all on day one |
| Form | default, focus visible (blocks), validation error (blocks), submitting (blocks), success, server error (blocks) | Without submitting, users double submit. Without server error, a failed save loses the input |
| Action | default, hover, focus visible (blocks), disabled, busy (blocks), failure (blocks) | Async actions fail, and silence after a click reads as broken |
| Control | default, hover, focus visible (blocks), active, disabled | Keyboard users need to see where they are, `WCAG` 2.4.7 |
| Media | loading, error (blocks), populated | A broken image icon is the most visible unfinished state there is |
| Page | narrow at 320 (blocks), wide at 1440, long content | Reflow at 320 `CSS` pixels is `WCAG` 1.4.10 |

Add product states the kind does not imply, such as offline for a field app or dark when dark mode ships. Keep the matrix as a plain table or `CSV`.

```csv
surface,kind,state,status,evidence,reason
InvoiceList,data_view,empty,done,shots/list-empty-320.png,
InvoiceList,data_view,error,missing,,
InvoiceForm,form,submitting,done,test:shows Sending and disables submit,
InvoiceForm,form,server_error,na,,form only saves a local draft
```

Evidence that holds up. A screenshot path proves any state (check the file exists). A story doubles as a visual baseline. A test name proves behavior, such as submitting or failure, but not that it looks right. A rendered snapshot of that state proves contrast, focus and reflow in it. A state marked not applicable needs its reason.

What good looks like for each state, briefly. Show nothing for waits under about 0.1 seconds, skeletons shaped like the content past about 1 second, and progress with a way to do something else past about 10 seconds (the classic response time limits). Empty says why and gives the next action, and first use, no results for this filter and cleared by the user each get their own copy. Errors say what happened and what to do, keep the input, and sit next to the field with a summary at the top of long forms. They are never vague; one plain sorry when the product itself failed is fine, groveling is not. A disabled control has a visible reason near it, or it should not be disabled. Disabled content is exempt from contrast rules, and common systems render it faint (Material 3 uses 38 percent opacity), so the reason has to be readable text beside it, not the faded label itself. Busy disables the trigger and shows progress in place without changing the control's width. Long content wraps by default and truncates only with an ellipsis and a way to read it all. Focus never depends on hover. The full catalog is in [components-and-states.md](components-and-states.md).

## Pass 3. The rendered checks

Each blocking check maps to one `WCAG` 2.2 success criterion. The criteria themselves are in [accessibility-wcag-22.md](accessibility-wcag-22.md).

| Check | Criterion and level | Threshold |
| --- | --- | --- |
| Text contrast | 1.4.3 Contrast (Minimum), `AA` | 4.5 to 1, or 3 to 1 for large text (24 `CSS` pixels, or 18.66 pixels at weight 700 and up) |
| No focus indicator | 2.4.7 Focus Visible, `AA` | Any visible change on focus |
| Focus hidden | 2.4.11 Focus Not Obscured (Minimum), `AA`, new in 2.2 | The focused control is not entirely hidden by author content |
| Reflow | 1.4.10 Reflow, `AA` | No horizontal scroll at 320 `CSS` pixels wide |
| No name | 4.1.2 Name, Role, Value, `A` | The computed accessible name is not empty |
| Small target | 2.5.8 Target Size (Minimum), `AA`, new in 2.2 | 24 by 24 `CSS` pixels, or the spacing exception |
| Not reached | 2.1.1 Keyboard, `A` | Reached by a full Tab pass (the Tab pass is a proxy) |

### Contrast is composited, not read from the stylesheet

The ratio is `(L1 + 0.05) / (L2 + 0.05)` on relative luminance. Black on white is 21 to 1 and `#767676` on white is 4.54 to 1, the usual reference values. A token that passes on white can fail where it is used, so composite every translucent background and every ancestor's `opacity` over the page before measuring. Recomputed here in Node.

- `#6b7280` is 4.83 to 1 on white, but 3.90 inside a card tinted `rgba(17, 24, 39, 0.06)` over `#f3f4f6`.
- `#4b5563` is 7.56 to 1 on white, but under `opacity: 0.7` it drops to 3.58 on white and 3.40 on a `#f3f4f6` page. (One source gave 3.4 for this without naming the background; the page background is what produces it.)

Disabled controls and pure decoration are exempt. A script cannot tell decoration from content, so waive decorative text by hand with that reason. Text on an image or a gradient has no single background, so report it as unverified and check the lightest point under the text by hand.

### Focus, proven with real key presses

2.4.7 asks only for a visible indicator. Size and contrast of the indicator are 2.4.13 Focus Appearance, which is `AAA`, so a faint ring passes the gate but may still fail a usability review. 2.4.11 fails only when the focused control is entirely hidden by author content such as a sticky header, a cookie banner or a chat launcher. Sample the center and the corners of the focused box and call it hidden only when none of those points shows the element.

Focus set from script with `el.focus()` does not always match `:focus-visible`, because browsers decide whether to show the indicator from how focus last moved. Press real Tab keys. When you could only focus from script, report focus as unverified, never as pass.

### Reflow and targets

Content must work at 320 `CSS` pixels wide, which is 1280 pixels at 400 percent zoom, without scrolling in two directions. Data tables, maps and diagrams may scroll; waive those with the reason, and never widen the viewport to make a finding go away. At wider widths, horizontal scroll is not a `WCAG` failure, but it is still a high finish defect.

For targets under 24 by 24, the normative exceptions are spacing (a 24 pixel circle centered on the small target touches no other target and no other small target's circle), an equivalent control elsewhere on the page that does the same thing, inline links in a sentence, a size set by the browser and not changed by the author, and presentation that is essential or legally required. The often quoted 44 by 44 is 2.5.5 Target Size (Enhanced) at `AAA`, and Apple's touch minimum. Do not block on 44 at `AA`; ask for it on touch surfaces as a finding (see [design-audit-checklist.md](design-audit-checklist.md)).

### A collector you can run

Paste the function into the devtools console of the page, or pass it to `page.evaluate`. It reports contrast failures with the composited ratio, text it could not verify, controls with no name, small targets that fail the spacing exception, elements that show a pointer but cannot be reached by keyboard, and horizontal overflow at the current width. The name check is a rough approximation of the accessible name rules; the accessibility tree in devtools is the authority. Checked with Playwright 1.65 driving Edge on a lab page with planted defects. It caught the tinted card at 3.90, the faded text at 3.40, large gray text at 2.76, the gradient as unverified, an unnamed icon button, two 20 pixel buttons 2 pixels apart (while the same buttons 30 pixels apart passed by spacing), a clickable `div`, and a 616 pixel wide page at 320. Chromium returns `oklch()`, `lab()` and `color()` values from `getComputedStyle` as written (Tailwind v4's palette is `oklch()`), so the collector converts colors through a canvas; parsing the numbers would read `oklch(0.75 0 0)` as black. On an `oklch()` page it reported that gray at 2.22 to 1.

```js
() => {
  const cx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const rgba = (s) => { // oklch(), lab() and color() go through a canvas to sRGB
    if (!s.startsWith('rgb')) { cx.clearRect(0, 0, 1, 1); cx.fillStyle = s; cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; }
    const m = s.match(/[\d.]+/g); if (!m) return null; const [r, g, b, a = 1] = m.map(Number); return [r, g, b, a]; };
  const lin = (c) => (c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const mix = (top, a, under) => top.slice(0, 3).map((c, i) => c * a + under[i] * (1 - a));
  const visible = (el) => { const s = getComputedStyle(el), r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const backdrop = (el) => { // composite ancestor backgrounds over white; null when an image or gradient is involved
    const chain = []; for (let n = el; n; n = n.parentElement) chain.unshift(n);
    let bg = [255, 255, 255];
    for (const n of chain) { const s = getComputedStyle(n); if (s.backgroundImage !== 'none') return null;
      const c = rgba(s.backgroundColor); if (c && c[3] > 0) bg = mix(c, c[3], bg); }
    return bg;
  };
  const opacity = (el) => { let o = 1; for (let n = el; n; n = n.parentElement) o *= Number(getComputedStyle(n).opacity); return o; };
  const label = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/ +/)[0] : '') + (el.getAttribute('aria-label') ? '[' + el.getAttribute('aria-label') + ']' : '');
  const out = { contrast: [], unverified: [], names: [], targets: [], overflowX: null };
  for (const el of document.querySelectorAll('body *')) {
    if (!visible(el) || el.closest('[disabled], [aria-disabled="true"]')) continue;
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    const s = getComputedStyle(el), bg = backdrop(el);
    if (!bg) { out.unverified.push(label(el)); continue; }
    const fgc = rgba(s.color), fg = mix(fgc, fgc[3] * opacity(el), bg);
    const px = parseFloat(s.fontSize), large = px >= 24 || (px >= 18.66 && Number(s.fontWeight) >= 700);
    const r = ratio(fg, bg), need = large ? 3 : 4.5;
    if (r < need) out.contrast.push({ el: label(el), ratio: +r.toFixed(2), need });
  }
  const controls = [...document.querySelectorAll('a[href], button, input:not([type=hidden]), select, textarea, [role=button], [role=link], [tabindex]:not([tabindex="-1"])')].filter(visible);
  const nameOf = (el) => { const by = el.getAttribute('aria-labelledby');
    if (by) return by.split(/\s+/).map((id) => document.getElementById(id)?.textContent || '').join(' ').trim();
    return (el.getAttribute('aria-label') || (el.labels && el.labels[0]?.textContent) || el.innerText || el.getAttribute('title') || el.getAttribute('alt') || el.querySelector('img[alt]')?.alt || el.value || '').trim(); };
  for (const el of controls) if (!nameOf(el)) out.names.push(label(el));
  const inline = (el) => el.tagName === 'A' && [...el.parentElement.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
  const boxes = controls.map((el) => ({ el, r: el.getBoundingClientRect() }));
  const small = boxes.filter(({ el, r }) => (r.width < 24 || r.height < 24) && !inline(el));
  const centre = (r) => [r.left + r.width / 2, r.top + r.height / 2];
  const hitsRect = ([x, y], r) => { const dx = Math.max(r.left - x, 0, x - r.right), dy = Math.max(r.top - y, 0, y - r.bottom); return dx * dx + dy * dy < 144; };
  for (const t of small) {
    const c = centre(t.r);
    const clash = boxes.some((o) => o !== t && hitsRect(c, o.r)) ||
      small.some((o) => o !== t && Math.hypot(c[0] - centre(o.r)[0], c[1] - centre(o.r)[1]) < 24);
    if (clash) out.targets.push({ el: label(t.el), size: `${Math.round(t.r.width)}x${Math.round(t.r.height)}` });
  }
  out.pointerOnly = [...document.querySelectorAll('body *')].filter((el) => visible(el) && getComputedStyle(el).cursor === 'pointer'
    && !el.closest('a[href], button, input, select, textarea, label, summary, [tabindex]')).map(label);
  const d = document.documentElement; out.overflowX = d.scrollWidth > d.clientWidth ? `${d.scrollWidth} > ${d.clientWidth}` : null;
  return out;
}
```

For focus, run a Tab pass in Playwright. Before the first Tab, record each focusable element's resting `outline`, `box-shadow`, border color, background, text color and underline. Then press Tab until focus returns to an element already seen, and for each focused element compare those styles with its resting ones (no change means no visible indicator) and test the center and four corners with `document.elementFromPoint` (no point lands on the element or its children means entirely hidden). Any focusable element never reached is a 2.1.1 lead. On the lab page this flagged the button with `outline: none` and a link sitting under a sticky header, and passed the rest. It does not see indicators drawn only by `::before` or `::after`; check those on the screenshot.

Run the collector at 320 pixels and at a desktop width, and once per key state, empty, error and long content, not only the populated page. Group repeated rows into one finding with a location list.

### What the rendered pass cannot see

- Meaning. Whether alt text is right, whether a label describes its field. That needs a source scan and a person.
- Screen reader announcements, live regions and reading order inside complex widgets. Test those with a screen reader ([accessibility-screen-readers-and-aria.md](accessibility-screen-readers-and-aria.md)).
- States the page was not in when you captured it. Capture each state from the matrix that matters.

## The build loop, while the screen is being built

While a screen is still in progress, run the lighter loop instead of the full gate. List every state the change can show, give each a fixture `URL`, then in at most three rounds lint and screenshot every state at every viewport, walk the seven spacing and overflow items, fix in source without committing, and finish with one read only pass and one outcome line. Incomplete never counts as done. The steps, the seven items and their thresholds are in [design-lint-and-build-loop.md](design-lint-and-build-loop.md).

## The finish sheet

Fill it from the three passes before a screen is called done. Paste what the checks printed, not summaries. A person signs it, not the agent.

```markdown
# UI finish sign-off

Screen or flow:
Build or commit:
URL and viewports captured: 320 x ___ and ___ x ___
Brief or design file:
Reviewer (a person):

## 1. Source pass
- Result:
- Blockers fixed:
- Suppressions, each with its reason:
- Template traits and generic risk:
- If risk is medium or high, does the brief ask for this look? (yes, quote it / no, and what changed)

## 2. State matrix
- Coverage, done out of required:
- States marked not applicable, and why:
- Product states added:

## 3. Rendered checks, per viewport and key state
| Viewport | State | Result | Blockers | Waivers |
|---|---|---|---|---|
| 320 | populated | | | |
| desktop | populated | | | |
| 320 | empty | | | |
| desktop | error | | | |
- Focus came from real Tab presses: yes / no
- Unverified contrast checked by hand, lowest ratio found:

## 4. Checked by hand
- [ ] Screen reader pass on the main flow, labels make sense, errors are announced
- [ ] Copy read aloud once, every button says what happens, every error says what to do
- [ ] Real data, the longest real name, the largest real list, the slowest real network
- [ ] Source accessibility scan (alt text, labels, ARIA, headings)

## Decision
- [ ] Ship, no blockers, every waiver names a WCAG exception or a ticket
- [ ] Ship with follow-ups (ticket ids):
- [ ] Not done, blockers remain

Signed:                Date:
```

## Reporting

1. The result of each pass, then done or not done.
2. Blockers grouped by fix, each with `file:line` or an element and a one line fix.
3. Missing states, blocking ones first.
4. Template traits and the generic risk, with whether the brief asks for the look. Never a blocker.
5. What the checks could not prove, such as unverified contrast, the screen reader pass, and the source accessibility scan.

## Regression

After any fix, rerun the pass that found it, on the same state, viewport and data, and compare before and after screenshots. A screen that was done once is not done after a later change until the rendered checks run again. For pixel comparisons against stored baselines, see [../verify-work/screenshots-and-visual-evidence.md](../verify-work/screenshots-and-visual-evidence.md). For a graded comparison across a whole site, keep the design baseline from [design-review-live-audit.md](design-review-live-audit.md).

## Related

- [../verify-work/browser-checks.md](../verify-work/browser-checks.md), browser qa, the functional browser pass this gate sits on.
- [../verify-work/screenshots-and-visual-evidence.md](../verify-work/screenshots-and-visual-evidence.md), ui regression, screenshots, viewport fit and visual baselines.
- [../verify-work/playwright-scripts.md](../verify-work/playwright-scripts.md), tab pass, scripted browser runs with console and device emulation.
- [../verify-work/browser-safety.md](../verify-work/browser-safety.md), browser qa, safe use of a real browser and sign-in walls.
- [design-review-live-audit.md](design-review-live-audit.md), design qa, the graded audit and fix loop for a whole site.
- [design-audit-checklist.md](design-audit-checklist.md), finish gate, the itemized design checklist.
- [design-lint-and-build-loop.md](design-lint-and-build-loop.md), build loop, the loop for screens in progress and the machine-checkable rules.
- [accessibility-wcag-22.md](accessibility-wcag-22.md), focus not obscured, the criteria behind each rendered check.
- [accessibility-testing-and-audit.md](accessibility-testing-and-audit.md), accessible name, automated tools and the manual passes this gate does not replace.
- [components-and-states.md](components-and-states.md), state matrix, what each state should look like.
- [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md), template defaults, the full catalog and replacements.
- [../code-review/ui-diff-review.md](../code-review/ui-diff-review.md), unfinished work, the same patterns in a diff review.
