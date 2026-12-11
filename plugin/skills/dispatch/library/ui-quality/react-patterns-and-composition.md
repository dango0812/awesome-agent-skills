# React patterns and composition

How to shape React component APIs that stay simple as features pile up, with compound components, lifted state behind a context interface, explicit variants, custom hooks, error boundaries and the React 19 API changes.

Keywords: composition, compound components, boolean props, render props, children, context, provider, lift state, dependency injection, explicit variants, custom hooks, usesyncexternalstore, error boundary, higher-order component, forwardref, use(), react 19, typescript props, 컴포넌트 설계, 합성 컴포넌트, 컴파운드 컴포넌트, 커스텀 훅, 컨텍스트, 상태 끌어올리기, 에러 바운더리

## When to open this

- A component has grown a list of boolean props such as `isThread`, `isEditing`, `showX`.
- You are designing a reusable component or a component library API.
- Two parts of the screen that are not parent and child need the same state.
- You are writing or reviewing custom hooks, context providers or error boundaries.
- The project moved to React 19 and old patterns like `forwardRef` are still around.

## Principles

1. Composition over configuration. Let the caller put pieces together instead of adding a prop for each variation.
2. Lift state into a provider. State lives in a provider component, not trapped inside the UI that happens to show it.
3. Compose the internals. Subcomponents read shared state from context instead of receiving it through props.
4. Make variants explicit. Write `ThreadComposer` and `EditComposer`, not one `Composer` with `isThread` and `isEditing`.

These also make a codebase easier for an agent to change safely, since each variant states what it renders.

## Avoid boolean prop proliferation

Impact high. Every boolean doubles the number of states a component can be in, and most combinations were never designed or tested.

```tsx
// Hard to reason about: what does isDMThread plus isEditing render?
function Composer({ onSubmit, isThread, channelId, isDMThread, dmId, isEditing, isForwarding }: Props) {
  return (
    <form>
      <Header />
      <Input />
      {isDMThread ? <AlsoSendToDMField id={dmId} /> : isThread ? <AlsoSendToChannelField id={channelId} /> : null}
      {isEditing ? <EditActions /> : isForwarding ? <ForwardActions /> : <DefaultActions />}
      <Footer onSubmit={onSubmit} />
    </form>
  );
}
```

Compose instead. Each variant lists exactly what it shows and shares the parts.

```tsx
function ThreadComposer({ channelId }: { channelId: string }) {
  return (
    <Composer.Frame>
      <Composer.Header />
      <Composer.Input />
      <AlsoSendToChannelField id={channelId} />
      <Composer.Footer>
        <Composer.Formatting />
        <Composer.Emojis />
        <Composer.Submit />
      </Composer.Footer>
    </Composer.Frame>
  );
}

function EditComposer() {
  return (
    <Composer.Frame>
      <Composer.Input />
      <Composer.Footer>
        <Composer.Formatting />
        <Composer.CancelEdit />
        <Composer.SaveEdit />
      </Composer.Footer>
    </Composer.Frame>
  );
}
```

The two copies of this rule set rate it differently (one critical, one high). The level does not change the advice. A single boolean for a real binary choice, such as `disabled`, is fine. The smell is booleans that select a mode.

## Build compound components on a shared context

Impact high. A complex component becomes a set of small parts that read one context. The caller composes the parts it needs.

```tsx
type ComposerContextValue = { state: ComposerState; actions: ComposerActions; meta: ComposerMeta };
const ComposerContext = createContext<ComposerContextValue | null>(null);

function useComposer() {
  const value = use(ComposerContext);
  if (!value) throw new Error('Composer parts must be inside a Composer provider');
  return value;
}

function ComposerProvider({ children, state, actions, meta }: ProviderProps) {
  return <ComposerContext value={{ state, actions, meta }}>{children}</ComposerContext>;
}

function ComposerFrame({ children }: { children: React.ReactNode }) {
  return <form onSubmit={(e) => e.preventDefault()}>{children}</form>;
}

function ComposerInput() {
  const { state, actions: { update }, meta: { inputRef } } = useComposer();
  return (
    <textarea
      ref={inputRef}
      aria-label="Message"
      value={state.input}
      onChange={(e) => update((s) => ({ ...s, input: e.target.value }))}
    />
  );
}

function ComposerSubmit() {
  const { actions: { submit }, state } = useComposer();
  return <button type="button" onClick={submit} disabled={state.isSubmitting}>Send</button>;
}

export const Composer = {
  Provider: ComposerProvider,
  Frame: ComposerFrame,
  Input: ComposerInput,
  Submit: ComposerSubmit,
  // Header, Footer, Attachments, Formatting, Emojis ...
};
```

