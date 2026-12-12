# Frontend state management

How to decide where client state lives in a React or Next.js app, and when a store library such as Zustand or Jotai earns its place over plain React.

Keywords: state management, client state, global state, zustand, jotai, nuqs, url state, search params, usestate, usereducer, context, derived state, selectors, useshallow, persist, atomwithstorage, store, rerender, 상태 관리, 전역 상태, 클라이언트 상태, url 상태, 상태 끌어올리기, 리렌더링, 스토어

## When to open this

- You are about to add a store, a context provider or a `useState` that several components need.
- A user asks why the app does not use Zustand, Jotai or another state library.
- Filters, tabs, sort or page number reset on reload or cannot be shared as a link.
- A context or store makes the whole page rerender on every keystroke.
- You are setting up Zustand or Jotai in a Next.js App Router project.

Server data (lists, records, the current user from an API) is not covered here. It belongs in a server cache, see [frontend-server-state-and-data.md](frontend-server-state-and-data.md).

## Sort the state before picking a tool

Most "state management" problems are state stored in the wrong place. Name the kind of state first, then pick its home.

| Kind of state | Example | Home | Library when it pays |
| --- | --- | --- | --- |
| Local UI | Open menu, hover, draft text | `useState` in the component | None |
| Local with rules | Multi-step wizard, editor with undo | `useReducer` in the component | None |
| Computable | Total, filtered list, `isValid` | Computed during render | None |
| Shareable view state | Filters, sort, page, selected tab, search query | The URL | `nuqs` |
| Shared by nearby parts | Accordion group, form section | Lift to the closest common parent | None |
| Read often, written rarely | Theme, locale, feature flags | Context | None |
| Shared by distant parts, changes often | Editor selection, player state, canvas tools, cart | A store with selectors | Zustand or Jotai |
| Survives reload, not shareable | Sidebar collapsed, dismissed banners | Store with persistence | Zustand `persist` or Jotai `atomWithStorage` |
| From the server | Products, user profile, comments | A server cache | Server Components or TanStack Query |
| Form fields | Inputs and validation | The form library or native form state | See [frontend-forms-engineering.md](frontend-forms-engineering.md) |

Then climb this ladder and stop at the first step that works. Each step up adds a concept and a dependency, so it needs a reason.

1. `useState` or `useReducer` in the component that owns it.
2. Compute it from what you already have.
3. Put it in the URL if a reload or a shared link should keep it.
4. Lift it to the nearest common parent, or pass components as `children`.
5. Context, for values that change rarely.
6. A store, when the conditions in "When a store pays" hold.

## Record the choice

When you add a library, write one line in the plan or the summary saying what problem it solves here. When you stay with plain React, say that too ("state is local to two components; no store needed"). The user should never have to ask whether a library was considered. If the project already uses a store library, use that one rather than adding a second.

## Local state first

`useState` is right for state that one component owns. Use `useReducer` when the next state depends on the previous one through several named transitions, since the reducer puts every rule in one testable function.

```tsx
type Step = 'details' | 'shipping' | 'review';
type WizardState = { step: Step; data: Partial<Order> };
type WizardAction =
  | { type: 'next'; patch: Partial<Order> }
  | { type: 'back' }
  | { type: 'reset' };

const steps: Step[] = ['details', 'shipping', 'review'];

function wizardReducer(state: WizardState, action: WizardAction): WizardState {
  const i = steps.indexOf(state.step);
  switch (action.type) {
    case 'next':
      return { step: steps[Math.min(i + 1, steps.length - 1)], data: { ...state.data, ...action.patch } };
    case 'back':
      return { ...state, step: steps[Math.max(i - 1, 0)] };
    case 'reset':
      return { step: 'details', data: {} };
  }
}
```

To reset a component's state when an id changes, give it `key={id}` instead of an effect that clears state.

## Derive, do not store

