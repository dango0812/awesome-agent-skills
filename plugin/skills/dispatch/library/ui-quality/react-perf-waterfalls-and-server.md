# React performance, waterfalls and server

The rules for removing request waterfalls and making server rendering fast and safe in React and Next.js, each with its impact, the fix and when not to apply it.

Keywords: waterfall, request waterfall, promise.all, parallel fetching, suspense, streaming, react server components, rsc, server actions, react.cache, lru cache, serialization, after(), next.js app router, ssr, 워터폴, 병렬 요청, 서버 컴포넌트, 서버 액션, 리액트 성능, 넥스트js 성능

## How to use these rules

The rule set ranks eight categories by impact. Waterfalls and bundle size are critical, server work is high, client data fetching is medium high, rerenders and rendering are medium, plain JavaScript speed is low to medium, and advanced patterns are low. Fix from the top. A single sequential await on a slow request costs more than every micro optimization in the bottom half put together. Each sequential `await` adds a full network round trip.

The rules are written for React 19 and the Next.js App Router, and most apply to any React server setup. Measure before and after, and keep a rule only where it helped.

This file holds the waterfall rules (category 1, critical) and the server rules (category 3, high). Bundle rules are in [react-perf-bundle-and-loading.md](react-perf-bundle-and-loading.md), rerender rules in [react-perf-rerender.md](react-perf-rerender.md), and rendering, client and JavaScript rules in [react-perf-rendering-and-js.md](react-perf-rendering-and-js.md).

## Eliminating waterfalls

### Run independent operations in parallel

Impact critical, often 2 to 10 times faster. When async calls do not depend on each other, start them together.

```ts
// Before: three round trips
const user = await fetchUser();
const posts = await fetchPosts();
const comments = await fetchComments();

// After: one round trip
const [user, posts, comments] = await Promise.all([fetchUser(), fetchPosts(), fetchComments()]);
```

Use `Promise.allSettled` when one failure should not throw away the others.

### Parallelize partial dependencies

Impact critical. When one call needs the result of another but a third does not, start each as early as it can. Without a library, create every promise first and chain the dependent one.

```ts
const userPromise = fetchUser();
const profilePromise = userPromise.then((user) => fetchProfile(user.id));
const [user, config, profile] = await Promise.all([userPromise, fetchConfig(), profilePromise]);
```

The small `better-all` package expresses the same graph as named tasks that await each other (`async profile() { return fetchProfile((await this.$.user).id) }`), and starts each task at the earliest moment. Use it when the graph has many nodes.

### Start early, await late in API routes and server actions

Impact critical. Kick off independent work before the first await.

```ts
export async function GET() {
  const sessionPromise = auth();
  const configPromise = fetchConfig();
  const session = await sessionPromise;
  const [config, data] = await Promise.all([configPromise, fetchData(session.user.id)]);
  return Response.json({ data, config });
}
```

### Defer await until a branch needs it

Impact high. Move each `await` into the branch that uses the value, and put cheap checks that can return early first.

```ts
async function updateResource(resourceId: string, userId: string) {
  const resource = await getResource(resourceId);
  if (!resource) return { error: 'Not found' };
  const permissions = await fetchPermissions(userId); // only when the resource exists
  if (!permissions.canEdit) return { error: 'Forbidden' };
  return updateResourceData(resource, permissions);
}
```

Most valuable when the early exit path is common or the deferred call is expensive.

### Check cheap conditions before awaiting a flag

Impact high. A special case of the rule above for `flag && cheapCondition`.

```ts
// Before: always pays for the flag lookup
const flag = await getFlag();
if (flag && someCondition) { /* ... */ }

// After
if (someCondition) {
  if (await getFlag()) { /* ... */ }
}
```

Keep the original order when the synchronous condition is itself expensive, depends on the flag, or side effects must run in a fixed order.

### Stream with Suspense boundaries

Impact high, faster first paint. Do not await data at the top of a page when only one section needs it. Move the fetch into the component that uses it and wrap that component in `Suspense`, so the shell (header, sidebar, footer) renders and streams at once.

```tsx
export default function Page() {
  return (
    <Layout>
      <Suspense fallback={<TableSkeleton />}>
        <OrdersTable />   {/* async server component that awaits its own data */}
      </Suspense>
    </Layout>
  );
}
```

