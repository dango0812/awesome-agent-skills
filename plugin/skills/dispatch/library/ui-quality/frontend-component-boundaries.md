# Frontend component boundaries

How to decide when to split a React component, when to extract and reuse one, where it lives, and where the Server and Client Component boundary goes, so code stays in small files with one job each and no unused primitives.

Keywords: component split, reusable component, component boundaries, use client, server component, client component, single responsibility, extract component, rule of three, _components, components/ui, custom hook, container presentational, props api, variants, cva, tailwind-merge, clsx, cn, refactor monolith, 컴포넌트 분리, 컴포넌트 재사용, 공통 컴포넌트, 컴포넌트 설계, 파일 분리, 리팩터링

## When to open this

- You are about to create a component, or a file is growing as you work in it.
- A page or feature is turning into one or two big files that hold everything.
- You feel the urge to build `Button`, `Input`, `Card` or `Modal` "so we have them".
- You are deciding where `'use client'` goes in a Next.js App Router tree.
- You are splitting an existing large component and want to keep behavior the same.

## The default rules

1. One component per file. The file name matches the component (`login-form.tsx` exports `LoginForm`, or whatever casing the project already uses). A private helper of a few lines that only this file uses may stay, until it grows or gets a second caller.
2. Each file has one clear job. Split by responsibility, not by line count.
3. Extract a shared component when a second real caller appears, and move it to the lowest folder both callers share (see [frontend-project-structure.md](frontend-project-structure.md)).
4. Start page-local, then promote. New components live next to the route that uses them.
5. Search before you write. The component you need may already exist.
6. Keep `'use client'` at the leaves. Pages and layouts stay Server Components where they can.

Why. Small single-job files are easier to read, test and change, for people and for agents. Primitives built ahead of need have guessed APIs, and nobody uses them, or everybody works around them.

## When a file must be split

Line count is a prompt to look, not the rule. Something around 200 lines is a good moment to ask the question in [components-and-states.md](components-and-states.md). Split when you see any of these.

- Several unrelated state hooks. A `useState` for the search query, another for a modal, another for a form draft, and a `useEffect` for a subscription, all in one component.
- More than one screen region. The file renders the header, a filter bar, a list and a side panel.
- Mixed layers. One component fetches data, transforms it, holds UI state and lays out markup.
- The description needs "and". "Shows the order list and edits the shipping address" is two components.
- A conditional block of JSX with its own state or handlers, longer than a screen.
- A test for one small behavior needs to mock everything the file touches.

How to split by responsibility.

| What you find | Where it goes |
| --- | --- |
| A distinct region of the screen | Its own component file, rendered by the parent |
| Stateful logic (fetch, subscribe, derived values, handlers) | A custom hook, `use-orders.ts`, in the route's `_hooks` folder |
| Pure data shaping (sort, group, format) | A plain function in a `.ts` file, tested without React |
| A validation schema | Its own file in the route's `_lib`, such as `order-schema.ts`, shared by client and server (see [frontend-forms-engineering.md](frontend-forms-engineering.md)) |
| Types used by several files of the feature | `types.ts` in the feature folder |
| A widget repeated inside the same file | A component, once it has a name and its own props |

## When to extract and reuse

- One caller. Keep the markup inline. A local name does not need its own abstraction yet, but it does need its own file once it is a component with props.
- Two real callers. Extract it, with props shaped by those two uses, into the lowest folder both callers share. Two pages of one route group share the group's `_components`. Callers far apart in the tree share `src/components`, and a design system primitive goes to `components/ui`.
- Similar but not identical blocks. Wait for a third before designing a shared abstraction (the rule of three). With two examples you usually guess the wrong shape.
- Never build a primitive "for later". A real caller is code in this change or already merged, not a guess about next month.
- Two similar blocks that change for different reasons are not duplication. Keep them apart. A shared component with a growing `if (variant === ...)` list is worse than two simple ones.
- When you extract, move one thing at a time and keep the old call sites working until each one is switched.

## Where components live

A common layout in the Next.js App Router. Next.js does not mandate one; follow the project's own structure if it has one.

```text
app/
  (shop)/orders/
    page.tsx                 // Server Component, fetches and composes
    _components/
      order-table.tsx        // used only by this route
      order-filters.tsx
    _hooks/
      use-order-filters.ts
components/
  ui/                        // design system primitives used across the app
    button.tsx
    text-field.tsx
lib/
  utils.ts                   // cn() and other small helpers
```