If a value can be computed from props or other state, compute it during render. A stored copy can drift from its source, and syncing it with an effect costs an extra render.

```tsx
// Wrong: a second source of truth, synced late
const [visible, setVisible] = useState<Todo[]>([]);
useEffect(() => setVisible(todos.filter((t) => !t.done)), [todos]);

// Right: computed every render
const visible = todos.filter((t) => !t.done);
```

Wrap the computation in `useMemo` only when it is measurably slow. In a store, derive inside the selector or in a derived atom, not by writing a second field.

## Put shareable view state in the URL

Filters, sort, pagination, the active tab and a search query belong in the URL. Back and forward then work, a reload keeps the view, and a link reproduces it.

In App Router, a Server Component page reads `searchParams` (a promise since Next.js 15) and fetches with it. For client components that read and write the URL, `nuqs` gives a `useState`-like hook with typed parsers. Install its adapter once in the root layout.

```tsx
// app/layout.tsx
import { NuqsAdapter } from 'nuqs/adapters/next/app';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <NuqsAdapter>{children}</NuqsAdapter>
      </body>
    </html>
  );
}
```

```tsx
// app/products/search-params.ts (shared by server and client)
import { parseAsInteger, parseAsString, parseAsStringLiteral, createLoader } from 'nuqs/server';

export const productParams = {
  q: parseAsString.withDefault(''),
  sort: parseAsStringLiteral(['price', 'newest'] as const).withDefault('newest'),
  page: parseAsInteger.withDefault(1),
};
export const loadProductParams = createLoader(productParams);
```

```tsx
// app/products/filters.tsx
'use client';
import { useQueryStates } from 'nuqs';
import { productParams } from './search-params';

export function Filters() {
  const [{ q }, setParams] = useQueryStates(productParams, { shallow: false });
  return (
    <input
      aria-label="Search products"
      value={q}
      onChange={(e) => setParams({ q: e.target.value, page: 1 })}
    />
  );
}
```

- Updates are shallow by default, meaning client only. Set `shallow: false` when a Server Component reads the same params and must render again.
- `history` defaults to replace. Use `'push'` only when each change should be a Back step, such as moving between pages.
- Default values are removed from the URL (`clearOnDefault` is on since nuqs 2), so links stay short.
- On the server, `await loadProductParams(searchParams)` gives the same typed values the client sees. Parsers fall back to the default on bad input; validate with zod when values must meet stricter rules.
- Do not put secrets, large objects or fast-changing values such as a drag position in the URL.

Without nuqs, read with `useSearchParams` and write with `router.replace` and a new `URLSearchParams`. That works for one or two params; nuqs pays when there are several typed params or the server reads them too.

## Lift state and use context for slow values

When two siblings need the same state, move it to their nearest common parent and pass it down. When props pass through layers that do not use them, first try passing components as `children`, so the middle layers never see the data.

Context fits values many components read and few write, such as theme, locale or the signed-in user's id. Every consumer rerenders when the value changes, so context is a poor fit for values that change on every keystroke or animation frame.

- Memoize the provider value, or it is a new object on every render of the provider.
- Split state and actions into two contexts, so components that only dispatch do not rerender when state changes.
- A context with a guard hook that throws outside its provider is the pattern in [react-patterns-and-composition.md](react-patterns-and-composition.md).

## When a store pays

Add a store when at least one of these is true and the cheaper steps above do not solve it.

- Many components far apart in the tree read and write the same client state.
- The state changes often and only a few readers care about each change, so context would rerender too much.
- The state must survive reload in `localStorage` or `sessionStorage`.
- Code outside React (a websocket handler, an editor plugin) has to read or write it.
- The logic is big enough that you want it in one module you can test without rendering.

Stay with plain React when the state is used by one screen, when it is server data, or when it is URL state. A store added "in case we need it later" is the most common over-engineering in this area.

## Zustand v5