To share one request between two components, start the promise without awaiting it and pass it down; each child unwraps it with `use(promise)` inside the same boundary, so only one fetch happens.

When not to. Data that decides the layout, content that must be in the first HTML for search engines, tiny fast queries where a fallback would only flash, and places where the jump from skeleton to content would shift the layout. Size skeletons to the final content to keep layout shift near zero.

## Server side performance

### Authenticate every server action

Impact critical, security. A function marked `"use server"` is a public HTTP endpoint that anyone can call directly. Middleware, layouts and page guards do not protect it. Inside each action, validate the input, check the session, then check the user may do this specific thing.

```ts
'use server';
import { z } from 'zod';
const schema = z.object({ userId: z.string().uuid(), name: z.string().min(1).max(100) });

export async function updateProfile(input: unknown) {
  const data = schema.parse(input);          // 1. validate
  const session = await verifySession();     // 2. authenticate
  if (!session) throw new Error('Unauthorized');
  if (session.user.id !== data.userId) throw new Error('Forbidden'); // 3. authorize
  await db.user.update({ where: { id: data.userId }, data: { name: data.name } });
  return { success: true };
}
```

The Next.js docs say to treat server actions with the same care as public API endpoints.

### Restructure components so fetches run in parallel

Impact critical. Server components that await in sequence form a waterfall down the tree. A parent that awaits before rendering a child delays the child's own fetch. Give each component its own fetch and render them as siblings, or pass the slow part as `children`.

```tsx
async function Header() { const data = await fetchHeader(); return <div>{data}</div>; }
async function Sidebar() { const items = await fetchSidebarItems(); return <nav>{items.map(renderItem)}</nav>; }
export default function Page() { return (<div><Header /><Sidebar /></div>); } // both fetch at once
```

### Chain nested fetches per item

Impact critical. When each item needs a second fetch, chain it inside the item's own promise so one slow item does not hold up the rest.

```ts
// Before: every author waits for the slowest chat
const chats = await Promise.all(chatIds.map(getChat));
const authors = await Promise.all(chats.map((c) => getUser(c.author)));

// After
const authors = await Promise.all(chatIds.map((id) => getChat(id).then((c) => getUser(c.author))));
```

### Deduplicate per request with React.cache

Impact medium. Wrap data functions that many components call during one render (current user, permissions, a database row) in `cache` from React. Within one request the work runs once.

```ts
import { cache } from 'react';
export const getCurrentUser = cache(async () => {
  const session = await auth();
  return session?.user?.id ? db.user.findUnique({ where: { id: session.user.id } }) : null;
});
```

Arguments are compared with `Object.is`. Pass primitives. An inline object such as `getUser({ uid: 1 })` is a new reference each time and always misses. If the function must take an object, build it once and pass that same reference to every call. In Next.js, `fetch` calls with the same URL and options are already memoized within a request, so `cache` matters for database queries, auth checks, file reads and heavy computation. `React.cache` works only in server components.

### Cache across requests with an LRU cache

Impact high. `React.cache` lives for one request. For data that sequential requests reuse within seconds (a user clicks A, then B), keep a bounded in memory LRU cache with a time to live.

```ts
import { LRUCache } from 'lru-cache';
const cache = new LRUCache<string, User>({ max: 1000, ttl: 5 * 60 * 1000 });
export async function getUser(id: string) {
  const hit = cache.get(id);
  if (hit) return hit;
  const user = await db.user.findUnique({ where: { id } });
  if (user) cache.set(id, user);
  return user;
}
```

An in memory cache helps when instances stay warm and serve many requests (long running Node servers, or serverless platforms that reuse an instance for concurrent requests). Where each invocation is isolated, use a shared store such as Redis. Invalidate on writes and never cache data that must be fresh per user without keying by user.

### Do not keep request data in module state

Impact high, correctness and security. On the server, module scope is shared by every concurrent render in the process. A module level variable set during one request can be read by another, leaking one user's data into another's page.

```tsx
// Wrong
let currentUser: User | null = null;
export default async function Page() { currentUser = await auth(); return <Dashboard />; }

// Right
export default async function Page() { const user = await auth(); return <Dashboard user={user} />; }
```

