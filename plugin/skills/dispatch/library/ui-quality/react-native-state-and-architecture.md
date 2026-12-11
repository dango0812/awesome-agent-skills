# React Native state and architecture

The rules that keep a React Native or Expo app from crashing on stray text, keep state small and true, work with React Compiler and Reanimated, and keep native dependencies linking in a monorepo.

Keywords: react native, expo, text strings must be rendered within a text component, conditional rendering, jsx-no-leaked-render, derived state, ground truth, usestate updater, stale closure, fallback state, react compiler, reanimated shared value, get set, monorepo, autolinking, native dependencies, syncpack, overrides, 리액트 네이티브, 상태 관리, 파생 상태, 조건부 렌더링, 모노레포, 오토링킹, 리액트 컴파일러

## How to use this file

This file holds the rendering, state, React Compiler and monorepo rules of a React Native and Expo rule set. Lists and scroll live in [react-native-lists-and-performance.md](react-native-lists-and-performance.md). Pressables, navigation, sheets, menus, images, styling and animation live in [react-native-ui-patterns.md](react-native-ui-patterns.md). The rule index at the end says where each of the rule set's rules went.

Each rule gives its impact, the problem, the fix, a short example, and when not to apply it. Impact levels mean this. Critical is a crash, a broken screen or a broken build. High is a large, visible gain. Medium is a moderate gain. Low is an incremental gain.

Where the source ranked a rule differently in two places, this file says which ranking it kept. The rule of thumb is simple. Anything that crashes the app or breaks the build outranks anything that only makes it slower.

## Core rendering

These two rules are critical. Breaking them crashes the app, and the crash often shows up only with real data in production.

### Rule. Put every string inside Text

Impact. Critical. Prevents a runtime crash.

Problem. On the web a bare string inside a `div` is fine. In React Native a string that is a direct child of `View` throws "Text strings must be rendered within a <Text> component."

```tsx
// Crashes
function Greeting({ name }: { name: string }) {
  return <View>Hello, {name}!</View>
}
```

Fix. Wrap text in `Text`, always.

```tsx
function Greeting({ name }: { name: string }) {
  return (
    <View>
      <Text>Hello, {name}!</Text>
    </View>
  )
}
```

Watch for the same crash from a number, a template literal, or a translated string returned by a helper and dropped straight into a `View`.

### Rule. Never use && with a value that can be 0

Impact. Critical. Prevents a production crash.

Problem. `{count && <Text>{count} items</Text>}` returns `count` itself when it is falsy. React renders a falsy number as text, so a zero lands inside the `View` as a raw string and the app crashes. It looks fine in development, where the count is rarely zero, and crashes for the first user with an empty cart.

Checked here. A test with React 19.3's reconciler and a host that copies React Native's rule (a raw string outside `Text` throws) gave these results.

| Left side of && | Result |
|---|---|
| `0` | Throws, the string "0" outside Text |
| `NaN` | Throws, the string "NaN" outside Text |
| `''` (empty string) | No crash. React itself skips empty strings |
| `false`, `null`, `undefined` | No crash. React renders nothing |
| A truthy value | Renders the element on the right |

The source said an empty string also crashes. In current React it does not, because React never creates a text node for an empty string. It is still a sloppy pattern, so the fix below covers strings too.

Fix. Use a ternary with `null`, coerce to a boolean, or return early.

```tsx
// Ternary
{count > 0 ? <Text>{count} items</Text> : null}
{name ? <Text>{name}</Text> : null}

// Explicit boolean
{!!count && <Text>{count} items</Text>}

// Early return, the clearest when a missing value means nothing to show
function Profile({ name, count }: { name: string; count: number }) {
  if (!name) return null
  return (
    <View>
      <Text>{name}</Text>
      {count > 0 ? <Text>{count} items</Text> : null}
    </View>
  )
}
```

