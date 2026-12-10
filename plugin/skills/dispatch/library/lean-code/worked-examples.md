# Worked examples of lean code

Before and after pairs that show the ladder on real tasks, what the over-built version usually looks like, the lean version, and the edge cases the lean version must still get right.

Keywords: before and after, over-engineering, overbuilt, lean version, structuredClone, deep clone, Object.groupBy, Intl.NumberFormat, URLSearchParams, dialog element, IntersectionObserver, debounce, AbortController, countdown timer, email validation, rate limit, slowapi, csv sum, Decimal, 과잉 설계, 예제, 리팩터링 예시, 간단한 구현

## How to read these

Each example names the rung of the ladder that stopped the search (see [choosing-the-approach](choosing-the-approach.md)), sketches the over-built version in one or two lines, gives the lean version, and lists what the lean version still has to get right. Several lean versions from the sources had bugs. Those are fixed here and the fix is called out, because a short answer that is wrong is not lean.

Where a line says "run here", the snippet was executed on Node 24.13 or Python 3.12 in a scratch folder. Where it says "not run", it needs a browser or framework that was not available, and the claim comes from the platform docs.

For the classic behavioral examples (a discount function that grew a strategy pattern, a preferences feature that grew a plugin system, the empty-email fix that rewrote a validator, logging added with style drift) see [lean-code-worked-examples](../write-plan/lean-code-worked-examples.md). This file does not repeat them.

## Why code gets over-built

Knowing the pull helps you resist it.

- **Imagined futures.** "We might need other formats" turns one CSV export into a format registry.
- **Looking thorough.** A long answer with options and layers feels safer than three lines, even when the three lines are complete.
- **Pattern habit.** Factories, buses and builders applied because they are familiar, not because two variations exist.
- **Not checking the platform.** Writing a helper for something the runtime has shipped for years.
- **Missing the edge cases instead.** The irony is that over-built code often spends its lines on configuration and still misses the real edge case.

Three quick checks after writing anything: could this be fewer lines with the same behavior, does each abstraction earn its keep today, and would a senior reviewer ask "why didn't you just...?".

| Over-built | Lean |
|---|---|
| A generic event bus with middleware for one notification | a direct function call |
| An abstract factory for two similar components | two plain components sharing a helper |
| A config-driven form builder for three forms | three form components |

Three similar lines beat a premature abstraction. Write the plain, obviously correct version first and optimize only once tests prove it correct.

## Deep copy of an object

Rung 3, platform. Over-built: a deep-clone package, or a hand-written recursive copier, or `JSON.parse(JSON.stringify(x))`.

```js
const copy = structuredClone(original);
```

Still get right:

- `structuredClone` keeps `Date`, `Map`, `Set`, typed arrays, `RegExp` and circular references. The JSON trick turns a `Date` into a string and a `Map` into `{}`, and drops `undefined` fields. Run here.
- It throws a `DataCloneError` on functions. Run here.
- It does not keep class prototypes. A cloned `new Point()` is a plain object, `instanceof Point` is false. Run here. If you need class instances back, clone the data and rebuild the instance.
- DOM nodes cannot be cloned this way.
- Available in Node 17 and later and in current browsers (from the docs).

## Grouping a list

Rung 3, platform. Over-built: a utility library for one call, or a reduce with a mutable accumulator spread over many lines.

```js
const byStatus = Object.groupBy(orders, (o) => o.status);
const asMap = Map.groupBy(orders, (o) => o.status); // when keys are not strings
```

Still get right:

- The result of `Object.groupBy` has a null prototype. `byStatus.hasOwnProperty("x")` throws; use `Object.hasOwn(byStatus, "x")` or `"x" in byStatus`. Run here.
- Support starts at Chrome 117, Firefox 119, Safari 17.4 and Node 21 (from the docs). For older targets, one line of reduce is still lean:

```js
const byStatus = orders.reduce((acc, o) => ((acc[o.status] ??= []).push(o), acc), {});
```

Both run here and give the same groups.

## Formatting numbers and money

Rung 3, platform. Over-built: a formatting package or a hand-written table of separators and symbols per country.

