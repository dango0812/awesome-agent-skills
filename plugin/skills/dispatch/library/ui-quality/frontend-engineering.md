# Front-end engineering

How a senior front-end engineer makes the decisions that shape an app (device target, paint target, rendering model, bundle budget, design system, accessibility owner), then structures components, state, data fetching, styling, security and tests to match.

Keywords: frontend architecture, front-end engineering, rendering strategy, ssr, ssg, spa, csr, react server components, client components, next.js app router, state management, url state, server state, data fetching, caching, performance budget, project structure, tailwind, testing library, forcing questions, 프론트엔드 아키텍처, 렌더링 전략, 서버 컴포넌트, 상태 관리, 데이터 페칭, 프론트엔드 설계, 폴더 구조

## When to open this

- Starting a new front end, or choosing a framework or rendering model.
- Adding a feature that changes where state lives or how data is fetched.
- Reviewing front-end code for structure rather than looks.
- A Core Web Vital regressed and you need to route the fix.

For the look and the screen itself, the hub `ui-quality` card and its design topics lead. This file is about the engineering underneath.

## Decide before you build

Most front-end costs come from choices made without anyone deciding, such as "the framework default" or "what we used last time". Before picking a framework, a rendering model or a budget, answer these seven questions. Take them one at a time, write each answer down, and do not move on while one is unanswered. An unanswerable question is the next thing to investigate. Say up front that you will walk the seven questions before recommending a stack. With each question, offer the answer you recommend and why. If an answer hits a stop condition, raise the gap and do not go on. After the seventh, pick the closest profile from the table below.

In a headless run with nobody to ask, use the stated default, mark it as assumed in the report, and never override a direction the owner already gave.

### 1. Who is the primary user, on what device and network?

Name one segment with evidence (analytics, target market, where it is deployed). Every front end optimizes for one floor and tolerates the rest. A product used on mid-range phones over 4G cannot ship what an internal tool on office fiber can.

- Stop if the answer is "all users equally". Get the analytics or market data first.
- Default when unknown. A mid-range Android phone on 4G for anything public. A desktop on a fast network for internal tools.

### 2. What is the paint target, in milliseconds?

Pick a number for Largest Contentful Paint at the 75th percentile on the primary device, and set the other two vitals in the same breath. Google's good thresholds are `LCP` at or under 2.5 s, `INP` at or under 200 ms and `CLS` at or under 0.1, at the 75th percentile. `INP` replaced First Input Delay as a Core Web Vital in March 2024, so drop any `FID` tracking.

- Stop if the answer is "as fast as possible". Without a number there is no way to know when to stop.
- Default. The Google good thresholds above.

The exact thresholds and how they are assessed are in [../experiment-loop/web-vitals-and-budgets.md](../experiment-loop/web-vitals-and-budgets.md).

### 3. Which rendering model, and why?

Choose one and defend it against questions 1 and 2.

| Surface | Default model |
| --- | --- |
| Marketing, docs, blog | Static generation |
| Public and dynamic, needs search | Server rendering or React Server Components |
| Content heavy with personalization | Server Components with streaming |
| Behind login, app-like | Client-rendered single page app, or server rendering without search work |

Server Components are not faster by default. They win for some workloads and lose for others. Stop if the reason is "it is the newest"; measure against a server-rendered baseline first.

### 4. What is the JavaScript budget per route?

A number in gzipped kilobytes per route, ideally split into framework, app code and third parties. Without it, each feature adds a few kilobytes until the paint target is unreachable.

- Stop if no budget runs in CI. Add `size-limit` or `bundlewatch` with a failing gate before the next feature ships.
- Measuring and holding the budget is in [react-perf-bundle-and-loading.md](react-perf-bundle-and-loading.md).

### 5. Does the surface depend on search, or sit behind login?

A surface that needs search traffic must put its content in the HTML and must meet the vitals. A surface behind login can carry more script and skip server rendering. If it is both, split it: public pages static or server-rendered, the app behind login rendered however suits it.

- Stop if a search-dependent surface renders only on the client. Switch the model, or get the owner to accept the search cost in writing. See [../seo/javascript-rendering.md](../seo/javascript-rendering.md).

### 6. Where does the design system live?

One of three, with a named owner. Design files plus exported tokens, a utility CSS setup with a token config, or a headless component library (Radix, React Aria, Ark) styled with tokens.

- Past about three engineers, ad hoc styling breeds five button styles and a dozen spacing values. Pick a source of truth.
- A team of three or fewer should not build a custom system. Use copy-in components on tokens instead.

See [design-tokens-and-systems.md](design-tokens-and-systems.md).

### 7. What accessibility target, and who owns it?