- The guard hook turns a missing provider into a clear error instead of a crash on `null`.
- `<ComposerContext value>` as a provider is React 19 syntax. On React 18 write `<ComposerContext.Provider value>`.
- A context value object built inline is new on each render and rerenders every consumer. When the provider renders often, memoize the value or split rarely changing parts (actions) into their own context.
- Compound parts of an interactive widget still owe the widget's keyboard and ARIA behavior. A compound `Select` whose options are clickable `div`s is not usable by keyboard or screen reader. Use a native `select`, or follow the listbox or combobox pattern in [accessibility-screen-readers-and-aria.md](accessibility-screen-readers-and-aria.md), or build on a headless library that does.

## Put state behind a context interface

Impact high. Define the context as a contract with three parts. `state` is the data, `actions` are the things you can do, and `meta` holds extras such as refs. The UI depends only on this interface. Any provider that implements it can drive the same UI.

```tsx
interface ComposerState { input: string; attachments: Attachment[]; isSubmitting: boolean }
interface ComposerActions {
  update: (updater: (s: ComposerState) => ComposerState) => void;
  submit: () => void;
}
interface ComposerMeta { inputRef: React.RefObject<HTMLTextAreaElement | null> }
```

Two providers, one UI.

```tsx
// Local state, for a short-lived dialog
function ForwardMessageProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState(initialState);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const submit = useForwardMessage();
  return <Composer.Provider state={state} actions={{ update: setState, submit }} meta={{ inputRef }}>{children}</Composer.Provider>;
}

// Global synced state, for a channel
function ChannelProvider({ channelId, children }: { channelId: string; children: React.ReactNode }) {
  const { state, update, submit } = useGlobalChannel(channelId);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  return <Composer.Provider state={state} actions={{ update, submit }} meta={{ inputRef }}>{children}</Composer.Provider>;
}
```

### Only the provider knows how state is stored

Impact medium. Whether state comes from `useState`, Zustand, a reducer or a server sync is the provider's business. A UI component that calls `useGlobalChannelState` directly is tied to that one store and cannot be reused in a dialog that keeps local state. Move the store calls into the provider and keep the UI on the interface.

### Lift state into the provider so siblings can reach it

Impact high. Components that need shared state do not have to sit inside the visual component. They only have to be inside the provider.

```tsx
function ForwardMessageDialog() {
  return (
    <ForwardMessageProvider>
      <Dialog>
        <Composer.Frame>
          <Composer.Input />
        </Composer.Frame>
        <MessagePreview />        {/* reads state.input */}
        <DialogActions>
          <CancelButton />
          <ForwardButton />       {/* calls actions.submit */}
        </DialogActions>
      </Dialog>
    </ForwardMessageProvider>
  );
}

function ForwardButton() {
  const { actions } = useComposer();
  return <button type="button" onClick={actions.submit}>Forward</button>;
}
```

The two shapes this replaces are both wrong. Syncing child state up to a parent with an effect (`useEffect(() => onInputChange(state.input), [state.input])`) adds a render per keystroke and can drift. Reading child state through a ref on submit hides the data flow and breaks anything that needs to render from that state.

## Make variants explicit

Impact medium. Instead of `<Composer isThread isEditing={false} channelId="abc" showAttachments />`, write `<ThreadComposer channelId="abc" />`, `<EditMessageComposer messageId="xyz" />`, `<ForwardMessageComposer messageId="123" />`. Each variant wraps its own provider and composes the shared parts. A reader can see which provider it uses, which UI it includes and which actions exist, and there are no impossible prop combinations.

## Prefer children over render props

Impact medium. `renderHeader`, `renderFooter` and `renderActions` props force callers to learn callback signatures and cannot be rearranged. Children compose naturally.

```tsx
<Composer.Frame>
  <CustomHeader />
  <Composer.Input />
  <Composer.Footer>
    <Composer.Formatting />
    <SubmitButton />
  </Composer.Footer>
</Composer.Frame>
```

Render props are right when the parent hands data back to the child, as in `renderItem={({ item, index }) => <Row item={item} />}` for a list, or a component that exposes a measured value. Use children for static structure.

## Other reuse patterns and when they fit

| Pattern | Fits | Prefer instead when |
| --- | --- | --- |
| Custom hook | Sharing stateful logic without markup | Almost always the first choice for logic |
| Compound components | A widget with several related parts | The widget has one fixed layout |
| Render prop | Giving the caller data to render with | Only structure varies (use children) |
| Higher-order component | Wrapping many components with the same guard, such as `withAuth`, in older code | A hook or a layout route can do it, which is clearer and types better |
| Context | Values many components read and rarely write (theme, locale, current user) | Only one or two levels need it (pass props or children) |