```js
new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(1234567.89); // "$1,234,567.89"
new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(1234567.89); // "1.234.567,89 €"
new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(1500); // "1.5K"
new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 1 }).format(0.745); // "74.5%"
```

All four outputs were run here.

Source correction. A source showed `{ style: "percent" }` formatting 0.745 as "74.5%". It actually gives "75%", because percent formatting defaults to zero fraction digits. Set `maximumFractionDigits` when you need the decimal.

Still get right: currencies with no minor unit (KRW formats `1234567.89` as `₩1,234,568`, rounded), and create the formatter once outside loops since construction is the slow part.

## Query strings

Rung 3, platform. Over-built: a query-string package that was a polyfill for an API every runtime now has.

```js
const params = new URLSearchParams(location.search);
params.get("page");        // "2"
params.getAll("tags");     // ["js", "css"]

const out = new URLSearchParams({ page: 2, sort: "name" });
out.append("tags", "js");
out.append("tags", "css");
out.toString();            // "page=2&sort=name&tags=js&tags=css"
```

Run here. Still get right: spaces encode as `+` and `&` as `%26` (`new URLSearchParams({ q: "a b&c" })` gives `q=a+b%26c`, run here). To edit the current URL, use `new URL(location.href).searchParams`, change it, then write the URL back. Global in Node since version 10 (from the docs).

## A confirm dialog

Rung 1 or 3. If the app has a house modal component, use it; that is rung 1 and it beats the native element. Otherwise use `<dialog>`. Over-built: a modal package plus a hand-written focus trap and backdrop.

Source correction. The source answer used plain DOM calls and an undefined `onConfirm` inside what was a React app, and had no heading, so screen readers had nothing to announce. A React version that keeps the native behavior:

```jsx
function ConfirmDelete({ open, onConfirm, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} aria-labelledby="confirm-title" onClose={onClose}>
      <h2 id="confirm-title">Delete this file?</h2>
      <p>This cannot be undone.</p>
      <button onClick={onClose}>Cancel</button>
      <button onClick={() => { onConfirm(); onClose(); }}>Delete</button>
    </dialog>
  );
}
```

Not run (no browser here). From the platform docs: `showModal()` makes the rest of the page inert, Escape closes it and fires `close`, and `::backdrop` styles the overlay. The dialog still needs an accessible name, which the heading provides. Keyboard and screen reader checks belong to `ui-quality`.

## Infinite scroll

Rung 3, platform. Over-built: a scroll-listener package with throttling.

```jsx
function Feed({ items, fetchMore, hasMore }) {
  const sentinel = useRef(null);
  const loading = useRef(false);
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || !hasMore || loading.current) return;
      loading.current = true;
      Promise.resolve(fetchMore()).finally(() => { loading.current = false; });
    }, { rootMargin: "200px" });
    io.observe(sentinel.current);
    return () => io.disconnect();
  }, [hasMore, fetchMore, items.length]);
  return (<>{items.map((it) => <Card key={it.id} item={it} />)}<div ref={sentinel} /></>);
}
```

Fixes over the source version, not run here (no browser):

- The source had no in-flight guard, so a sentinel that stays visible can fire `fetchMore` again before the first page lands.
- The observer reports changes in visibility. If a short page leaves the sentinel on screen, no new event comes and the feed stalls. Re-observing after each load (the `items.length` dependency) asks for a fresh initial report.
- `rootMargin` starts the fetch a little before the user reaches the end.
- If `fetchMore` is a new function on every render, memoize it in the parent, or the observer is rebuilt each render.

## Debounced search

Rung 3, platform, with a few lines of your own. Over-built: a debounce utility module, a class wrapper and a config object for one input.

Source correction. The source version debounced keystrokes but let an older, slower response overwrite a newer one. Cancel the previous request when a new one starts.

```js
let timer, controller;
input.addEventListener("input", (e) => {
  clearTimeout(timer);
  timer = setTimeout(async () => {
    controller?.abort();
    controller = new AbortController();
    try {
      const r = await fetch(`/api/search?q=${encodeURIComponent(e.target.value)}`, { signal: controller.signal });
      render(await r.json());
    } catch (err) {
      if (err.name !== "AbortError") throw err;
    }
  }, 300);
});
```

