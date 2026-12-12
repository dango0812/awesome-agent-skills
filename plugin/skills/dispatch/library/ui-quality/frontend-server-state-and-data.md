# Frontend server state and data

How to read, cache and change server data in React and Next.js, choosing between Server Components, Server Actions, Route Handlers and TanStack Query instead of hand-written effect fetches.

Keywords: server state, data fetching, tanstack query, react query, usequery, usemutation, server actions, server components, route handlers, revalidatepath, revalidatetag, updatetag, use cache, cachetag, hydrationboundary, query keys, optimistic update, cache invalidation, zod, race condition, 서버 상태, 데이터 패칭, 캐시 무효화, 낙관적 업데이트, 리액트 쿼리, 서버 액션

## When to open this

- A screen loads data, or a button creates, updates or deletes something on the server.
- You are about to write `useEffect(() => { fetch(...) }, [])` or a home-made `api.ts` with loading flags.
- A user asks why TanStack Query, SWR or Server Actions were not used.
- Data looks stale after a save, flickers, or shows an older response after a newer one.
- You are adding polling, infinite scroll, optimistic updates or prefetching.

Client-only state (open panels, selections, filters) is in [frontend-state-management.md](frontend-state-management.md).

## Server data is a cache

Data from the server is a copy of something you do not own. It can go stale, other users change it, and two components can ask for it at once. So it needs a cache with keys, freshness rules and invalidation, not `useState`. Pick the layer that provides that cache, and say in the plan or summary which one you picked and why. If the answer is "no library", give the reason, for example "all reads happen in Server Components and writes go through Server Actions".

## Pick the tool

| Need | Use | Why |
| --- | --- | --- |
| Data for the first render of a page | Fetch in a Server Component | No client code, no browser round trip, secrets stay on the server |
| A client component reads server data once | Start the request in a Server Component, pass the promise, read it with `use()` | Streams with `Suspense`, no library |
| Create, update or delete from your own UI | Server Action | One round trip runs the write and returns the new UI |
| An HTTP endpoint for webhooks, a mobile app, third parties, or client queries | Route Handler (`app/api/.../route.ts`) | A real URL with methods, status codes and headers |
| Polling, infinite lists, refetch on focus, optimistic updates seen in many places, a cache shared by client components, data driven by client input such as autocomplete | TanStack Query v5 | Keys, deduplication, retries, background refetch and invalidation |
| Plain React SPA without a server framework | TanStack Query v5 for all server data | Same reasons, plus there is no server render to lean on |

These combine. A common shape is Server Components for reads, Server Actions for writes, and TanStack Query only for the one widget that polls or scrolls forever.

## Fetch in Server Components first

In App Router, make the page or a section an async Server Component and await the data. Start independent requests together, and wrap slow sections in `Suspense` so the rest streams first.

```tsx
// app/users/[id]/page.tsx
import { Suspense } from 'react';
import { getUser, getActivity } from '@/lib/data';

export default async function UserPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getUser(id);
  return (
    <>
      <h1>{user.name}</h1>
      <Suspense fallback={<ActivitySkeleton />}>
        <Activity userId={id} />
      </Suspense>
    </>
  );
}

async function Activity({ userId }: { userId: string }) {
  const items = await getActivity(userId);
  if (items.length === 0) return <p>No activity yet.</p>;
  return <ul>{items.map((i) => <li key={i.id}>{i.label}</li>)}</ul>;
}
```

- `fetch` in Next.js 16 is not cached by default. Identical `fetch` calls in one render are deduplicated. Wrap ORM or SDK calls in `React.cache` to share one result per request.
- Two awaits in a row are a waterfall. Use `Promise.all` for independent reads, or let each section fetch its own data under its own `Suspense`.
- Check authentication and authorization in the data function, not only in the page that calls it.
- Pass only the fields the client needs across the server to client boundary.
- More on waterfalls and streaming in [react-perf-waterfalls-and-server.md](react-perf-waterfalls-and-server.md).

## Change data with Server Actions

A Server Action is a function marked `'use server'`. Call it from `<form action>`, or from an event handler inside a transition. It runs as a POST to your app, so treat it like a public endpoint.