Zustand is one store with actions next to the state. Components subscribe through selectors and rerender only when the selected value changes. Current major is v5.

```tsx
// stores/editor-store.ts
import { create } from 'zustand';

type Tool = 'select' | 'pen' | 'text';
type EditorState = {
  tool: Tool;
  selectedIds: string[];
  setTool: (tool: Tool) => void;
  toggleSelected: (id: string) => void;
  clearSelection: () => void;
};

export const useEditorStore = create<EditorState>()((set) => ({
  tool: 'select',
  selectedIds: [],
  setTool: (tool) => set({ tool }),
  toggleSelected: (id) =>
    set((s) => ({
      selectedIds: s.selectedIds.includes(id) ? s.selectedIds.filter((x) => x !== id) : [...s.selectedIds, id],
    })),
  clearSelection: () => set({ selectedIds: [] }),
}));
```

```tsx
import { useShallow } from 'zustand/react/shallow';

const tool = useEditorStore((s) => s.tool);                          // one value
const count = useEditorStore((s) => s.selectedIds.length);           // derived in the selector
const { setTool, clearSelection } = useEditorStore(
  useShallow((s) => ({ setTool: s.setTool, clearSelection: s.clearSelection })),
);
```

- Always pass a selector. Calling the hook with no selector subscribes to the whole store.
- A selector that returns a new object or array each time can loop forever in v5 ("Maximum update depth exceeded"). Select single values, or wrap the selector in `useShallow`.
- Note the curried `create<T>()(...)` form, which TypeScript needs for inference.
- `set` merges one level deep. Nested objects need an explicit spread.
- For a large store, split it into slices typed with `StateCreator<Full, [], [], Slice>` and combine them in one `create`. Apply middleware only on the combined store, not inside slices.

Persist with the `persist` middleware. Store only what must survive reload.

```tsx
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

type Prefs = { sidebarOpen: boolean; density: 'compact' | 'cozy'; toggleSidebar: () => void };

export const usePrefs = create<Prefs>()(
  persist(
    (set) => ({
      sidebarOpen: true,
      density: 'cozy',
      toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
    }),
    {
      name: 'prefs',
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ sidebarOpen: s.sidebarOpen, density: s.density }),
    },
  ),
);
```

Bump `version` and add `migrate` when the stored shape changes. With server rendering, the server has no `localStorage`, so the first client render can disagree with the HTML. Set `skipHydration: true` and call `usePrefs.persist.rehydrate()` in an effect after mount. Never persist access tokens; sessions belong in `httpOnly` cookies.

### Zustand in Next.js App Router

A store created with `create` at module level lives as long as the server process. Client Components also render on the server, so anything written to that store during a request can leak into the next user's request. Use a module store only when its initial state is the same for everyone and it is written only from event handlers and effects.

When the initial state depends on the request (the user, cookies, route params) or the store should belong to one route, create it per request with `createStore` from `zustand/vanilla` and provide it through context.

```tsx
// stores/cart-store.ts
import { createStore } from 'zustand/vanilla';

export type CartState = { items: { id: string; qty: number }[] };
export type CartStore = CartState & { add: (id: string) => void };

export const createCartStore = (init: CartState = { items: [] }) =>
  createStore<CartStore>()((set) => ({
    ...init,
    add: (id) =>
      set((s) => {
        const hit = s.items.find((i) => i.id === id);
        return {
          items: hit ? s.items.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)) : [...s.items, { id, qty: 1 }],
        };
      }),
  }));
```

```tsx
// providers/cart-store-provider.tsx
'use client';
import { createContext, useContext, useState, type ReactNode } from 'react';
import { useStore } from 'zustand';
import { createCartStore, type CartState, type CartStore } from '@/stores/cart-store';

type CartApi = ReturnType<typeof createCartStore>;
const CartContext = createContext<CartApi | null>(null);

export function CartStoreProvider({ init, children }: { init?: CartState; children: ReactNode }) {
  const [store] = useState(() => createCartStore(init));
  return <CartContext value={store}>{children}</CartContext>;
}

export function useCartStore<T>(selector: (s: CartStore) => T): T {
  const store = useContext(CartContext);
  if (!store) throw new Error('useCartStore must be used inside CartStoreProvider');
  return useStore(store, selector);
}
```

