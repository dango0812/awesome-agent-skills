# View transitions in Next.js and troubleshooting

How to wire view transitions into the Next.js App Router (link and router types, layouts, loading files, prefetching, same-route segments, server components), and what to check when a transition does not run or runs wrong.

Keywords: next.js view transition, app router transition, transitionTypes, next/link, router.push, loading.tsx, prefetch, layout viewtransition, same route segment, view transition not working, view transition flicker, shared element not animating, back button animation, flushSync, useSwipeTransition, 넥스트js 뷰 트랜지션, 페이지 전환 안됨, 전환 애니메이션 깜빡임, 뷰 트랜지션 오류, 라우터 전환

The concepts are in [view-transitions.md](view-transitions.md) and the patterns and `CSS` in [view-transitions-patterns-and-recipes.md](view-transitions-patterns-and-recipes.md).

## Setup

`<ViewTransition>` works in the App Router with no configuration. Next.js ships its own React canary for the App Router (16.2.0 bundles `19.3.0-canary`), and its navigations already run inside React transitions. Do not install `react@canary` into the app.

You do not need the `experimental.viewTransition` flag for anything in this file. In the installed 16.2.0 code, `transitionTypes` on links and on the router feeds straight into `addTransitionType` without reading the flag, and the flag does not switch the app to React's experimental build. The flag's own page in the bundled docs still calls it experimental and not for production. Leave it off unless the installed version's docs tell you otherwise.

Before editing, read the current Next.js view transitions guide and whatever docs the installed version ships under `node_modules/next/dist/docs/`, since the installed version decides flags and signatures. 16.2.0 ships only the page for the flag there, so the online guide is the main reference.

Every link click is a transition, so any boundary that is not `default="none"` fires on every navigation. Use `default="none"` to keep animations from competing.

When you follow the step by step order in [view-transitions.md](view-transitions.md) in a Next.js app, change two things. In the directional pages step, put `transitionTypes` on each `Link` (below), and if the animation depends on content of the destination, read the section on content readiness. After the shared elements step, handle moves between values of one dynamic segment with the `key`, `name` and `share` pattern near the end of this file.

## Layouts and pages

- Do not put a boundary around `{children}` in a layout when pages have their own boundaries. A nested boundary skips its own enter and exit when it mounts or unmounts as one unit with a parent boundary, which is exactly what a layout boundary around `{children}` causes, so page animations silently stop. Remove the layout boundary.
- A bare boundary in a layout works only when the pages have none.
- Layouts persist across navigations, so their `enter` and `exit` only fire on first mount. Do not put type maps in layouts.
- Because layouts persist, chrome hosted in one (nav, sidebar, player) keeps its state across navigations without `Activity`. Keep `Activity` for in-page show and hide.
- Nesting is otherwise fine. A boundary inside a parent boundary that stays mounted fires normally, and a shared element inside a list item needs two nested boundaries on purpose.

## Typed navigation with `transitionTypes`

On a link, no wrapper or client component needed.

```tsx
<Link href="/products/1" transitionTypes={['nav-forward']}>
  View product
</Link>
```

This replaces the manual chain of `onNavigate`, `startTransition`, `addTransitionType` and `router.push()`. Keep the manual chain for buttons and forms that are not links.

From code, in a client component.

```tsx
'use client';
import { useRouter } from 'next/navigation';

function DetailButton({ href }: { href: string }) {
  const router = useRouter();
  return (
    <button onClick={() => router.push(href, { transitionTypes: ['nav-forward'] })}>
      Open
    </button>
  );
}
```

`transitionTypes` shipped in Next.js 16.2.0 and is present on `Link`, `router.push` and `router.replace` in the installed 16.2.0 types and code. On an older version, check with `grep -r "transitionTypes" node_modules/next/dist/`. If nothing comes back, fall back to `startTransition(() => { addTransitionType('nav-forward'); router.push(href); })`.

Server components and client components.

- `<ViewTransition>` works in both.
- `<Link transitionTypes>` works from a server component, with no `'use client'`.
- `router.push(..., { transitionTypes })`, `addTransitionType` and `startTransition` need a client component.

## When the destination content must be ready

A page transition animates whatever renders during the navigation, a loading fallback included. A shared morph between two pieces of content works only when the incoming content is ready as the navigation commits. Content that has not rendered cannot be the second half of the pair.

- Links prefetch automatically, but only in production. For a dynamic route the default prefetches only down to the nearest loading boundary. Set `prefetch={true}` to prefetch the full route, and cache the data the shared content needs.

  ```tsx
  <Link href={nextHref} prefetch={true} transitionTypes={['nav-forward']}>
    Next
  </Link>
  ```

- With Cache Components, put reusable route data in a cached scope such as `use cache` so prefetching can include it.
- If the destination is still behind a pending `Suspense` boundary, the route transition animates the fallback. The content then resolves in a separate transition without the `nav-forward` or `nav-back` type, so give it its own reveal.
- Check directional transitions in a production build with a cold client cache. Development mode does not prefetch links, so it shows a different picture.

