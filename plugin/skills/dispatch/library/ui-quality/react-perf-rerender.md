# React performance, rerenders

The rules for keeping React components from rendering more often or doing more work than they need, including derived state, memoization, transitions, refs and effect events.

Keywords: rerender, re-render, unnecessary renders, derived state, react.memo, usememo, usecallback, functional setstate, lazy state init, usetransition, starttransition, usedeferredvalue, useref, useeffectevent, effect dependencies, react compiler, stale closure, 리렌더링, 불필요한 렌더링, 메모이제이션, 파생 상태, 상태 관리, 리액트 성능

## How to use these rules

Rerender rules are medium impact. Fix waterfalls and bundle size first ([react-perf-waterfalls-and-server.md](react-perf-waterfalls-and-server.md), [react-perf-bundle-and-loading.md](react-perf-bundle-and-loading.md)), then come here when the React Profiler or a slow interaction points at rendering.

1. Record the slow interaction in the React DevTools Profiler, with "record why each component rendered" turned on.
2. Find the components that render often or take long, and read why they rendered.
3. Apply the rule that matches the cause below. Measure again. Keep the change only if the interaction got faster.

Two rules in this file are about correctness, not speed, and apply everywhere. Never define a component inside another component, and use the functional form of `setState` when the next value depends on the previous one.

### If the project uses React Compiler

React Compiler (stable since version 1.0 in October 2025) memoizes components, values and callbacks for you, and hoists static JSX. With it on, hand-written `memo`, `useMemo` and `useCallback` are mostly unnecessary, and several rules below become moot. The rules about derived state, effects, inline components, functional updates, transitions, refs and subscriptions still apply, because they change what the code does, not just how often it runs. Check `babel.config` or the framework config (`reactCompiler: true` in Next.js) before adding manual memoization.

## Derive state during render

Impact medium, removes an extra render and a class of drift bugs. If a value can be computed from props or state you already have, compute it while rendering. Do not store it in state and sync it with an effect.

```tsx
// Before: an extra render and a moment where fullName is stale
const [fullName, setFullName] = useState('');
useEffect(() => { setFullName(firstName + ' ' + lastName); }, [firstName, lastName]);

// After
const fullName = firstName + ' ' + lastName;
```

The same holds for totals, filtered lists, counts and flags. When the computation is expensive and the inputs rarely change, wrap it in `useMemo`. When a prop change should reset a component's state, give the component a `key` that changes with it instead of an effect that calls `setState`.

## Subscribe to derived values, not raw ones

Impact medium. A component that reads a continuously changing value renders on every change, even when it only cares about a threshold.

```tsx
// Renders on every pixel of resize
const width = useWindowWidth();
const isMobile = width < 768;

// Renders only when the answer flips
const isMobile = useMediaQuery('(max-width: 767px)');
```

The same applies to stores. With Zustand, Redux or similar, select the smallest value you need (`useStore((s) => s.user.name)`) rather than the whole store or a parent object.

## Do not subscribe to state you only read in a callback

Impact medium. If a value is read only when an event fires, read it then, instead of subscribing to it during render.

```tsx
// Renders whenever any search param changes
function ShareButton({ chatId }: { chatId: string }) {
  const searchParams = useSearchParams();
  const share = () => shareChat(chatId, { ref: searchParams.get('ref') });
  return <button onClick={share}>Share</button>;
}

// Reads on click, no subscription
function ShareButton({ chatId }: { chatId: string }) {
  const share = () => {
    const ref = new URLSearchParams(window.location.search).get('ref');
    shareChat(chatId, { ref });
  };
  return <button onClick={share}>Share</button>;
}
```

The same goes for `localStorage`, cookies and store values that only an event handler needs.

## Never define components inside components

Impact high, correctness. A component defined inside another one is a new component type on every render. React unmounts the old one and mounts a fresh one, which throws away its state, its DOM and its effects. In the lab with React 19.3.1, a child of an inner component mounted again on each of three parent renders.

