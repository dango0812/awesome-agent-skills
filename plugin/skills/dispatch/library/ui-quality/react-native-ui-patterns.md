# React Native UI patterns

The native-first way to build pressables, animation, gestures, navigation, sheets, menus, safe areas, images, styling, fonts and design system components in React Native and Expo.

Keywords: react native ui, expo, pressable, touchableopacity, reanimated, usederivedvalue, shared value, gesturedetector, native stack, native tabs, expo-router, formsheet, bottom sheet, zeego, context menu, safe area, contentinsetadjustmentbehavior, react-native-safe-area-context, expo-image, galeria, boxshadow, bordercurve, expo-font, compound components, 리액트 네이티브 UI, 네이티브 탭, 바텀시트, 컨텍스트 메뉴, 세이프 에어리어, 애니메이션

## The principle

Rely on the platform for low-level pieces. Native stacks, tabs, sheets and menus come with the gestures, accessibility, keyboard handling and look that users expect, and they run off the JavaScript thread. Build custom only when the native piece truly cannot do the job, and say why in the report.

Each rule below gives its impact, the problem, the fix, a short example, and when not to apply it. Library APIs move fast. Each version note says when it was checked.

## Rule. Use Pressable, not the Touchable components

Impact. Low. A modern, more flexible API.

Problem. `TouchableOpacity` and `TouchableHighlight` are legacy components.

Fix. Use `Pressable` from `react-native`. Inside scrollable lists, use `Pressable` from `react-native-gesture-handler` together with that library's `ScrollView` or list, so taps and scrolls coordinate. For animated press feedback (scale, opacity), use the next rule instead of Pressable's style callback.

```tsx
import { Pressable } from 'react-native'

function SaveButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" hitSlop={8}>
      <Text>Save</Text>
    </Pressable>
  )
}
```

Give every pressable an accessible role and a label when it has no text, and a touch area of at least 44 by 44 points on iOS (48 by 48 dp on Android), using `hitSlop` when the visual is smaller. See [ios-and-apple-platforms.md](ios-and-apple-platforms.md).

When not to apply. Existing Touchable code that works can be migrated when you touch it. Do not churn a whole codebase for this alone.

## Rule. Animate press states with GestureDetector

Impact. Medium. Press feedback runs on the UI thread.

Problem. `onPressIn` and `onPressOut` on Pressable run on the JavaScript thread. When that thread is busy, the press animation lags.

Fix. Use `GestureDetector` with `Gesture.Tap()`. Store the press state (0 or 1) in a shared value and derive the scale from it.

```tsx
import { Gesture, GestureDetector } from 'react-native-gesture-handler'
import Animated, { useSharedValue, useAnimatedStyle, withTiming, interpolate, runOnJS } from 'react-native-reanimated'

function AnimatedButton({ onPress, label }: { onPress: () => void; label: string }) {
  const pressed = useSharedValue(0)

  const tap = Gesture.Tap()
    .onBegin(() => { pressed.set(withTiming(1, { duration: 120 })) })
    .onFinalize(() => { pressed.set(withTiming(0, { duration: 180 })) })
    .onEnd(() => { runOnJS(onPress)() })

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(pressed.get(), [0, 1], [1, 0.95]) }],
  }))

  return (
    <GestureDetector gesture={tap}>
      <Animated.View style={style} accessible accessibilityRole="button" accessibilityLabel={label}>
        <Text>{label}</Text>
      </Animated.View>
    </GestureDetector>
  )
}
```

The source wrapped `withTiming` around `pressed.get()` inside the style as well. That animates twice. Animate once, where the state is set, as above.

Version note, checked December 2026. In Reanimated 4, `runOnJS` is deprecated and re-exported for compatibility. The replacement is `scheduleOnRN(fn, ...args)` from `react-native-worklets`, and the Babel plugin moves to `react-native-worklets/plugin`. Use whichever your installed version documents.

When not to apply. A plain button with no animated feedback. Pressable is simpler and has built-in accessibility. If you use the detector, add the accessibility props yourself as shown.

## Rule. Animate transform and opacity, not layout

Impact. High. No layout pass on every frame.

Problem. Animating `width`, `height`, `top`, `left`, `margin` or `padding` recalculates layout every frame.