## Filtering on the server with `router.replace`

For search, sort or filter that re-renders on the server through the address, put the state change in a transition and keyed list items animate their reorder.

```tsx
'use client';
import { useRouter } from 'next/navigation';
import { startTransition } from 'react';

function SortControl() {
  const router = useRouter();
  function handleSort(sort: string) {
    startTransition(() => {
      router.replace(`?sort=${sort}`);
    });
  }
  return <button onClick={() => handleSort('newest')}>Newest</button>;
}
```

In 16.2.0 `router.replace` and `router.push` already wrap themselves in `startTransition` (checked in the installed code), so the outer call matters when you also add a type or set an optimistic value in the same transition. This is the server version of the searchable grid in [view-transitions-patterns-and-recipes.md](view-transitions-patterns-and-recipes.md). For instant feedback on the button, use `useOptimistic` for the control and keep the list tied to the committed sort.

## Tabs driven by routing

The sliding indicator, with links as tabs and the active tab from the address. The optimistic value answers the click at once, and the indicator is keyed to the committed value so it lands where navigation really settles.

```tsx
'use client';
import Link from 'next/link';
import { useOptimistic, useTransition, ViewTransition } from 'react';

export function Tabs({ tabs, active, indicatorName = 'tab-indicator' }) {
  const [optimisticActive, setOptimisticActive] = useOptimistic(active);
  const [, startTransition] = useTransition();
  return (
    <nav>
      {tabs.map(t => (
        <Link key={t.value} href={t.href} scroll={false}
          aria-current={optimisticActive === t.value ? 'page' : undefined}
          onNavigate={() => startTransition(() => setOptimisticActive(t.value))}>
          <span>{t.label}</span>
          {active === t.value && (
            <ViewTransition name={indicatorName} share="tab-underline">
              <span className="active-underline" aria-hidden />
            </ViewTransition>
          )}
        </Link>
      ))}
    </nav>
  );
}
```

## Directional pages with reveals inside

Slides and reveals coexist because they fire at different moments. The directional boundary goes in the page component.

```tsx
<ViewTransition
  enter={{ 'nav-forward': 'slide-from-right', default: 'none' }}
  exit={{ 'nav-forward': 'slide-to-left', default: 'none' }}
  default="none"
>
  <div>
    <Suspense fallback={<ViewTransition exit="slide-down"><Skeleton /></ViewTransition>}>
      <ViewTransition enter="slide-up" default="none"><Content /></ViewTransition>
    </Suspense>
  </div>
</ViewTransition>
```

## `loading.tsx` is a `Suspense` boundary

```tsx
// loading.tsx
<ViewTransition exit="slide-down"><PhotoGridSkeleton /></ViewTransition>

// page.tsx
<ViewTransition enter="slide-up" default="none"><PhotoGrid photos={photos} /></ViewTransition>
```

The rules for explicit `Suspense` apply. Use plain string props, since reveals carry no types.

## Shared elements across routes

```tsx
// list page
{products.map((product) => (
  <Link key={product.id} href={`/products/${product.id}`} transitionTypes={['nav-forward']}>
    <ViewTransition name={`product-${product.id}`}>
      <Image src={product.image} alt={product.name} width={400} height={300} />
    </ViewTransition>
  </Link>
))}

// detail page, same name
<ViewTransition name={`product-${product.id}`}>
  <Image src={product.image} alt={product.name} width={800} height={600} />
</ViewTransition>
```

If the pair's `share` is type-keyed, or styled by `CSS` that expects a type, every link between the two views must carry the type. A plain link click resolves the map's `default`, and if that is `none` the morph never fires.

## Moving between values of one dynamic segment

Going from `/collection/a` to `/collection/b`, the router swaps subtrees keyed by the segment value rather than doing a plain unmount and mount, so `enter` and `exit` do not fire reliably. Use a `key`, a stable `name` and `share`.

```tsx
<Suspense fallback={<Skeleton />}>
  <ViewTransition key={slug} name="collection-content" share="auto" default="none">
    <Content slug={slug} />
  </ViewTransition>
</Suspense>
```

The `key` forces a remount on each change, the stable `name` pairs the outgoing and incoming containers, and `share="auto"` crossfades them. With the boundary inside `Suspense` and the `Suspense` itself not keyed, the old content stays visible while the new one loads.

## Fixes by symptom

