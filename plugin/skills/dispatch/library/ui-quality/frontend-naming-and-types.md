# Frontend naming and types

How to name components, props, hooks, handlers, files and state in a React or Next.js app, and how to write TypeScript types that stay honest as the app grows.

Keywords: naming convention, props type, interface props, type vs interface, component name, file name, kebab-case, discriminated union, z.infer, as const, satisfies, unknown, enum, componentprops, server action name, handler name, boolean prefix, 네이밍, 변수명, 함수명, 컴포넌트 이름, 타입, 타입 정의, 인터페이스, 파일 이름, 유니온 타입

## When to open this

- You are about to create a component, hook, type or file and need to pick a name.
- You are about to write `interface Props`, `any`, an `enum`, or three booleans for one request.
- You are typing props that wrap a native element, a ref, or `children` in React 19.
- You are writing a server action or route handler and need names and types for it.
- You are reviewing code whose names say what it is made of (`data`, `info`, `Wrapper2`) instead of what it is.

## Names are the first type check

A reader, or an agent, sees a name long before it reads the body. A good name lets them guess the body. A vague name forces them to open the file. Spend the extra few seconds.

Rules that apply everywhere.

- Name the thing by what it is or does in the product, not by how it is built. `InvoiceTable`, not `DataGrid2`. `isEmailVerified`, not `flag`.
- Use whole words. `button`, not `btn`. `message`, not `msg`. Well known short forms (`id`, `url`, `api`, `db`) are fine.
- One concept, one word. If the code says `fetchUser` in one place, do not write `getUser`, `loadUser` and `retrieveUser` elsewhere for the same job.
- Keep identifiers in English, even when the UI is Korean. See the section on copy below.

## Components

Name components in PascalCase with a noun that says what it renders. React treats a lowercase JSX tag as a DOM element, so `<userCard />` is not your component at all.

