# Next.js App Router conventions

How to use the Next.js 16 App Router special files (layout, page, loading, error, global-error, not-found and the rest) so each boundary wraps what you think it wraps, props are typed from the route, and auth checks run where they cannot be skipped.

Keywords: next.js 16, app router, special files, layout.tsx, page.tsx, loading.tsx, error.tsx, global-error, not-found, forbidden, unauthorized, template.tsx, default.tsx, error boundary, retry, generatemetadata, pageprops, layoutprops, next typegen, proxy.ts, redirect, notfound, 에러 페이지, 라우트, 라우팅, 로딩 화면, 404 페이지, 레이아웃, 인증 체크

## When to open this

- You are adding `error.tsx`, `global-error.tsx`, `loading.tsx` or `not-found.tsx`, or a route shows Next's plain default error page.
- You are typing a page or layout and wonder whether `params` is a Promise and what `PageProps` takes.
- You are about to put an auth check in a `layout.tsx`, or in `proxy.ts` alone.
- You are upgrading an app to Next.js 16 and see `reset`, `middleware.ts` or synchronous `params`.

Facts here come from the Next.js 16.5 docs (nextjs.org/docs and the copy that ships in `node_modules/next/dist/docs/`). When the project pins another version, read that bundled copy first, because several contracts changed inside the 16.x line.

## What wraps what

Inside one route segment, the special files nest in this order, outermost first.

1. `layout.tsx`
2. `template.tsx`
3. `error.tsx` (a React error boundary)
4. `loading.tsx` (a Suspense boundary)
5. `not-found.tsx` (the boundary for `notFound()`)
6. `page.tsx`, or the child segment's `layout.tsx`

A child segment renders inside all of its parent's files. Most boundary bugs come from three consequences of this order.

| File | Catches or covers | Does not cover |
|---|---|---|
| `error.tsx` | Errors in the segment's `loading`, `not-found`, `page` and nested layouts | The `layout.tsx` and `template.tsx` of its own segment. Those errors go to the parent's `error.tsx`, or to `global-error.tsx` for the root layout. |
| `loading.tsx` | Waiting for `page` and nested layouts | Data the same segment's `layout.tsx` awaits. Without Cache Components the navigation blocks until that layout finishes, and the fallback never shows. With Cache Components, the build asks you to wrap that access in `<Suspense>`. |
| `not-found.tsx` | `notFound()` thrown in its segment, and for the root file, every unmatched URL | Anything above it. It renders inside the segment's layout, so it gets the layout's header and container. |

## Where to put boundaries

Walk the tree and answer one question per layout: if this layout throws, which file renders?

- `app/global-error.tsx` for the root layout. Without it, a root layout failure shows Next's built-in page, in English, outside your styles.
- `app/error.tsx` for everything under the root layout, including nested layouts such as `app/(app)/layout.tsx`. A route group layout that reads the session or the database is only covered by a boundary above it.
- An `error.tsx` inside a group or segment when that part needs its own recovery screen, for example keeping the dashboard shell visible while one panel fails.
- `app/not-found.tsx` styled like the rest of the app, plus a segment `not-found.tsx` where the message should be specific ("this test no longer exists").
- Top-level routes outside any group (`/login`, `/setup`) are covered only by `app/error.tsx` and `app/global-error.tsx`. Check that both exist when those pages query anything.

Give `loading.tsx` and `not-found.tsx` the same outer container and width as the page they stand in for. A skeleton shaped like the final page avoids a layout jump when content streams in.

## error.tsx in Next.js 16

```tsx
// app/dashboard/error.tsx
'use client'

import { useEffect } from 'react'

function digestOf(error: unknown): string | undefined {
  if (error instanceof Error && 'digest' in error && typeof error.digest === 'string') {
    return error.digest
  }
  return undefined
}

export default function DashboardError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error) // or the error reporting service
  }, [error])

  const digest = digestOf(error)

  return (
    <section className="page-container">
      <h2>The dashboard could not load.</h2>
      <p>Check your connection, then try again.</p>
      <button type="button" onClick={() => retry()}>Try again</button>
      {digest ? <p>Error code {digest}</p> : null}
    </section>
  )
}
```