| Symptom | Cause | Fix |
|---|---|---|
| Nothing animates | The boundary has a `DOM` element above it, or the update is not in a transition | Put the boundary first, and update inside `startTransition`. A hand-set `viewTransitionName` only isolates an element; it never starts a React transition |
| Error about two `ViewTransition` components with the same name | Names must be unique among mounted boundaries | Build names from ids, such as `hero-${item.id}`. For a reusable component shown in two places at once, move the name to the one consumer or make it a prop |
| Unrelated content crossfades | A bare boundary crossfades on every trigger | `default="none"`, then opt in to the triggers it should handle |
| Scrolling seems frozen during a transition | The overlay is fixed and its pictures do not scroll. In the lab the document did scroll underneath, but the screen showed the frozen pictures until the end | A browser limit. Keep reveals short. Skipping the transition jumps to the end |
| An open popover flickers as a background transition settles | It is captured in `root` | A real unique name plus the floating isolation rule, never `none` |
| A popover closes or ignores clicks mid-transition | Named elements are skipped by hit testing, so the click lands beneath and reads as an outside click | Render the popover in a portal. Brief dead clicks remain, the price of the name |
| A shared morph never fires | `share` resolved to `none`, from `default="none"` with no `share` prop, or a type-keyed `share` on a navigation without the type | Set `share`, and add the type with `transitionTypes` or `addTransitionType` |
| A shared morph fights a page fade | The fading exit dissolves the element while it morphs | Drop that exit or use a slide that keeps the element continuous |
| An enter runs though `Suspense` never showed its fallback | The content boundary became the topmost entering subtree during the navigation | Add a host `DOM` element right outside the `Suspense` at that call site. It suppresses the nested enter on warm navigation and still lets a later fallback to content reveal animate. Keep the host outside `Suspense`, not inside a reusable crossfade, and skip it when a direct host already exists |
| The section under a list jumps instead of gliding | It is outside any active boundary, its boundary has `default="none"`, or it is not an immediate sibling of the changing content | See the layout shift pattern in the recipes file |
| Back, forward and `router.back()` skip the slide | History traversals carry no types, so type maps resolve to `default`. Untyped shared morphs still run | Use `router.push()` with an address for typed animations |
| `flushSync` skips the animation | It is synchronous, not a transition (checked) | Use `startTransition` |
| Only updates animate, never enter or exit | Without `Suspense` or a `key`, React treats a swap inside one boundary as an update (checked) | Render the boundary itself conditionally, change its `key`, or wrap in `Suspense` |
| A `Suspense` reveal does not animate | Reveals are separate transitions with no types (checked) | Plain string `enter` and `exit`, not a type map |
| A layout boundary stops page animations | Nested boundaries mounting as one unit skip their own enter and exit (checked) | Keep route boundaries in pages, not in a layout around `{children}` |
| Content in the same route does not animate with `update` | A nested boundary claims the change before the outer one sees it | For a real identity change use `key` with a stable `name` and `share` |
| A list reorder does not animate with `useOptimistic` | Optimistic values apply before the snapshot | Order the list by the committed state |
| TypeScript says `Property 'default' is missing` | Type maps require a `default` key | Add `default` |
| Hash links jump the scroll | The fragment scroll fights the transition | Navigate without the hash, then scroll from code after the navigation |
| A header with `backdrop-filter` flickers | The blurred backdrop in the old picture | The backdrop workaround in the recipes file |
| Rounded corners turn square during the transition | The radius is on a parent, not on the captured element | Put `border-radius` on the element that is captured |
| Skeleton controls slide away | The skeleton's search box or tabs are not paired with the real ones | Give both the same `viewTransitionName` |
| Several quick updates show fewer animations | Updates made while a transition runs are batched. In the lab, a to b to c to d ran as two transitions, a to b then b to d | Expected. Do not count on every step animating |
| Clicks during an animation are lost | The overlay takes pointer input. React shrinks it away only when nothing outside a boundary changed | `::view-transition { pointer-events: none; }`, with the limits in the recipes file |

Two experimental features come up in older advice.

- Gesture-driven transitions, which older advice names as an experimental `useSwipeTransition`, are not exported by stable React 19.3.1 (checked). In Next.js 16.2.0 the experimental `gestureTransition` flag is one of the flags that switch the app to React's experimental build (checked in its code). Use them only if the installed runtime and its docs include them.
- Parent-driven enter and exit props (`parentEnter`, `parentExit`) were proposed upstream, and the names appear in neither stable React 19.3.1 nor the React builds bundled with Next.js 16.2.0 (checked). Do not recommend them in a Next.js app unless the installed runtime and docs include them. Until then, staggered per-item entrances during a page navigation are not available.

## Related

- [view-transitions.md](view-transitions.md), view transitions, concepts, support and the step by step order.
- [view-transitions-patterns-and-recipes.md](view-transitions-patterns-and-recipes.md), view transition css, the recipes the fixes point to.
- [react-perf-waterfalls-and-server.md](react-perf-waterfalls-and-server.md), server components, `Suspense`, caching and prefetch on the data side.
- [react-perf-bundle-and-loading.md](react-perf-bundle-and-loading.md), prefetch, loading strategy for routes and resources.
- [navigation-and-information-architecture.md](navigation-and-information-architecture.md), routing, which moves are forward, back or sideways.
- [motion-review.md](motion-review.md), animation bugs, reviewing motion in a diff.
- [frontend-engineering.md](frontend-engineering.md), next.js, where routing and data choices are made.
- [../verify-work/browser-checks.md](../verify-work/browser-checks.md), browser checks, walking navigations in a real browser.
- [../verify-work/playwright-scripts.md](../verify-work/playwright-scripts.md), playwright, scripting a navigation to catch a missing animation.