```ts
// app/posts/actions.ts
'use server';
import * as z from 'zod';
import { updateTag } from 'next/cache';
import { auth } from '@/lib/auth';
import { db } from '@/lib/db';

const newPostSchema = z.object({ title: z.string().trim().min(1).max(200) });
export type NewPostResult = { ok: true; id: string } | { ok: false; error: string } | null;

export async function createPost(_prev: NewPostResult, formData: FormData): Promise<NewPostResult> {
  const session = await auth();
  if (!session?.user) return { ok: false, error: 'Sign in to post.' };

  const parsed = newPostSchema.safeParse({ title: formData.get('title') });
  if (!parsed.success) return { ok: false, error: 'Enter a title up to 200 characters.' };

  const post = await db.post.create({ data: { title: parsed.data.title, authorId: session.user.id } });
  updateTag('posts');
  return { ok: true, id: post.id };
}
```

```tsx
// app/posts/new-post-form.tsx
'use client';
import { useActionState } from 'react';
import { createPost } from './actions';

export function NewPostForm() {
  const [state, formAction, pending] = useActionState(createPost, null);
  return (
    <form action={formAction}>
      <input name="title" aria-label="Title" required />
      <button type="submit" disabled={pending}>{pending ? 'Saving' : 'Save'}</button>
      {state?.ok === false && <p role="alert">{state.error}</p>}
    </form>
  );
}
```

- Inside every action, authenticate, authorize against the row being changed, and validate input. Rendering the form only for signed-in users is not a security check.
- Accept an id plus the change, then load the row on the server. Do not trust a whole object sent by the client.
- Return a small, serializable result shaped for the UI. Expected failures are return values; throw only for bugs.
- Next.js runs Server Actions from one client one at a time. Do not try to parallelize them with `Promise.all`. Do parallel work inside one action.
- Do not use Server Actions to read data. Reads belong in Server Components, Route Handlers or a query.
- `useOptimistic` gives instant feedback for an action without a client cache. Form details are in [frontend-forms-engineering.md](frontend-forms-engineering.md).

## Next.js 16 caching and invalidation

With `cacheComponents: true` in `next.config.ts`, you opt reads into caching with the `'use cache'` directive, set a lifetime with `cacheLife`, and label entries with `cacheTag`. Cached functions must be async, take serializable arguments, and cannot call `cookies()`, `headers()` or read `searchParams`. Read those outside and pass values in.

```ts
// lib/posts.ts
import { cacheLife, cacheTag } from 'next/cache';
import { db } from '@/lib/db';

export async function getPosts() {
  'use cache';
  cacheLife('hours');
  cacheTag('posts');
  return db.post.findMany({ orderBy: { createdAt: 'desc' }, take: 50 });
}
```

After a write, pick the invalidation that matches what changed. All come from `next/cache`.

| Call | Where | Effect | Use when |
| --- | --- | --- | --- |
| `updateTag(tag)` | Server Actions only | Expires the tag now; the action's response carries the fresh page | The user must see their own change at once |
| `revalidateTag(tag, 'max')` | Server Actions, Route Handlers | Marks stale; next visit gets old data while fresh data loads | Staleness for a moment is fine, or the trigger is a webhook |
| `revalidateTag(tag, { expire: 0 })` | Server Actions, Route Handlers | Expires at once | A webhook needs immediate expiry, where `updateTag` is not allowed |
| `revalidatePath(path, type?)` | Server Actions, Route Handlers | Invalidates one route, or every route matching a pattern with `'page'` or `'layout'` | One page shows the data and tagging is overkill |
| `refresh()` | Server Actions only | Rerenders the current route without touching cached data | The page reads uncached data that the action changed |

- The one-argument `revalidateTag(tag)` is deprecated. Pass a profile.
- A tag only works if a cached read was labeled with it, through `cacheTag` or `fetch(url, { next: { tags: [...] } })`. If the read is not cached, there is nothing to invalidate; call `refresh()` or `revalidatePath` so the page renders again.
- Keep tag strings in one module so readers and writers cannot drift, such as `postTags.detail(id)`.

## Route Handlers

Use `app/api/.../route.ts` when something other than your own React tree calls the server. That covers webhooks, a mobile client, a public API, file downloads, and the GET endpoints that TanStack Query calls from the browser. A Route Handler can call `revalidateTag` and `revalidatePath`, but not `updateTag` or `refresh`. Validate input and return proper status codes, since the client wrapper below relies on them.

## When the client needs TanStack Query

Add TanStack Query when at least one of these holds.