- Prefix with the domain, then the role. `OrderSummary`, `OrderSummaryRow`, `CheckoutForm`.
- Name variants explicitly instead of adding mode props. `ThreadComposer` and `EditComposer` beat one `Composer` with `isThread` and `isEditing`. See [react-patterns-and-composition.md](react-patterns-and-composition.md).
- Do not suffix with the implementation (`UserCardContainer`, `UserCardStyled`, `UserCardComponent`). If you split a data part from a view part, name them by role, such as `UserCard` and `UserCardView`, and only when both exist.
- Next.js special files keep their fixed names. Component files (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`) need a default export. Give it a real name anyway, `export default function OrderDetailPage()`, so stack traces and React DevTools show something useful. `route.ts` has no default export; it exports functions named after HTTP methods (see the route handler section below).

## Props types

Name the props type `<Component>Props` and declare it right above the component. Never a bare `Props`.

```tsx
type OrderSummaryProps = {
  order: Order;
  isEditable?: boolean;
  onCancel?: (orderId: string) => void;
};

export function OrderSummary({ order, isEditable = false, onCancel }: OrderSummaryProps) {
  // ...
}
```

Why. Two files that both export `Props` collide the moment someone imports both. Search for `Props` finds hundreds of hits, while `OrderSummaryProps` finds one. A parent that wraps the component can reuse the type by name, as in `Pick<OrderSummaryProps, 'order'>`.

Inline types are fine for one or two obvious props, like `{ children }: { children: React.ReactNode }`. Once there is a third prop, give it a named type.

## type or interface

The TypeScript handbook says the two are mostly interchangeable. The real difference is that an interface can be reopened and merged, and a type alias can name anything, including unions. Pick one rule per project and follow it. If the repo already has a clear habit, keep it. In a new project use this rule.

- Use `type` for props, state, API shapes and every union. Props often grow into a union (`{ variant: 'link'; href: string } | { variant: 'button'; onClick: () => void }`), and only `type` can express that. Using one keyword for all of them keeps the code uniform.
- Use `interface` when you need declaration merging, such as augmenting a library or a global (`declare module 'next-auth' { interface Session { ... } }`), or for a contract that classes implement.

Extending works with both. `type ButtonProps = ComponentProps<'button'> & { variant: Variant }` and `interface ButtonProps extends ComponentProps<'button'> { variant: Variant }` mean the same thing for callers.

Some examples in [react-patterns-and-composition.md](react-patterns-and-composition.md) use `interface` for context contracts and props. That is the same choice made the other way. What matters is one rule per repo, not which keyword wins.

## Extending native element props

When a component wraps one native element, accept the element's props so callers can pass `id`, `aria-*`, `disabled` and handlers without you listing them.

```tsx
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils'; // clsx plus tailwind-merge, see frontend-component-boundaries.md

type ButtonVariant = 'primary' | 'secondary' | 'danger';

const buttonVariants = {
  primary: 'bg-blue-600 text-white',
  secondary: 'bg-gray-100 text-gray-900',
  danger: 'bg-red-600 text-white',
} satisfies Record<ButtonVariant, string>;

type ButtonProps = ComponentProps<'button'> & {
  variant?: ButtonVariant;
  isLoading?: boolean;
};

export function Button({ variant = 'primary', isLoading = false, disabled, className, ...rest }: ButtonProps) {
  return (
    <button
      type="button"
      {...rest}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={cn(buttonVariants[variant], className)}
    />
  );
}
```

- In React 19, `ref` is a regular prop on function components, and `forwardRef` is no longer needed. `ComponentProps<'button'>` already includes `ref`, so the spread above passes it through.
- To wrap another component, use `ComponentProps<typeof OtherComponent>`.
- Use `Omit<ComponentProps<'input'>, 'size'>` when your prop name clashes with a native one, instead of silently changing what `size` means.

### children and ref in React 19

```tsx
type CardProps = {
  title: string;
  children: React.ReactNode;
};

type SearchInputProps = Omit<ComponentProps<'input'>, 'type'> & {
  ref?: React.Ref<HTMLInputElement>;
};

export function SearchInput({ ref, ...rest }: SearchInputProps) {
  return <input ref={ref} type="search" {...rest} />;
}
```

- `React.ReactNode` accepts anything renderable, including strings, numbers and `null`. Use it for `children` unless you truly need a single element.
- Writing `ref` explicitly, as above, makes the ref target obvious to readers. It is optional when the type already comes from `ComponentProps`.
- A shared library that must also run on React 18 keeps `forwardRef`, which still works in 19.

## Hooks

- A hook name starts with `use` followed by a capital letter. React's rules and lint plugin depend on this prefix to find hooks. A function that calls no hooks should not start with `use`.
- Name the hook by what it gives you. `useCartTotal`, `useDebouncedValue`, `useMediaQuery`. Not `useData` or `useHelper`.
- Return a tuple only for a value and its setter, like `useState`, so callers can name both. `const [isOpen, setIsOpen] = useDisclosure()`.
- Return a named object for three or more values, or when the meaning of a position is not obvious. Callers then pick what they need by name.

```ts
function useOrderFilters() {
  // ...
  return { filters, setStatus, setDateRange, resetFilters, hasActiveFilters };
}

const { filters, resetFilters } = useOrderFilters();
```

## Event handlers

- Props that let the parent react to something start with `on`. `onSelect`, `onSubmit`, `onCancel`, `onOrderChange`.
- Functions inside a component that handle an event start with `handle`. `handleSubmit`, `handleRowClick`.
- Connect them like this, `<OrderRow onSelect={handleOrderSelect} />`. A prop called `handleSelect` or a local function called `onClick` reads backwards.
- Name by the meaning, not the DOM event, when the component is domain level. `onApprove` tells the parent more than `onClick`.

## Booleans

Start booleans with `is`, `has`, `can` or `should` so they read as yes or no questions. `isOpen`, `hasError`, `canEdit`, `shouldAutoFocus`. Name them positively. `isVisible` is easier to read than `isNotHidden`, and `!isNotHidden` is a trap.

The exceptions are native attribute names. Keep `disabled`, `checked`, `required` and `open` when you pass them straight to an element, because that is what callers expect.

## Constants

- A module level value that never changes and is a fixed setting uses `SCREAMING_SNAKE_CASE`. `const MAX_UPLOAD_BYTES = 5 * 1024 * 1024`.
- A fixed lookup object or list uses camelCase or PascalCase and `as const`. `const orderStatusLabels = { ... } as const`.
- Put units in the name when there is one. `TIMEOUT_MS`, `MAX_UPLOAD_BYTES`, `durationSeconds`.
- Local `const` variables inside functions are normal camelCase. Being declared with `const` does not make something a constant in this sense.

## File names

- Use kebab-case for files and folders. `order-summary.tsx`, `use-order-filters.ts`, `format-price.ts`. Next.js special files are already lowercase, and kebab-case avoids case-only renames that break on case-insensitive file systems such as the default macOS and Windows setups. If the repo already names component files in PascalCase (`OrderSummary.tsx`, as some examples in [components-and-states.md](components-and-states.md) do), follow the repo instead of mixing both.
- One exported component per file. The file name is the export name in kebab-case, so `order-summary.tsx` exports `OrderSummary`. Small helpers used only in that file stay in it and are not exported.
- A hook file is named after the hook. `use-order-filters.ts` exports `useOrderFilters`.
- Prefer named exports outside Next.js special files. A named export keeps the same name at every import, and editors can rename it everywhere at once.
- Tests sit next to the file with the same base name, `order-summary.test.tsx`.

## State as a discriminated union

Do not model one request with several booleans. `isLoading`, `isError` and `data` can be true, true and set at the same time, which the UI was never designed for. Use one `status` field and attach data only to the state that has it.

```tsx
type OrderListState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; error: Error }
  | { status: 'success'; orders: Order[] };