Fix. Animate `transform` (translate, scale, rotate) and `opacity`, which the GPU can composite.

```tsx
function SlideIn({ visible, children }: { visible: boolean; children: React.ReactNode }) {
  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: withTiming(visible ? 0 : 100) }],
    opacity: withTiming(visible ? 1 : 0),
  }))
  return <Animated.View style={style}>{children}</Animated.View>
}

// Collapsing panel: fixed height, scale from the top edge
const style = useAnimatedStyle(() => ({
  transform: [{ scaleY: withTiming(expanded ? 1 : 0) }],
  opacity: withTiming(expanded ? 1 : 0),
}))
<Animated.View style={[{ height: 200, transformOrigin: 'top' }, style]}>{children}</Animated.View>
```

When not to apply. A scaled panel still takes its full height in layout and squashes its text while animating. When content below must move up, Reanimated layout animations (`entering`, `exiting`, `LinearTransition`) are usually a better fit than a hand-animated height. Respect the system reduce motion setting with `useReducedMotion()` from Reanimated. More on motion in [motion-principles.md](motion-principles.md).

## Rule. Derive animated values with useDerivedValue

Impact. Medium. Declarative, tracks its own dependencies.

Problem. Using `useAnimatedReaction` to write one shared value from another is imperative and easy to get wrong.

Fix. `useDerivedValue` returns a read-only shared value computed from others.

```tsx
const progress = useSharedValue(0)
const opacity = useDerivedValue(() => 1 - progress.get())
```

Keep `useAnimatedReaction` for side effects that produce no value, such as a haptic tick when a threshold is crossed, or calling back to JavaScript.

When not to apply. A value used in only one animated style can be computed inside `useAnimatedStyle` directly.

## Rule. Use native navigators

Impact. High. Native transitions, gestures and platform behavior.

Problem. JavaScript stack and tab navigators reimplement transitions and gestures and miss platform features.

Fix. For stacks, use `@react-navigation/native-stack` or the default `Stack` in expo-router, which is the native stack. Avoid `@react-navigation/stack`. For tabs, use native tabs: `react-native-bottom-tabs` with its React Navigation adapter (`createNativeBottomTabNavigator` from `@bottom-tabs/react-navigation`), or expo-router native tabs. Prefer native header options over a custom header component.

```tsx
// app/_layout.tsx, expo-router uses the native stack
import { Stack } from 'expo-router'
export default function Layout() {
  return <Stack />
}

// Native header features instead of a custom header (React Navigation native stack,
// where Stack comes from createNativeStackNavigator; expo-router screens pass the same options without component)
<Stack.Screen
  name="Profile"
  component={ProfileScreen}
  options={{ title: 'Profile', headerLargeTitleEnabled: true, headerSearchBarOptions: { placeholder: 'Search' } }}
/>
```

```tsx
// app/(tabs)/_layout.tsx, expo-router native tabs
import { NativeTabs } from 'expo-router/native-tabs'

export default function TabLayout() {
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="house.fill" md="home" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="settings">
        <NativeTabs.Trigger.Label>Settings</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="gear" md="settings" />
      </NativeTabs.Trigger>
    </NativeTabs>
  )
}
```

Version note, checked in the Expo docs in December 2026. The import path is `expo-router/native-tabs` from SDK 58. SDK 54 to 57 used `expo-router/unstable-native-tabs`, and SDK 54 used separate `Label` and `Icon` imports. `sf` takes an SF Symbol name for iOS and `md` a Material Symbol name for Android.

On iOS, native tabs turn on automatic content insets for the first `ScrollView` at the root of each tab screen, so content scrolls behind the translucent tab bar. Pass `disableAutomaticContentInsets` on the trigger (SDK 55 and later) to manage insets yourself.

Why native. Transitions and gestures run on the UI thread. iOS large titles, search bars, blur and Android Material behavior come for free. Scroll to top on tab tap and correct safe areas work. Platform accessibility works.

When not to apply. A fully custom animated transition that the native stack cannot express. Accept the cost knowingly.

## Rule. Use native sheets and modals

Impact. High. Native gestures, keyboard avoidance and accessibility.

Problem. JavaScript bottom sheet libraries reimplement drag, snap, keyboard handling and focus, often imperfectly.