- The data must update while the page is open, by polling or refetch on focus or reconnect.
- An infinite list or cursor pagination loads pages in the browser.
- An optimistic update must show in several components at once and roll back on failure.
- Several client components read the same data and should share one request and one cache.
- Requests depend on client input, such as typeahead search, a map viewport or a chart range.
- The app is a client-rendered SPA, so there is no server render to fetch in.

Skip it when every read happens in Server Components and every write is a Server Action that invalidates by tag or path. Adding a client cache there duplicates the Next.js cache for no gain.

### Set up once

Follow the TanStack docs pattern. Create a new client per server render and one client per browser session, at module level.

```tsx
// app/providers.tsx
'use client';
import { QueryClient, QueryClientProvider, environmentManager } from '@tanstack/react-query';
import { HttpError } from '@/lib/fetch-json';

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        retry: (count, error) => !(error instanceof HttpError && error.status < 500) && count < 3,
      },
    },
  });
}

let browserClient: QueryClient | undefined;
function getQueryClient() {
  if (environmentManager.isServer()) return makeQueryClient();
  browserClient ??= makeQueryClient();
  return browserClient;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return <QueryClientProvider client={getQueryClient()}>{children}</QueryClientProvider>;
}
```

- The often-seen `useState(() => new QueryClient())` is safe only when a `Suspense` boundary sits between it and anything that suspends. Without one, React throws the client away on the first render. The module-level browser client avoids that.
- `environmentManager` exists in recent v5 releases, where the old `isServer` boolean export is deprecated. On older v5 versions, use `if (isServer)` from the same package, or `typeof window === 'undefined'`, as the Next.js TanStack Query guide does.
- Know the defaults. Data is stale at once (`staleTime` 0), stale queries refetch on mount, window focus and reconnect, inactive data is dropped after 5 minutes (`gcTime`), and failures retry 3 times with backoff. Raise `staleTime` per query instead of turning refetching off everywhere.

### Query keys and queryOptions

The key is the cache identity. It must contain every input the query function uses. Keep keys and fetchers together with a factory and `queryOptions`, so every caller, including the server prefetch, uses the same key.

```ts
// features/todos/queries.ts
import { queryOptions } from '@tanstack/react-query';
import * as z from 'zod';
import { fetchJson } from '@/lib/fetch-json';

export const todoSchema = z.object({ id: z.string(), title: z.string(), done: z.boolean() });
export type Todo = z.infer<typeof todoSchema>;
type Filter = { status: 'all' | 'open' | 'done' };

export const todoKeys = {
  all: ['todos'] as const,
  lists: () => [...todoKeys.all, 'list'] as const,
  list: (f: Filter) => [...todoKeys.lists(), f] as const,
  detail: (id: string) => [...todoKeys.all, 'detail', id] as const,
};

export const todoQueries = {
  list: (f: Filter) =>
    queryOptions({
      queryKey: todoKeys.list(f),
      queryFn: ({ signal }) => fetchJson(`/api/todos?status=${f.status}`, z.array(todoSchema), { signal }),
      staleTime: 30 * 1000,
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: todoKeys.detail(id),
      queryFn: ({ signal }) => fetchJson(`/api/todos/${encodeURIComponent(id)}`, todoSchema, { signal }),
    }),
};
```

Use it as `useQuery(todoQueries.list(filter))`. Override per call for a `select` that picks a slice, which also limits rerenders to that slice.

### Prefetch on the server and hydrate

When the first render needs the data and the client keeps managing it afterwards, prefetch in a Server Component and pass the cache through `HydrationBoundary`.

```tsx
// app/todos/page.tsx
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { todoQueries } from '@/features/todos/queries';
import { getTodosFromDb } from '@/lib/todos-server';
import { TodoList } from './todo-list';

export default async function TodosPage() {
  const queryClient = new QueryClient();
  const filter = { status: 'all' } as const;
  await queryClient
    .query({ ...todoQueries.list(filter), queryFn: () => getTodosFromDb(filter) })
    .catch(() => {}); // the client query will retry and show the error

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <TodoList />
    </HydrationBoundary>
  );
}
```

```tsx
// app/todos/todo-list.tsx
'use client';
import { useSuspenseQuery } from '@tanstack/react-query';
import { todoQueries } from '@/features/todos/queries';

export function TodoList() {
  const { data } = useSuspenseQuery(todoQueries.list({ status: 'all' }));
  return <ul>{data.map((t) => <li key={t.id}>{t.title}</li>)}</ul>;
}
```