The `useState` initializer creates the store once per mount, which means once per request on the server and once in the browser. Do not create it with `useMemo`, which React may discard. Load initial data in a Server Component and pass plain serializable data as `init`, never the store itself.

## Jotai v3

Jotai builds state from small atoms. A component subscribes to the atoms it reads, and derived atoms recompute when their inputs change. Current major is v3, which keeps the v2 hooks except the removed `delay` option; `atomFamily` moved to the `jotai-family` package and `loadable` was removed in favor of `unwrap`.

```tsx
import { atom, useAtom, useAtomValue, useSetAtom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';

type Row = { id: string; price: number };

export const rowsAtom = atom<Row[]>([]);
export const selectedIdsAtom = atom<Set<string>>(new Set<string>());

// Derived, read-only
export const selectedTotalAtom = atom((get) => {
  const ids = get(selectedIdsAtom);
  return get(rowsAtom).filter((r) => ids.has(r.id)).reduce((sum, r) => sum + r.price, 0);
});

// Write-only action
export const toggleRowAtom = atom(null, (get, set, id: string) => {
  const next = new Set(get(selectedIdsAtom));
  if (next.has(id)) next.delete(id);
  else next.add(id);
  set(selectedIdsAtom, next);
});

export const densityAtom = atomWithStorage<'compact' | 'cozy'>('density', 'cozy');

function Total() {
  const total = useAtomValue(selectedTotalAtom); // read only, no setter
  return <output>{total}</output>;
}

function RowCheckbox({ id }: { id: string }) {
  const toggle = useSetAtom(toggleRowAtom); // write only, no rerender on reads
  return <input type="checkbox" aria-label={`Select row ${id}`} onChange={() => toggle(id)} />;
}
```

- Use `useAtomValue` when the component only reads and `useSetAtom` when it only writes. `useAtom` gives both.
- Define atoms at module level. An atom created during render needs `useMemo`, or it is a new atom every render.
- `atomWithStorage` reads `localStorage` by default and syncs across tabs. Its first render uses the initial value unless `getOnInit: true`. Writing `RESET` from `jotai/utils` removes the stored item.

### Jotai in Next.js App Router

Without a `Provider`, Jotai uses one global store, which on the server is shared by every request. Wrap the tree in a `Provider` inside a client component so each request gets its own store.

```tsx
// app/providers.tsx
'use client';
import { Provider } from 'jotai';

export function JotaiProvider({ children }: { children: React.ReactNode }) {
  return <Provider>{children}</Provider>;
}
```

- Seed atoms from server data with `useHydrateAtoms` from `jotai/utils` in a client component under the provider.
- For `atomWithStorage` with a custom storage, guard browser globals (`typeof window !== 'undefined' ? window.sessionStorage : undefined`). If the UI depends on the stored value, render that part only on the client to avoid a hydration mismatch.

## Zustand or Jotai

| Question | Zustand | Jotai |
| --- | --- | --- |
| Shape of the state | One object with actions, like a small module | Many independent pieces that combine |
| Derived values | Selectors, computed on read | Derived atoms, cached and tracked |
| Use outside React | Easy, `store.getState()` and `subscribe` | Possible through a store, less common |
| Rerender control | Pick a selector per read, `useShallow` for objects | Automatic per atom |
| Fits well | App-wide UI state, an editor, a cart, code that calls in from outside React | Fine-grained, interdependent values such as a spreadsheet, a form builder, a node editor |
| Next.js setup | Store factory and context provider per request | `Provider` per request |

Either is fine for typical app state. Do not use both in one app without a clear split.

