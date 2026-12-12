# Frontend project structure

How to lay out folders and files in a Next.js App Router app so page code stays next to its route, shared code is extracted only when a second caller exists, and server code and secrets never reach the client bundle.

Keywords: project structure, folder structure, app router, colocation, private folder, _components, route group, src folder, feature folder, rule of three, server-only, client-only, use client, barrel file, index.ts, path alias, t3-env, createenv, env validation, .env.example, 폴더 구조, 파일 구조, 디렉토리 구조, 프로젝트 구조, 환경 변수, 공통 컴포넌트, 코로케이션

## When to open this

- You are starting a Next.js app, or adding a route, and need to decide where its files go.
- You are about to create `src/components/ui/` and fill it with primitives before any page uses them.
- A single `page.tsx` or `components.tsx` is growing past a few hundred lines with everything in it.
- You are adding an `index.ts` that re-exports a folder, or importing secrets in a file a client component might reach.
- You are adding environment variables and want them typed and checked when the app starts.

## The default: colocate, then graduate

Next.js does not force a layout. Its docs list three styles (everything outside `app`, shared folders inside `app`, or split by feature and route) and say to pick one and stay consistent. This file picks one for you.

1. Code that one route uses lives next to that route, in private folders such as `_components`.
2. Code that two or more routes really use moves up to the lowest folder they share, which is `src/components`, `src/hooks` or `src/lib` when the routes are far apart.
3. Nothing is written for a caller that does not exist yet.

Why. Colocated code is easy to find, easy to delete with its route, and its blast radius is obvious. Shared folders are for code with several real callers, because every shared file is a contract that each caller depends on.

## Example tree for a mid-size app

```txt
.
├── .env.example
├── next.config.ts
├── tsconfig.json
├── public/
└── src/
    ├── env.ts
    ├── proxy.ts
    ├── app/
    │   ├── layout.tsx
    │   ├── globals.css
    │   ├── (marketing)/
    │   │   ├── layout.tsx
    │   │   ├── page.tsx
    │   │   └── pricing/
    │   │       └── page.tsx
    │   ├── (app)/
    │   │   ├── layout.tsx
    │   │   ├── orders/
    │   │   │   ├── page.tsx
    │   │   │   ├── loading.tsx
    │   │   │   ├── actions.ts
    │   │   │   ├── _components/
    │   │   │   │   ├── order-table.tsx
    │   │   │   │   ├── order-table.test.tsx
    │   │   │   │   └── order-filters.tsx
    │   │   │   ├── _hooks/
    │   │   │   │   └── use-order-filters.ts
    │   │   │   ├── _lib/
    │   │   │   │   ├── get-orders.ts
    │   │   │   │   └── order-schema.ts
    │   │   │   └── [orderId]/
    │   │   │       ├── page.tsx
    │   │   │       └── _components/
    │   │   │           └── order-timeline.tsx
    │   │   └── settings/
    │   │       ├── page.tsx
    │   │       └── _components/
    │   │           └── profile-form.tsx
    │   └── api/
    │       └── webhooks/
    │           └── payment/
    │               └── route.ts
    ├── components/
    │   ├── ui/
    │   │   ├── button.tsx
    │   │   └── dialog.tsx
    │   ├── site-header.tsx
    │   └── user-avatar.tsx
    ├── hooks/
    │   └── use-media-query.ts
    └── lib/
        ├── db.ts
        ├── auth.ts
        ├── format-price.ts
        └── format-price.test.ts
```

Read it like this. `orders/_components/order-table.tsx` is used only by the orders page, so it sits there. `components/ui/button.tsx` exists because several routes render buttons today. `lib/db.ts` is server code that many routes call. `next.config.ts`, `tsconfig.json`, `public/` and the `.env*` files stay at the project root even with a `src` folder, as the Next.js `src` folder docs require. `.env.example` is not read by Next.js; it sits at the root next to the real `.env` files by convention. `proxy.ts` (called `middleware.ts` before Next.js 16) goes inside `src` when you use `src`.

## Private folders

A folder whose name starts with an underscore, such as `_components`, is private. Next.js leaves it and all its subfolders out of routing.

