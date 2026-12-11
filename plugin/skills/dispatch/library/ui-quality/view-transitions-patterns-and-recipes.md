# View transition patterns and recipes

Working React patterns for view transitions (enter and exit, lists, shared elements inside lists, reveals, tabs, layout shifts, isolation of chrome and popovers) and the `CSS` recipes they use.

Keywords: view transition patterns, view transition css, shared element morph, list reorder animation, suspense reveal, skeleton to content, tab indicator animation, sliding underline, layout displacement, persistent header, popover flicker, ::view-transition-old, ::view-transition-new, ::view-transition-group, useOptimistic, useDeferredValue, Activity, 공유 요소 애니메이션, 리스트 재정렬 애니메이션, 탭 인디케이터, 스켈레톤 전환, 전환 CSS

The concepts and the order of work are in [view-transitions.md](view-transitions.md). Every pattern below needs its state change inside `startTransition`, `useDeferredValue` or a `Suspense` reveal, or nothing animates.

## Patterns

### Enter and exit

```jsx
{show && (
  <ViewTransition enter="fade-in" exit="fade-out"><Panel /></ViewTransition>
)}
```

The boundary itself must be what appears and disappears. Rendering it always and toggling its child makes an update, not an enter.

### List reorder

```jsx
{items.map(item => (
  <ViewTransition key={item.id}><ItemCard item={item} /></ViewTransition>
))}
```

No wrapper `<div>` between the list and the boundaries. Use stable ids for keys, never the index.

### Shared element inside a list item

Shared elements and list identity are separate jobs, so a list item that morphs into a detail view needs two boundaries.

```jsx
{items.map(item => (
  <ViewTransition key={item.id}>                                  {/* list identity */}
    <Link href={`/items/${item.id}`}>
      <ViewTransition name={`item-image-${item.id}`} share="morph"> {/* shared element */}
        <Image src={item.image} />
      </ViewTransition>
      <p>{item.name}</p>
    </Link>
  </ViewTransition>
))}
```

The outer one handles reorder and enter. The inner one handles the morph across routes. Missing either one means that animation silently does not happen.

### Force a fresh enter with `key`

```jsx
<ViewTransition key={searchParams.toString()} enter="slide-up" default="none">
  <ResultsGrid />
</ViewTransition>
```

A new key makes the old boundary exit and the new one enter (checked in the lab). If the boundary wraps a `<Suspense>`, a new key also remounts it and fetches again.

### Crossfade without a remount

Leave the `key` off to get an update, a crossfade of one group, instead of exit and enter. That also avoids a `Suspense` remount.

```jsx
<ViewTransition>
  <TabPanel tab={activeTab} />
</ViewTransition>
```

Use a key when the content's identity changes and its state should reset. Leave it off for tabs, panels and carousels.

### `Suspense` fallback to content

A plain crossfade.

```jsx
<ViewTransition>
  <Suspense fallback={<Skeleton />}><Content /></Suspense>
</ViewTransition>
```

A directional reveal, the skeleton sliding down as the content slides up.

```jsx
<Suspense fallback={<ViewTransition exit="slide-down"><Skeleton /></ViewTransition>}>
  <ViewTransition enter="slide-up" default="none"><Content /></ViewTransition>
</Suspense>
```

An element that renders in both the fallback and the content, such as a title, fades against itself and dips in opacity on reveal. It is not a morph. Render it once above the boundary, or pin it with its own name.

```jsx
<h1>{title}</h1>
<Suspense fallback={<BodySkeleton />}><Body /></Suspense>
```

### Searchable grid with `useDeferredValue`

The deferred value makes each filter update a transition.

```tsx
'use client';
import { useDeferredValue, useState, ViewTransition, Suspense } from 'react';

export default function SearchableGrid({ itemsPromise }) {
  const [search, setSearch] = useState('');
  const deferredSearch = useDeferredValue(search);
  return (
    <>
      <input value={search} onChange={(e) => setSearch(e.currentTarget.value)} />
      <ViewTransition>
        <Suspense fallback={<GridSkeleton />}>
          <ItemGrid itemsPromise={itemsPromise} search={deferredSearch} />
        </Suspense>
      </ViewTransition>
    </>
  );
}
```