## Custom hooks that hold up

These versions fix problems in the common recipes. Each was run in the lab with React 19.3.1 under jsdom unless noted.

### Fetching with a stale guard

A naive `useAsync` sets state from whichever request finishes last. Ignore results from an effect that has been cleaned up.

```tsx
function useAsync<T>(fn: () => Promise<T>, key: unknown) {
  const [state, setState] = useState<{ status: 'idle' | 'loading' | 'success' | 'error'; data: T | null; error: unknown }>(
    { status: 'idle', data: null, error: null },
  );
  useEffect(() => {
    let ignore = false;
    setState({ status: 'loading', data: null, error: null });
    fn().then(
      (data) => { if (!ignore) setState({ status: 'success', data, error: null }); },
      (error) => { if (!ignore) setState({ status: 'error', data: null, error }); },
    );
    return () => { ignore = true; };
  }, [key]);
  return state;
}
```

In the lab, switching from a slow request to a fast one showed only the fast result. For real apps, prefer a data library (TanStack Query, SWR) or server fetching, which add caching, retries and deduplication. Pass an `AbortSignal` to `fetch` when cancelling saves real work.

### Debounced value

```tsx
function useDebounce<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}
```

Not run in the lab; it is the standard form. Pair it with the stale guard above when the debounced value starts a request, since a slow older response can still arrive after a newer one.

### Values from outside React: storage and media queries

Read browser state through `useSyncExternalStore`. Its third argument is the value used on the server and during hydration, so the first client render matches the server and updates after.

```tsx
function useMediaQuery(query: string) {
  const subscribe = useCallback((onChange: () => void) => {
    const mql = window.matchMedia(query);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}
```

```tsx
const storageListeners = new Set<() => void>();
function subscribeStorage(cb: () => void) {
  storageListeners.add(cb);
  window.addEventListener('storage', cb);
  return () => { storageListeners.delete(cb); window.removeEventListener('storage', cb); };
}

function useLocalStorage<T>(key: string, initial: T) {
  const raw = useSyncExternalStore(
    subscribeStorage,
    () => { try { return localStorage.getItem(key); } catch { return null; } },
    () => null,
  );
  const value: T = raw === null ? initial : JSON.parse(raw);
  const setValue = useCallback((next: T | ((cur: T) => T)) => {
    let cur = initial;
    try { const r = localStorage.getItem(key); if (r !== null) cur = JSON.parse(r); } catch {}
    const resolved = next instanceof Function ? next(cur) : next;
    try { localStorage.setItem(key, JSON.stringify(resolved)); } catch {}
    storageListeners.forEach((l) => l());
  }, [key, initial]);
  return [value, setValue] as const;
}
```

In the lab, two functional updates in one event gave 2 (the common recipe that closes over the stored value gives 1), and the server render used the initial value. The media query hook gave `false` on the server and updated on change. Mind the breakpoint edge. Tailwind's `md` starts at 768px, so a "mobile" query must be `(max-width: 767px)`, or both match at exactly 768.

### Previous value

Reading a ref during render, the usual `usePrevious`, is discouraged by the React docs, and React 19 types require an argument to `useRef`. Store the previous value in state and update it while rendering.

```tsx
function usePrevious<T>(value: T) {
  const [prev, setPrev] = useState<T | undefined>(undefined);
  const [cur, setCur] = useState(value);
  if (!Object.is(value, cur)) { setPrev(cur); setCur(value); }
  return prev;
}
```

The lab showed `prev` stayed at the last different value across a rerender with the same value.

## Shared state with a reducer or a store

For state many components change, a reducer behind a context works without a library. Keep derived values out of state.

```tsx
function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  const total = useMemo(() => state.items.reduce((s, i) => s + i.price * i.quantity, 0), [state.items]);
  const value = useMemo(() => ({ items: state.items, total, dispatch }), [state.items, total]);
  return <CartContext value={value}>{children}</CartContext>;
}
```

One source stores `total` in reducer state and overwrites it in the provider. Deriving it, as above, removes the chance of the two disagreeing.

With a store library such as Zustand, select the slice you need (`useAuthStore((s) => s.user)`) rather than calling the hook with no selector, which rerenders on any change. Do not persist access tokens to `localStorage` through a persist middleware. Keep sessions in `httpOnly` cookies set by the server.

## Error boundaries

An error boundary catches errors thrown while rendering its children and shows a fallback instead of a blank page. It is still a class component in React 19, or use the `react-error-boundary` package.