```tsx
// Wrong: Avatar and Stats remount on every render of UserProfile
function UserProfile({ user, theme }) {
  const Avatar = () => <img src={user.avatarUrl} className={theme} />;
  const Stats = () => <span>{user.followers} followers</span>;
  return <div><Avatar /><Stats /></div>;
}

// Right: define them at module level and pass props
function Avatar({ src, theme }: { src: string; theme: string }) {
  return <img src={src} className={theme} />;
}
function Stats({ followers }: { followers: number }) {
  return <span>{followers} followers</span>;
}
function UserProfile({ user, theme }) {
  return <div><Avatar src={user.avatarUrl} theme={theme} /><Stats followers={user.followers} /></div>;
}
```

Symptoms of this bug. An input loses focus after every keystroke, an animation restarts, an effect's cleanup and setup run on every parent render, a scroll position inside the component resets.

## Use functional setState updates

Impact medium, correctness. When the next state depends on the current one, pass a function. It always sees the latest value, so callbacks do not need the state in their dependency list and cannot capture a stale copy.

```tsx
// Recreated on every change, and the second one has a stale closure bug
const addItems = useCallback((newItems: Item[]) => setItems([...items, ...newItems]), [items]);
const removeItem = useCallback((id: string) => setItems(items.filter((i) => i.id !== id)), []);

// Stable and always current
const addItems = useCallback((newItems: Item[]) => setItems((cur) => [...cur, ...newItems]), []);
const removeItem = useCallback((id: string) => setItems((cur) => cur.filter((i) => i.id !== id)), []);
```

Use the function form for any update based on the current value, inside `useCallback` or `useMemo`, in event handlers that read state, and in async code that sets state after an await. A plain value is fine when it does not depend on the old one, such as `setCount(0)` or `setName(newName)`. Keep this rule even with React Compiler on, since it is about correctness.

## Initialize expensive state lazily

Impact medium. `useState(buildIndex(items))` evaluates `buildIndex` on every render and throws the result away after the first. Pass a function instead.

```tsx
const [index] = useState(() => buildSearchIndex(items));
const [settings, setSettings] = useState(() => {
  const stored = localStorage.getItem('settings');
  return stored ? JSON.parse(stored) : {};
});
```

The lab confirmed the initializer function ran once across three renders. Use it for reads from storage or the DOM, building maps or indexes, and heavy transforms. Skip it for cheap values such as `useState(0)` or `useState(props.value)`. In a server-rendered component, reading `localStorage` in the initializer gives a different first render on server and client; see the hydration rules in [react-perf-rendering-and-js.md](react-perf-rendering-and-js.md).

## Memoize where it pays

### Extract expensive work into memoized components

Impact medium. A `useMemo` at the top of a component runs before any early return. Moving the work into its own memoized child lets the parent return early without paying for it.

```tsx
// Computes the avatar even while loading
function Profile({ user, loading }: Props) {
  const avatar = useMemo(() => <Avatar id={computeAvatarId(user)} />, [user]);
  if (loading) return <Skeleton />;
  return <div>{avatar}</div>;
}

// Skips the work while loading
const UserAvatar = memo(function UserAvatar({ user }: { user: User }) {
  const id = useMemo(() => computeAvatarId(user), [user]);
  return <Avatar id={id} />;
});
function Profile({ user, loading }: Props) {
  if (loading) return <Skeleton />;
  return <div><UserAvatar user={user} /></div>;
}
```

### Keep default props of memoized components stable

Impact medium. A default of `() => {}`, `[]` or `{}` in the parameter list is a new value on each render, so `memo` sees changed props every time the prop is omitted. Hoist the default to a module constant.

```tsx
const NOOP = () => {};
const UserAvatar = memo(function UserAvatar({ onClick = NOOP }: { onClick?: () => void }) {
  /* ... */
});
```

### Do not wrap simple expressions in useMemo

Impact low to medium. For a cheap expression with a primitive result, such as `a.isLoading || b.isLoading`, calling the hook and comparing its dependencies costs more than the expression. Write it inline.

### Split combined computations