Fix. Use `<Modal presentationStyle="formSheet">` or a native stack screen presented as a form sheet.

```tsx
<Modal
  visible={visible}
  presentationStyle="formSheet"
  animationType="slide"
  onRequestClose={() => setVisible(false)}
>
  <SheetContent />
</Modal>

// React Navigation 7 native stack
<Stack.Screen
  name="Details"
  component={DetailsScreen}
  options={{ presentation: 'formSheet', sheetAllowedDetents: 'fitToContents' }}
/>
```

Native sheets give swipe to dismiss, keyboard avoidance and accessibility. Always handle `onRequestClose`, which Android's back button calls.

When not to apply. A persistent sheet that stays on screen while the content behind it stays interactive (a map with a draggable panel) may need a JavaScript sheet. Test it with a screen reader.

## Rule. Use native menus

Impact. High. Native accessibility and platform look.

Problem. A hand-built dropdown (an absolutely positioned `View` toggled by state) has no focus handling, no screen reader semantics and the wrong look.

Fix. Use native menus. `zeego` wraps native dropdown and context menus on iOS and Android with one API.

```tsx
import * as DropdownMenu from 'zeego/dropdown-menu'

<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    <Pressable accessibilityRole="button"><Text>Options</Text></Pressable>
  </DropdownMenu.Trigger>
  <DropdownMenu.Content>
    <DropdownMenu.Item key="edit" onSelect={onEdit}>
      <DropdownMenu.ItemTitle>Edit</DropdownMenu.ItemTitle>
    </DropdownMenu.Item>
    <DropdownMenu.Item key="delete" destructive onSelect={onDelete}>
      <DropdownMenu.ItemTitle>Delete</DropdownMenu.ItemTitle>
    </DropdownMenu.Item>
    <DropdownMenu.CheckboxItem key="notify" value={notify} onValueChange={() => setNotify((v) => !v)}>
      <DropdownMenu.ItemIndicator />
      <DropdownMenu.ItemTitle>Notifications</DropdownMenu.ItemTitle>
    </DropdownMenu.CheckboxItem>
    <DropdownMenu.Sub>
      <DropdownMenu.SubTrigger key="more">
        <DropdownMenu.ItemTitle>More</DropdownMenu.ItemTitle>
      </DropdownMenu.SubTrigger>
      <DropdownMenu.SubContent>
        <DropdownMenu.Item key="help" onSelect={onHelp}>
          <DropdownMenu.ItemTitle>Help</DropdownMenu.ItemTitle>
        </DropdownMenu.Item>
      </DropdownMenu.SubContent>
    </DropdownMenu.Sub>
  </DropdownMenu.Content>
</DropdownMenu.Root>
```

For long press menus, use `zeego/context-menu` with the same `Root`, `Trigger`, `Content`, `Item` and `ItemTitle` parts. Mark destructive items with `destructive` so the platform colors them.

When not to apply. A menu with rich custom content (a color grid) that native menus cannot render.

## Rule. Let the scroll view handle safe areas

Impact. Medium. Native inset handling with no layout jumps.

Problem. Wrapping a screen in `SafeAreaView`, or padding by `useSafeAreaInsets().top`, fixes the inset as static padding. Content cannot scroll behind the status bar and the inset does not follow toolbars and the keyboard.

Fix. On the root scroll view, set `contentInsetAdjustmentBehavior="automatic"`. iOS then adjusts insets natively.

```tsx
<ScrollView contentInsetAdjustmentBehavior="automatic">
  <Content />
</ScrollView>
```

This prop is iOS only. On Android, and for screens that are not scroll views (a full screen map, a fixed footer bar), use `react-native-safe-area-context`: its `SafeAreaProvider` at the root, then `useSafeAreaInsets()` or its `SafeAreaView` with explicit `edges`. The core `SafeAreaView` from `react-native` is iOS only and is deprecated in recent React Native versions in favor of that library.

When not to apply. Screens under a native header or native tabs often get insets already. Check on a device with a notch or Dynamic Island before adding more.

## Rule. Use contentInset for space that changes

Impact. Low. Changing it does not re-layout the content.

Problem. Changing `paddingBottom` on `contentContainerStyle` when a toolbar or keyboard appears re-lays out all content.

