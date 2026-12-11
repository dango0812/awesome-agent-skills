# View transitions

How the browser View Transitions `API` and React's `<ViewTransition>` work, which animations to add and in what order, and the step by step way to add them to an existing app.

Keywords: view transitions, view transition api, startViewTransition, ViewTransition, react view transition, addTransitionType, transition types, shared element transition, page transition, route transition, enter exit animation, view-transition-name, view-transition-class, cross-document view transition, @view-transition, startTransition, 뷰 트랜지션, 화면 전환 애니메이션, 페이지 전환, 라우트 전환, 공유 요소 전환, 전환 효과

## What a view transition is

The browser takes a picture of the page, lets you change the `DOM`, takes a picture of the new state, and animates from one to the other with pseudo-elements that sit above the page. You write ordinary `CSS` animations for those pseudo-elements. Nothing needs a third party animation library, and a browser without support simply applies the change with no animation.

In React you split the job in three. `<ViewTransition>` says what animates, a React transition (`startTransition`, `useDeferredValue` or a `Suspense` reveal) says when, and `CSS` classes say how.

## Which animations to add

Every view transition must say something about space or continuity. If you cannot say in a few words what one communicates, leave it out.

Go through these in order, and add each one the app has a real use for.

| Order | Pattern | What the user learns |
|---|---|---|
| 1 | Shared element, a `name` on both views | This is the same thing, and I went deeper into it |
| 2 | `Suspense` reveal | The data arrived |
| 3 | List identity, a keyed boundary per item | The same items, in a new arrangement |
| 4 | State change, `enter` and `exit` | Something appeared or went away |
| 5 | Route change at page level | I went somewhere new |

The source treats this as a list to work through completely, not a menu to pick one from. The motion rules in [motion-principles.md](motion-principles.md) add a gate, so the rule here is to work through all five and keep each one that names a purpose and passes the frequency gate. A pattern that only decorates is skipped.

Pick the style by the kind of move.

| Kind of move | Animation | Why |
|---|---|---|
| Down a hierarchy, such as list to detail | Slides keyed to `nav-forward` and `nav-back` types | Shows depth |
| Sideways, such as one tab to another | A bare `<ViewTransition>` (crossfade) or `default="none"` | There is no depth to show |
| `Suspense` reveal | Plain string `enter` and `exit` props | Content arriving |
| Background refresh or revalidation | `default="none"` | Nothing the user did, so nothing moves |

Use directional slides only for hierarchy and for ordered sequences such as previous and next photo, a carousel or paged results. In a sequence the direction tells position, so next comes in from the right and previous from the left. A slide between tabs falsely suggests depth.

Durations for each kind are in the table in [motion-principles.md](motion-principles.md). Keep reveals short, since the page cannot be scrolled visibly while a transition runs (see [view-transitions-nextjs-and-troubleshooting.md](view-transitions-nextjs-and-troubleshooting.md)).

## Browser and framework support

| What | Chrome and Edge | Firefox | Safari |
|---|---|---|---|
| `document.startViewTransition(callback)`, the pseudo-elements, `view-transition-name` | 111 | 144 | 18 |
| The object form `startViewTransition({ update, types })`, `view-transition-class`, `:active-view-transition-type()` | 125 | 147 (`view-transition-class` from 144) | 18.2 |
| Cross-document transitions with `@view-transition` and the `pagereveal` event | 126 (`pagereveal` from 123) | 162 | 18.2 |

These versions come from the browser compatibility data that documentation sites use, version 8.1.13 of December 2026. React calls the object form, so in Firefox 144 to 146 a React app runs with no view transition animations. The source said Firefox 144 for React, which is the version for the callback form only, so the table above is the corrected reading. React catches the failure and applies the update without animating, which was checked in the lab by making the object form throw.

React versions.

- Outside Next.js, use stable `react` and `react-dom` 19.3 or newer. `ViewTransition`, `addTransitionType` and `Activity` are stable exports there (checked in 19.3.1). Older stable versions do not have them.
- In a Next.js App Router project, do not install `react@canary`. Next.js bundles its own React canary for the App Router (16.2.0 bundles `19.3.0-canary`, checked in its compiled folder), so `<ViewTransition>` already works, even if `npm ls react` shows a stable-looking version.

## The platform `API` without React

Use this in a plain page or a framework without its own wrapper. Inside React, never call `startViewTransition` yourself, since React does it.

```js
// Run fn as a view transition when the browser can, otherwise just run it.
function withTransition(fn, types = []) {
  if (!document.startViewTransition) { fn(); return null; }
  try {
    return document.startViewTransition({ update: fn, types });
  } catch {
    // older engines take only a callback
    return document.startViewTransition(fn);
  }
}

const t = withTransition(() => { list.replaceChildren(...sorted); }, ['reorder']);
// t.updateCallbackDone, t.ready and t.finished are promises. t.skipTransition() jumps to the end.
```