## Server data stays out of client stores

Do not fetch in an effect and copy the response into Zustand, Jotai or context. That copy has no staleness, no refetch on focus, no deduplication and no invalidation after a mutation, so it goes stale and every feature rebuilds caching by hand. Fetch in Server Components or with TanStack Query, and keep only client decisions in the store, such as the selected row id. Look up the row from the server cache by that id. Details in [frontend-server-state-and-data.md](frontend-server-state-and-data.md).

## Keep rerenders small

- Subscribe to the smallest value that changes what you render, such as `s.items.length` instead of `s.items`.
- Keep fast-changing values (pointer position, scroll, a timer) out of context. Use a store selector, a ref, or local state in the leaf that shows it.
- Split a large context into separate state and actions contexts, or move it to a store.
- Read stores in leaf components, not in a page component that then passes values down.
- See [react-perf-rerender.md](react-perf-rerender.md) for memo, context splitting and measuring.

## Test stores

- Zustand per-request stores are easy to test. Create a fresh store with the factory, call actions through `store.getState()`, and assert on the state. No rendering needed.
- For a module-level Zustand store, reset it between tests with `useStore.setState(useStore.getInitialState(), true)`. The Zustand docs also show a `__mocks__/zustand.ts` that resets every store after each test in Jest or Vitest.
- For Jotai, create a store with `createStore()` from `jotai`, use `store.set` and `store.get` to test derived atoms and actions, and render components under `<Provider store={store}>` so tests do not share state.
- For nuqs, wrap components in `NuqsTestingAdapter` from `nuqs/adapters/testing` with `searchParams` and an `onUrlUpdate` spy.
- Test behavior through the actions and selectors, not internal field names.

## Anti-patterns

- One global store for everything, including state used by a single component. Local state is simpler and disappears with the component.
- Server responses copied into a client store or context, then synced by hand after every mutation.
- A context whose value changes on every keystroke, rerendering every consumer.
- Storing values that can be computed, such as `total`, `count` or `isEmpty`, next to their source.
- Filters, tabs and pagination in `useState`, so reload and shared links lose them.
- A module-level store written during server rendering in Next.js, leaking data between users.
- Zustand selectors that build a new object without `useShallow`.
- Persisting the whole store, including tokens, transient flags or data that should come from the server.
- Adding a second state library next to one the project already uses.

## Check

- [ ] Every piece of state has a named kind and a home from the table, and the cheapest working home was chosen.
- [ ] The plan or summary says why a store was added, or why plain React was enough.
- [ ] No value is stored that can be derived from other state.
- [ ] Filters, sort, pagination and tabs live in the URL, typed with nuqs or parsed with care.
- [ ] Context holds only values that change rarely, with a memoized value.
- [ ] No server data lives in a client store or context.
- [ ] Every Zustand read uses a selector; object or array selectors use `useShallow`.
- [ ] In Next.js App Router, stores that hold request-specific data are created per request (Zustand provider or Jotai `Provider`).
- [ ] Persisted state uses `partialize` or a dedicated atom, has a version, and handles hydration mismatch.
- [ ] Stores and atoms have unit tests that reset state between tests.

## Related

- [frontend-server-state-and-data.md](frontend-server-state-and-data.md), tanstack query, server actions, where server data lives instead of a client store.
- [frontend-engineering.md](frontend-engineering.md), state overview, the short version of where state should live.
- [react-patterns-and-composition.md](react-patterns-and-composition.md), context provider, lifting state and putting a store behind a context interface.
- [react-perf-rerender.md](react-perf-rerender.md), rerenders and memo, measuring and cutting rerenders caused by state.
- [frontend-forms-engineering.md](frontend-forms-engineering.md), form state, field state that should not go in a global store.
- [../code-review/concurrency-and-state.md](../code-review/concurrency-and-state.md), shared state bugs, races and stale state found in review.