Impact medium. One `useMemo` or `useEffect` that does two independent jobs reruns both when either input changes. Split them so each reruns only for its own inputs.

```tsx
const filtered = useMemo(() => products.filter((p) => p.category === category), [products, category]);
const sorted = useMemo(
  () => filtered.toSorted((a, b) => (sortOrder === 'asc' ? a.price - b.price : b.price - a.price)),
  [filtered, sortOrder],
);

useEffect(() => { analytics.trackPageView(pathname); }, [pathname]);
useEffect(() => { document.title = `${pageTitle} | My App`; }, [pageTitle]);
```

### Stable callbacks and custom comparisons

`useCallback` matters only when the callback goes to a memoized child or into a dependency list. Combine it with functional updates so its own dependency list stays empty.

`React.memo` takes an optional comparison function. Use it rarely. A comparison that checks only some props (for example the item's fields but not the `onSelect` handler) makes the child keep an old handler, which is a stale closure bug. Prefer stable props and the default shallow comparison.

Inline objects and arrays in JSX (`style={{ color: 'red' }}`) are a new reference each render. That only matters when the receiver is memoized or uses the value in a dependency list. Hoist constants to module scope, and use `useMemo` for values built from props.

## Narrow effect dependencies

Impact low. Depend on the primitive you use, not the object that holds it, and depend on the derived answer, not the raw input.

```tsx
useEffect(() => { console.log(user.id); }, [user.id]);   // not [user]

const isMobile = width < 768;
useEffect(() => { if (isMobile) enableMobileMode(); }, [isMobile]);   // not [width]
```

## Put interaction logic in event handlers

Impact medium. If a side effect happens because the user did something, run it in that handler. Modeling it as "set a flag, then react to the flag in an effect" reruns the effect when unrelated dependencies change and can fire the action twice.

```tsx
// Wrong: posts again if theme changes while submitted is true
const [submitted, setSubmitted] = useState(false);
useEffect(() => {
  if (submitted) { post('/api/register'); showToast('Registered', theme); }
}, [submitted, theme]);

// Right
function handleSubmit() {
  post('/api/register');
  showToast('Registered', theme);
}
```

Effects are for keeping something in sync with an outside system (a subscription, a socket, a non-React widget), not for responding to clicks.

## Mark non-urgent updates as transitions

Impact medium. Updates that can lag a little, such as a value tracked on scroll or a big list re-render after a filter change, can go in `startTransition`. React keeps urgent updates (typing, clicking) responsive and renders the transition when it can.

```tsx
import { startTransition } from 'react';

useEffect(() => {
  const onScroll = () => startTransition(() => setScrollY(window.scrollY));
  window.addEventListener('scroll', onScroll, { passive: true });
  return () => window.removeEventListener('scroll', onScroll);
}, []);
```

Do not put the value of a controlled text input in a transition. The input must update urgently, or typing feels broken.

## Defer expensive renders behind input

Impact medium. When typing drives an expensive filter or chart, keep the input on the urgent value and render the heavy part from a deferred copy.

```tsx
function Search({ items }: { items: Item[] }) {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const filtered = useMemo(
    () => items.filter((item) => fuzzyMatch(item, deferredQuery)),
    [items, deferredQuery],
  );
  const isStale = query !== deferredQuery;
  return (
    <>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <div style={{ opacity: isStale ? 0.7 : 1 }}>
        <ResultsList results={filtered} />
      </div>
    </>
  );
}
```

Wrap the expensive work in `useMemo` (or put it in a memoized child) keyed on the deferred value, or it still runs on every keystroke. Show a hint that results are catching up, such as the dimmed list above. Use it for filtering large lists and redrawing charts.

## Use refs for values that change often but do not render

Impact medium. Pointer positions, timers, "is dragging" flags and the last seen value of something are not UI state. Keep them in a ref. Writing a ref does not render.

```tsx
function Tracker() {
  const lastX = useRef(0);
  const dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      lastX.current = e.clientX;
      if (dot.current) dot.current.style.transform = `translateX(${e.clientX}px)`;
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);
  return <div ref={dot} style={{ position: 'fixed', top: 0, left: 0, width: 8, height: 8, background: 'black' }} />;
}
```

Write the DOM directly only for visual updates that React does not also control, and animate `transform` rather than `left`.

## Effect events and handler refs

These are low impact patterns for effects that subscribe to something and also call a callback that changes on every render.

### Use useEffectEvent for the latest callback

`useEffectEvent` is stable in React 19.2 and later. It wraps a function so the effect can call the latest version without listing it as a dependency.

```tsx
import { useEffect, useEffectEvent, useState } from 'react';

function SearchInput({ onSearch }: { onSearch: (q: string) => void }) {
  const [query, setQuery] = useState('');
  const onSearchEvent = useEffectEvent(onSearch);

  useEffect(() => {
    const t = setTimeout(() => onSearchEvent(query), 300);
    return () => clearTimeout(t);
  }, [query]);   // onSearch changes no longer restart the timer
}
```

### Never put an effect event in a dependency list

The function returned by `useEffectEvent` is deliberately not stable. In the lab with React 19.3.1 its identity changed on every render, so listing it as a dependency reruns the effect each render, and the hooks lint rule flags it. Depend on the reactive values, call the effect event from inside the effect or from a subscription the effect created, and do not pass it to other components or hooks.

```tsx
const handleConnected = useEffectEvent(onConnected);
useEffect(() => {
  const connection = createConnection(roomId);
  connection.on('connected', handleConnected);
  connection.connect();
  return () => connection.disconnect();
}, [roomId]);   // not [roomId, handleConnected]
```

### On older React, store the handler in a ref

```tsx
function useWindowEvent(event: string, handler: (e: Event) => void) {
  const handlerRef = useRef(handler);
  useEffect(() => { handlerRef.current = handler; }, [handler]);
  useEffect(() => {
    const listener = (e: Event) => handlerRef.current(e);
    window.addEventListener(event, listener);
    return () => window.removeEventListener(event, listener);
  }, [event]);
}
```

One source describes the effect event as a stable reference. The React docs and the lab both show it is not; the rule kept is the one above.

## Initialize the app once, not per mount

Impact low to medium. App-wide setup such as reading storage or checking an auth token should run once per page load. An effect with `[]` runs again whenever the component remounts, and twice in development under Strict Mode. Use a module-level guard, or run it in the entry module before rendering.

```tsx
let didInit = false;
function App() {
  useEffect(() => {
    if (didInit) return;
    didInit = true;
    loadFromStorage();
    checkAuthToken();
  }, []);
}
```

## Checklist

- [ ] The Profiler showed which components rendered and why, before and after.
- [ ] No component is defined inside another.
- [ ] No state is copied from props or other state by an effect.
- [ ] Updates based on the old value use the function form.
- [ ] Expensive initial state uses a lazy initializer.
- [ ] Memoization sits only where the profile showed a cost, or React Compiler handles it.
- [ ] User actions run in handlers, not in effects watching flags.
- [ ] Heavy updates behind typing use a transition or a deferred value.
- [ ] Effect events are not in dependency lists.

## Related

- [react-perf-rendering-and-js.md](react-perf-rendering-and-js.md), usetransition and hydration, rendering rules and loading states with transitions.
- [react-perf-waterfalls-and-server.md](react-perf-waterfalls-and-server.md), react performance, the higher impact categories.
- [react-perf-bundle-and-loading.md](react-perf-bundle-and-loading.md), react performance, bundle rules.
- [react-patterns-and-composition.md](react-patterns-and-composition.md), state and context, lifting state and context design that limits rerenders.
- [frontend-engineering.md](frontend-engineering.md), state management, choosing where state lives.
- [../experiment-loop/frontend-performance.md](../experiment-loop/frontend-performance.md), react re-renders, the general checklist and INP investigation.
- [../experiment-loop/profiling-tools.md](../experiment-loop/profiling-tools.md), profiler, recording and reading a profile.