- `t.updateCallbackDone` settles when your change has been applied, `t.ready` when the pseudo-elements exist and the animation is about to start, and `t.finished` when it is over and the new state is live. `t.types` holds the types.
- Give an element `view-transition-name: some-unique-name` to animate it on its own instead of as part of the page. The default value is `none`, which means the element is part of the root picture.
- `view-transition-class: card` lets one `CSS` rule style many named elements, as in `::view-transition-group(.card)`.
- Types let `CSS` react to the kind of change, as in `html:active-view-transition-type(reorder) { ... }`. During the transition the selector matches, and after it ends it stops matching.
- Between two pages of the same origin, add `@view-transition { navigation: auto; }` to both. The old page gets a `pageswap` event and the new one a `pagereveal` event, each with a `viewTransition` property you can read or skip.

All of the above was run in Chromium 151 in the lab, including a two page cross-document navigation served from a local server, where both events reported a transition. The helper ran in three cases: full support (types arrived), a stand-in for an engine that throws on the object form (the change applied, with no types), and no support at all (the change applied directly). It was not tried on a real older engine. The fallback relies on the rule that passing an object where only a callback is accepted throws a `TypeError`.

## React's `<ViewTransition>`

```jsx
import { ViewTransition } from 'react';

<ViewTransition>
  <Component />
</ViewTransition>
```

React gives the boundary a generated unique name (the lab saw names such as `_t_0_`) and starts the browser transition when a React transition commits.

### What triggers it

| Trigger | When it fires |
|---|---|
| `enter` | The boundary is inserted during a transition |
| `exit` | The boundary is removed during a transition |
| `update` | Something inside it changes in the `DOM`, or the boundary moves or resizes because an immediate sibling changed. With nested boundaries the innermost one owns the change |
| `share` | A named boundary unmounts while another with the same `name` mounts, in the same transition |

Only `startTransition`, `useDeferredValue` and `Suspense` start view transitions. A plain `setState` and `flushSync` do not animate. Both were checked in the lab, where neither one started a transition.

Without a `key` or `Suspense`, swapping one child for another inside the same boundary is an update (a crossfade of one group), not an exit and an enter. Changing the boundary's `key` makes it exit and enter. Both were checked.

### Where it must sit

A boundary only gets `enter` and `exit` when nothing but components sits between it and the change. A `<div>` around it suppresses them.

```jsx
// works
<ViewTransition enter="auto" exit="auto">
  <div>Content</div>
</ViewTransition>

// does not animate enter or exit, the div wraps the boundary
<div>
  <ViewTransition enter="auto" exit="auto">
    <div>Content</div>
  </ViewTransition>
</div>
```

In the lab, the wrapped version started no transition at all when shown or hidden.

### Props and classes

Each of `default`, `enter`, `exit`, `update` and `share` takes `"auto"` (the browser crossfade), `"none"` (off), a class name for your own `CSS`, or an object that maps transition types to one of those.

```jsx
<ViewTransition default="none" enter="slide-in" exit="slide-out" share="morph" />
```

With `default="none"`, every trigger is off unless you list it.

The class name is matched by these pseudo-elements.

- `::view-transition-old(.name)`, the picture of the outgoing state.
- `::view-transition-new(.name)`, the incoming state.
- `::view-transition-group(.name)`, the box that moves and resizes between them.
- `::view-transition-image-pair(.name)`, the pair of old and new inside the group.

Ready recipes are in [view-transitions-patterns-and-recipes.md](view-transitions-patterns-and-recipes.md).

## Transition types

Tag a transition with `addTransitionType` so boundaries can choose an animation by context. Call it more than once to add several types, and different boundaries can react to different ones.

```jsx
startTransition(() => {
  addTransitionType('nav-forward');
  addTransitionType('select-item');
  router.push('/detail/1');
});
```

An object maps types to classes, and it works on `enter`, `exit` and `share`.

```jsx
<ViewTransition
  enter={{ 'nav-forward': 'slide-from-right', 'nav-back': 'slide-from-left', default: 'none' }}
  exit={{ 'nav-forward': 'slide-to-left', 'nav-back': 'slide-to-right', default: 'none' }}
  share={{ 'nav-forward': 'morph-forward', 'nav-back': 'morph-back', default: 'morph' }}
  default="none"
>
  <Page />
</ViewTransition>
```

`enter` and `exit` need not match. A page can fade in but slide out by direction.

```jsx
<ViewTransition
  enter={{ 'nav-forward': 'fade-in', 'nav-back': 'fade-in', default: 'none' }}
  exit={{ 'nav-forward': 'nav-forward', 'nav-back': 'nav-back', default: 'none' }}
  default="none"
>
```