function renderOrderList(state: OrderListState) {
  switch (state.status) {
    case 'idle':
      return null;
    case 'loading':
      return <OrderListSkeleton />;
    case 'error':
      return <ErrorMessage error={state.error} />;
    case 'success':
      return <OrderTable orders={state.orders} />;
    default: {
      const unreachable: never = state;
      return unreachable;
    }
  }
}
```

Inside each `case`, TypeScript knows which fields exist, so `state.orders` is only reachable when it is set. The `never` line turns a forgotten new status into a compile error. If you use a data library such as TanStack Query, use its `status` the same way instead of building your own.

## Unions instead of enums

Use union literal types, not `enum`.

```ts
const orderStatuses = ['pending', 'paid', 'shipped', 'cancelled'] as const;
type OrderStatus = (typeof orderStatuses)[number];
// 'pending' | 'paid' | 'shipped' | 'cancelled'
```

Why. A union is plain JavaScript values plus types that disappear at build time. An `enum` generates runtime code, and the TypeScript handbook itself notes that an object with `as const` is often enough and keeps code aligned with JavaScript. TypeScript 5.8 also added the `erasableSyntaxOnly` option, which rejects enums, for tools that only strip types. The array above also gives you the list for a `select` or for validation.

## as const and satisfies

- `as const` keeps literal types and makes the value readonly. Without it, `{ method: 'GET' }` is typed as `{ method: string }`.
- `satisfies` checks a value against a type without widening it. You get typo checking and keep the precise inferred type.

```ts
const statusLabels = {
  pending: '결제 대기',
  paid: '결제 완료',
  shipped: '배송 중',
  cancelled: '취소됨',
} as const satisfies Record<OrderStatus, string>;
// A missing or misspelled status is an error, and with as const statusLabels.paid has the type '결제 완료'.
```

Use `satisfies` for config maps, route tables and label maps. Without `as const`, `satisfies` still checks the keys, but string values widen to `string`. Use a plain annotation (`const x: T = ...`) when you want the wider type on purpose.

## Types from zod schemas

When data crosses a trust boundary (form input, API response, URL params, env vars), write a zod schema and derive the type from it. Do not write the type by hand next to the schema, because the two drift.

```ts
import * as z from 'zod';

export const signUpSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
  marketingOptIn: z.boolean().default(false),
});

export type SignUpValues = z.infer<typeof signUpSchema>;
```

- `z.infer` gives the parsed output type. When a schema has transforms or defaults, the input differs from the output. Use `z.input<typeof schema>` for what the form holds and `z.output<typeof schema>` (same as `z.infer`) for what you get after parsing.
- Name schemas `<thing>Schema` and the derived type after the thing, `SignUpValues` or `Order`.
- Use `safeParse` where failure is normal, such as user input, and check `result.success`. Use `parse` where failure is a bug.
- These examples use Zod 4, which has top-level formats like `z.email()` and `z.url()`. On Zod 3 write `z.string().email()`.

## No any

Do not write `any`. It switches type checking off for that value and everything it touches. Use `unknown` and narrow it.

```ts
async function fetchOrder(orderId: string): Promise<Order> {
  const response = await fetch(`/api/orders/${orderId}`);
  const body: unknown = await response.json();
  return orderSchema.parse(body);
}

try {
  await submitOrder(values);
} catch (error: unknown) {
  const message = error instanceof Error ? error.message : 'Unknown error';
  reportError(message);
}
```

- With `strict` on, `catch` variables are already `unknown`. Narrow with `instanceof`, `in`, `typeof` or a type guard.
- Type guards are named as questions. `function isApiError(value: unknown): value is ApiError`.
- If a library type is wrong, write the narrowest assertion you can with a comment saying why, not `as any`.

## Server actions and route handlers

- Name a server action with a verb and a noun for what it changes. `createPost`, `updateOrderStatus`, `deleteComment`. Put shared actions in a file with `'use server'` at the top, such as `actions.ts` next to the route, or `src/lib/actions/orders.ts` when several routes use them.
- When a client component receives an action as a prop, name the prop with an `Action` suffix, as the Next.js docs do with `updateItemAction`. It tells the reader the function runs on the server.
- Type the action's input from its zod schema and its result as a union, so the form can read it safely.

```ts
'use server';

import * as z from 'zod';
import { auth } from '@/lib/auth';
import { db } from '@/lib/db';
import { createPostSchema, type CreatePostValues } from './_lib/post-schema';

type CreatePostResult =
  | { ok: true; postId: string }
  | { ok: false; fieldErrors: Partial<Record<keyof CreatePostValues, string[]>> };