WCAG 2.2 AA is the sensible default for anything customer-facing. Many laws and procurement rules still cite WCAG 2.1 AA (the European standard EN 301 549 behind the European Accessibility Act, in force since June 2025, does), and meeting 2.2 AA covers 2.1 AA. AAA is rare, chosen by public sector or accessibility-first products. Best effort is defensible only for an internal tool behind login, and even there staff with disabilities use it. Name the person who owns accessibility. Building it in is far cheaper than retrofitting.

- Stop if a customer-facing surface has no owner. Assign one before scaffolding.

### Profiles that bundle the answers

One source packages common answer sets into four starting profiles. They are house defaults, not standards, but they show how the answers fit together.

| Profile | Pick when | `LCP` target, mobile 4G p75 | Script budget, gzipped |
| --- | --- | --- | --- |
| Next.js App Router | Customer-facing product, needs search and dynamic data, Server Components first | 2,000 ms | 150 KB per route |
| Remix or SvelteKit | Phones on 4G first, little JavaScript, progressive enhancement | 1,500 ms | 80 KB per route |
| Vite single page app | Behind login, desktop or office network first | 2,500 ms | 200 KB initial plus 80 KB per route |
| Astro or static | Marketing, docs, blog, rarely changes, search critical | 1,200 ms | 30 KB per page |

When two profiles fit almost equally, say so and name what each one costs. Every recommendation should end with the three vitals targets at p75 on the primary device, a per-route budget, and an accessibility floor plus a performance floor for automated checks. A recommendation missing one of these is incomplete.

Mistakes to refuse. Recommending one framework as the default for everything. Accepting "fast" as a target. Skipping the accessibility pass on a customer-facing surface. Approving a bundle increase past the budget without escalating it.

## Rendering in React and Next.js

### Server first, client at the leaves

With the App Router, components are Server Components unless a file says `'use client'`. Add it only for event handlers, state, effects, or browser APIs.

```tsx
// app/products/[id]/page.tsx, a Server Component
export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;          // params is a Promise since Next.js 15
  const product = await getProduct(id);
  return (
    <article>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <AddToCartButton productId={product.id} />   {/* small client component */}
      <Suspense fallback={<ReviewsSkeleton />}>
        <Reviews productId={product.id} />          {/* streams in */}
      </Suspense>
    </article>
  );
}
```

- `'use client'` marks a boundary. Everything that file imports becomes client code too, so put it on the smallest interactive leaf, not on a layout.
- A client component can still render server content passed in as `children`.
- Props crossing into a client component are serialized. Pass the fields it uses, never secrets.
- Import `server-only` at the top of modules that hold secrets or database access, so a client import fails the build.

### Static, dynamic and cached

The caching model changed across versions, so read `package.json` before writing any of this.

| Version | What to know |
| --- | --- |
| 14 | `fetch` results were cached by default. Segment options `export const dynamic = 'force-static'` or `'force-dynamic'` and `export const revalidate = 60` control a route. `generateStaticParams` prebuilds dynamic routes. |
| 15 | `fetch`, GET route handlers and client navigations are no longer cached by default. Opt in with `cache: 'force-cache'` or `next: { revalidate }`. `params`, `searchParams`, `cookies()` and `headers()` are async. |
| 16 | Cache Components (`cacheComponents: true` in the config) add the `'use cache'` directive with `cacheLife` profiles (`'seconds'`, `'minutes'`, `'hours'`, `'days'`, `'weeks'`, `'max'`) and `cacheTag`. `revalidateTag(tag, profile)` now takes a second argument. `updateTag(tag)` in a Server Action expires a tag so the user reads their own write, and `refresh()` refreshes the current route. `revalidatePath` and `unstable_cache` are still exported. The `Image` prop `priority` is deprecated in favor of `preload`. |

The version 16 facts were read from the Next.js 16.5.1 type definitions. The 14 and 15 facts are from the release notes and were not run here.

Within one request, Next.js deduplicates `fetch` calls with the same URL and options. For database calls and other work, deduplicate with `React.cache`; see [react-perf-waterfalls-and-server.md](react-perf-waterfalls-and-server.md).

## Components and structure

- Colocate a component with its test, story, hook and types in one folder.
- One job per component. Split when a file passes about 200 lines or mixes fetching, state and layout.
- Prefer composition to configuration. `<Card><CardHeader><CardTitle>Tasks</CardTitle></CardHeader><CardBody>...</CardBody></Card>` beats `<Card title headerVariant bodyPadding content />`. Patterns are in [react-patterns-and-composition.md](react-patterns-and-composition.md).
- Keep fetching apart from rendering. A container decides loading, empty, error and success; a presentational component renders what it is given. See [components-and-states.md](components-and-states.md).

A feature-based layout scales better than one folder per file type.

