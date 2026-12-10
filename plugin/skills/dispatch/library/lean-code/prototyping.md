# Prototyping

How to build throwaway code that answers one question fast, either a clickable demo of a logic or state model or several switchable UI variants on a real page, and how to keep the answer while throwing the code away.

Keywords: prototype, throwaway code, spike, proof of concept, state machine demo, reducer, clickable demo, UI variants, design options, variant switcher, query param variant, mockup, explore layout, 프로토타입, 시제품, 스파이크, 시안 비교, 상태 머신 데모, 화면 시안, 버려도 되는 코드

## When to open this

Open it when a question is cheaper to answer by trying than by arguing: "does this state model handle X then Y?", "what should this page look like?", "will this library do what we need?". For a time-boxed technical proof of concept of a vendor or technology, see the proof-of-concept section in [choosing-the-approach](choosing-the-approach.md). For visual design exploration as its own discipline, see `ui-quality`.

## Pick the branch from the question

| Question | Artifact |
|---|---|
| Does this logic, state model or data shape feel right? | a logic prototype: one HTML file over a pure module |
| What should this look like? | a UI prototype: several variants on the real page, switched by a URL parameter |

The two produce very different things, so guessing wrong wastes the whole prototype. Ask if someone can answer. Otherwise pick by the surrounding code (a backend module suggests logic, a page or component suggests UI) and state the choice in the report.

## Rules for every prototype

1. **Throwaway from the start, and marked.** Put it near where the real code will live, so the context is obvious, but name it so nobody mistakes it for production (`checkout.prototype.html`, a `prototype/` route).
2. **Trivial to run.** One command from the project's task runner, or one file you double-click. No setup to think about.
3. **No persistence by default.** State lives in memory. If the question really is about storage, use a scratch database or file named so nobody keeps it.
4. **No polish.** No tests, no error handling beyond what keeps it running, no abstractions. Speed of learning is the point. Lean rules about tests apply to production code, not here.
5. **Show the state.** After every action or variant switch, render the full relevant state so the change is visible.
6. **Keep the answer, not the code.** When it has answered its question, write down the answer (what was decided and why), fold the validated decision into the real code, and keep the prototype itself on a throwaway branch such as `prototype/<name>` with a pointer from the issue or plan. Nothing from it stays on the main branch.

## Logic prototype

One self-contained HTML file that anyone, including a non-developer, can open and drive by clicking.

1. **State the question** in one visible paragraph at the top of the page. A prototype that answers the wrong question is waste.
2. **Put the logic in a pure module** inside one `<script>` block, shaped so it could be lifted into the real codebase: a reducer `(state, action) => state` for discrete events, a state machine when "which actions are legal now" is part of the question, a few pure functions when there is no ongoing state, or a small class when the logic truly owns state. No DOM access inside it; the page calls in, nothing reaches back out.
3. **Build the page around it.** Plain HTML, CSS and JavaScript, inline, no framework, bundler or server, so it survives being emailed. Use the domain's words on every label, not code names. Top to bottom:
   - title and one line on what to explore
   - the current state as a readable labelled panel (not a raw JSON dump), re-rendered after each click, with what just changed called out
   - free-play buttons, one per action, always available
   - guided scenarios in tabs, each with a short description and the ordered buttons to press: the happy path, an awkward edge case, and an attempt at something that should be illegal
   - clean and restrained styling, one accent color, no animation
4. **Hand it over.** The valuable moments are "wait, that shouldn't be possible" and "I assumed X would happen". Those are bugs in the idea, found before any real code.
5. **Capture.** The pure module moves into the real code once validated; the HTML shell goes to the throwaway branch.

A pure reducer for an order flow, the part worth keeping:

```js
const initial = { status: "draft", items: 0, paid: 0, refunded: 0, log: [] };

function orderReducer(s, a) {
  const deny = (why) => ({ ...s, log: [...s.log, `refused ${a.type}: ${why}`] });
  switch (a.type) {
    case "addItem": return s.status !== "draft" ? deny("order is " + s.status) : { ...s, items: s.items + 1 };
    case "place":   return s.items === 0 ? deny("no items") : s.status !== "draft" ? deny("already " + s.status) : { ...s, status: "placed" };
    case "pay":     return s.status !== "placed" ? deny("not placed") : { ...s, status: "paid", paid: s.items * 10 };
    case "refund":  return s.status !== "paid" ? deny("not paid") : { ...s, status: "refunded", refunded: s.paid };
    default:        return deny("unknown action");
  }
}
```