Safe at module scope are immutable static assets and config, caches designed for sharing and keyed correctly, and singletons (a database client) that hold no per user mutable data.

### Hoist static I/O to module level

Impact high. Fonts, logos, templates and config that never change per request should load once when the module loads, not inside the handler.

```ts
// app/api/og/route.tsx
import { ImageResponse } from 'next/og';
const fontData = fetch(new URL('./fonts/Inter.ttf', import.meta.url)).then((r) => r.arrayBuffer());

export async function GET() {
  const font = await fontData; // already started at module load
  return new ImageResponse(<div style={{ fontFamily: 'Inter' }}>Hello</div>, { fonts: [{ name: 'Inter', data: font }] });
}
```

The same applies to config files and templates that a helper reads on every call. Start the reads once and await the shared promises.

```ts
import fs from 'node:fs/promises';
const configPromise = fs.readFile('./config.json', 'utf-8').then(JSON.parse);
const templatePromise = fs.readFile('./template.html', 'utf-8');

export async function processRequest(data: Data) {
  const [config, template] = await Promise.all([configPromise, templatePromise]);
  return render(template, data, config);
}
```

Good candidates are fonts and logos for generated images, watermarks, email templates and config that does not change at runtime. A synchronous `readFileSync` at module level is also fine, since it blocks only during module start. Do not hoist assets that vary per request, files that change at runtime (use a cache with a time to live), very large files, or secrets you do not want held in memory. On serverless, a cold start reruns module code, and warm invocations reuse it.

### Send only what the client uses across the server and client boundary

Impact high. Props passed from a server component to a client component are serialized into the HTML and the RSC payload. Pass the fields the client needs, not whole records.

```tsx
async function Page() { const user = await fetchUser(); return <Profile name={user.name} />; }
```

### Avoid serializing the same data twice

Impact low. Serialization deduplicates by reference, not by value. Passing `usernames` and `usernames.toSorted()` sends both arrays in full. A filtered copy such as `users.filter((u) => u.active)` next to `users` travels as a second array, and `product.name` next to `product` sends the name twice. Send the data once and derive in the client (sort, filter or destructure there, with `useMemo` if the list is large). Arrays of primitives duplicate fully. Arrays of objects duplicate only the array shell, since the objects are shared by reference. Operations that create new references include `toSorted`, `filter`, `map`, `slice`, spread, `Object.assign`, `structuredClone` and a JSON round trip. Pass derived data anyway when the transform is expensive or the client does not need the original.

### Use after() for work that should not block the response

Impact medium. Logging, analytics, notifications and cache invalidation can run after the response is sent with `after` from `next/server`. It works in server components, server actions, route handlers and middleware, and it runs even when the response errors or redirects. Inside the callback you can still read `headers()` and `cookies()` in route handlers and actions.

```ts
import { after } from 'next/server';
export async function POST(request: Request) {
  await updateDatabase(request);
  after(async () => { await logUserAction({ ua: request.headers.get('user-agent') ?? 'unknown' }); });
  return Response.json({ status: 'success' });
}
```

`after` is stable since Next.js 15.1. Outside Next.js, use the platform's equivalent such as `waitUntil` on edge runtimes.

## Related

- [react-perf-bundle-and-loading.md](react-perf-bundle-and-loading.md), performance, the second critical category.
- [react-perf-rerender.md](react-perf-rerender.md), react performance, client rerender rules.
- [react-perf-rendering-and-js.md](react-perf-rendering-and-js.md), hydration and client fetching, rendering rules and SWR deduplication.
- [frontend-engineering.md](frontend-engineering.md), data fetching, choosing where data is fetched and cached.
- [frontend-performance-and-web-vitals.md](frontend-performance-and-web-vitals.md), ttfb and lcp, measuring the effect of these rules.
- [components-and-states.md](components-and-states.md), suspense and skeletons, designing the loading states that streaming shows.
- [../code-review/security-nextjs.md](../code-review/security-nextjs.md), server actions, the full audit of server entry points.
- [../experiment-loop/caching.md](../experiment-loop/caching.md), lru cache, choosing a cache layer and invalidating it safely.