The contract, as of 16.5:

- The file must be a Client Component (`'use client'`).
- `error` is typed `unknown`. Errors from Server Components arrive as `Error` instances. A value thrown in a Client Component arrives as is and may not be an `Error`. Narrow before reading `message` or `digest`.
- `retry()` re-fetches and re-renders the boundary's children. It arrived as `unstable_retry` in v16.2.0 and became stable in v16.3.0. `reset()` still exists and clears the error state without re-fetching. The docs say to prefer `retry` in most cases. Code written for Next 13 to 16.1 uses `reset` and types `error` as `Error & { digest?: string }`; update both when you upgrade.
- In production, a Server Component error's `message` is replaced with a generic one so secrets do not leak. Show the `digest` as a support code and match it in server logs. Do not plan UI around the message text.
- Never name the component `Error`. The docs' own example does, but `export default function Error` creates a module-level binding that shadows the global `Error`. Inside that file `error instanceof Error` then compares against your component and is always false, so a digest line guarded by it never renders. Name it `DashboardError`, `RouteError` or similar. If a file must keep the name, compare with `globalThis.Error`.
- To pass an error up to the parent boundary, throw it again while rendering.
- For a boundary around one component rather than a route segment, use `catchError` from `next/error` (unstable in v16.2.0, stable in v16.3.0). It lets `redirect()` and `notFound()` pass through and offers the same `retry`.

Expected failures (a form rejected by validation, a duplicate name) are not exceptions. Return them as values from the Server Action and show them with `useActionState`. Error boundaries are for bugs and outages.

## global-error.tsx

`app/global-error.tsx` replaces the root layout when the root layout or root template throws. It renders a whole document of its own.

```tsx
// app/global-error.tsx
'use client'

import './globals.css'
import { appFont } from './fonts'

export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="ko" className={appFont.variable}>
      <body>
        <title>Something went wrong</title>
        <main className="page-container">
          <h1>The service is unavailable right now.</h1>
          <button type="button" onClick={() => retry()}>Try again</button>
        </main>
      </body>
    </html>
  )
}
```

- It must render `<html>` and `<body>`, and import the global CSS and fonts it needs. The root layout's styles are not there.
- It cannot export `metadata` or `generateMetadata`, because it is a Client Component. Use React's `<title>` element.
- An app-level theme class or `data-theme` attribute does not reach it. Apply the theme inside the file if it matters.
- It must not depend on what failed. No providers that fetch, no session read, no database call.
- Since v15.2.0 it also displays in development, so you can test it by throwing in the root layout.

## not-found.tsx and notFound()

- `notFound()` throws, renders the nearest `not-found.tsx`, and returns `never`, so code after it is typed as unreachable.
- The root `app/not-found.tsx` also handles every URL that matches no route.
- Next sends each `not-found.tsx` with every route under its segment, and loads the Client Components it imports. Keep the root one a Server Component with plain `<Link>`s.
- The 404 status is only sent if `notFound()` runs before streaming starts. After a `loading.tsx` fallback or a `<Suspense>` fallback has started the response, the status stays 200 and Next adds `<meta name="robots" content="noindex">`. When a real 404 status matters, check existence before the first Suspense boundary, or in `proxy.ts` for cheap checks.
- `global-not-found.tsx` (experimental since v15.4.0, behind `experimental.globalNotFound`) is for apps with several root layouts or a root layout under a dynamic segment. It must render a full document like `global-error`.

## forbidden.tsx and unauthorized.tsx

`forbidden()` and `unauthorized()` render `forbidden.tsx` (403) and `unauthorized.tsx` (401). Both were added in v15.1.0 and are still experimental in 16.5. They need `experimental.authInterrupts: true` in `next.config.ts`. If the project avoids experimental flags, `redirect('/login')` for a missing session and a plain "no access" page for a missing role do the same job. Like `not-found.tsx`, these files ship with every route under them, so keep them light.