Turn on `react/jsx-no-leaked-render` from `eslint-plugin-react` to catch this in review. On the web the same mistake prints a stray 0 on the page instead of crashing, so the rule is worth having there too.

## State

The idea under every rule here is the same. State is the smallest set of facts that cannot be computed from anything else. Everything else is derived during render.

### Rule. Keep state minimal and derive the rest

Impact. Medium. Fewer re-renders and no values drifting out of sync.

Problem. Storing a value that can be computed from props or other state means an extra render to sync it, and a window where the two disagree.

```tsx
// Redundant state synced by an effect
function Cart({ items }: { items: Item[] }) {
  const [total, setTotal] = useState(0)
  const [itemCount, setItemCount] = useState(0)
  useEffect(() => {
    setTotal(items.reduce((sum, item) => sum + item.price, 0))
    setItemCount(items.length)
  }, [items])
  return <Text>{itemCount} items, {total}</Text>
}
```

Fix. Compute it in render.

```tsx
function Cart({ items }: { items: Item[] }) {
  const total = items.reduce((sum, item) => sum + item.price, 0)
  const itemCount = items.length
  return <Text>{itemCount} items, {total}</Text>
}

// Same idea for strings
const [firstName, setFirstName] = useState('')
const [lastName, setLastName] = useState('')
const fullName = `${firstName} ${lastName}`
```

When not to apply. A truly expensive derivation over a large array can be memoized with `useMemo` (or left to React Compiler). It is still derived, never stored and synced.

### Rule. State describes what is true, not what it looks like

Impact. High in the rule's own file, medium for its section. Kept as high, because it decides how every animation and toggle is built.

Problem. Storing the visual output (`scale`, `opacity`, `translateY`, a pixel `height`) instead of the fact behind it (`pressed`, `progress`, `isOpen`). Each new visual effect then needs its own state, and debugging reads `scale = 0.95` instead of `pressed = 1`.

Fix. Store the fact. Derive the visuals by computation or interpolation. This applies to React state and to Reanimated shared values alike.

```tsx
// Shared value holds the fact, the style derives the look
const pressed = useSharedValue(0) // 0 not pressed, 1 pressed

const tap = Gesture.Tap()
  .onBegin(() => { pressed.set(withTiming(1)) })
  .onFinalize(() => { pressed.set(withTiming(0)) })

const style = useAnimatedStyle(() => ({
  transform: [{ scale: interpolate(pressed.get(), [0, 1], [1, 0.95]) }],
  opacity: interpolate(pressed.get(), [0, 1], [1, 0.8]),
}))
```

```tsx
// React state, the same principle
const [isExpanded, setIsExpanded] = useState(false)
const height = isExpanded ? 200 : 0 // derived, not a second state synced by an effect
```

Why it pays. One source of truth. Adding rotation or a color change is one more interpolation from the same value. Inspecting state tells you what is happening. The same `pressed` can drive many properties.

### Rule. Hold user intent in state and fall back to the source

Impact. Medium. Defaults stay live without syncing.

Problem. `useState(props.defaultValue)` copies the prop once. When the parent or the server later changes the default, the component keeps the stale copy, and the state now mixes "what the user chose" with "what the default was."

Fix. Start state as `undefined`, meaning the user has not chosen yet, and fall back with `??`.

```tsx
type Props = { fallbackEnabled: boolean }

function Toggle({ fallbackEnabled }: Props) {
  const [userEnabled, setUserEnabled] = useState<boolean | undefined>(undefined)
  const enabled = userEnabled ?? fallbackEnabled
  // Until the user touches it, it follows the prop. After that, their choice wins.
  return <Switch value={enabled} onValueChange={setUserEnabled} />
}

function ProfileForm({ data }: { data: User }) {
  const [userTheme, setUserTheme] = useState<string | undefined>(undefined)
  const theme = userTheme ?? data.theme // a server refetch updates the fallback
  return <ThemePicker value={theme} onChange={setUserTheme} />
}
```