In TypeScript the object type requires a `default` key, so the error "Property 'default' is missing" means you left it out.

With several pages, put the type map in one wrapper so it lives in one place.

```jsx
export function DirectionalTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition
      enter={{ 'nav-forward': 'nav-forward', 'nav-back': 'nav-back', default: 'none' }}
      exit={{ 'nav-forward': 'nav-forward', 'nav-back': 'nav-back', default: 'none' }}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}
```

Three limits to plan around.

- Back and forward. `router.back()` and the browser's back and forward buttons carry no types, so type-keyed slides fall to their `default` and do not play. Untyped shared element morphs still run. For a typed animation, navigate with `router.push()` and an explicit address.
- `Suspense`. A navigation carries its types, but a later `Suspense` reveal is a separate transition with no types. In the lab, a typed transition that suspended produced a first transition with `["nav-forward"]` and a reveal transition with no types. Use type maps for page enter and exit, and plain strings for reveals.
- Shared element readiness. A pair forms only when both views are rendered in the same transition. If the incoming content suspends, only its fallback exists in that update, and the real content arrives in a later reveal that you can animate on its own.

## Shared elements

The same `name` on two boundaries, one leaving and one arriving, morphs one into the other.

```jsx
<ViewTransition name="hero-image">
  <img src="/thumb.jpg" onClick={() => startTransition(() => onSelect())} />
</ViewTransition>

// on the other view, same name
<ViewTransition name="hero-image">
  <img src="/full.jpg" />
</ViewTransition>
```

- Only one boundary with a given name may be mounted at a time, so build names from ids, such as `photo-${id}`. Watch reusable components. If a component with a named boundary renders in a dialog and on the page at once, both mount and the morph breaks. Pass the name in as a prop, or move the named boundary out to the one place that needs it.
- `share` wins over `enter` and `exit`. When no pair forms, for example the target page lacks the name, `enter` and `exit` fire instead, so decide whether those paths need a fallback animation.
- A morph can silently never fire in two ways. With `default="none"` and no explicit `share` prop, share resolves to none (checked in the lab, no group for the name formed until `share` was set). With a type-keyed `share`, a navigation that never adds the type resolves to the map's `default`. Every link that should morph must add the type, with `addTransitionType` inside the transition or `transitionTypes` on a Next.js `Link`.
- Never pair a fade-out page exit with a shared morph. The source fades away while it is morphing. Use a directional slide, or no exit.

## How several boundaries interact

Every boundary that matches a trigger animates together in one browser transition. Boundaries in different transitions, such as a navigation and a later `Suspense` reveal, do not compete.

Use `default="none"` on purpose. Without it, every boundary crossfades on every transition, including `Suspense` reveals, deferred value updates and background revalidation. In the lab, two bare boundaries joined every transition in the app. Put `default="none"` on named shared elements and on type-keyed page boundaries.

It also turns off `update`, which drives layout morphs, and `share` when there is no explicit `share` prop. Keyed list items and siblings that get pushed around want `update`, so leave them bare or set `update="auto"`.

Directional page slides and `Suspense` reveals coexist because they fire at different moments. Use `default="none"` on both, always pair `enter` with `exit`, and put the directional boundary in page components, not layouts.

Nested boundaries have one limit. When a parent boundary mounts or unmounts as one unit with children boundaries inside it, only the outermost animates. The lab saw one snapshot for the outer boundary and none for the inner. A child boundary that mounts inside a parent that stays mounted fires normally. Staggered per-item entrances during a page navigation are therefore not available.

## Events for script-driven animation

`onEnter`, `onExit`, `onUpdate` and `onShare` let you animate with the Web Animations `API`. `onShare` wins over `onEnter` and `onExit`. Return a cleanup that cancels your animation.

```jsx
<ViewTransition
  onEnter={(instance, types) => {
    const anim = instance.new.animate(
      [{ transform: 'scale(0.8)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }],
      { duration: 300, easing: 'ease-out' }
    );
    return () => anim.cancel();
  }}
>
  <Component />
</ViewTransition>
```

The instance has `old`, `new`, `group`, `imagePair` and `name`, and `types` is the array of transition types. In the lab all five were present, `types` was an empty array for an untyped transition, and the cleanup ran once.

## Accessibility

- Always add the reduced motion block from [view-transitions-patterns-and-recipes.md](view-transitions-patterns-and-recipes.md) to the global stylesheet. In the lab it cut a 388 ms fade to 26 ms under reduced motion.
- A route change still needs focus moved to the new content or its heading, and the page title updated. An animation does not do either. See [accessibility-keyboard-and-focus.md](accessibility-keyboard-and-focus.md).