## template.tsx and default.tsx

- `template.tsx` sits between a layout and its children and gets a fresh key per segment value, so Client Component state, effects and DOM reset on navigation. Use it when a form or animation must restart per page. Otherwise use a layout, which keeps state.
- `default.tsx` is the fallback for a parallel route slot (`@slot`) when Next cannot recover the slot's state after a full page load. Without it, a named slot errors on refresh. Call `notFound()` inside it to keep the old 404 behavior.

## Layouts do not guard routes

Layouts render once and are reused across navigations inside them. That has three effects an agent forgets.

- An auth check in a layout does not run again when the user moves between pages under it. The Next.js authentication guide also says a layout does not control whether child segments run or appear in the RSC payload.
- A top-level `await` in a layout (session, `cookies()`, a DAL call) delays that segment's first streamed chunk and holds `{children}` behind it.
- Layouts cannot read `searchParams` or the pathname; those would go stale. Read them in the page, or in a Client Component with `useSearchParams` or `usePathname`.

The layout can still show who is signed in. Read the user in a small async Server Component (a user menu) wrapped in `<Suspense>`, so the shell and page stream first.

## Auth in the data layer and in pages

Put the check where the data is read, so no caller can forget it.

```ts
// src/lib/dal.ts
import 'server-only'
import { cache } from 'react'
import { redirect } from 'next/navigation'
import { readSession } from './session'

export const verifySession = cache(async () => {
  const session = await readSession()
  if (!session) redirect('/login')
  return session
})
```

- Every page that shows private data calls `verifySession()` (or a DAL function that calls it) itself. `cache` makes repeat calls in one request cheap.
- Every Server Action and Route Handler checks again. Server Functions are POST requests to the page that uses them, so a `proxy.ts` matcher change can silently drop them from coverage.
- `proxy.ts` may do an optimistic check (is there a session cookie) to redirect early. It is not the authorization check.
- Client Components cannot import the DAL. Read in a Server Component and pass only the fields the client needs.

## params, searchParams and typed props

- In Next 15 and 16, `params` and `searchParams` are Promises in pages, layouts, `default.tsx`, `generateMetadata` and route handlers. Use `await` in Server Components or React's `use()` in a Client Component page.
- `searchParams` is a plain object, not `URLSearchParams`, and reading it makes the page render at request time.
- Use the generated global helpers instead of hand-written prop types. They need no import.

```tsx
// app/(shop)/products/[id]/page.tsx
export default async function ProductPage(props: PageProps<'/products/[id]'>) {
  const { id } = await props.params
  const { tab } = await props.searchParams
  // validate id before it reaches the database
}
```

- `LayoutProps<'/dashboard'>` types a layout's `params`, `children` and named parallel slots. `RouteContext<'/users/[id]'>` types the second argument of a route handler.
- The route literal leaves out route group folders. `app/(shop)/products/[id]/page.tsx` is `PageProps<'/products/[id]'>`.
- Types are generated by `next dev`, `next build` and `next typegen`. In CI and in a typecheck script run `next typegen && tsc --noEmit`, otherwise `tsc` fails on a fresh clone or misses a renamed route.
- `typedRoutes: true` (stable, top-level in `next.config.ts`) also types `<Link href>` against real routes.
- A param is user input. Parse it (a UUID check, a zod schema) before a query, and call `notFound()` when it fails, so a bad id is a 404 and not a 500.

## Metadata

- Export `metadata: Metadata` or `generateMetadata` from a Server Component page or layout. Client Components cannot export either.
- `generateMetadata({ params, searchParams }, parent: ResolvingMetadata)` gets the same Promise props as the page. Data it shares with the page is fetched once when you use `fetch` (memoized) or wrap the loader in React `cache`.
- `title: { template: '%s | Brand', default: 'Brand' }` in a layout applies to child segments only. `default` is required with a template. A page uses a plain string, or `title.absolute` to skip the template.
- `themeColor`, `colorScheme` and viewport settings belong in `export const viewport: Viewport` or `generateViewport`. The matching `metadata` fields are deprecated.
- Do not add `<title>` or `<meta>` to the root layout by hand.