- Files inside `app` are already safe to colocate. A folder only becomes a route when it has a `page` or `route` file. Private folders still help, because they separate UI code from routing files, group files in the editor, and avoid clashes with future Next.js file names.
- Use the same names everywhere so a reader knows what to expect. `_components` for components, `_hooks` for hooks, `_lib` for data fetching, schemas and helpers that are not React. Add `_utils` only if the repo already uses it instead of `_lib`. Do not have both.
- Put the private folder at the lowest route that uses the code. Code shared by `orders` and `orders/[orderId]` lives in `orders/_components`. Code shared by everything under `(app)` can live in `(app)/_components`.
- If you ever need a real URL segment that starts with an underscore, name the folder `%5Fname`.

## Route groups

A folder in parentheses, such as `(marketing)`, groups routes without adding a URL segment. `app/(marketing)/pricing/page.tsx` serves `/pricing`.

Use a group to:

- Give a set of routes its own layout. `(app)/layout.tsx` adds the signed-in shell to `orders` and `settings`, while `(marketing)` pages keep a public header.
- Put a `loading.tsx` on one route only, by moving that route into its own group.
- Split the app into sections with separate root layouts, each with its own `<html>` and `<body>`.

Watch for these.

- Two groups must not resolve to the same URL. `(marketing)/about/page.tsx` and `(app)/about/page.tsx` both claim `/about` and fail.
- Moving between routes that use different root layouts does a full page load. This applies only when there are several root layouts, not to nested group layouts.
- With several root layouts and no top level `layout.tsx`, define the home route `/` inside one of the groups.

## When code graduates to shared folders

Move code to a shared folder when a second real caller exists, not before.

- One caller. Keep it in the route's private folder.
- Second caller appears. Move the file (do not copy it) to the lowest folder both callers share, and update both imports. For two routes in one group that is the group's private folder, such as `(app)/_components`. For callers far apart in the tree it is `src/components`, `src/hooks` or `src/lib`. Keep it as simple as both callers need.
- Similar but not identical code in three places. Now look for the shared shape and extract it (the rule of three). With only two examples you usually guess the wrong abstraction.

Where it goes when it moves.

| Folder | What belongs there |
| --- | --- |
| `src/components/ui` | Design system primitives used across the app, such as `button.tsx`, `dialog.tsx`, `input.tsx`. No business logic, no data fetching. |
| `src/components` | Shared app components that know the domain, such as `site-header.tsx` or `user-avatar.tsx`. |
| `src/hooks` | Client hooks used by two or more routes. |
| `src/lib` | Non-React code. Data access, auth, formatting, schemas shared across routes. Mark server-only files with `server-only`. |

Do not pre-build primitives. A `components/ui` folder with `Card`, `Badge`, `Tabs`, `Tooltip`, `Avatar` and `Modal` that nothing imports is dead code that still needs reviewing, testing and keeping in sync with the design. Write the primitive the first time a page needs it, and only with the variants that page uses. If the project uses a generator such as shadcn/ui, add each component when a page first needs it, not the whole set up front.

### Feature folders or type folders

A type folder groups by kind (`components/`, `hooks/`, `utils/`). A feature folder groups by product area (`orders/`, `billing/`). In the App Router the route tree already gives you feature folders, so colocated private folders are the feature folder. Use type folders only for truly shared code at `src/`.

If one domain is used by many routes that are far apart in the tree (for example billing code used in settings, checkout and admin), a `src/features/billing/` folder with its own `components`, `lib` and `hooks` is reasonable. Do not create `features/` until that happens.

[frontend-engineering.md](frontend-engineering.md) shows a general tree with `components/features/`. That is the framework-neutral overview. In a Next.js App Router project, this file's colocated layout is the default, and the project's existing layout beats both.

## Keep server code out of the client bundle

### server-only and client-only

Put `import 'server-only'` at the top of any module that reads secrets, talks to the database or must never run in the browser.

```ts
// src/lib/db.ts
import 'server-only';
import { env } from '@/env';

export const db = createDbClient(env.DATABASE_URL);
```

If a client component imports this file, directly or through another file, the build fails with a clear error instead of shipping the module. Next.js handles these imports itself, so installing the `server-only` package is optional. Install it if your lint rules complain about undeclared dependencies. `import 'client-only'` does the reverse for modules that use `window` or other browser APIs.

Why not rely on env vars alone. Next.js replaces non `NEXT_PUBLIC_` variables with an empty string in the client, so a leaked module may not leak the secret, but it still ships its code and fails in confusing ways at runtime. `server-only` turns that into a build error.