Fix. Use `contentInset` and keep `scrollIndicatorInsets` in step.

```tsx
<ScrollView contentInset={{ bottom: bottomOffset }} scrollIndicatorInsets={{ bottom: bottomOffset }}>
  {children}
</ScrollView>
```

`contentInset` is iOS only. On Android, padding is the fallback.

When not to apply. Static spacing that never changes. Padding is fine there.

## Rule. Use expo-image for images

Impact. High. Memory-efficient caching, placeholders, smooth loading.

Problem. The core `Image` has weaker caching and no placeholder or transition support.

Fix. `import { Image } from 'expo-image'`. Key props, checked against the expo-image docs.

| Prop | Use |
|---|---|
| `placeholder` | A blurhash or thumbhash string, or a small image, shown while loading |
| `contentFit` | `cover`, `contain`, `fill`, `none`, `scale-down` |
| `transition` | Fade in duration in milliseconds, or a transition object |
| `priority` | `low`, `normal`, `high` |
| `cachePolicy` | `none`, `disk`, `memory`, `memory-disk` |
| `recyclingKey` | Resets the image when a recycled list cell shows a new item |

```tsx
<Image
  source={{ uri: url }}
  placeholder={{ blurhash: 'LGF5]+Yk^6#M@-5c,1J5@[or[Q6.' }}
  contentFit="cover"
  transition={200}
  style={styles.image}
  accessibilityLabel="Describe the photo"
/>
```

For one component on web and native, `SolitoImage` from `solito/image` uses expo-image underneath.

When not to apply. Purely decorative icons rendered as vector glyphs.

## Rule. Use a native gallery for lightboxes

Impact. Medium. Native shared element transition, pinch and double tap zoom, pan to close.

Problem. A custom `Modal` with a full screen `Image` has no zoom, no gesture dismiss and an abrupt transition.

Fix. `@nandorojo/galeria` wraps thumbnails and opens a native viewer. It works with expo-image, the core `Image` or any image component, and with lists.

```tsx
import { Galeria } from '@nandorojo/galeria'
import { Image } from 'expo-image'

<Galeria urls={highResUrls}>
  {thumbUrls.map((url, index) => (
    <Galeria.Image index={index} key={url}>
      <Image source={{ uri: url }} style={styles.thumbnail} />
    </Galeria.Image>
  ))}
</Galeria>
```

Pass high resolution URLs to `Galeria` and low resolution thumbnails as children. For a single image, pass `urls={[url]}` and one `Galeria.Image`. Inside a grid list, put the list inside `Galeria` and wrap each cell's image in `Galeria.Image index={index}`.

When not to apply. A gallery that needs custom chrome inside the viewer.

## Rule. Measure views with a sync read plus onLayout

Impact. Medium. The first size is available before paint and updates stay cheap.

Problem. `onLayout` alone reports after the first paint, so the first frame is drawn without the size. Reading state inside the callback to compare can be stale.

Fix. Read the size synchronously in `useLayoutEffect`, then keep it current with `onLayout`. For object state, compare inside the updater and return the previous object when nothing changed, which skips the re-render.

```tsx
function MeasuredBox({ children }: { children: React.ReactNode }) {
  const ref = useRef<View>(null)
  const [size, setSize] = useState<{ width: number; height: number }>()

  useLayoutEffect(() => {
    const rect = ref.current?.getBoundingClientRect() // DOM-like node API, React Native 0.82 and later
    if (rect) setSize({ width: rect.width, height: rect.height })
    // Older versions: ref.current?.measure((x, y, width, height) => setSize({ width, height }))
  }, [])

  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout
    setSize((prev) => (prev?.width === width && prev?.height === height ? prev : { width, height }))
  }

  return <View ref={ref} onLayout={onLayout}>{children}</View>
}
```

React Native 0.82 shipped DOM-like node APIs on refs, including `getBoundingClientRect`. Earlier versions exposed it only as an unstable name. `measure` still works.

When not to apply. When flexbox can do the job (percentages, `flex`, `aspectRatio`), do not measure at all.

## Rule. Modern styling defaults

Impact. Medium. Consistent look, cleaner layout code.

