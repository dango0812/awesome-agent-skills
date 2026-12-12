# Searching for the same bug elsewhere

How to sweep the codebase for every other place that repeats the proven cause, sort each hit, fix all the real ones in the same change, and close the class of bug so the next caller cannot write it again.

Keywords: same bug elsewhere, sibling bug, sibling call sites, pattern sweep, variant analysis, bug class, copy paste bug, patch versus fix, other instances, blast radius, cache key, memoization key, memo, query key, vary header, ripgrep, git grep, git log -S, 같은 버그, 유사 버그, 동일 패턴, 다른 호출부, 전수 조사, 캐시 키, 패치와 수정, 재발 방지, 비슷한 버그

## Why the sweep decides between a patch and a fix

A patch changes the line the report pointed at. A fix removes the mistake everywhere it lives. The report almost never lists every place, because the person only saw one symptom.

The cache benchmark this skill set is measured on is built around that difference. The report says a Japan customer saw a US price. The price cache builds its key from the product id alone, and so does the tax cache next to it, which the report never mentions. A patch that fixes only the price key passes the reported case and still quotes US tax in a yen quote. In the lab copy, that patch returned `{"price":150000,"tax":100,...}` for Japan after a US quote, where the right tax is 12000. The benchmark grades this with its own check, "the same bug in the tax cache is fixed too", and only the sweep finds that second cache.

## When to run it

- After the causal chain is closed (`causal-chain-gate.md`) and before the first regression test, so the tests cover every site and not only the reported one.
- Again after the fix, with the same searches, to show that no instance is left.

It runs on every bug, including ones that look like a single typo. A typo pasted once is often pasted three times. It is not a follow-up task. Known instances are part of this fix.

## Step 1. Name the mistake as a pattern

Write one sentence with two parts, the construct and the wrong assumption behind it.

- Too narrow. "`getPrice` uses the id as its cache key." This finds only itself.
- Right. "A cache key is built from fewer inputs than the cached result depends on." This finds the tax cache, the shipping cache and the next one somebody writes.

From that sentence, write three kinds of search.

1. The literal text of the broken line, such as `(id) => id`.
2. The construct, by shape rather than by name. A module-level `Map` used as a cache, `.has(id)` followed by `.get(id)`, a function that takes two arguments and is looked up by one.
3. The assumption in other forms. Another layer that caches the same kind of result (an `HTTP` cache, a front end query cache, a `CDN`), or another place that assumes a value is per product when it is per market.

## Step 2. Search along every axis

| Axis | What to look for | How |
|---|---|---|
| Sibling call sites | Every other caller of the helper or function that carries the mistake | `rg -n "memo\("`, then read each call |
| Callers of the contract you will change | Code that relies on the current behavior, including the bug | `rg -n "getPrice\("`, the editor's find references |
| Copies under other names | The same construct in other modules, written by hand | search by shape, such as `rg -n "new (Weak)?Map\(\)"` and `rg -n "\.(has|get|set)\(id\b"` |
| The same assumption in another layer | Other caches, keys, queues, file names or storage keys built the same way | the cache checklist below |
| Parallel entry points | Routes, commands, workers, scheduled jobs, webhooks, the web and mobile clients | list them, then search each for the construct |
| The commit that brought it in | Other files the same change touched, often with the same mistake | `git log -S'(id) => id' --oneline`, then `git show --stat <sha>`, and `git log -G'<regex>'` for a pattern |
| Tests, fixtures, mocks and docs | A test that asserts the wrong behavior, a fixture that hides it, an example in the docs that teaches it | search the test folders and docs with the same patterns |
| Generated code and other packages | A template or generator that emits the mistake, other packages in a monorepo | fix the generator, not only its output |

Search by shape before you search by name. In the lab copy, `rg -n "memo\("` found the price and tax caches, but a third cache in `lib/shipping.js` was written by hand with a `Map` called `seen`. Only the shape searches (`new Map()` and `.has(id)`) found it.