The source's example read a variable called `defaultEnabled` that did not exist in the component. The version above uses the prop it declared.

When not to apply. A form that must freeze its starting values on open (an edit dialog that should not jump when a background refetch lands) can copy once on purpose. Say so in a comment.

### Rule. Use the updater form when the next state depends on the current one

Impact. Medium. Avoids stale closures and skips needless renders.

Problem. A callback that reads the state variable sees the value from the render it was created in. Inside `onLayout`, timers and subscriptions that value can be stale.

```tsx
// size may be stale in this closure
const onLayout = (e: LayoutChangeEvent) => {
  const { width, height } = e.nativeEvent.layout
  if (size?.width !== width || size?.height !== height) setSize({ width, height })
}
```

Fix. Pass a function to the setter. It receives the latest value. Returning the previous value unchanged makes React skip the render, since React compares with `Object.is`.

```tsx
const [size, setSize] = useState<{ width: number; height: number } | undefined>(undefined)

const onLayout = (e: LayoutChangeEvent) => {
  const { width, height } = e.nativeEvent.layout
  setSize((prev) => (prev?.width === width && prev?.height === height ? prev : { width, height }))
}

// Counters and toggles
const [count, setCount] = useState(0)
const onTap = () => setCount((prev) => prev + 1)
```

For a primitive that does not depend on its old value, set it directly. `setWidth(width)` already skips the render when the number is the same, so comparing in an updater adds nothing.

```tsx
const [width, setWidth] = useState<number | undefined>(undefined)
const onLayout = (e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width)
```

The source's primitive example stored a width into state typed as an object. The version above fixes the type.

## React Compiler

These rules apply when the app runs React Compiler. Without it, they do no harm.

### Rule. Destructure functions at the top of render

Impact. High in the rule's file, medium for its section. Kept as medium, because the cost is extra renders, not a crash.

Problem. The compiler caches values keyed on what they read. A handler that calls `props.onSave()` or `router.push()` reads `props` and `router`, objects that can be new on every render, so the cached handler is thrown away each time.

Fix. Pull the functions out first. The handler then depends on `onSave` and `push`, which are stable.

```tsx
import { useRouter } from 'expo-router'

function SaveButton({ onSave }: { onSave: () => void }) {
  const { push } = useRouter()
  const handlePress = () => {
    onSave()
    push('/success')
  }
  return <Button onPress={handlePress} title="Save" />
}
```

### Rule. Read and write shared values with get and set

Impact. Low in its file, but required for correct behavior under the compiler.

Problem. The compiler cannot follow plain property access such as `count.value = count.value + 1` on a Reanimated shared value. It treats it as an ordinary object and the component can opt out of compilation or misbehave.

Fix. Use the methods Reanimated provides for this.

```tsx
const count = useSharedValue(0)
const increment = () => count.set(count.get() + 1)
```

Use `get` and `set` everywhere, including inside worklets and animated styles, so the code base has one style. Check the Reanimated docs for the version you run, since its compiler support notes change between releases.

## Monorepos

### Rule. List every native dependency in the app package

Impact. Critical in the rule's file, low for its section. Kept as critical, because the failure is a build that compiles but crashes on launch with a missing native module.

Problem. A shared `packages/ui` depends on `react-native-reanimated`, and the app package does not list it. The JavaScript resolves through the workspace, but the native code is never linked.

Fix. Add the native package to the app's own `package.json` too, at the same exact version.

```text
packages/
  ui/package.json    has react-native-reanimated 4.1.0
  app/package.json   also has react-native-reanimated 4.1.0
```

What the tools actually do, checked against their docs in December 2026.

- The React Native community `CLI` links only what is listed in the app workspace's `package.json`. Its docs say a native package added to a shared workspace must also be added to the app.
- Expo autolinking from `SDK` 54 resolves dependencies recursively, so a native package reached through a workspace package is found. Before `SDK` 54 it read only direct dependencies. `legacy_shallowReactNativeLinking` turns the old behavior back on for React Native modules.