Named boundaries on each item would crossfade on every keystroke, so give them `default="none"`.

```tsx
{filteredItems.map(item => (
  <ViewTransition key={item.id} name={`item-${item.id}`} share="morph" default="none">
    <ItemCard item={item} />
  </ViewTransition>
))}
```

### Card expand and collapse in place

```tsx
'use client';
import { useState, useRef, startTransition, ViewTransition } from 'react';

export default function ItemGrid({ items }) {
  const [expandedId, setExpandedId] = useState(null);
  const scrollRef = useRef(0);

  return expandedId ? (
    <ViewTransition enter="slide-in" name={`item-${expandedId}`}>
      <ItemDetail
        item={items.find(i => i.id === expandedId)}
        onClose={() => {
          startTransition(() => {
            setExpandedId(null);
            setTimeout(() => window.scrollTo({ behavior: 'smooth', top: scrollRef.current }), 100);
          });
        }}
      />
    </ViewTransition>
  ) : (
    <div className="grid grid-cols-3 gap-4">
      {items.map(item => (
        <ViewTransition key={item.id} name={`item-${item.id}`}>
          <ItemCard
            item={item}
            onSelect={() => {
              scrollRef.current = window.scrollY;
              startTransition(() => setExpandedId(item.id));
            }}
          />
        </ViewTransition>
      ))}
    </div>
  );
}
```

The scroll position is saved on open and restored after close, since the grid remounts at the top. Move focus into the detail on open and back to the card on close.

### Reusable collapse

```jsx
function AnimatedCollapse({ open, children }) {
  if (!open) return null;
  return (
    <ViewTransition enter="expand-in" exit="collapse-out">{children}</ViewTransition>
  );
}

<button onClick={() => startTransition(() => setOpen(o => !o))}>Toggle</button>
<AnimatedCollapse open={open}><SectionContent /></AnimatedCollapse>
```

### Content below a list that grows or shrinks

Only content inside an active boundary animates its position. Everything else jumps to its new place. Wrap the section under a changing list in a bare boundary so it glides. Nothing inside the section changed. Being pushed is the update, and the whole section, heading included, moves as one group.

```jsx
<FavoritesList />            {/* rows enter and exit */}
<ViewTransition>             {/* bare, so update is on */}
  <section>
    <h2>You might also like</h2>
    <Recommendations />
  </section>
</ViewTransition>
```

- React only measures boundaries that are direct children of nodes on the changed path. Put the boundary as a direct sibling of the changing content, not under an extra wrapper.
- `default="none"` turns this off, since it disables `update`.
- Sometimes the better fix is no morph. Pad a fixed-size list to a constant number of slots with invisible fillers, so nothing below it ever moves.

### Sliding tab indicator

One indicator with a shared name, rendered only under the active tab, morphs between positions. Use a different name per tab strip.

```tsx
import { useState, useTransition, ViewTransition } from 'react';

export function Tabs({ tabs, indicatorName = 'tab-indicator' }) {
  const [active, setActive] = useState(tabs[0].value);
  const [, startTransition] = useTransition();
  return (
    <nav>
      {tabs.map(t => (
        <button key={t.value} type="button"
          aria-current={active === t.value ? 'page' : undefined}
          onClick={() => startTransition(() => setActive(t.value))}>
          <span>{t.label}</span>
          {active === t.value && (
            <ViewTransition name={indicatorName} share="tab-underline">
              <span className="active-underline" aria-hidden />
            </ViewTransition>
          )}
        </button>
      ))}
    </nav>
  );
}
```

Because the change is a transition, if the new tab's content suspends, the whole update waits, indicator and `aria-current` included, and the strip feels dead on click. Drive `aria-current` from `useOptimistic` so the control answers at once while the content streams. The routed version of this is in [view-transitions-nextjs-and-troubleshooting.md](view-transitions-nextjs-and-troubleshooting.md). For real tab panels, as opposed to navigation links, the `ARIA` tab pattern in [accessibility-screen-readers-and-aria.md](accessibility-screen-readers-and-aria.md) applies.

### Keep controls out of the animation with `useOptimistic`

Optimistic values update before the snapshot, so they do not animate. Use them for control labels, and the committed state for the content that should animate.