- A folder that starts with an underscore, like `_components`, is a private folder. Next.js leaves it and everything under it out of routing. Files inside `app` are not routable without a `page` or `route` file anyway, so the underscore mostly signals intent and avoids clashes with future file conventions.
- Promote by moving the file to `components/ui` (or the feature's shared folder) in its own commit, updating imports, and changing nothing else. Then the move is easy to review.
- A component that only one route uses does not belong in `components/ui`, even if it looks generic.

## Reuse audit before writing a new component

Before creating a component, spend a minute looking for one.

1. Search by role and by name. `rg -il "button|btn" -g '*.tsx'`, `rg "export (function|const) .*Dialog"`, and list `components/ui` and any `_components` near your route.
2. Check `package.json` and the folders for a UI layer, such as shadcn/ui files under `components/ui`, Radix, Headless UI, React Aria, MUI or Chakra. Use what the project already ships.
3. Check the design system docs or Storybook if the project has them.
4. Found one that almost fits? Use composition (`children`, a slot) or add one variant to its typed map. Do not copy the file and edit the copy.
5. Found nothing? Write it page-local and note in your summary that it is new.

Say what you searched for in the plan or summary, so a reviewer can tell the audit happened.

## Container logic in a hook, presentation stays dumb

Move fetching, state and handlers into a custom hook. The component that renders markup takes data and callbacks as props. Then each state can be rendered on its own in a test or story.

```tsx
// _hooks/use-order-filters.ts
import { useState } from 'react';
import type { Order } from '../types';

export function useOrderFilters(orders: Order[]) {
  const [status, setStatus] = useState<Order['status'] | 'all'>('all');
  const visible = status === 'all' ? orders : orders.filter((o) => o.status === status); // derived, not stored
  return { status, setStatus, visible };
}
```

```tsx
// _components/order-table.tsx
import type { Order } from '../types';

export function OrderTable({ orders }: { orders: Order[] }) {
  return (
    <table>
      <tbody>{orders.map((o) => <tr key={o.id}><td>{o.number}</td><td>{o.status}</td></tr>)}</tbody>
    </table>
  );
}
```

The order of states (loading, error, empty, data) and the container example live in [components-and-states.md](components-and-states.md). Where state itself should live is in [frontend-engineering.md](frontend-engineering.md).

## The Server and Client Component boundary

Checked against the Next.js App Router docs and react.dev.

- `'use client'` marks a boundary. Everything that file imports, and every component it renders directly, goes into the client bundle. You do not need the directive on each child.
- Put it on the smallest interactive part. A layout with a logo, links and one search box stays a Server Component and renders a client `<Search />`.
- Use a Client Component for state, event handlers, effects, browser APIs and custom hooks that use them. Use a Server Component to fetch data near the source, use secrets, and send less JavaScript.
- Pass server data to Client Components as props. Props must be serializable, so pass plain values, never functions (other than Server Functions) or class instances. Pass only the fields the component uses (`likes={post.likes}`, not the whole `post`).
- Pass Server Components into Client Components as `children` or another prop. They render on the server and arrive as output, so a client `Modal` can wrap a server `Cart`.

```tsx
// app/(shop)/cart/page.tsx (Server Component)
import { Modal } from './_components/modal'; // 'use client' inside
import { Cart } from './_components/cart';   // Server Component, fetches

export default function Page() {
  return (
    <Modal>
      <Cart />
    </Modal>
  );
}
```

- Context providers are Client Components that take `children`. Render them as deep as they can go, wrapping only the part of the tree that needs them.
- A third-party component that uses state but lacks `'use client'` fails inside a Server Component. Wrap it in a two-line client file that re-exports it.
- Code that must never reach the browser (database calls, secret keys) imports `server-only`, so a wrong import fails at build time.
- Signs the boundary is too high. `'use client'` on a `page.tsx` or `layout.tsx`. A Client Component that fetches data on mount which the page could have fetched on the server.

## Props API size

- Few props. Each prop is a decision every caller makes. If a component needs many, it is probably several components.
- Composition beats boolean flags. Rather than `showHeader`, `isCompact`, `withFooter`, let the caller pass the parts as `children`, or write explicit variants. Patterns and examples are in [react-patterns-and-composition.md](react-patterns-and-composition.md).
- Extend the native element's props and spread the rest, so callers can pass `aria-*`, `id`, `name` and handlers without new props. In React 19, `ref` arrives as a normal prop.
- A prop passed unchanged through two or three layers is a sign to pass the child component in instead.

## Variants with a typed map

Tailwind reads your source as plain text. It cannot see a class built by interpolation, so `bg-${tone}-600` never produces CSS. Map each variant to complete class strings, and type the map so a missing variant is a compile error.

```tsx
import { cn } from '@/lib/utils';

const toneClasses = {
  neutral: 'bg-gray-100 text-gray-900',
  danger: 'bg-red-600 text-white hover:bg-red-500',
} satisfies Record<string, string>;

type Tone = keyof typeof toneClasses;

type BadgeProps = React.ComponentProps<'span'> & { tone?: Tone };

export function Badge({ tone = 'neutral', className, ...props }: BadgeProps) {
  return <span className={cn('rounded px-2 py-0.5 text-sm', toneClasses[tone], className)} {...props} />;
}
```

If the project already uses `class-variance-authority`, use `cva(base, { variants, compoundVariants, defaultVariants })` and type props with `VariantProps<typeof button>`. Do not add the package just for one component; the typed map does the same job.

## Merging class names

- `clsx` joins conditional class names. `tailwind-merge` resolves Tailwind conflicts so a later class wins (`p-2` then `p-4` gives `p-4`).
- A common helper combines the two. Use the project's existing one if there is one, usually in `lib/utils.ts`.

```ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

- The current shadcn/ui manual install uses a package named `cn` instead, re-exported from `lib/utils.ts`. Use whichever the project already has; [library-pairings.md](library-pairings.md) has the common pairings.
- Merging matters where a caller's `className` must override the component's defaults. Inside a component with no override, plain joining is enough; tailwind-merge's own docs say `twJoin` fits classes that never need overriding.
- Match versions. tailwind-merge v3 supports Tailwind CSS v4. Projects on Tailwind v3 need tailwind-merge v2.6.
- Let `className` adjust spacing and layout from outside. Repeated `className` overrides of colors on the same component mean a variant is missing.

## Splitting a monolith safely

Change structure and behavior in separate steps. Each step leaves the tests green and the page working.

1. Pin behavior first. Run the existing tests. If the area has none, add a few that render the page and exercise its main flows (submit, filter, open and close), or at least record what it shows in each state.
2. List the responsibilities. Write down each region, state hook and data source the file holds.
3. Extract pure functions first. Formatting and sorting move to a `.ts` file with their own tests. Nothing on screen changes.
4. Extract stateful logic into custom hooks, one concern per hook. The component calls the hook and renders the same markup.
5. Extract each screen region into its own component file, passing props. Keep the parent as the composer.
6. Move the `'use client'` boundary down if the parent no longer needs to be a Client Component.
7. Run type check, lint and tests after each step, and commit each step on its own.
8. Only after the structure is clean, make the behavior or design change you came for.

More technique is in [../lean-code/refactoring-safely.md](../lean-code/refactoring-safely.md).

## Red flags

- A page delivered as one or two large files holding every component, hook and type.
- Several components exported from one file.
- `components/ui` filled with primitives that have one caller or none.
- A new component that duplicates one already in the repo.
- `'use client'` at the top of a page or layout.
- A component with a long list of boolean props, or a `variant` string with many branches inside.
- Class names built with template strings, like `text-${color}-500`.
- A refactor and a behavior change mixed in one commit.

## Check

1. Each file holds one component with one clear job, and its name says what it is.
2. Every new component has at least one real caller in this change, and shared ones have at least two real callers or are agreed design system parts.
3. A reuse search ran before any new component, and the summary says what was found.
4. New components live next to their route or feature unless they are shared.
5. Stateful logic sits in custom hooks; presentational components take props.
6. `'use client'` sits on the smallest interactive files, and Client Components get only serializable props.
7. Variants come from a typed map or `cva`, never interpolated class names, and className merging uses the project's `cn`.
8. Type check, lint and tests pass after each split step.

## Related

- [react-patterns-and-composition.md](react-patterns-and-composition.md), composition, compound components and explicit variants instead of boolean props.
- [components-and-states.md](components-and-states.md), component api, container and presentation split and every state a component needs.
- [frontend-engineering.md](frontend-engineering.md), architecture, where state lives and how the frontend is layered.
- [frontend-forms-engineering.md](frontend-forms-engineering.md), textfield, when a shared form field earns its own file.
- [../lean-code/refactoring-safely.md](../lean-code/refactoring-safely.md), refactoring, changing structure without changing behavior.
- [react-perf-bundle-and-loading.md](react-perf-bundle-and-loading.md), bundle size, how the client boundary affects what ships.