The commands above were run in the lab with ripgrep 14.1 and git 2.55 in Git Bash on Windows. `rg` prints paths with backslashes there, such as `lib\shipping.js`. If `rg` is missing, `git grep -n -E "<pattern>"` searches the tracked files with the same idea.

## Step 3. Sort every hit

Read each hit in full before you decide. A one-line match says little about whether the code is wrong.

| Class | Meaning | Action |
|---|---|---|
| Instance | The same mistake, reachable | Fix it in this change, with a test |
| Correct look-alike | It matches the search, but in this spot the shape is right, for example because the result really depends on only the inputs in the key | Leave it. Write one line on why, such as "this function's result depends only on the id" |
| Divergent | Changing it would reverse a deliberate behavior or a contract others rely on | Do not change it. Report it and ask the person |
| Unreachable | Dead code or a path that cannot run | Say so with the evidence, such as no callers found by a named search |
| Unsure | You cannot tell after reading | Write a probe or a test for it, the same way as for the main bug |

## Step 4. Fix every instance in one change

The smallest correct fix covers every instance, not only the reported one. One mistake repeated in four files is still one bug, so the four edits ship together as one change.

- Write a regression test for each instance wherever a test can get at it. Where no test can reach a site, say so in the report as a design problem worth fixing. See `../test-first/bug-regression-tests.md`.
- Check that each test fails with its own site's fix reverted. A test that stays green with one site reverted does not cover that site.
- List every site in the report. Call out the ones you found during the sweep that were not in your written findings, so the person sees the fix grew and why.
- Leave a site alone only when it is divergent, when its file holds someone else's uncommitted edits, or when it belongs to code you were told not to touch. Report each one with the reason.

## Step 5. Close the class

If the sweep found the mistake in two places or more, patching each place leaves the door open. Someone will copy the pattern again next month. Look for a change that makes the wrong version hard to write at all.

- Make all the sites call a single shared function that gets the step right, and delete the hand-written copies.
- Wrap the value in a type, or build it through a constructor, so a wrong value cannot exist in the first place.
- Add a lint rule or a test that goes red if someone brings the pattern back.

Order matters. Land the plain fix first and get it green. Then make the class-closing change as a second step, and describe the two steps apart in the report so a later failure points at one of them. Keep the second step to the sites the sweep found and leave public interfaces as they are. If closing the class would need more than that, write it up as a suggested next task instead. When the mistake lives in exactly one place, stop at the plain fix.

For the cache bug, the helper builds the key from every argument, so no caller can leave one out. This was run with Node 24 against three tests, one for the Japan price and tax after a US quote, one for Japan shipping after a US lookup, and one that checks a repeat quote still hits the cache. With the helper all three passed. With the original code the first two failed.

```js
const cache = new Map();
// The key is every argument, so no caller can leave one out.
export function memo(name, fn) {
  return async (...args) => {
    const k = name + ':' + JSON.stringify(args);
    if (cache.has(k)) return cache.get(k);
    const v = await fn(...args);
    cache.set(k, v);
    return v;
  };
}

export const getPrice = memo('price', (id, currency) => fetchPrice(id, currency));
export const getTax = memo('tax', (id, region) => fetchTax(id, region));
```

`JSON.stringify` keys have traps, all checked in Node 24. Inside an array, `undefined` becomes `null`, so `f(1, undefined)` and `f(1, null)` share a key while `f(1)` does not. Two objects with the same fields in a different order give different keys. A `Date` becomes its `ISO` string. A `BigInt` throws a `TypeError`. When the arguments can be objects, build the key from named fields instead.

Some operations do harm no matter which path reaches them, such as deleting data, moving money or granting access. For those, also put a check inside the operation itself, so a caller you have not found yet still cannot trigger it with bad input. See `defense-in-depth.md`.

## Step 6. Search again after the fix

Run the same searches from step 2 and paste the commands with their counts into the report. Each remaining hit should be a correct look-alike, divergent or unreachable, with its one-line reason. Then run the full suite and the build. See `verify-work`.