```tsx
const [sort, setSort] = useState('newest');
const [optimisticSort, setOptimisticSort] = useOptimistic(sort);

function cycleSort() {
  const nextSort = getNextSort(optimisticSort);
  startTransition(() => {
    setOptimisticSort(nextSort); // before the snapshot, no animation
    setSort(nextSort);           // between the snapshots, animates
  });
}

<button onClick={cycleSort}>Sort: {LABELS[optimisticSort]}</button>
{[...items].sort(comparators[sort]).map(item => (
  <ViewTransition key={item.id}><ItemCard item={item} /></ViewTransition>
))}
```

A list ordered by the optimistic value does not animate its reorder. The source sorted the array in place; the copy above avoids mutating props.

### Composing with `Activity`

`Activity` keeps a hidden subtree's state, and `ViewTransition` animates it. Together they suit a drawer, panel or tab body that keeps its scroll and form state while it slides in and out.

```jsx
<Activity mode={isVisible ? 'visible' : 'hidden'}>
  <ViewTransition enter="slide-in" exit="slide-out">
    <Sidebar />
  </ViewTransition>
</Activity>
```

Use it only when there is state worth keeping. A stateless indicator gains nothing. In a Next.js layout, chrome already keeps its state across navigations without `Activity`.

### Type-safe transition maps

```tsx
const transitionTypes = ['default', 'transition-to-detail', 'transition-to-list'] as const;
const animationTypes = ['auto', 'none', 'animate-slide-from-left', 'animate-slide-from-right'] as const;

type TransitionType = (typeof transitionTypes)[number];
type AnimationType = (typeof animationTypes)[number];
type TransitionMap = { default: AnimationType } & Partial<Record<Exclude<TransitionType, 'default'>, AnimationType>>;

export function HorizontalTransition({ children, enter, exit }: {
  children: React.ReactNode; enter: TransitionMap; exit: TransitionMap;
}) {
  return <ViewTransition enter={enter} exit={exit}>{children}</ViewTransition>;
}
```

A typo in a type or class name then fails to compile instead of silently not animating.

### Pulling an element out of the page snapshot

Everything without its own name is part of the `root` picture, which crossfades. To keep an element still or on top, give it a real, unique name. `view-transition-name: none` does nothing, since it is the default (checked), and it is a common cause of flicker.

- Persistent chrome, such as a nav bar, sidebar or player bar. Use `style={{ viewTransitionName: 'persistent-nav' }}` and the isolation rule below. `<ViewTransition default="none">` also works, but its generated name cannot be targeted for `z-index` or for the backdrop fix, so name it yourself when you need those.
- A popover or menu left open while the page transitions is captured in `root` and flickers as it settles. Give it a name and the floating isolation rule. A fixed name is fine when only one can be mounted at a time. A native top layer element (`popover` or `<dialog>`) can still flicker, which is a browser limit.
- Naming has a cost. While a transition runs, named elements are skipped by hit testing, so a click falls through to whatever is beneath (checked in the lab). Render named popovers in a portal. Inline inside a clickable row, a click mid-transition activates the row and reads as an outside click that closes the popover.
- Toasts and portals from a library you do not render. Name an always-mounted wrapper you own, such as `<div style={{ viewTransitionName: 'toaster' }} className="pointer-events-none fixed inset-0">`, since library containers often unmount when empty. Name a dialog's backdrop apart from its panel so each stays pinned.
- Do not set `viewTransitionName` by hand on the root `DOM` node inside a `<ViewTransition>`. React's generated name replaces it during the transition (checked).

## `CSS` recipes

Copy only what the app uses into the global stylesheet. All of these rules parsed in Chromium 151, and the timing and reduced motion ones were run. The outgoing snapshots use a short ease-in. That breaks the product rule of ease-out for controls, but nobody waits on a picture that is leaving, as noted in [motion-principles.md](motion-principles.md).

### Timing and keyframes

```css
:root {
  --duration-exit: 150ms;
  --duration-enter: 210ms;
  --duration-move: 400ms;
}
@keyframes fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes slide { from { translate: var(--slide-offset); } to { translate: 0; } }
@keyframes slide-y {
  from { transform: translateY(var(--slide-y-offset, 10px)); }
  to { transform: translateY(0); }
}
```