```text
src/
  app/                 routes (Next.js App Router), route groups like (auth)
  components/
    ui/                shared primitives: Button, Input, Dialog
    features/          feature components: auth/login-form.tsx, dashboard/stats-card.tsx
  hooks/               shared hooks: useDebounce, useMediaQuery
  lib/                 utilities, API client, constants
  types/               shared types
```

Match the project's existing layout before introducing this one.

## State: pick the simplest home

| Kind of state | Home |
| --- | --- |
| Belongs to one component (open, hovered, draft text) | `useState` in that component |
| Shared by two or three nearby components | Lift it to their closest common parent |
| Read often, written rarely (theme, locale, signed-in user) | Context |
| Should survive reload or be shareable (filters, sort, page, selected tab) | The URL, as search params |
| Comes from the server | A server cache (TanStack Query, SWR) or server components, never copied into local state |
| Form fields and validation | The form library or native form state |
| Complex client state many distant parts change | A store with selectors (Zustand, Redux Toolkit) |

Rules that go with it.

- Derive, do not duplicate. A value computed from other state is computed during render.
- Server data is a cache, not state you own. Keep it in the cache layer and invalidate after mutations.
- Props passed through more than about three components that do not use them mean the tree is wrong. Pass components as `children` first, reach for context second.

## Data fetching

1. Fetch on the server when the framework allows, start independent requests together, and stream slow parts behind `Suspense`. Details in [react-perf-waterfalls-and-server.md](react-perf-waterfalls-and-server.md).
2. On the client, use a data library for deduplication, caching, retries and revalidation, instead of a fetch in every effect.
3. Every view that loads data has loading, empty, error with retry, and partial states.
4. Optimistic updates suit reversible actions. Roll back on error. Not for payments or messages to other people.
5. After a mutation, invalidate exactly what changed (a query key, a cache tag, a path).

## Styling with tokens

- Use the project's tokens for color, space, radius and type. A raw hex or a `13px` in a component is a bug.
- Write variants once, for example with `class-variance-authority`, and merge class names with `clsx` plus `tailwind-merge` (the usual `cn` helper) so callers can override.

```tsx
const button = cva(
  'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: { primary: 'bg-blue-600 text-white hover:bg-blue-700', ghost: 'hover:bg-gray-100' },
      size: { sm: 'h-8 px-3 text-sm', md: 'h-10 px-4 text-sm', lg: 'h-12 px-6 text-base' },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);
```

- Mobile first. Tailwind's default breakpoints are `sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px and `2xl` 1536px, all `min-width`.
- Name what you animate (`transition-colors`, `transition-transform`), never `transition-all`, and respect reduced motion.
- Check contrast with numbers, not by eye. Computed in the lab: white text on `#2563eb` (blue 600) is 5.17 to 1 and passes, white on `#3b82f6` (blue 500) is 3.68 and fails for body text. `#64748b` (slate 500) is 4.76 on white but 4.34 on `#f1f5f9`, so the same muted gray passes on one surface and fails on the next.

More in [color-and-contrast.md](color-and-contrast.md), [responsive-design.md](responsive-design.md) and [layout-and-spacing.md](layout-and-spacing.md).

## Security basics in the client

- React escapes text. `dangerouslySetInnerHTML` only gets HTML that went through a sanitizer such as DOMPurify with an allow list of tags and attributes.
- Validate input with a schema (for example zod with react-hook-form) on the client for fast feedback, and again on the server, which is the check that counts.
- Secrets stay on the server. Anything in `NEXT_PUBLIC_` variables, or the equivalent in other tools, is inlined into the client bundle. Call third-party APIs that need a key from a route handler or Server Action.
- Server Actions are public endpoints. Validate, authenticate and authorize inside each one.

The full review lists are [../code-review/security-react.md](../code-review/security-react.md) and [../code-review/security-nextjs.md](../code-review/security-nextjs.md).

## Testing the front end

- Query the way users do. `screen.getByRole('button', { name: 'Save' })`, `getByLabelText('Email')`. Avoid test ids and CSS selectors unless nothing else works.
- Drive with `userEvent` (call `userEvent.setup()` first) rather than `fireEvent`, so focus and key events happen as in a browser.
- Test states, not just the happy path. Disabled while loading, `aria-busy` set, the error message shown, nothing submitted when fields are empty.
- Test hooks with `renderHook` and wrap updates in `act`.
- Integration tests render the component inside its real providers, with the network mocked at the boundary.
- End-to-end tests (Playwright) use role locators and web-first assertions (`await expect(page).toHaveURL(...)`), not fixed waits.

Use the runner the project has (`vi.fn` in Vitest, `jest.fn` in Jest). More in [../test-first/ui-and-e2e-tests.md](../test-first/ui-and-e2e-tests.md).

## When a vital regresses in production