- Pair `borderRadius` with `borderCurve: 'continuous'` for the smooth iOS corner. It is iOS only and ignored elsewhere.
- Use `gap` on the parent for space between children, and `padding` for space inside. Not margins on each child.
- Use `boxShadow` with the CSS string syntax (`'0 2px 8px rgba(0, 0, 0, 0.1)'`) instead of the old shadow props and `elevation`. It needs the New Architecture. On Android, outset shadows need Android 9 and inset shadows Android 10.
- Use `experimental_backgroundImage: 'linear-gradient(to bottom, #000, #fff)'` instead of a gradient library. It is experimental and also needs the New Architecture.
- Build hierarchy with a few type sizes plus weight and color, rather than a new size for every level.

```tsx
<View style={{ padding: 16, gap: 12, borderRadius: 12, borderCurve: 'continuous', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)' }}>
  <Text style={{ fontWeight: '600' }}>Title</Text>
  <Text style={{ color: '#666666' }}>Subtitle</Text>
</View>
```

One correction. The source's caption color, `#999` on white, has a contrast ratio of 2.85, which fails the 4.5 to 1 minimum for body text. `#666666` gives 5.74. Prefer semantic theme colors that adapt to dark mode. Also, "use one size" must not block Dynamic Type. Text must still scale with the user's font size setting. See [ios-and-apple-platforms.md](ios-and-apple-platforms.md) and [color-and-contrast.md](color-and-contrast.md).

Nativewind (Tailwind classes compiled to styles) is a fine alternative to `StyleSheet.create`. Pick one per codebase.

## Rule. Embed fonts at build time

Impact. Low. Fonts are ready at launch, with no loading state.

Problem. `useFonts` or `Font.loadAsync` loads fonts at runtime, so the app renders nothing or the wrong font first.

Fix. List fonts in the `expo-font` config plugin, then run `npx expo prebuild` and rebuild the native app.

```json
{
  "expo": {
    "plugins": [["expo-font", { "fonts": ["./assets/fonts/Geist-Bold.otf"] }]]
  }
}
```

```tsx
<Text style={{ fontFamily: 'Geist-Bold' }}>Hello</Text>
```

When not to apply. Expo Go cannot load config plugins. During development in Expo Go, use `useFonts` and switch for development and release builds.

## Rule. Compound components for the design system

Impact. Medium. A clear, composable API.

Problem. A `Button` that accepts either a string or nodes as children has to guess what to wrap in `Text`, and usage becomes ambiguous.

Fix. Only a dedicated text component accepts a string. Build buttons from parts.

```tsx
function Button({ children, onPress }: { children: React.ReactNode; onPress: () => void }) {
  return <Pressable onPress={onPress} accessibilityRole="button">{children}</Pressable>
}
function ButtonText({ children }: { children: React.ReactNode }) {
  return <Text>{children}</Text>
}
function ButtonIcon({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}

<Button onPress={save}>
  <ButtonIcon><SaveIcon /></ButtonIcon>
  <ButtonText>Save</ButtonText>
</Button>
```

## Rule. Import primitives from your design system folder

Impact. Low. One place to change behavior later.

Fix. Re-export `View`, `Text` and third-party components from `components/`, and import from there in app code. Start with plain re-exports. Later, narrow the props you allow (for example `Pick<ComponentProps<typeof RNView>, 'style' | 'children'>`) without touching app code.

```tsx
// components/text.tsx
export { Text } from 'react-native'

// app code
import { Text } from '@/components/text'
```

## Related

- [react-native-lists-and-performance.md](react-native-lists-and-performance.md), scroll performance, image sizing and recycling in lists.
- [react-native-state-and-architecture.md](react-native-state-and-architecture.md), shared values, ground truth state and React Compiler rules.
- [ios-and-apple-platforms.md](ios-and-apple-platforms.md), touch targets and Dynamic Type, the platform rules these patterns serve.
- [motion-principles.md](motion-principles.md), animation, when motion earns its place and reduced motion.
- [accessibility-screen-readers-and-aria.md](accessibility-screen-readers-and-aria.md), accessible names, labels for icon-only controls.
- [../verify-work/mobile-qa.md](../verify-work/mobile-qa.md), device checks, testing safe areas, sheets and fonts on real devices.