export async function createPost(_prev: CreatePostResult | null, formData: FormData): Promise<CreatePostResult> {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');
  const parsed = createPostSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, fieldErrors: z.flattenError(parsed.error).fieldErrors };
  const post = await db.post.create({ data: { ...parsed.data, authorId: session.user.id } });
  return { ok: true, postId: post.id };
}
```

The `ok` discriminant matches the action examples in [frontend-server-state-and-data.md](frontend-server-state-and-data.md). Pick one discriminant name (`ok` or `status`) for action results across the repo.

- Server actions are reachable by direct POST requests, so check authentication and authorization inside every action, as above.
- Route handlers live in `route.ts`, and their exported functions must be named after the HTTP method, such as `GET` and `POST`. The folder path names the resource, so `app/api/orders/[orderId]/route.ts` handles one order. Name the folder with nouns, not verbs (`api/orders`, not `api/get-orders`).

## Korean UI copy and English identifiers

- Identifiers, file names, types and keys are English. Do not romanize Korean into code (`gaipButton`, `jumunList`). Translate the meaning instead (`SignUpButton`, `OrderList`).
- User-facing text is Korean (or whatever the product language is). Keep it in JSX or in message files, never inside logic.
- Never branch on display text. `if (status === '결제 완료')` breaks the day the copy changes. Branch on the value (`'paid'`) and map it to a label, as in the `statusLabels` example.
- If the app is translated, use message keys named by meaning, such as `order.status.paid`, not by the Korean sentence.
- Comments may be in the team's language. Follow what the repo already does.

## Rename table

| Bad | Good | Why |
| --- | --- | --- |
| `interface Props` | `type OrderSummaryProps` | Unique, searchable, reusable by name |
| `Wrapper2`, `NewCard` | `OrderSummaryCard` | Says what it shows |
| `data`, `info`, `item` | `orders`, `userProfile`, `cartItem` | Says what it holds |
| `flag`, `loading`, `edit` | `isSubmitting`, `isLoading`, `canEdit` | Reads as a yes or no question |
| `handleClick` prop | `onSelect` prop, `handleOrderSelect` inside | Props are `on`, internals are `handle` |
| `useData` | `useOrderList` | Says what it returns |
| `getStuff`, `doSubmit` | `fetchOrders`, `submitOrder` | Verb plus the thing |
| `isLoading`, `isError`, `isSuccess` together | `status: 'idle' \| 'loading' \| 'error' \| 'success'` | Impossible states cannot be written |
| `enum Status { ... }` | `type Status = 'pending' \| 'paid'` | No runtime code, plain values |
| `any` | `unknown` plus narrowing | Keeps type checking on |
| `OrderSummary.tsx` exporting `Summary` | `order-summary.tsx` exporting `OrderSummary` | File name matches the export |
| `jumunList` | `orderList` | English identifiers, Korean copy |
| `api/getOrders/route.ts` | `api/orders/route.ts` with `GET` | The method is the verb |

## Check

- [ ] No bare `Props`. Every props type is named `<Component>Props`.
- [ ] `type` and `interface` follow one rule across the change (the repo's, or `type` by default and `interface` only for merging).
- [ ] Components are PascalCase nouns. Files are kebab-case and match their single exported component or hook.
- [ ] Hooks start with `use`, and hooks returning three or more values return a named object.
- [ ] Handler props start with `on`. Internal handlers start with `handle`.
- [ ] Booleans start with `is`, `has`, `can` or `should`, and are phrased positively.
- [ ] Request or async state is one `status` union, not several booleans, and `switch` statements are exhaustive.
- [ ] No `enum`. Literal unions or `as const` objects instead.
- [ ] No `any`. Untrusted data is `unknown` and parsed or narrowed.
- [ ] Types for forms, API data and env come from zod with `z.infer`, not written twice.
- [ ] Wrapper components extend `ComponentProps<'element'>` and pass `ref` and the rest through.
- [ ] Server actions are verb plus noun, check auth inside, and return a typed result union.
- [ ] Identifiers are English. Korean appears only in user-facing copy, and no logic compares display text.

## Related

- [frontend-project-structure.md](frontend-project-structure.md), folders and files, where the named files go and when they move to shared folders.
- [react-patterns-and-composition.md](react-patterns-and-composition.md), explicit variants and component api, the patterns these names describe.
- [frontend-component-boundaries.md](frontend-component-boundaries.md), splitting components, what each named component should own.
- [frontend-forms-engineering.md](frontend-forms-engineering.md), zod and server actions, typed form values and action results.
- [frontend-state-management.md](frontend-state-management.md), state shape, status unions and where state lives.
- [../lean-code/interfaces-and-contracts.md](../lean-code/interfaces-and-contracts.md), interface design, the general case for small, clear contracts.
- [../code-review/maintainability-and-simplification.md](../code-review/maintainability-and-simplification.md), review, naming and simplification during review.
