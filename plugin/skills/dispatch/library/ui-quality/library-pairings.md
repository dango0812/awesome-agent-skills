# Library pairings

Which libraries a TypeScript front-end or full-stack project usually uses together, the glue between them, and the version and setup traps of each pair, so a change follows the pairing the project already has instead of adding a second library for the same job.

Keywords: library pairing, tech stack, cva, class-variance-authority, tailwind-variants, cn helper, shadcn, shadcn/ui, react-hook-form zod, zodresolver, tanstack query zod, trpc, drizzle zod, drizzle-orm/zod, next-themes, msw, vitest testing library, axe playwright, 라이브러리 조합, 기술 스택, 같이 쓰는 라이브러리, 스택 구성, 라이브러리 선택

## When to open this

- You add a component, form, query, schema or test in a project that already uses one of the libraries below.
- You are about to install a library and want to know what it is usually paired with.
- Two libraries in the project do the same job, such as clsx with classnames, or zod with yup.
- A setup snippet you remember may be from an older major version.

## First, find the pairing the project already has

1. Read `package.json` and the lockfile. The installed major version decides which API and which glue package apply.
2. Look for the glue files: `lib/utils.ts` (a `cn` helper), `components.json` (shadcn/ui), a `schemas/` or `validation/` folder, `vitest.config.*` with a setup file, a `mocks/` folder (MSW).
3. Follow what is there. Do not add a second library for a job one already does, and do not mix the old and new API of one library in a project.
4. When the project has none of them and the task needs one, pick the pairing in the table and say why in one line.

## The usual pairings

| Job | Usual pairing | Glue | Trap | Detail |
| --- | --- | --- | --- | --- |
| Component variants | Tailwind with cva | `VariantProps<typeof x>` for prop types, `cn` for the caller's `className` | Interpolated class names such as `bg-${tone}-500` never generate | [frontend-component-boundaries.md](frontend-component-boundaries.md) |
| Class merging | clsx with tailwind-merge, or the `cn` package | a `cn` helper in `lib/utils.ts` | tailwind-merge v3 is for Tailwind v4, v2.6 for v3. Custom theme sizes can be merged away | [tailwind-v4-theme-and-lint.md](tailwind-v4-theme-and-lint.md) |
| Variants with slots | tailwind-variants | `tv()` | The lite build has no conflict table, so pass your own merge | below |
| Forms | react-hook-form with zod | `zodResolver` from `@hookform/resolvers/zod` | One schema for the client and the server action, not two | [frontend-forms-engineering.md](frontend-forms-engineering.md) |
| Server data | TanStack Query with zod | parse inside `queryFn` | A cast (`as User`) instead of a parse lets a changed API crash the UI later | [frontend-server-state-and-data.md](frontend-server-state-and-data.md) |
| Typed API | tRPC with TanStack Query | `@trpc/tanstack-react-query` | Mixing it with the classic `@trpc/react-query` hooks | below |
| Database rows | Drizzle with zod | `createInsertSchema` and friends | The import path depends on the Drizzle major | below, [../lean-code/backend-postgres-access.md](../lean-code/backend-postgres-access.md) |
| Dark mode | next-themes with Tailwind v4 | `@custom-variant dark` | A hydration warning on `<html>` | below |
| Component tests | Vitest, Testing Library and MSW | a setup file that starts the MSW server | Handlers that leak from one test to the next | [../test-first/ui-and-e2e-tests.md](../test-first/ui-and-e2e-tests.md) |
| Accessibility in e2e | Playwright with axe | `@axe-core/playwright` | Treating a clean scan as proof. It finds about a third of issues | [accessibility-testing-and-audit.md](accessibility-testing-and-audit.md) |
| Lint and format | ESLint with Prettier, or Biome alone | `prettier-plugin-tailwindcss` with the class functions listed | Class strings inside `cn()` and `cva()` stay unsorted unless the functions are named | [frontend-tooling-setup.md](frontend-tooling-setup.md) |

## Tailwind, cva and the cn helper

The usual button in a Tailwind project. Variants live in one `cva` call, props get their types from it, and the caller's `className` goes through `cn` last so it can override spacing or layout.

```tsx
import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

const button = cva('inline-flex items-center justify-center rounded-control font-medium disabled:opacity-50', {
  variants: {
    tone: { primary: 'bg-brand text-white', quiet: 'bg-transparent text-brand-ink' },
    size: { sm: 'h-9 px-3 text-sm', md: 'h-11 px-4' },
  },
  defaultVariants: { tone: 'primary', size: 'md' },
});

type ButtonProps = ComponentProps<'button'> & VariantProps<typeof button>;

export function Button({ tone, size, className, ...props }: ButtonProps) {
  return <button className={cn(button({ tone, size }), className)} {...props} />;
}
```

- Every class in a `cva` call is a full literal string, so Tailwind can find it. Build nothing from string pieces.
- `compoundVariants` handles a pair, such as a quiet small button. Do not add a boolean prop for it.
- Where the `cn` helper comes from depends on the project. Older shadcn/ui setups and most hand-made ones define it as `twMerge(clsx(inputs))` in `lib/utils.ts`. The current shadcn/ui manual install adds a package named `cn` and re-exports it from `lib/utils.ts` (`export { cn } from "cn"`). Use whichever the project has, imported from `@/lib/utils`, and never add the other one.
- shadcn/ui copies component source into the project (usually `components/ui`), and `components.json` records the paths and aliases. Those files are the project's code now. Change the variants there instead of wrapping each component again.
- tailwind-merge does not read your CSS. A custom size token such as `text-body` next to a color such as `text-brand` can look like two colors to it, and one is dropped. Teach it the custom names with `extendTailwindMerge`, as [tailwind-v4-theme-and-lint.md](tailwind-v4-theme-and-lint.md) shows.
- List the class functions for tools, or their strings are not sorted, linted or completed: `tailwindFunctions` for `prettier-plugin-tailwindcss` and `tailwindCSS.classFunctions` for the VS Code extension, with `cn`, `cva` and `clsx`.