1. Read field data first (the Chrome UX Report or your own real-user monitoring). Lab runs confirm, field data decides.
2. Name the metric that moved. Each has its own causes.
   - `LCP`. The hero image lost its priority or size hints, a new blocking script or font, slower server response, a bigger first bundle.
   - `INP`. Long tasks in event handlers, heavy rerenders, third-party scripts on the main thread.
   - `CLS`. Images or embeds without dimensions, skeletons that do not match content, late fonts, banners inserted above content.
3. Compare the bundle and the waterfall before and after the release that moved it.
4. Profile the slow path, fix the cause, and confirm in field data over the following days.

Methods and tools are in [../experiment-loop/frontend-performance.md](../experiment-loop/frontend-performance.md) and [../experiment-loop/profiling-tools.md](../experiment-loop/profiling-tools.md).

## Bring in the right specialist

Do not hand-roll what another topic covers in depth. Go one branch at a time, treat each one's output (a baseline, a list of findings) as input to the next, and list the chain in the report.

| Concern | Open |
| --- | --- |
| WCAG audit, contrast, screen readers | [accessibility-testing-and-audit.md](accessibility-testing-and-audit.md) |
| Bundle and runtime profiling, vitals | [frontend-performance-and-web-vitals.md](frontend-performance-and-web-vitals.md), the `experiment-loop` card |
| Scroll storytelling or cinematic landing pages | [scroll-and-cinematic-effects.md](scroll-and-cinematic-effects.md) |
| Apple platform apps | [ios-and-apple-platforms.md](ios-and-apple-platforms.md) |
| Search crawlability and structured data | the `seo` card |
| API contract the front end consumes | [../code-review/api-design.md](../code-review/api-design.md) |
| Dependency vulnerabilities before a release | [../code-review/security-supply-chain.md](../code-review/security-supply-chain.md) |
| Visual regression baselines | [../verify-work/screenshots-and-visual-evidence.md](../verify-work/screenshots-and-visual-evidence.md) |
| Review of the diff before commit | the `code-review` card |

## Excuses to reject

| Excuse | Answer |
| --- | --- |
| Accessibility is a nice to have | It is a legal requirement in many places and part of done. |
| We will make it responsive later | Retrofitting layout costs far more than building mobile first. |
| The design is not final, so I skip styling | Use the design system defaults. Unstyled screens mislead reviewers. |
| It is just a prototype | Prototypes become production. Build the base right. |
| The generic look is fine for now | It reads as low quality. Use the product's real system from the start. |

## Red flags

- Components over 200 lines, or one component that fetches, holds state and lays out a page.
- Inline styles or pixel values off the scale.
- Missing loading, empty or error states.
- No keyboard pass.
- Color alone carrying meaning, such as red and green with no text or icon.
- Server data copied into `useState`.
- `'use client'` at the top of a layout.
- No bundle budget, or a budget nobody enforces.

## Done when

- [ ] The seven answers are written down, or the assumed defaults are stated.
- [ ] Vitals targets, per-route budget and accessibility owner are named.
- [ ] Renders without console errors.
- [ ] Every interactive element works by keyboard, with visible focus.
- [ ] Works at 320, 768, 1024 and 1440 pixels wide.
- [ ] Loading, empty, error, success and permission states are handled where they apply.
- [ ] Follows the project's system for spacing, color and type.
- [ ] The project's own tests, type check and lint pass. Do not install a new runner just to check; say what could not run.
- [ ] No accessibility warnings from axe or the browser's tools, plus a manual pass.

Report in a short digest: the chosen profile or model and why, the three vitals targets, the budget, the accessibility owner, which specialists were consulted in order, what was verified, and what was not.

## Related

- [react-patterns-and-composition.md](react-patterns-and-composition.md), state and composition, component API patterns and custom hooks.
- [react-perf-waterfalls-and-server.md](react-perf-waterfalls-and-server.md), data fetching and server components, the server rules.
- [react-perf-bundle-and-loading.md](react-perf-bundle-and-loading.md), bundle budget, measuring and holding it.
- [react-perf-rerender.md](react-perf-rerender.md), state management, keeping renders cheap.
- [components-and-states.md](components-and-states.md), loading and error states, the state matrix every view needs.
- [frontend-performance-and-web-vitals.md](frontend-performance-and-web-vitals.md), core web vitals, measuring and improving them.
- [react-native-state-and-architecture.md](react-native-state-and-architecture.md), state management, the same choices on mobile.
- [../experiment-loop/web-vitals-and-budgets.md](../experiment-loop/web-vitals-and-budgets.md), performance budget, thresholds and CI budgets.
- [../code-review/ui-diff-review.md](../code-review/ui-diff-review.md), frontend review, reviewing a UI diff.
- [../verify-work/browser-checks.md](../verify-work/browser-checks.md), browser check, proving the screen works.