### Push 'use client' down to the leaves

`'use client'` marks a boundary. That file, everything it imports, and every component it renders directly go into the client bundle. So place the directive on the smallest interactive piece, not on the page or layout.

```tsx
// src/app/(app)/orders/page.tsx  (Server Component, no directive)
import { getOrders } from './_lib/get-orders';
import { OrderFilters } from './_components/order-filters';
import { OrderTable } from './_components/order-table';

export default async function OrdersPage() {
  const orders = await getOrders();
  return (
    <>
      <OrderFilters />
      <OrderTable orders={orders} />
    </>
  );
}
```

```tsx
// src/app/(app)/orders/_components/order-filters.tsx
'use client';

import { useOrderFilters } from '../_hooks/use-order-filters';

export function OrderFilters() {
  const { filters, setStatus } = useOrderFilters();
  // ...
}
```

- The page fetches on the server and only `OrderFilters` ships JavaScript.
- A client component can still show server-rendered UI when the server passes it as `children` or another prop. Those children are rendered on the server and are not pulled into the client bundle.
- Pass client components only the fields they use, since props are serialized into the page.
- Context providers are client components. Render them as deep as you can, wrapping `{children}` rather than the whole document.

## Barrel files

Do not add `index.ts` files that re-export a folder in app code. Import from the file itself.

```ts
// Avoid
import { Button, Dialog } from '@/components/ui';

// Prefer
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
```

Why.

- A barrel makes every importer depend on every module it lists. Bundlers can often drop unused exports, but side effects, `'use client'` modules and server modules in the same barrel make that unreliable, and dev builds still have to load everything.
- One barrel that mixes a client component and a `server-only` module can break the build for anyone importing either.
- A file inside the folder that imports from its own barrel creates a circular import, which shows up as `undefined` at runtime in ways that are hard to trace.
- Direct imports make dependencies visible in review and let editors jump to the right file.

Next.js has an `optimizePackageImports` option that rewrites barrel imports, but its docs describe it for packages from `node_modules`, and many popular libraries are already covered by default. It is not a reason to add barrels to your own code. A barrel is fine at the public entry point of a separate package in a monorepo.

## Path aliases

Use the `@/` alias for imports that leave the current route, and relative imports for files in the same route folder.

```json
{
  "compilerOptions": {
    "paths": { "@/*": ["./src/*"] }
  }
}
```

- `create-next-app` sets this up. When you use `src`, the path must include `src/`, as above.
- `import { db } from '@/lib/db'` does not change when the importing file moves. `../../../lib/db` does.
- Within a route, `./_components/order-table` keeps the route self contained, so you can move or delete the whole folder.
- Do not add many aliases (`@components`, `@hooks`, `@utils`). One alias is enough and every tool understands it.

## Tests next to the code

Put a test beside the file it tests, with the same base name. `format-price.ts` and `format-price.test.ts`, `order-table.tsx` and `order-table.test.tsx`.

- Tests inside `app` are safe, because only `page` and `route` files become routes.
- Deleting a feature deletes its tests in the same folder.
- Keep end-to-end tests (Playwright and similar) in a top level `e2e/` folder, since they test flows across routes rather than one file.

## Environment variables validated at startup

Read environment variables through one validated module, never `process.env` scattered across the code. Use `@t3-oss/env-nextjs` (t3-env) with zod.

```ts
// src/env.ts
import { createEnv } from '@t3-oss/env-nextjs';
import * as z from 'zod';

export const env = createEnv({
  server: {
    DATABASE_URL: z.url(),
    PAYMENT_SECRET_KEY: z.string().min(1),
  },
  client: {
    NEXT_PUBLIC_SITE_URL: z.url(),
  },
  // Next.js 13.4.4 and later: list only the client variables here.
  experimental__runtimeEnv: {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  },
  emptyStringAsUndefined: true,
});
```

- `server` variables are only readable on the server. t3-env throws if client code reads one.
- `client` variables must start with `NEXT_PUBLIC_`. Next.js inlines them into the client bundle at build time, so their value is fixed when you run `next build`. Never put a secret in one.
- Next.js only bundles variables that are written out as `process.env.NAME`, which is why client variables have to be listed by hand. Dynamic access such as `process.env[name]` is not inlined.
- `runtimeEnv` is the older form that lists every variable, server and client. It works on all versions. `experimental__runtimeEnv` lets you list only client variables on Next.js 13.4.4 and later. Use one of them, not both.
- `emptyStringAsUndefined` treats `NAME=` as missing, so defaults apply and required checks fail as they should.
- Avoid `skipValidation` except for steps like a lint job in CI that has no env. Skipping lets the types and the real values drift apart.