## Adding view transitions to an app, step by step

Read the official React `<ViewTransition>` reference and, in Next.js, the guide that ships with the installed version before you start. The steps below are about order and checks.

1. Audit before any code. Open every file with a `<Link>` or `router.push`, since those are your navigation triggers. List every `<Suspense>` boundary and what its fallback renders. List every page or route component, since each needs a decision. Note persistent chrome (header, nav bar, sidebar, sticky controls, a player bar), shared visuals that appear on two views (a thumbnail and the same image on a detail page), and controls that appear in both a skeleton and the real content.
2. Write a navigation map.

   ```text
   | Route         | Goes to          | Direction  | Pattern                                        |
   |---------------|------------------|------------|------------------------------------------------|
   | /             | /detail/[id]     | forward    | directional slide                              |
   | /detail/[id]  | /                | back       | directional slide                              |
   | /detail/[id]  | /detail/[other]  | sequential | ordered slide, or key and share crossfade      |
   | /tab/[a]      | /tab/[b]         | lateral    | key and share crossfade                        |
   | (Suspense)    | (content loads)  | none       | slide-up reveal                                |
   ```

   For each shared name, note every navigation where a pair forms and where it does not. Where it does not, decide whether `enter` and `exit` should cover it.
3. Add only the `CSS` recipes the map needs, and always the reduced motion block. Add the live root, persistent element, backdrop and floating element rules only when the audit found those surfaces. Tune timing after the structure works. Keep ordinary crossfades opacity only, and give blur only to a shared morph that wants it.
4. Pin persistent elements. Give each a unique `viewTransitionName`, such as `<header style={{ viewTransitionName: 'site-header' }}>`, and the isolation rule, or the backdrop variant when it uses `backdrop-filter`. When a skeleton mirrors a real control, give both the same name so they morph in place.
5. Add directional page transitions for the hierarchical moves. Add the type inside `startTransition` (or with `transitionTypes` in Next.js) and wrap each page component, not a layout, in the type-keyed wrapper. Always pair `enter` with `exit`, since without an exit the old page vanishes while the new one animates. Always put `default: 'none'` in the maps and `default="none"` on the component. Sideways moves get a bare boundary or `default="none"`. An app with no real hierarchy can skip the slides and wrap each page in `<ViewTransition default="none" enter="fade-in" exit="fade-out">`.
6. Add `Suspense` reveals. Wrap the fallback and the content in separate boundaries, `default="none"` on the content, plain string props only. For a plain crossfade with no setup, a bare boundary around the `<Suspense>` is enough. A fallback to content `share` pair morphs between the two pictures, so use it only when that does not distort the layout. An element present in both the fallback and the content, such as a title, flickers, so render it above the boundary.
7. Add shared elements with the same name on both views, built from ids, with `default="none"` on the list side so filtering does not crossfade every item. The target must be in the `DOM` when the navigation commits, so render it above the data boundary or make its data cached or prefetched.
8. Walk every row of the map. Does the boundary mount and unmount on this move, or stay mounted? Does each named pair form, and if not, is there a fallback? Does `default="none"` block something you want? Do persistent elements stay still? Do reveals animate on their own, apart from the navigation? Use the symptom list in [view-transitions-nextjs-and-troubleshooting.md](view-transitions-nextjs-and-troubleshooting.md) for anything that does not animate or animates twice.

Report which patterns you added and why, the navigation rows you walked in a browser, and any row you could not check, such as back and forward in a production build.

## Related

- [view-transitions-patterns-and-recipes.md](view-transitions-patterns-and-recipes.md), view transition css, the patterns and the copy-ready recipes.
- [view-transitions-nextjs-and-troubleshooting.md](view-transitions-nextjs-and-troubleshooting.md), next.js view transitions, router integration and the symptom list.
- [motion-principles.md](motion-principles.md), transition timing, durations, easing and the gate every animation passes.
- [motion-review.md](motion-review.md), animation review, reviewing the motion this adds.
- [react-patterns-and-composition.md](react-patterns-and-composition.md), react 19, the other React 19 `API`s these patterns sit beside.
- [react-perf-waterfalls-and-server.md](react-perf-waterfalls-and-server.md), suspense, boundaries and server data that reveals depend on.
- [navigation-and-information-architecture.md](navigation-and-information-architecture.md), route change, which moves are hierarchical and which are sideways.
- [accessibility-keyboard-and-focus.md](accessibility-keyboard-and-focus.md), route change focus, what the animation does not do for you.
- [scroll-inter-section-and-blueprints.md](scroll-inter-section-and-blueprints.md), shared element, the same morph across sections of one page.
- [../verify-work/browser-checks.md](../verify-work/browser-checks.md), browser checks, walking each navigation in a real browser.