### Fade

```css
::view-transition-old(.fade-out) { animation: var(--duration-exit) ease-in fade reverse; }
::view-transition-new(.fade-in) { animation: var(--duration-enter) ease-out var(--duration-exit) both fade; }
```

Use with `enter="fade-in" exit="fade-out"`. The new picture waits for the old one to leave. Keep this keyframe opacity only, and give any blur to a specific morph class so ordinary reveals stay sharp.

### Vertical slide, for reveals

```css
::view-transition-old(.slide-down) {
  animation:
    var(--duration-exit) ease-out both fade reverse,
    var(--duration-exit) ease-out both slide-y reverse;
}
::view-transition-new(.slide-up) {
  animation:
    var(--duration-enter) ease-in var(--duration-exit) both fade,
    var(--duration-move) ease-in both slide-y;
}
```

Use `exit="slide-down"` on the skeleton's boundary and `enter="slide-up" default="none"` on the content's.

### Directional navigation

Separate classes per side.

```css
::view-transition-new(.slide-from-right) {
  --slide-offset: 60px;
  animation: var(--duration-enter) ease-out var(--duration-exit) both fade, var(--duration-move) ease-in-out both slide;
}
::view-transition-old(.slide-to-left) {
  --slide-offset: -60px;
  animation: var(--duration-exit) ease-in both fade reverse, var(--duration-move) ease-in-out both slide reverse;
}
::view-transition-new(.slide-from-left) {
  --slide-offset: -60px;
  animation: var(--duration-enter) ease-out var(--duration-exit) both fade, var(--duration-move) ease-in-out both slide;
}
::view-transition-old(.slide-to-right) {
  --slide-offset: 60px;
  animation: var(--duration-exit) ease-in both fade reverse, var(--duration-move) ease-in-out both slide reverse;
}
```

Or one class per direction, which matches the type names and the `DirectionalTransition` wrapper.

```css
::view-transition-old(.nav-forward) {
  --slide-offset: -60px;
  animation: var(--duration-exit) ease-in both fade reverse, var(--duration-move) ease-in-out both slide reverse;
}
::view-transition-new(.nav-forward) {
  --slide-offset: 60px;
  animation: var(--duration-enter) ease-out var(--duration-exit) both fade, var(--duration-move) ease-in-out both slide;
}
::view-transition-old(.nav-back) {
  --slide-offset: 60px;
  animation: var(--duration-exit) ease-in both fade reverse, var(--duration-move) ease-in-out both slide reverse;
}
::view-transition-new(.nav-back) {
  --slide-offset: -60px;
  animation: var(--duration-enter) ease-out var(--duration-exit) both fade, var(--duration-move) ease-in-out both slide;
}
```

In a right-to-left layout, swap the offsets so forward still moves with the reading direction.

### Shared element morph and text morph

```css
::view-transition-group(.morph) { animation-duration: var(--duration-move); }
::view-transition-image-pair(.morph) { animation-name: via-blur; }
@keyframes via-blur { 30% { filter: blur(3px); } }

::view-transition-group(.text-morph) { animation-duration: var(--duration-move); }
::view-transition-old(.text-morph) { display: none; }
::view-transition-new(.text-morph) { animation: none; object-fit: none; object-position: left top; }
```

Use `share="morph"` for images and cards, or `share="auto"` for the browser's plain crossfade. Snapshots are pictures, so text that changes size a lot, such as a card heading becoming a page title, gets scaled up and leaves a blurry ghost. Use `share="text-morph"` for text, which hides the old picture and shows the new text at full resolution while the box moves.

### Scale

```css
::view-transition-old(.scale-out) { animation: var(--duration-exit) ease-in scale-down; }
::view-transition-new(.scale-in) { animation: var(--duration-enter) ease-out var(--duration-exit) both scale-up; }
@keyframes scale-down { from { transform: scale(1); opacity: 1; } to { transform: scale(0.85); opacity: 0; } }
@keyframes scale-up { from { transform: scale(0.85); opacity: 0; } to { transform: scale(1); opacity: 1; } }
```

### Clicks during a transition

