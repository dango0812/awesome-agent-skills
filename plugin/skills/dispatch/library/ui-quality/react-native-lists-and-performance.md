# React Native lists and performance

How to build long lists, feeds and scroll-driven screens in React Native and Expo that stay smooth on a mid-range phone.

Keywords: react native, expo, flashlist, legendlist, flatlist, virtualized list, virtualization, list performance, renderitem, getitemtype, recycling, memo, usecallback, scroll performance, scroll jank, useanimatedscrollhandler, onscroll, thumbnails, intl formatter, dropped frames, 리액트 네이티브, 리스트 성능, 가상화 리스트, 스크롤 성능, 스크롤 끊김, 프레임 드랍

## How to use this file

The rules below come from a rule set for React Native and Expo apps. Each rule has a heading, its impact, the problem, the fix, a short correct example, and when not to apply it. Read the rules for the code you are touching, not all of them.

Impact levels. Critical means a crash or broken screen. High means a large, visible speed gain. Medium is a moderate gain. Low is an incremental gain.

One disagreement in the source. Its summary table ranked list performance as the top, critical category, while its own section file ranked core rendering (the two crash rules in [react-native-state-and-architecture.md](react-native-state-and-architecture.md)) as critical and list performance as high. This file follows the section file, because a crash outranks a slow scroll.

Before you change anything, measure. Turn on the performance monitor in the dev menu, record a profile with React DevTools, and scroll the real screen on a release build of a mid-range Android phone. Debug builds are much slower and will mislead you. State in the report which device and build you measured on.

## Rule. Use a list virtualizer for any list

Impact. High. Less memory, faster first mount.

Problem. A `ScrollView` with mapped children mounts every child at once. Fifty items means fifty mounted components even when ten are visible.

Fix. Use a virtualizer such as LegendList (`@legendapp/list`) or FlashList (`@shopify/flash-list`) for feeds, search results, settings and profiles alike. They render only what is on screen plus a small buffer.

```tsx
import { LegendList } from '@legendapp/list'

const renderItem = ({ item }: { item: Item }) => <ItemCard item={item} />

function Feed({ items }: { items: Item[] }) {
  return (
    <LegendList
      data={items}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      estimatedItemSize={80}
      recycleItems
    />
  )
}
```

Version notes, checked in December 2026.

- FlashList v2 runs only on the React Native New Architecture and throws at runtime on the old one. Stay on v1 if the app cannot move yet.
- FlashList v2 no longer reads `estimatedItemSize`. The prop is listed as deprecated and unused. FlashList v1 still wants it. Old examples that pass it to v2 are harmless but misleading.
- FlashList v2 replaced `MasonryFlashList` with a `masonry` prop.
- LegendList still uses `estimatedItemSize` and `getEstimatedItemSize`.

When not to apply. A handful of fixed rows that never grow (three buttons in a sheet) can stay a plain `View`. A `ScrollView` is also right for one long piece of content that is not a list, such as an article body.

## Rule. Keep object references stable for the list

Impact. Critical in the source. Virtualization depends on it.

Problem. Mapping or filtering data in the parent on every render hands the list brand new objects. The list cannot tell what changed and re-renders every visible row. A search box that rebuilds the data on each keystroke does this on every key.

Fix. Pass the source data as is. Do the per-row transform inside the row. Let each row read only the dynamic value it needs through a selector, so typing re-renders the visible rows (around twenty) instead of the parent and the whole list.

```tsx
const useSearchStore = create<{ keyword: string }>(() => ({ keyword: '' }))

const renderItem = ({ item }: { item: Tld }) => <DomainRow tld={item} />

function DomainSearch() {
  const { data: tlds } = useTlds()
  return (
    <>
      <SearchInput />
      <LegendList data={tlds} renderItem={renderItem} />
    </>
  )
}

function DomainRow({ tld }: { tld: Tld }) {
  // A selector that returns a string re-renders this row only when the string changes.
  const domain = useSearchStore((s) => s.keyword + '.' + tld.name)
  return <Text>{domain}</Text>
}
```

A new array is fine when the objects inside it are the same objects. `tlds.toSorted((a, b) => a.name.localeCompare(b.name))` makes a new array of the same items, and the list can still skip rows that did not change.

State that depends on the parent belongs in the row. A favorite toggle should re-render one row, so the row reads `useFavoritesStore((s) => s.favorites.has(tld.id))` itself instead of the parent passing `isFavorited` down to all rows.

With React Compiler on, reading React Context inside rows works. It is usually a little slower than a store selector, often by a negligible amount.

When not to apply. A list that never re-renders its parent (static data, no input above it) gains little. Measure first.

## Rule. Hoist callbacks to the root of the list

Impact. High in the rule body (the file header said medium). Fewer re-renders.

Problem. Creating `() => handlePress(item.id)` inside `renderItem` gives every row a new function on every render, which defeats `memo` on the row.