Validate at build time too, so a missing variable fails the build instead of the first request. On Next.js 16 and later, import the env file in `next.config.ts`.

```ts
// next.config.ts
import type { NextConfig } from 'next';
import './src/env';

const nextConfig: NextConfig = {};
export default nextConfig;
```

Before Next.js 16, t3-env's docs load the file with `jiti` from `next.config.js` instead. If you build with `output: 'standalone'`, add `transpilePackages: ['@t3-oss/env-nextjs', '@t3-oss/env-core']`. t3-env is ESM only and needs TypeScript 5 or later with a module resolution that reads package exports, such as `"moduleResolution": "Bundler"`.

If even the names of your server variables are sensitive, the t3-env docs show splitting into `src/env/server.ts` and `src/env/client.ts`, so the server schema is never imported by client code.

### .env files

- Commit a `.env.example` at the project root with every variable name and a safe placeholder or empty value, and a comment where the value comes from. Update it in the same change that adds a variable to `env.ts`.
- Never commit `.env`, `.env.local` or any file with real values. The `create-next-app` template ignores `.env*` files. If your `.gitignore` uses `.env*`, add `!.env.example` so the example is still committed.
- Keep `.env*` files at the project root, not in `src`. Next.js only loads them from the root.

```bash
# .env.example
# Postgres connection string from the team vault
DATABASE_URL=
# Payment provider secret key (server only)
PAYMENT_SECRET_KEY=
# Public site URL, inlined into the client at build time
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Signs the structure is wrong

- A `page.tsx` or a `components.tsx` holds the fetching, state, forms and five components at once. Split by job into the route's `_components`, `_hooks` and `_lib`.
- `src/components` has files with one importer, or none. Move single-caller files back to their route, and delete unused ones.
- A shared component takes a prop per caller (`isOrdersPage`, `variant="settings"`). It was extracted too early, or it is really two components.
- `'use client'` sits at the top of a layout or page.
- A file in `src/lib` reads a secret and has no `import 'server-only'`.
- `process.env.SOMETHING` appears outside `src/env.ts`.

## Check

- [ ] Route-only code is in that route's private folders (`_components`, `_hooks`, `_lib`), at the lowest route that uses it.
- [ ] Every file in `src/components`, `src/hooks` and `src/lib` has at least two real importers, or is app-wide infrastructure such as `db.ts` or `auth.ts`.
- [ ] No UI primitives or variants were created that nothing uses yet.
- [ ] Route groups are used for shared layouts, and no two groups resolve to the same URL.
- [ ] Modules with secrets or database access import `server-only`.
- [ ] `'use client'` is on the smallest interactive components, not on pages or layouts.
- [ ] No barrel `index.ts` files in app folders. Imports point at the file.
- [ ] Cross-route imports use `@/`. Imports within a route are relative.
- [ ] Unit tests sit next to the code as `name.test.ts` or `name.test.tsx`.
- [ ] Env vars are read only through `src/env.ts` built with `createEnv`, client vars start with `NEXT_PUBLIC_`, and the env file is imported in `next.config.ts`.
- [ ] `.env.example` lists every variable and is committed. Real `.env` files are not.

## Related

- [frontend-naming-and-types.md](frontend-naming-and-types.md), file names and types, how to name the files and exports in this tree.
- [frontend-component-boundaries.md](frontend-component-boundaries.md), splitting components and use client, where to cut components inside a route.
- [frontend-server-state-and-data.md](frontend-server-state-and-data.md), data fetching, where fetch functions in `_lib` are called and cached.
- [react-perf-bundle-and-loading.md](react-perf-bundle-and-loading.md), bundle size and barrel imports, measuring what reaches the client.
- [frontend-engineering.md](frontend-engineering.md), architecture, the wider front-end architecture this layout serves.
- [../code-review/maintainability-and-simplification.md](../code-review/maintainability-and-simplification.md), premature abstraction, reviewing extractions and dead code.