The `::view-transition` overlay takes all pointer input while it exists, so clicks during an animation are lost. To let clicks reach the live page underneath:

```css
::view-transition { pointer-events: none; }
```

In the lab, during a React transition a click on an unnamed button reached it with this rule and landed on the root without it. In a plain `document.startViewTransition` call the rule alone was not enough, and clicks reached unnamed elements only when the root was also taken out with `:root { view-transition-name: none; }`. The difference comes from React itself. When a transition changes nothing outside its boundaries, React sets the root's `view-transition-name` to `none` and shrinks the `::view-transition` overlay to zero size (read in the installed `react-dom` 19.3.1 code), which is the same state the `:root` rule creates by hand. When unnamed content outside any boundary changes, the root takes part and the overlay covers the page again, so do not count on the React result holding for every transition. Named elements stay unclickable either way, a browser rule with no `CSS` override. Clicks can also land on live elements under pictures that are still moving, so weigh it before using.

### No root crossfade, the live root

The root crossfades on every transition and freezes unnamed content behind a stale picture, so hover and active styles stop showing until it settles. The new root picture is live, so turning the root animation off keeps unnamed content rendering.

```css
::view-transition-old(root) { display: none; }
::view-transition-new(root) { animation: none; }
```

Named and classed groups still animate above it. Unnamed content now swaps instantly, so give its own boundary to anything that should fade. This also removes most reasons to name static chrome, so keep names only for elements that must stay above animating groups. It pairs well with enter-only reveals, `<ViewTransition enter="auto" default="none">` around the content and nothing on the skeleton, so the skeleton snaps out while the content fades in.

### Persistent and floating elements

```css
::view-transition-group(persistent-nav) { animation: none; z-index: 100; }

/* with backdrop-filter, hide the old picture to avoid a flash */
::view-transition-old(persistent-nav) { display: none; }
::view-transition-new(persistent-nav) { animation: none; }

/* a popover, menu, tooltip or control cluster left open */
::view-transition-group(popover) { animation: none; z-index: 100; }
::view-transition-old(popover),
::view-transition-new(popover) { animation: none; }
```

Use `z-index` tiers when several groups are pinned, such as 100 for chrome and 200 for toasts and overlays that must beat everything.

### Sliding indicator

Slide the group and turn off the old and new pictures, so a solid bar slides instead of crossfading.

```css
::view-transition-group(.tab-underline) {
  animation-duration: 220ms;
  animation-timing-function: cubic-bezier(0.5, 0, 0.2, 1);
}
::view-transition-old(.tab-underline),
::view-transition-new(.tab-underline) { animation: none; height: 100%; }
```

### Reduced motion, always

```css
@media (prefers-reduced-motion: reduce) {
  ::view-transition-old(*),
  ::view-transition-new(*),
  ::view-transition-group(*) {
    animation-duration: 0s !important;
    animation-delay: 0s !important;
  }
}
```

Put it after the other recipes. In the lab it brought a fade from 388 ms down to 26 ms. A softer option keeps a short opacity crossfade and drops the slides and scales. Both meet the rule in [motion-principles.md](motion-principles.md).

## Related

- [view-transitions.md](view-transitions.md), view transitions, the concepts, support table and step by step order.
- [view-transitions-nextjs-and-troubleshooting.md](view-transitions-nextjs-and-troubleshooting.md), view transition bugs, routing variants and fixes by symptom.
- [motion-principles.md](motion-principles.md), easing, durations and the reduced motion rules these recipes follow.
- [components-and-states.md](components-and-states.md), loading and empty states, the skeletons that reveals replace.
- [data-display-and-tables.md](data-display-and-tables.md), lists and grids, the layouts that reorder and filter.
- [accessibility-keyboard-and-focus.md](accessibility-keyboard-and-focus.md), focus, moving focus when a card expands or a panel opens.
- [i18n-and-rtl.md](i18n-and-rtl.md), rtl, flipping directional slides.
- [react-perf-rerender.md](react-perf-rerender.md), useDeferredValue, transitions and deferred values as performance tools.
- [scroll-inter-section-and-blueprints.md](scroll-inter-section-and-blueprints.md), shared element, the scroll-driven version of a morph.