Fix. Create one handler at the list root that takes an id. Rows call it with their own id.

```tsx
function Feed({ items }: { items: Item[] }) {
  const onPressItem = useCallback((id: string) => {
    router.push(`/item/${id}`)
  }, [])

  const renderItem = useCallback(
    ({ item }: { item: Item }) => <Row id={item.id} title={item.title} onPressItem={onPressItem} />,
    [onPressItem],
  )

  return <LegendList data={items} renderItem={renderItem} />
}

const Row = memo(function Row({ id, title, onPressItem }: RowProps) {
  return (
    <Pressable onPress={() => onPressItem(id)}>
      <Text>{title}</Text>
    </Pressable>
  )
})
```

The source's own correct example called `useCallback` with `item.id` outside `renderItem`, where `item` does not exist. The version above is the working form of the same idea. The small arrow inside the memoized row is fine, because the row only re-renders when its own props change.

When not to apply. With React Compiler on, you can drop `useCallback` and `memo`. Keep the shape (one handler, id passed in), because it still keeps references stable.

## Rule. Avoid inline objects in renderItem

Impact. High. Prevents needless re-renders of memoized rows.

Problem. `user={{ id: item.id, name: item.name }}` or `style={{ backgroundColor: item.isActive ? 'green' : 'gray' }}` inside `renderItem` creates a new object each time, so `memo` always sees a change.

Fix. Pass the item itself, or pass primitives and derive inside the row, or hoist static style objects to module scope.

```tsx
const activeStyle = { backgroundColor: 'green' }
const inactiveStyle = { backgroundColor: 'gray' }

renderItem={({ item }) => (
  <UserRow name={item.name} style={item.isActive ? activeStyle : inactiveStyle} />
)}
```

When not to apply. With React Compiler on, this matters less, though object identity still drives the list's own diffing.

## Rule. Pass primitives to list items

Impact. High. Makes `memo` comparisons work.

Problem. `memo` compares props by reference. An object prop re-renders the row whenever the parent produces a new object, even with the same data.

Fix. Pass only the fields the row uses, as strings, numbers and booleans. Pass the id, not a bound callback.

```tsx
const UserRow = memo(function UserRow({ id, name, email }: { id: string; name: string; email: string }) {
  return <Text>{name}</Text>
})

renderItem={({ item }) => <UserRow id={item.id} name={item.name} email={item.email} />}
```

When not to apply. Rows that need a dozen fields can take the item object when the item objects are stable (see the stable references rule). Do not explode props just to follow a rule.

## Rule. Keep list items light

Impact. High. Rows render repeatedly during scroll, so heavy rows cause jank.

Problem. A row that runs its own query, reads several contexts and computes recommendations does that work for every row that scrolls into view.

Fix. Fetch once in the parent and hand rows ready values. Prefer store selectors over React Context, since a context change re-renders every consumer. Use a `Set` built once at the root for membership checks (`items.has(id)`), not `Array.includes` per row.

```tsx
function ProductList() {
  const { data: products } = useQuery({ queryKey: ['products'], queryFn: fetchProducts })
  return (
    <LegendList
      data={products}
      renderItem={({ item }) => <ProductRow name={item.name} price={item.price} imageUrl={item.image} />}
    />
  )
}

function ProductRow({ name, price, imageUrl }: Props) {
  return (
    <View>
      <Image source={{ uri: imageUrl }} />
      <Text>{name}</Text>
      <Text>{price}</Text>
    </View>
  )
}
```

Row checklist. No queries or fetching. No expensive computation. Store selectors over context. Few `useState` and `useEffect` hooks. Values computed before they reach the row. A row should be a plain function from props to markup.

When not to apply. A row that must subscribe to its own live data (a live price ticker) can use a narrow selector for just that value.

## Rule. Use compressed, right-sized images in lists

Impact. High. Faster loads, less memory, less scroll jank.

Problem. A 4000 by 3000 photo decoded for a 100 by 100 thumbnail wastes memory and stalls scrolling.

Fix. Request a thumbnail from the server or an image service with resize parameters, at twice the display size for high density screens. Use an image component with caching and placeholders, such as `expo-image`, and set `recyclingKey` in recycled lists so a recycled cell does not flash the previous image.

```tsx
function ProductItem({ product }: { product: Product }) {
  const thumbnailUrl = `${product.imageUrl}?w=200&h=200&fit=cover` // 2x of a 100 point box
  return (
    <Image
      source={{ uri: thumbnailUrl }}
      style={{ width: 100, height: 100 }}
      contentFit="cover"
      recyclingKey={product.id}
    />
  )
}
```

The query parameter names depend on your image service. Check its docs. Image component details are in [react-native-ui-patterns.md](react-native-ui-patterns.md).

When not to apply. Local bundled assets already sized for the slot.

## Rule. Use item types for mixed lists

Impact. High. Efficient recycling and no layout thrash.