```tsx
class ErrorBoundary extends React.Component<{ fallback: React.ReactNode; onError?: (e: Error, info: React.ErrorInfo) => void; children: React.ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  componentDidCatch(error: Error, info: React.ErrorInfo) { this.props.onError?.(error, info); }
  render() { return this.state.error ? this.props.fallback : this.props.children; }
}

<ErrorBoundary fallback={<SectionError onRetry={retry} />} onError={reportError}>
  <Suspense fallback={<SectionSkeleton />}>
    <AsyncSection />
  </Suspense>
</ErrorBoundary>
```

- Boundaries do not catch errors in event handlers, in async code such as timers or promises outside render, during server rendering, or in the boundary itself. Catch those where they happen and set state.
- Place boundaries around independent sections, so one failing widget does not take down the page. Put one at the root as a last resort.
- Do not show raw `error.message` to users. Show what happened and a way to retry, and send the details to your error reporting.
- A retry must also reset whatever caused the error (refetch, clear the bad input), or it fails again at once.
- React 19 root options `onCaughtError` and `onUncaughtError` let you report errors centrally.

## React 19 API changes

React 19 only. Skip on React 18. Checked against React 19.3.1 exports.

| Change | Before | Now |
| --- | --- | --- |
| Refs | `forwardRef((props, ref) => ...)` | `ref` is a normal prop on function components: `function Input({ ref, ...props })` |
| Reading context | `useContext(Ctx)` | `use(Ctx)` also works, and unlike hooks it can be called inside `if` and loops (not inside `try` and `catch`). `useContext` still works and is not deprecated. |
| Providing context | `<Ctx.Provider value>` | `<Ctx value>` |
| Reading a promise | Effects and state | `use(promise)` inside a `Suspense` boundary |
| Form submissions | Manual pending and error state | `useActionState`, `useFormStatus`, `useOptimistic` and `<form action>` |
| Effect events | Refs holding the latest handler | `useEffectEvent`, stable from React 19.2 |
| Hidden UI | Unmount or CSS | `<Activity mode>` |

```tsx
// React 19
function ComposerInput({ ref, ...props }: Props & { ref?: React.Ref<HTMLTextAreaElement> }) {
  return <textarea ref={ref} {...props} />;
}
```

A component library that must support React 18 and 19 keeps `forwardRef`, which still works in 19.

## Typing component APIs

- Extend the native element's props so callers can pass `aria-*`, `id` and handlers: `interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary' | 'secondary'; isLoading?: boolean }`. Spread the rest onto the element, merge `className`, and keep `disabled={props.disabled || isLoading}`.
- Model async and multi-state data as a discriminated union, so impossible states cannot be written and a `switch` must handle every case.

```tsx
type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error };
```

- Generic components keep item types through: `function List<T>({ items, renderItem, getKey }: { items: T[]; renderItem: (item: T) => React.ReactNode; getKey: (item: T) => string })`.
- Type guards (`function isAdmin(u: User): u is Admin`) narrow unions from API responses.
- A polymorphic `as` prop (`<Box as="section">`) is handy for layout primitives. Use it sparingly; its types get complex, and `as="div"` on something clickable loses button semantics.

## Anti-patterns

- Index as key for lists that reorder, filter or insert. State and focus attach to the wrong row. Use a stable id.
- Mutating state (`items.push(x); setItems(items)`). React sees the same reference and may skip the render. Create a new array or object.
- Effects that copy props or state into other state. Derive during render; see [react-perf-rerender.md](react-perf-rerender.md).
- Context for everything. Prop drilling through two or three levels is fine. Before adding context, try passing components as `children`, so the middle layers do not need the data at all.
- One giant context with fast-changing values. Every consumer rerenders on every change. Split it or use a store with selectors.
- Components over about 200 lines, or doing fetching, state and layout at once. Split by job.

## Related

- [react-perf-rerender.md](react-perf-rerender.md), context and memo, how these patterns affect rerenders.
- [frontend-engineering.md](frontend-engineering.md), state management, where state should live and the wider architecture.
- [components-and-states.md](components-and-states.md), component api, interaction states and the container and presentation split.
- [design-tokens-and-systems.md](design-tokens-and-systems.md), component library, the design side of a component system.
- [accessibility-screen-readers-and-aria.md](accessibility-screen-readers-and-aria.md), compound widgets, ARIA patterns compound parts must follow.
- [accessibility-by-framework.md](accessibility-by-framework.md), react, framework-specific accessibility pitfalls.
- [../lean-code/interfaces-and-contracts.md](../lean-code/interfaces-and-contracts.md), interface design, the general case for small, deep interfaces.