- The server overrides `queryFn` because a relative `/api/...` URL only resolves in the browser. The key stays the same, which is what makes hydration work.
- Keep `staleTime` above 0, or the client refetches right after hydrating.
- Render query data in Client Components. Rendering it in the Server Component as well gives two copies that drift apart when the client refetches.
- Current v5 releases mark `prefetchQuery`, `fetchQuery` and `ensureQueryData` as deprecated in favor of `queryClient.query`. Older v5 versions only have the old names. Match the installed version.
- To stream instead of await, start the query without awaiting and add pending queries to `dehydrate`'s `shouldDehydrateQuery`, as the TanStack advanced SSR guide shows.
- With `cacheComponents` on, `dehydrate()` reads the current time during prerender. Keep these queries behind `Suspense`, and see the Next.js TanStack Query guide for a prerender-safe helper.

### Mutations, optimistic updates and invalidation

After a successful write, invalidate the keys whose data changed. For an optimistic update, cancel in-flight fetches, snapshot, write the guess, roll back on error, and invalidate when settled.

```tsx
import { useMutation } from '@tanstack/react-query';
import { fetchJson } from '@/lib/fetch-json';
import { todoKeys, todoSchema, type Todo } from './queries';

export function useToggleTodo(filter: { status: 'all' | 'open' | 'done' }) {
  const key = todoKeys.list(filter);
  return useMutation({
    mutationFn: (todo: Todo) =>
      fetchJson(`/api/todos/${todo.id}`, todoSchema, { method: 'PATCH', body: JSON.stringify({ done: !todo.done }) }),
    onMutate: async (todo, ctx) => {
      await ctx.client.cancelQueries({ queryKey: key });
      const previous = ctx.client.getQueryData<Todo[]>(key);
      ctx.client.setQueryData<Todo[]>(key, (old) => old?.map((t) => (t.id === todo.id ? { ...t, done: !t.done } : t)));
      return { previous };
    },
    onError: (_err, _todo, result, ctx) => {
      ctx.client.setQueryData(key, result?.previous);
    },
    onSettled: (_data, _err, _todo, _result, ctx) => ctx.client.invalidateQueries({ queryKey: todoKeys.lists() }),
  });
}
```

- In current v5, callbacks receive a context with `client`, and the value returned from `onMutate` arrives as the third argument of `onError`. Code that calls `useQueryClient()` and closes over it also works.
- Invalidating `todoKeys.lists()` matches every list key under it by prefix. That is why the factory nests keys.
- If only the component that started the write shows the pending value, render `mutation.variables` while `isPending` instead of touching the cache. No rollback needed.
- Use optimistic updates for reversible, low-risk actions. Do not fake payments, sends or deletes of other people's data.
- When the mutation is a Server Action, the same pattern works with the action as `mutationFn`. Also call `updateTag` in the action if a cached server read feeds this data.

### Infinite lists and pagination

`useInfiniteQuery` needs `initialPageParam` and `getNextPageParam`, and returning `undefined` from the latter ends the list. For numbered pages with `useQuery`, set `placeholderData: keepPreviousData` so the old page stays on screen while the next one loads, and use `isPlaceholderData` to disable the Next button.

## A typed fetch wrapper

A bare `fetch` resolves on 404 and 500, and `res.json()` returns `any`. Wrap it once so every caller gets an error on non-2xx and data that matches a schema.

```ts
// lib/fetch-json.ts
import * as z from 'zod';

export class HttpError extends Error {
  readonly status: number;
  readonly body: unknown;
  constructor(status: number, body: unknown, message: string) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.body = body;
  }
}

export async function fetchJson<T>(url: string, schema: z.ZodType<T>, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set('Accept', 'application/json');
  if (typeof init.body === 'string' && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');

  const res = await fetch(url, { ...init, headers });
  const text = await res.text();
  let body: unknown = null;
  if (text) {
    try { body = JSON.parse(text); } catch { body = text; }
  }
  if (!res.ok) throw new HttpError(res.status, body, `${init.method ?? 'GET'} ${url} failed with ${res.status}`);
  return schema.parse(body);
}
```

- Validation at the boundary turns a changed API into a clear error at the call, not a crash deep in a component.
- Derive types from the schema with `z.infer`, so the type and the runtime check cannot disagree.
- Pass `signal` through so TanStack Query can cancel. Do not catch and swallow errors here; the query layer decides on retry and display.

## Loading, error and empty states

Every data view needs loading, error with a retry, empty, and success states. See [components-and-states.md](components-and-states.md) for the visual side.