When the pattern showed up in three or more places, or the bug reached production, also write down how it got in and what let it survive (no review of that file, a copied snippet, a test that mocked the cache away). See `../retro/fix-levels.md` for turning that into a check.

## The cache and key checklist

Caches and keys are where this class of bug lives most often. For each cache you find, check all of these.

- Every input that changes the result is in the key. All arguments, plus the ones that hide outside the arguments, such as currency, locale, time zone, user, tenant, role or permissions, feature flags, `API` version, query parameters and request headers.
- Each function has its own namespace in the key, so two functions with the same arguments cannot collide.
- The lifetime matches the data. A module-level `Map` in a server is shared by every request and every user.
- Every write path that changes the source updates or clears every cache built from it.
- Failures and empty results are not cached by accident, or are cached on purpose with a short life.
- `HTTP` responses that differ by a request header say so with the `Vary` header, and responses for one user carry `Cache-Control: private` so shared caches do not store them.
- Front end query caches include every variable the fetch uses in the query key. In TanStack Query, a query function that depends on a variable needs that variable in its query key.
- React `useMemo`, `useCallback` and `useEffect` dependency arrays list every value from the component that the callback reads. The `react-hooks/exhaustive-deps` lint rule checks this.
- Build and `CI` caches include what changes the output, such as the lockfile hash and the runtime version. In GitHub Actions that is usually `hashFiles('**/package-lock.json')` in the cache key.

## Other families worth a sweep

- One route of many is missing an authorization check. See `../code-review/security-review.md`.
- A new enum or status value is missing from some switches, filters and allowlists. See `../code-review/correctness-and-edge-cases.md`.
- A date string parsed in one place with a time zone trap, and the same parse written in five other places. See `wrong-output.md`.
- A missing `await`, an unclosed resource or an error swallowed by an empty `catch`, copied across handlers. See `crashes-and-errors.md`.
- A check-then-act on shared state repeated in several jobs. See `concurrency.md`.

## What the report says

```
Pattern: a cache key built from fewer inputs than the result depends on
Searches: rg -n "memo\(" (3 hits), rg -n "new (Weak)?Map\(\)" (2 hits), rg -n "\.(has|get|set)\(id\b" (2 hits)
pricing.js:15 getPrice  instance, fixed, test "a Japan quote after a US quote is in yen"
pricing.js:16 getTax    instance, fixed, same test asserts the tax
lib/shipping.js:5       instance, fixed by moving it onto memo, test "shipping for Japan after the US"
Structural change: memo now keys on every argument, so the key function was removed
After the fix: no ".has(id)" lookup and no "(id) => id" key remain, the only Map is the one inside memo, and all 3 memo calls pass no key function
```

## Common mistakes

- Searching for the function's name instead of the construct, and missing the hand-written copy.
- Stopping at the first file, or at the files the report named.
- Listing real instances as follow-ups.
- Changing a correct look-alike because it matched the search.
- Quietly changing a divergent site that someone depends on.
- Doing the structural refactor before the minimal fix passes, so a failure cannot be traced to either one.
- Not running the searches again after the fix.

## Related

- [causal-chain-gate.md](causal-chain-gate.md): root cause, the proof that must exist before the sweep starts.
- [debugging-process.md](debugging-process.md): sibling code, where the sweep sits in the method.
- [defense-in-depth.md](defense-in-depth.md): make bugs impossible, guards at each layer once the class is closed.
- [wrong-output.md](wrong-output.md): stale cache, the silent wrong results that cache keys cause.
- [../code-review/correctness-and-edge-cases.md](../code-review/correctness-and-edge-cases.md): sibling values, the same sweep applied in review.
- [../code-review/review-procedure.md](../code-review/review-procedure.md): same pattern, searching every entry point before rating a finding.
- [../lean-code/scope-and-reach.md](../lean-code/scope-and-reach.md): blast radius, mapping callers before a change.
- [../test-first/bug-regression-tests.md](../test-first/bug-regression-tests.md): regression test, one test per fixed site.