The source stated the stricter rule for every setup. Keep it anyway. Listing native packages in the app works with every toolchain, pins the version the native build compiles, and makes the native surface of the app visible in one file.

### Rule. One version of each dependency across the monorepo

Impact. Medium. Avoids duplicate code, runtime conflicts and native build errors.

Problem. `^3.0.0` in one package and `^3.5.0` in another can install two copies. Only one copy of a native module can be compiled into an app, two copies of React cause runtime errors, and two copies of React Native in one monorepo are not supported.

Fix. Exact versions, the same everywhere, enforced at the root.

```json
{
  "pnpm": {
    "overrides": { "react-native-reanimated": "4.1.0" }
  }
}
```

| Package manager | Where the override goes |
|---|---|
| pnpm | `pnpm.overrides` in the root `package.json`, or `overrides` in `pnpm-workspace.yaml` on recent versions |
| npm | `overrides` in the root `package.json` |
| Yarn | `resolutions` in the root `package.json` |

Write new dependencies without `^` or `~`. A tool such as syncpack checks and fixes mismatched versions across packages. To find duplicates, run `npm why react-native` or `pnpm why --depth=10 react-native`. Overrides are the last resort after aligning the declared versions.

## Review checklist

- [ ] No string, number or translated text sits directly in a `View`.
- [ ] No `&&` with a number on the left. Ternaries, `!!` or early returns instead. The lint rule is on.
- [ ] No state that can be computed from props or other state, and no effect whose only job is to sync state.
- [ ] State and shared values hold facts (`pressed`, `isOpen`), and visuals are derived.
- [ ] Defaults from props or the server are fallbacks with `??`, not copied into state.
- [ ] Setters that depend on the old value use the updater form.
- [ ] With React Compiler, functions are destructured early and shared values use `get` and `set`.
- [ ] Every native package is listed in the app package, at one exact version across the repo.

## Rule index of the source rule set

| Rule | Where it lives now |
|---|---|
| Strings inside Text, no falsy && | This file, Core rendering |
| Virtualize, stable references, hoisted callbacks, no inline objects, primitives, light items, compressed images, item types | [react-native-lists-and-performance.md](react-native-lists-and-performance.md) |
| No scroll position in state, hoisted `Intl` formatters | [react-native-lists-and-performance.md](react-native-lists-and-performance.md) |
| Transform and opacity, `useDerivedValue`, GestureDetector press | [react-native-ui-patterns.md](react-native-ui-patterns.md) |
| Native navigators, Pressable, native modals and menus, safe areas, content inset, expo-image, gallery, measuring views, styling | [react-native-ui-patterns.md](react-native-ui-patterns.md) |
| Compound components, design system imports, fonts at build time | [react-native-ui-patterns.md](react-native-ui-patterns.md) |
| Minimal state, ground truth, fallback state, updaters | This file, State |
| Destructured functions, `get` and `set` | This file, React Compiler |
| Native deps in the app, single versions | This file, Monorepos |

## Related

- [react-native-lists-and-performance.md](react-native-lists-and-performance.md), memo and re-renders, the list rules that depend on stable state.
- [react-native-ui-patterns.md](react-native-ui-patterns.md), shared value and reanimated, where the ground truth rule meets animation.
- [react-perf-waterfalls-and-server.md](react-perf-waterfalls-and-server.md), react performance, the web side of the same React rules.
- [react-perf-rerender.md](react-perf-rerender.md), derived state and memo, the same state rules for React on the web.
- [components-and-states.md](components-and-states.md), component state, the loading, empty and error states each screen still needs.
- [../code-review/ui-diff-review.md](../code-review/ui-diff-review.md), ui review, checking these rules in a diff.
- [../root-cause/mobile-app-bugs.md](../root-cause/mobile-app-bugs.md), crash, debugging a mobile crash such as the stray text error.