- `isPending` means there is no data yet; show a skeleton. `isFetching` means any request is running, including background refetches; show at most a small indicator and keep the data on screen.
- When a background refetch fails but data exists, keep showing the data with a quiet notice. Replace the view with an error only when there is nothing to show.
- With `useSuspenseQuery`, loading goes to the nearest `Suspense` and errors to the nearest error boundary. Wrap with `QueryErrorResetBoundary`, or call `useQueryErrorResetBoundary`, so a retry button clears the error and fetches again.
- Several `useSuspenseQuery` calls in one component run one after another. Put independent queries in sibling components or use `useSuspenseQueries`.
- In App Router, `loading.tsx` and `error.tsx` cover a whole segment. Add `Suspense` closer to the slow part for finer streaming.

## Race conditions and stale responses

- Put every input in the query key. A slow response for an old key lands in the old key's cache entry and never overwrites the new one.
- Pass the `signal` from the query function to `fetch`. TanStack Query aborts it when the query goes out of date or becomes inactive, which also saves bandwidth.
- For typeahead, debounce the input, put the debounced value in the key, and set `enabled` so empty input sends nothing.
- `cancelQueries` before an optimistic write, or a refetch already in flight can overwrite the optimistic value with old data.
- Server Actions from one client run in order, so a second click waits for the first. Disable the button while pending to avoid double submits.
- If you must fetch in an effect without a library, use the ignore flag shown in [react-patterns-and-composition.md](react-patterns-and-composition.md) and an `AbortController` in the cleanup.

## Do not fetch in useEffect

React's docs list the problems with effect fetching. Nothing renders on the server, parent and child effects chain into waterfalls, there is no cache so remounts refetch, and responses can arrive out of order. A home-made helper that fixes these ends up as a worse TanStack Query. Fetch on the server, or use a query library on the client. An effect fetch is acceptable only for a one-off in a small app with no library, and then it needs the stale guard and abort.

## Anti-patterns

- `useEffect` plus `useState` plus a `loading` flag for every request.
- Copying query or server data into Zustand, Jotai, context or `useState`, then syncing it by hand.
- Query keys that leave out an input, such as `['todos']` while the function reads `filter` and `page`.
- A `fetch` wrapper that returns `res.json()` without checking `res.ok`, so a 500 page becomes "data".
- `as User` casts on API responses instead of a schema.
- Setting `staleTime: Infinity` and `refetchOnWindowFocus: false` globally to stop "too many requests", instead of choosing `staleTime` per query.
- Creating a `QueryClient` inside a component body without a stable holder, which wipes the cache on every render.
- Calling `revalidatePath('/', 'layout')` after every small write, which throws away the whole cache.
- `updateTag` on a tag no cached read uses, then wondering why nothing changed.

## Check

- [ ] Each read has a named home (Server Component, promise and `use()`, or TanStack Query), and the plan says why.
- [ ] Independent server reads start together, and slow sections stream behind `Suspense`.
- [ ] Every Server Action authenticates, authorizes, validates input and returns a small typed result.
- [ ] Every write invalidates exactly what changed with `updateTag`, `revalidateTag(tag, profile)`, `revalidatePath`, `refresh()` or `invalidateQueries`.
- [ ] No `useEffect` fetches remain unless justified, and those have a stale guard and abort.
- [ ] Query keys come from a factory and include every input; `queryOptions` is shared by server prefetch and client.
- [ ] The browser `QueryClient` is created once per session, and a new one per server render.
- [ ] API responses go through one wrapper that throws on non-2xx and validates with zod.
- [ ] Optimistic updates cancel queries, snapshot, roll back on error and invalidate on settle.
- [ ] Loading, error with retry, empty and background refetch states are all designed.

## Related

- [frontend-state-management.md](frontend-state-management.md), client state, zustand, jotai and nuqs for state that is not server data.
- [react-perf-waterfalls-and-server.md](react-perf-waterfalls-and-server.md), waterfalls, streaming, parallel fetching and server rendering speed.
- [frontend-engineering.md](frontend-engineering.md), data fetching overview, the short rules this file expands.
- [components-and-states.md](components-and-states.md), loading and error states, how each data state should look.
- [frontend-forms-engineering.md](frontend-forms-engineering.md), form submission, Server Actions with forms, validation and pending UI.
- [../code-review/concurrency-and-state.md](../code-review/concurrency-and-state.md), race conditions, stale responses and concurrent updates in review.