### tailwind-variants instead of cva

`tailwind-variants` covers the same job with `tv()`, and adds slots for components made of several parts. Its default build includes class conflict resolution, so it does not need tailwind-merge unless the app calls tailwind-merge elsewhere. The lite build (`tailwind-variants/lite`) has no conflict table, and you pass your own merge function. Pick one of cva or tailwind-variants per project.

## Forms: react-hook-form, zod and the resolver

- `useForm({ resolver: zodResolver(schema), defaultValues })`, with `zodResolver` from `@hookform/resolvers/zod`. The import has stayed the same across versions.
- Keep `@hookform/resolvers` on a version that supports the zod major the project uses. Zod 4 needs a recent resolver. Check its release notes before upgrading either one alone.
- Export the schema from one module and use it in the server action or route handler too. The server parses again, since a client check can be skipped.
- Derive the form type with `z.infer<typeof schema>` instead of writing it twice. The full patterns, with `useActionState` as the other path, are in [frontend-forms-engineering.md](frontend-forms-engineering.md).

## Server data: TanStack Query with zod or tRPC

- With a plain fetch, parse the response with the zod schema inside `queryFn`, so a wrong shape fails there with a clear error instead of deep in a component.
- Build each query once with `queryOptions({ queryKey, queryFn })` and reuse it in `useQuery`, prefetching and invalidation, so the key cannot drift between them.
- tRPC v11 has a newer integration, `@trpc/tanstack-react-query`. It creates `TRPCProvider` and `useTRPC` with `createTRPCContext`, and a component calls `useQuery(trpc.getUser.queryOptions({ id }))` and `useMutation(trpc.createUser.mutationOptions())`. The classic `@trpc/react-query` client uses `trpc.getUser.useQuery()` instead. Use the one the project has, and do not mix the two.

## Database: Drizzle with zod

- Generate validation schemas from the table instead of writing a second zod schema by hand: `createSelectSchema`, `createInsertSchema` and `createUpdateSchema`, then `.pick`, `.omit` or `.extend` them for a form or an API body.
- The import depends on the Drizzle major. The v1 line (release candidate at the time of writing) exports them from `drizzle-orm/zod` and its docs install `drizzle-orm@rc zod`. Projects on the 0.x line use the separate `drizzle-zod` package with the same function names. Read `package.json` before you write the import.
- Connection pooling, transactions and migrations for Drizzle are in [../lean-code/backend-postgres-access.md](../lean-code/backend-postgres-access.md).

## Dark mode: next-themes with Tailwind v4

- Tailwind v4 follows the system setting by default. For a theme switch, add `@custom-variant dark (&:where(.dark, .dark *));` to the CSS, so `dark:` follows a `dark` class instead.
- Wrap the app in next-themes' `ThemeProvider` with `attribute="class"`, and put `suppressHydrationWarning` on `<html>`, since the class is set before React hydrates.
- Read the theme only after mount in components that render differently per theme, or the server and client output differ.

## Tests: Vitest, Testing Library and MSW

- Testing Library queries by role and name (`getByRole('button', { name: '저장' })`), and `@testing-library/user-event` drives input the way a person does.
- MSW v2 handlers use `http` and `HttpResponse` from `msw`, and Node tests use `setupServer` from `msw/node`. Start the server in `beforeAll`, call `server.resetHandlers()` in `afterEach` so one test's override does not leak, and close it in `afterAll`.
- In Playwright, `new AxeBuilder({ page }).analyze()` from `@axe-core/playwright` scans a page. A clean scan is a floor, not proof. Keyboard and screen reader checks still run by hand.

## Check

1. The pairing in the change matches the libraries and major versions in `package.json`.
2. No second library was added for a job the project already covers.
3. Classes in variants are full literal strings, and the caller's `className` goes through the project's `cn` last.
4. Validation schemas come from one source (the form schema or the table) and are reused, not copied.
5. Imports match the installed major version of each library (tRPC integration, Drizzle zod path, MSW v2).

## Related

- [frontend-component-boundaries.md](frontend-component-boundaries.md), variants, typed variant maps, cva and the cn helper in a component.
- [tailwind-v4-theme-and-lint.md](tailwind-v4-theme-and-lint.md), theme tokens, tailwind-merge with custom tokens, unknown classes.
- [frontend-forms-engineering.md](frontend-forms-engineering.md), forms, react-hook-form with zodResolver and useActionState.
- [frontend-server-state-and-data.md](frontend-server-state-and-data.md), server state, TanStack Query and Next.js caching.
- [frontend-tooling-setup.md](frontend-tooling-setup.md), tooling, Prettier and editor settings for class functions.
- [../lean-code/backend-postgres-access.md](../lean-code/backend-postgres-access.md), database, Drizzle, pooling and migrations.
- [../test-first/ui-and-e2e-tests.md](../test-first/ui-and-e2e-tests.md), component tests and browser tests.