## redirect, permanentRedirect and notFound

- These functions throw a special error and return `never`. No `return` is needed.
- Call them outside `try` blocks. A broad `catch` swallows them. If you must catch around them, rethrow with `unstable_rethrow(error)` first.
- `redirect()` answers 307 by default, 303 for a Server Action form post, and does a client navigation when JavaScript is running. `permanentRedirect()` answers 308.
- In a Client Component, call `redirect()` during render only. In event handlers use `useRouter().push()`.
- For retired URLs, add `redirects()` in `next.config.ts` with `permanent: true`, and update internal links and the sitemap in the same change, so old links land on a real page instead of the 404.

## proxy.ts replaced middleware.ts

- In v16.0.0 the `middleware` file convention was deprecated and renamed to `proxy`. The file is `proxy.ts` (next to `app`, inside `src` if used) and exports a function named `proxy` or a default export. `npx @next/codemod@canary middleware-to-proxy .` renames both.
- Proxy runs on the Node.js runtime by default, and setting `runtime` in the file throws.
- Without a `matcher` it runs on every request, including `_next/static`, `_next/image` and `public/` files. Exclude them, or an auth redirect blocks CSS and images.
- The docs call it a last resort. Use it for redirects, rewrites, headers and optimistic checks. Keep it fast, with no full content fetches.

## Route groups and private folders

Folder layout, `_components`, and when to add a group are in [frontend-project-structure.md](frontend-project-structure.md). The facts that matter for boundaries:

- A group's `layout.tsx` wraps only that group. Its errors go to the boundary above the group.
- Several root layouts (groups without `app/layout.tsx`) make navigation between them a full page load, and each needs its own `<html>` and `<body>`.
- Two groups must not resolve to the same URL.

## Check

- [ ] `app/global-error.tsx` exists, renders `<html>` and `<body>`, imports the global CSS and fonts, and uses the product's language and tone.
- [ ] `app/error.tsx` exists, and every layout that reads data or the session has an `error.tsx` above it.
- [ ] No error component is named `Error`. Each one narrows `error: unknown` before reading `digest` and calls `retry()` (or `reset()` on Next before 16.2).
- [ ] `loading.tsx` and `not-found.tsx` use the page's container and a skeleton shaped like the page.
- [ ] No layout is the only place an auth check happens. Pages, Server Actions and Route Handlers call the DAL.
- [ ] Layouts do not `await` session or data at the top level, or the awaited part sits in its own `<Suspense>`.
- [ ] Pages and layouts use `PageProps`, `LayoutProps` and `RouteContext`, and the typecheck script runs `next typegen` first.
- [ ] Params are validated and a bad value calls `notFound()`.
- [ ] `redirect()` and `notFound()` are not inside `try` blocks.
- [ ] The file is `proxy.ts`, not `middleware.ts`, with a matcher that skips static files.
- [ ] `forbidden()` or `unauthorized()` appear only with `experimental.authInterrupts` enabled.

## Related

- [frontend-project-structure.md](frontend-project-structure.md), route groups and private folders, where route files and `_components` go.
- [frontend-server-state-and-data.md](frontend-server-state-and-data.md), data fetching and caching, the loaders pages and the DAL call.
- [frontend-naming-and-types.md](frontend-naming-and-types.md), component names and types, naming boundary components and typing props.
- [react-perf-waterfalls-and-server.md](react-perf-waterfalls-and-server.md), streaming and Suspense, keeping awaits out of the shell.
- [frontend-engineering.md](frontend-engineering.md), rendering strategy, where App Router files sit in the wider architecture.
- [../code-review/security-nextjs.md](../code-review/security-nextjs.md), server actions and proxy security, the review side of auth and data access.