Problem. One row component with `if` branches for headers, messages and images lets a header cell be recycled into an image cell, which forces a full re-layout.

Fix. Give each item a `type` and pass `getItemType` so each type gets its own recycling pool. Render a separate component per type. TypeScript then narrows the item in each branch. In LegendList, `getEstimatedItemSize` receives the type, so you can give each type its own size estimate.

```tsx
type FeedItem =
  | { id: string; type: 'header'; title: string }
  | { id: string; type: 'message'; text: string }
  | { id: string; type: 'image'; url: string }

<LegendList
  data={items}
  keyExtractor={(item) => item.id}
  getItemType={(item) => item.type}
  getEstimatedItemSize={(index, item, itemType) =>
    itemType === 'header' ? 48 : itemType === 'image' ? 300 : 72}
  renderItem={({ item }) => {
    switch (item.type) {
      case 'header': return <SectionHeader title={item.title} />
      case 'message': return <MessageRow text={item.text} />
      case 'image': return <ImageRow url={item.url} />
    }
  }}
  recycleItems
/>
```

FlashList also supports `getItemType`. Check the `getEstimatedItemSize` argument order against the LegendList version you use. It was not run here.

When not to apply. A list with one row layout.

## Rule. Never track scroll position in useState

Impact. High. Prevents render thrash while scrolling.

Problem. Scroll events fire every frame. `setScrollY` in `onScroll` re-renders the screen every frame and drops frames.

Fix. For animation driven by scroll, use a Reanimated shared value updated on the UI thread. For a value you only read later (to restore position, to log), use a ref.

```tsx
import Animated, { useSharedValue, useAnimatedScrollHandler } from 'react-native-reanimated'

function Feed() {
  const scrollY = useSharedValue(0)
  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollY.set(e.contentOffset.y) // runs on the UI thread, no re-render
    },
  })
  return <Animated.ScrollView onScroll={onScroll} scrollEventThrottle={16} />
}
```

For a value nobody renders, a ref is enough.

```tsx
const scrollY = useRef(0)
const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
  scrollY.current = e.nativeEvent.contentOffset.y // no re-render
}
<ScrollView onScroll={onScroll} scrollEventThrottle={16} />
```

The shared value uses `set` so the same code works under React Compiler, as [react-native-state-and-architecture.md](react-native-state-and-architecture.md) explains.

`scrollEventThrottle={16}` delivers about one event per frame at 60 frames per second. A higher number fires less often and costs less. Raise it when you do not need frame precision.

When not to apply. Coarse state that changes rarely, such as "has the user scrolled past the header", can be state if you set it only when it flips, not on every event.

## Rule. Hoist Intl formatters

Impact. Low to medium. Avoids rebuilding costly objects in rows.

Problem. `new Intl.NumberFormat(...)` or `new Intl.DateTimeFormat(...)` inside a row runs for every row on every render. Each one parses locale data and builds lookup tables, far costlier than a plain object.

Fix. Create formatters once at module scope when locale and options are fixed. When the locale can change, memoize on the locale.

```tsx
const currencyFormatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
const dateFormatter = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' })
const timeFormatter = new Intl.DateTimeFormat('en-US', { timeStyle: 'short' })
const percentFormatter = new Intl.NumberFormat('en-US', { style: 'percent' })
const relativeFormatter = new Intl.RelativeTimeFormat('en-US', { numeric: 'auto' })

function Price({ amount }: { amount: number }) {
  return <Text>{currencyFormatter.format(amount)}</Text>
}

// When the locale comes from the user
const localDate = useMemo(() => new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }), [locale])
```

Hermes ships `Intl` support on both platforms in current React Native. If you target an old engine, check that the formatter you need exists.

When not to apply. A formatter used once on a settings screen.

## Review checklist for a list screen

- [ ] A virtualizer, not a mapped `ScrollView`.
- [ ] `data` is the source array, not rebuilt each render.
- [ ] `renderItem` is stable and creates no inline objects or bound callbacks.
- [ ] Rows take primitives or stable objects, do no fetching and read narrow selectors.
- [ ] Images are thumbnails at 2x, with caching and a `recyclingKey`.
- [ ] Mixed layouts use `getItemType`.
- [ ] Scroll position lives in a shared value or ref.
- [ ] Measured on a release build of a mid-range Android phone, before and after.

## Related

- [react-native-ui-patterns.md](react-native-ui-patterns.md), expo-image, image component props and the animation rules for scroll effects.
- [react-native-state-and-architecture.md](react-native-state-and-architecture.md), memo and react compiler, the state rules that keep rows cheap.
- [react-perf-waterfalls-and-server.md](react-perf-waterfalls-and-server.md), react performance, the web side of the same render rules.
- [../experiment-loop/profiling-tools.md](../experiment-loop/profiling-tools.md), profiling, how to record a profile before and after.
- [../verify-work/mobile-qa.md](../verify-work/mobile-qa.md), real device, checking scroll on a device rather than a simulator.