The timing logic was run here with a fake fetch where the older query answered slower. Only the newest result was rendered. Extract a helper only when a third input needs it.

## Countdown timer

Rung 6, minimum code. Over-built: pause and resume, sound, themes and a formatting library nobody asked for.

Source correction. The source decremented a counter once per second. Timers drift and browsers slow them in background tabs, so a tick counter falls behind the clock. Compute the remaining time from a deadline instead, and take the deadline as a prop so a new deadline resets it.

```jsx
function Countdown({ endsAt }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (t >= endsAt) clearInterval(id);
    }, 250);
    return () => clearInterval(id);
  }, [endsAt]);
  return <span>{Math.max(0, Math.ceil((endsAt - now) / 1000))}s</span>;
}
```

The remaining-time math was run here (10 s left at the start, 1 s left at 9.001 s, 0 after the deadline). The component itself was not run.

## Email validation

Rung 5, one line. Over-built: a full address grammar, DNS lookups and a validator class for a sign-up form.

```python
import re

def looks_like_email(s: str) -> bool:
    return re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", s) is not None
```

Source correction, run here. The source used `re.match` with `^...$`. In Python, `$` also matches just before a trailing newline, so `"user@example.com\n"` passed, and so did addresses with spaces. `fullmatch` and the `\s` exclusions fix both. The source also said you would need a bigger parser to "reject" `user+tag@sub.domain.co.uk`, but that is a valid address and both versions accept it.

This is a shape check, not proof the address works. It still accepts `user@domain..com`. The only real proof is a confirmation link. Never cut validation at the trust boundary; this one-liner is that validation, not a replacement for server-side checks.

## Summing a CSV column

Rung 2, standard library. Over-built: pulling in a dataframe library for one sum.

```python
import csv, sys
from decimal import Decimal

with open(sys.argv[1], newline="", encoding="utf-8") as f:
    total = sum((Decimal(row["amount"]) for row in csv.DictReader(f)), Decimal("0"))
print(total)
```

Source correction, run here. The source summed with `float` and never closed the file. For money, floats drift: the two rows `0.10` and `0.20` sum to `0.30000000000000004` as floats and to `0.30` as `Decimal`. Use `with` so the file closes, and `newline=""` as the `csv` docs ask.

Still decide: what a blank or malformed amount should do. Failing loudly is the default; skipping rows silently loses data.

## Rate limiting an endpoint

Rung 4, installed dependency, assuming the limiter package is already in the project.

```python
from fastapi import FastAPI, Request
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from slowapi.util import get_remote_address

app = FastAPI()
limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

@app.get("/api/endpoint")
@limiter.limit("10/minute")
async def endpoint(request: Request):
    return {"status": "ok"}
```

Source correction, run here with FastAPI 0.166 and slowapi 0.1.10. The source left `request` without the `Request` type, so FastAPI treated it as a required query parameter and every call returned 422. It also never registered the exceeded handler. The fixed version returned 200 ten times, then 429.

Still get right:

- The default storage is in memory per process. With several workers or servers, each keeps its own count. Point the limiter at shared storage before you rely on the number.
- Behind a proxy, the remote address may be the proxy. Make sure the real client address is passed through.
- The source suggested keying per user on the raw `Authorization` header. That puts secrets into the limiter's storage and gives every anonymous caller one shared bucket. Key on the authenticated user id, and fall back to the address.

## Related

- [lean-code-worked-examples](../write-plan/lean-code-worked-examples.md) for surgical diffs, the behavioral examples this file does not repeat.
- [choosing-the-approach](choosing-the-approach.md) for the ladder, the rules each example applies.
- [simplification](simplification.md) for behavior-preserving rewrites, with a fully tested example.
- [accessibility-keyboard-and-focus](../ui-quality/accessibility-keyboard-and-focus.md) for dialogs, focus and keyboard checks.
- [worst-case-inputs](../verify-work/worst-case-inputs.md) for edge cases, the inputs each lean version must survive.
- [debt-and-cost-audit](debt-and-cost-audit.md) for over-built code, how to find these patterns in a whole repo.