Refused actions are recorded instead of thrown, so a clicker sees "refused addItem: order is placed" in the state panel. That one line is often the whole finding ("customers do need to add items after placing"). The reducer was run here on Node 24 with the sequence place, addItem, addItem, place, addItem, pay, pay, refund; it ended refunded with three refusals logged, as intended. The HTML page around it was not built or opened here.

Logic prototype mistakes: adding tests, wiring the real database, generalizing for later, letting the module touch the DOM, reaching for a framework or dev server, or shipping the HTML shell.

## UI prototype

Several radically different variants of one screen, switchable in the browser, so the owner can pick one or combine parts.

### Where it lives

- **Preferred: on the existing page.** Render the variants on the real route, chosen by a `?variant=` URL parameter. Data fetching, params and auth stay as they are; only the rendered subtree changes. Something new that would naturally sit inside an existing page (a new card, section or step) also goes here. A design judged against the real header, sidebar, data and density is judged honestly; an empty page flatters every variant.
- **Last resort: a throwaway route** following the project's routing convention with `prototype` in the path, only when nothing existing could host it.

### Steps

1. **State the plan in one line** at the top of the file, for example "three variants of the settings page on `/settings`, switched by `?variant=`".
2. **Default to 3 variants; cap at 5.** Beyond that they stop being different and become noise.
3. **Make them structurally different**: layout, information hierarchy, primary action. Three card grids in different colors is wallpaper, not a prototype. If two come out similar, redo one with an explicitly different constraint. Use the project's own component library and styles, and give each a clear export (`VariantA`, `VariantB`, `VariantC`). A shared header is fine; a shared layout defeats the point.
4. **Wire one switcher** on the route, with data loading above it:

```tsx
const variant = searchParams.get("variant") ?? "A";
return (
  <>
    {variant === "A" && <VariantA {...data} />}
    {variant === "B" && <VariantB {...data} />}
    {variant === "C" && <VariantC {...data} />}
    <PrototypeSwitcher variants={["A", "B", "C"]} current={variant} />
  </>
);
```

5. **Build the floating switcher** as one shared component: a small high-contrast bar fixed at the bottom center, with a previous arrow, the current label (key plus a short name, such as `B (sidebar layout)`), and a next arrow, both wrapping around. Changing variant updates the URL through the framework's router, so links are shareable and reload-stable. The left and right arrow keys also switch, except while focus is in an input, a textarea or an editable element. Hide it in production builds (`process.env.NODE_ENV !== "production"` or the framework's equivalent), so an accidental merge cannot ship it.

```js
function onKey(e) {
  const t = e.target;
  if (t.closest("input, textarea, select, [contenteditable]")) return;
  if (e.key === "ArrowLeft") go(-1);
  if (e.key === "ArrowRight") go(1);
}
```

6. **Hand over the URL and the variant keys.** The most useful feedback is usually "the header from B with the sidebar from C".
7. **Capture and clean up.** Record which variant won and why. Rewrite the winner properly into the real page (it was written without tests or careful error handling), remove the losers and the switcher from the main branch, and keep the full set on the throwaway branch.

The switcher and keyboard snippets were not run here (no browser).

UI prototype mistakes: variants that differ only in color or copy, sharing so much code that layouts cannot differ, wiring variants to real writes (point mutations at a stub; the question is the look, not the backend), and promoting prototype code straight to production.

## Headless runs

With nobody to click through, a prototype cannot collect a reaction. Build it only if the task asked for one, keep it on its throwaway branch, and report the path, how to run it, and the question it is meant to answer, so the owner can review it later.

## Related

- [choosing-the-approach](choosing-the-approach.md) for proof of concept, testing a technology before adopting it.
- [design-exploration](../brainstorm/design-exploration.md) for design options, exploring directions before building.
- [visual-companion](../brainstorm/visual-companion.md) for visual drafts, showing options during a brainstorm.
- [implementation-slices](implementation-slices.md) for risk-first slices, when the prototype question is really the first slice.
- [domain-modeling](domain-modeling.md) for state models, the domain words a logic demo should use.
- [ui-quality](../ui-quality.md) for interface quality, rebuilding the winning variant properly.
