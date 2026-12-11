# iOS and Apple platforms

How to design, build and review screens for iPhone, iPad, Mac, Apple Watch and Vision Pro so they follow Apple's Human Interface Guidelines, scale with Dynamic Type, pass accessibility checks and get audited on a real device.

Keywords: ios, ipados, macos, watchos, visionos, human interface guidelines, hig, apple design, swiftui, uikit, liquid glass, materials, sf pro, dynamic type, voiceover, reduce motion, reduce transparency, increase contrast, tap target, safe area, ios design review, hig audit, 아이폰 디자인, iOS 디자인, 휴먼 인터페이스 가이드라인, 다이내믹 타입, 보이스오버, 애플 디자인 가이드

## When to open this

- Designing a new screen for an Apple platform, in SwiftUI, UIKit, or React Native and Expo running on iOS.
- Auditing a mockup or a running app against the Human Interface Guidelines (`HIG`).
- Reviewing an iOS app's visuals on a device before release.

Apple's guidance changes with each yearly release. When a claim decides a design, check the live guidelines page for it, and say in the report which facts you checked and when. The numbers below were checked against the guidelines pages in December 2026 unless marked otherwise.

## Before you start

1. Read any product or design context the project keeps, such as a design file, a `DESIGN.md` or a product brief, before asking questions.
2. Pin down three things. The platform (iOS, iPadOS, macOS, watchOS, visionOS). Whether this is a new design or an audit of an existing mockup or build. The app's category, such as utility, productivity, game or social, since it sets expectations for density and motion.
3. In a headless run with none of this given, assume iPhone, an audit of what exists, and the category the code suggests. State those choices in the report.

Then pick a mode.

- Design from scratch. Choose the platform's navigation pattern and layout first (next section), then type, color and materials.
- Audit. Fill in the scorecard near the end of this file, measure everything that can be measured, and deliver a scored report.

## Platform conventions

Apple's platforms share a look but not ergonomics. Use the native pattern for each one, so people already know how it works.

| | iPhone | Mac | Vision Pro | Apple Watch |
|---|---|---|---|---|
| Main navigation | Tab bar, navigation bar | Sidebar, menu bar | Ornaments, sidebars | Vertical pages and lists |
| Input | Touch, voice | Pointer, trackpad, keyboard | Eyes and hands | Touch, Digital Crown |
| Viewing distance | Close, in the hand | Arm's length at a desk | Content placed in the room | On the wrist |
| Typical use | One hand, short sessions | Precise work, many windows | Immersive or windowed | Glances of a few seconds |

iPhone.
- Put primary controls where the thumb reaches, at the bottom, in a tab bar or toolbar.
- Keep content and controls inside the safe area, clear of the Dynamic Island, the status bar and the home indicator.
- Use Live Activities and the Dynamic Island for timely background status such as a timer or a delivery, not for promotion.
- No web-style hamburger menu as the main navigation. Use a tab bar for top-level sections.

iPad. Use a sidebar or split view when there is room, support multitasking sizes, and test with a keyboard and pointer as well as touch.

Mac.
- A sidebar for primary navigation, and the standard File, Edit and View menus.
- Support several windows and full screen where the app's work benefits.
- Give every primary action a keyboard shortcut with Command.

Vision Pro.
- Windows sit in space. Ornaments are controls attached to a window's edge.
- Interactive elements show a subtle highlight when the person looks at them, so give custom controls a hover effect.
- Use depth with care. Closer reads as more important.

Apple Watch.
- Vertical layouts that scroll with the Digital Crown, built for interactions of a few seconds.
- Complications on the watch face for the one number people want at a glance.
- Use the full screen edge to edge, with layouts that respect the rounded corners.

## Visual design

### Liquid Glass and materials

Liquid Glass is the design language Apple announced at its developer conference on June 9, 2025, and shipped in September 2025 with iOS 26, iPadOS 26, macOS Tahoe 26, watchOS 26, tvOS 26 and visionOS 26. Controls and navigation float on a translucent layer above content. In SwiftUI, standard bars, tab bars, toolbars and sheets adopt it when built with the iOS 26 `SDK`, and custom views opt in with the `glassEffect` modifier.

- Keep a clear hierarchy. Glass is for the control layer, not for content. Do not stack glass on glass.
- Leave breathing room between glass layers. Crowded glass is hard to read.
- Text on glass or any material uses vibrant label styles, which adjust to what is behind them. Primary vibrancy for titles and body, secondary for captions.

SwiftUI offers five standard materials, `.ultraThinMaterial`, `.thinMaterial`, `.regularMaterial`, `.thickMaterial` and `.ultraThickMaterial`. Thinner materials let more of the background through and suit small floating controls. Thicker ones separate content better and suit larger panels behind text.

Contrast over translucency is the common failure. Check text against the busiest part of the background that can sit behind it, and again with Reduce Transparency on, which replaces most blur with an opaque fill.

### Color

Use the system's semantic colors (`label`, `secondaryLabel`, `systemBackground`, `systemBlue` and so on) instead of fixed hex values. They switch for light and dark mode and for Increase Contrast.

Semantic does not mean compliant. These are computed contrast ratios on a white background, using the published light mode values.

| Color | Ratio on white | Body text at 4.5 to 1 |
|---|---|---|
| `label` (black) | 21 | Passes |
| `secondaryLabel` (60 percent of `#3C3C43`) | 3.44 | Fails |
| `tertiaryLabel` (30 percent of `#3C3C43`) | 1.72 | Fails |
| `systemGray` `#8E8E93` | 3.26 | Fails |
| `systemBlue` `#007AFF` | 4.02 | Fails for small text, passes for large |
| `#6E6E73` | 5.07 | Passes |

So for small text that must meet the minimum, use `label`, or check the secondary color yourself. Apple's own guidance says that if the default palette does not meet the minimum, the app should at least offer higher contrast when Increase Contrast is on, and that both light and dark appearances must be checked. In dark mode `secondaryLabel` on black computes to about 6.4 to 1, so the problem is mostly in light mode.

Never carry meaning with color alone. An error gets an icon and words as well as red. Check the screens in grayscale, and with a deuteranomaly simulation, the most common kind of color blindness.

### Type

Apple's system family is San Francisco. Only the families on Apple's fonts page are available to developers. SF Pro for iOS, iPadOS, macOS and visionOS, SF Compact for watchOS, SF Mono for code, the SF language extensions such as SF Arabic and SF Hebrew, and New York, a serif for editorial use. Some faces seen in Apple's own apps are private. Do not specify a face you cannot download.

Use the built-in text styles (Large Title, Title 1 to 3, Headline, Body, Callout, Subheadline, Footnote, Caption 1 and 2) rather than fixed sizes. They carry size, weight and leading, and they scale.

| Platform | Default text size | Minimum text size |
|---|---|---|
| iOS, iPadOS | 17 pt | 11 pt |
| macOS | 13 pt | 10 pt |
| tvOS | 29 pt | 23 pt |
| visionOS | 17 pt | 12 pt |
| watchOS | 16 pt | 12 pt |

### Dynamic Type

People pick a text size in Settings, and the app must follow it.

- iOS has twelve sizes. Seven standard ones (extra small to extra extra extra large, with Large as the default) and five accessibility sizes, AX1 to AX5. Body text is 17 pt at Large, 23 pt at the largest standard size and 53 pt at AX5.
- Apple asks for text that can grow to at least 200 percent, or 140 percent on watchOS.
- Layouts must reflow, not clip. Horizontal rows of label and value stack vertically at accessibility sizes. Text wraps instead of truncating. Icons that sit beside text scale with it.
- Capping the size is a last resort for a specific element such as a tab bar label, never for body content.

```swift
// SwiftUI
Text(title).font(.headline)                 // a text style, so it scales
@ScaledMetric(relativeTo: .body) var iconSize: CGFloat = 20  // non-text sizes that follow the text
@Environment(\.dynamicTypeSize) private var typeSize
var body: some View {
  let layout = typeSize.isAccessibilitySize ? AnyLayout(VStackLayout()) : AnyLayout(HStackLayout())
  layout { Text("Total"); Text(total) }
}
```

```swift
// UIKit
label.font = UIFont.preferredFont(forTextStyle: .body)
label.adjustsFontForContentSizeCategory = true
label.numberOfLines = 0
```

In React Native, `Text` scales with the system setting by default (`allowFontScaling` is true). Use `maxFontSizeMultiplier` only on elements that truly cannot grow, and test at the largest accessibility size. The Swift snippets above were not compiled here.

### Spacing and layout

- Many teams use a 4 or 8 point grid (8, 16, 24, 32). That is a convention, not an Apple rule, but pick one and keep it. Odd paddings such as 17, 23 or 31 points are a sign that nobody decided.
- Use the system layout margins and readable content guides rather than hand-picked edge insets, so content lines up with system bars at every width.
- Respect safe area insets on every edge, in portrait and landscape.

## Accessibility on Apple platforms

The rules of [accessibility-wcag-22.md](accessibility-wcag-22.md) apply. These are the Apple-specific parts.

### Control sizes

Apple's accessibility guidance gives these sizes for interactive controls.

| Platform | Default | Minimum |
|---|---|---|
| iOS, iPadOS | 44 by 44 pt | 28 by 28 pt |
| macOS | 28 by 28 pt | 20 by 20 pt |
| tvOS | 66 by 66 pt | 56 by 56 pt |
| visionOS | 60 by 60 pt | 28 by 28 pt |
| watchOS | 44 by 44 pt | 28 by 28 pt |

Treat the default as the target and the minimum as a floor for dense secondary controls only. A small glyph can keep its look with a larger hit area. In SwiftUI pad it and set `.contentShape(Rectangle())`, or use `.frame(minWidth: 44, minHeight: 44)`. In React Native use `hitSlop`. On Android the matching guidance is 48 by 48 dp.

### Contrast

Apple's Accessibility Inspector uses the `WCAG` AA values. Text up to 17 pt needs 4.5 to 1. Text of 18 pt and up, and bold text at any size, needs 3 to 1. Check both light and dark appearance, and with Increase Contrast on.

### VoiceOver and other settings

- Every interactive element has a label that says what it does, such as "Place order", never "Button 1". Add a hint only when the result is not obvious from the label.
- Group related elements so VoiceOver reads a card as one item when that is how people think of it. Hide decorative images.
- Support Switch Control, Voice Control and AssistiveTouch by using standard controls, which work with them for free.
- Reduce Motion. Respond by cutting automatic and repeating animation, including zooming, scaling and peripheral motion. Tighten springs so they do not bounce, replace movement on the x, y and z axes with fades, and avoid animating into and out of blurs.
- Reduce Transparency, Increase Contrast, Bold Text, Smart Invert and grayscale all change how the app looks. Try each one.
- Use haptics for meaningful moments such as success, failure and selection changes, not for every tap. Give audio and video captions or a visual equivalent.

```swift
@Environment(\.accessibilityReduceMotion) private var reduceMotion
@Environment(\.accessibilityReduceTransparency) private var reduceTransparency

Button(action: close) { Image(systemName: "xmark") }
  .accessibilityLabel("Close")
  .frame(minWidth: 44, minHeight: 44)
  .contentShape(Rectangle())
```

In React Native, read the same settings with `AccessibilityInfo.isReduceMotionEnabled()` and Reanimated's `useReducedMotion()`, and give icon-only pressables `accessibilityRole` and `accessibilityLabel`. See [react-native-ui-patterns.md](react-native-ui-patterns.md).

### Permission prompts

When the app asks for the camera, location, contacts, photos or another protected resource, the Info.plist must carry the matching `NS...UsageDescription` string, such as `NSCameraUsageDescription`. Without it the system ends the app at the moment of the request, and App Review requires the text to say clearly why the app needs the access. Ask at the moment the feature needs it, explain the value first in the app's own words, and keep the feature usable in a reduced way when the person says no.

## Auditing against the guidelines

### Measure what can be measured

Contrast and target sizes can be checked by script. This one scores a list of checks, starting at 100 and losing 10 points per failure. It ran here with Python 3.12 and produced the output shown.

```python
import json, sys

def channel(c):
    c = c / 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

def luminance(hex_color):
    h = hex_color.lstrip('#')
    r, g, b = (int(h[i:i + 2], 16) for i in (0, 2, 4))
    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)

def contrast(fg, bg):
    a, b = sorted((luminance(fg), luminance(bg)), reverse=True)
    return (a + 0.05) / (b + 0.05)

def run(checks, min_ratio=4.5, min_target=44):
    failures = []
    for c in checks:
        if c['type'] == 'contrast':
            need = c.get('min', min_ratio)
            r = contrast(c['fg'], c['bg'])
            if r < need:
                failures.append(f"{c['name']}: contrast {r:.2f} below {need}")
        elif c['type'] == 'target':
            if c['w'] < min_target or c['h'] < min_target:
                failures.append(f"{c['name']}: target {c['w']}x{c['h']} below {min_target}x{min_target}")
    return {'score': max(0, 100 - 10 * len(failures)), 'failures': failures}

if __name__ == '__main__':
    print(json.dumps(run(json.load(open(sys.argv[1]))['checks']), indent=2))
```

```json
{"checks": [
  {"type": "contrast", "name": "body-on-card", "fg": "#1C1C1E", "bg": "#FFFFFF"},
  {"type": "contrast", "name": "caption-on-card", "fg": "#8E8E93", "bg": "#FFFFFF"},
  {"type": "contrast", "name": "large-title", "fg": "#8E8E93", "bg": "#FFFFFF", "min": 3},
  {"type": "target", "name": "close-button", "w": 32, "h": 32},
  {"type": "target", "name": "primary-button", "w": 343, "h": 50}
]}
```

Output: score 80, with `caption-on-card: contrast 3.26 below 4.5` and `close-button: target 32x32 below 44x44`.

For this quick score, 90 or above is ready to ship, 70 to 80 means fix before release, and below 70 calls for a systematic rework. What a script cannot measure (VoiceOver labels, Dynamic Type behavior, Reduce Transparency, motion) goes through the scorecard by hand.

### The scorecard

Head it with the app name, the platform, the auditor and the date. Score each area, add up to 100, and write notes under each. Close with the top three recommendations.

| Area | Points | Questions |
|---|---|---|
| Visual design | 20 | Glass and materials used with clear hierarchy? System font and text styles? Semantic colors that work in light and dark? A consistent spacing grid? |
| Navigation and layout | 20 | Native patterns such as tab bar or sidebar? Primary actions within thumb reach on iPhone? Clear of the Dynamic Island and home indicator? Enough space between elements? |
| Accessibility | 30 | Labels and hints for VoiceOver? Targets at the default size? Layout intact at the largest Dynamic Type size? Text contrast at least 4.5 to 1? |
| Interaction and motion | 20 | Animation smooth, with springs that suit the flow? Haptics used where they mean something? Standard gestures such as swipe and pinch behave as expected? |
| Platform features | 10 | Live Activities, widgets or complications where they help? Full keyboard shortcuts on Mac? |

Bands for the scorecard total. 85 to 100 is ready for review. 70 to 84 works but needs polish or accessibility fixes. Below 70 is high risk, likely to frustrate people and to draw App Review trouble. This scale is for the full scorecard and the one above is for the script, so they differ on purpose.

### Say it bottom line first

1. Open with the verdict and the score, such as "80 of 100, two fixes before release."
2. Each finding says what to change, why, and how. "Expand the close button's hit area, because 32 points is under the 44 point default, by padding it to 44 and setting a content shape."
3. Tag each finding with how sure you are. Tool verified, needs a device test, or assumed.

Raise these without being asked. Low contrast over translucent layers. Interactive elements under 44 points. Icon buttons with no accessibility label. Glass layers crowded with no room between them.

## Reviewing an iOS app on a device

A designer's pass on a real device finds what mockups hide. Work from the screen list the owner gives, or find the screens through the accessibility tree when there is no list. For each main screen, take a screenshot and read the accessibility tree, then score these ten areas from 0 to 10, and for each say what would make it a 10.

1. Type hierarchy. Display, body and caption sizes consistent and from text styles. Leading that suits the size. No 12 point body text anywhere, and nothing near the 11 point minimum.
2. Spacing rhythm. One grid, used everywhere. Safe areas respected.
3. Color hierarchy. The primary action has the strongest contrast, secondary actions are quieter, destructive ones are distinct. Dark mode is right. Text meets 4.5 to 1, large text 3 to 1.
4. Touch targets. Every control meets the default size. No tappable text whose target is under 24 points.
5. Loading, empty and error states. Each exists and was designed. No blank screen while waiting. Empty states say what to do next.
6. Accessibility. VoiceOver labels on every control. Layout holds at the largest standard size and at the accessibility sizes. Reduce Motion respected. Color blind palettes checked.
7. Motion discipline. No more than two animations at once. About 200 to 300 milliseconds for feedback on small changes. Springs without bounce in serious flows such as payment.
8. Platform idiom. Native components such as `NavigationStack`, `List`, `Form` and system sheets where they fit. No reinvented navigation, no hamburger menu on iPhone, no design system imported from another platform as is.
9. Information density. Content fits the width with no sideways scrolling. Long screens have sections. Lists use iOS patterns such as swipe actions and context menus.
10. Generic look. Placeholder or lorem ipsum data, stock layouts, decorative gradients with no reason. See [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md).

Read-only by default. The review observes, it does not tap through purchases or change data. Write a report with the screenshots inline, the scores per screen, and one biggest-leverage fix per area. Anything under 7 goes to the owner as a decision, with the recommended fix and its trade-off. In a headless run, list those items first in the report instead of asking.

| Symptom | What to do |
|---|---|
| A screenshot comes back black or blank | The app may be open but not drawing, or locked. Confirm the app is in the expected state before scoring |
| Fewer screens found than the screen list names | Some screens sit behind state not yet reached, such as a signed-in or empty account. Reach them or list them as not reviewed |
| The accessibility tree is empty | Some recent iOS versions do not expose the tree to in-process tools. Work from the screenshot and say so |

## Checking on a simulator or device

The full mobile checklist and the simulator and device commands are in [../verify-work/mobile-qa.md](../verify-work/mobile-qa.md). For the visual pass, add these.

- Flip each setting and look again. Text size at the largest standard size and at AX5, Bold Text, Increase Contrast, Reduce Motion, Reduce Transparency, dark mode, and right-to-left with a long language.
- Xcode's Environment Overrides change appearance, text size and accessibility settings on a running debug build. Accessibility Inspector audits contrast, labels and hit areas, and reads the screen the way VoiceOver will.
- Turn VoiceOver on and complete the main flow without looking.
- Check at least the smallest and largest iPhone the app supports, plus iPad if it runs there.

Real device setup trips people up. Developer Mode must be on (Settings, Privacy and Security, Developer Mode), the phone must trust the Mac, and signing needs a team ID (a free personal team works for debug installs). A launch fails while the phone is locked. Xcode may need to download the device support files for the phone's iOS version first. These come from one tested setup and were not run here.

Any test hook built into the app, such as a debug server that lets an agent tap and read state, must exist only in debug builds. Link it only in the debug configuration, keep a release build check in `CI` that fails if any of its symbols are present, and only expose state fields that were marked safe, so tokens and personal data never reach a snapshot. After the app's state models change, regenerate any generated test accessors, review the generated diff, and confirm no hand-written file changed. The design of such a bridge is in [../verify-work/mobile-qa.md](../verify-work/mobile-qa.md).

## Related

- [react-native-ui-patterns.md](react-native-ui-patterns.md), safe area and pressable, the React Native side of these platform rules.
- [accessibility-wcag-22.md](accessibility-wcag-22.md), contrast and target size, the web standard Apple's numbers mirror.
- [color-and-contrast.md](color-and-contrast.md), contrast ratio, how the ratios in this file are computed.
- [theming-and-dark-mode.md](theming-and-dark-mode.md), dark mode, structuring light, dark and high contrast themes.
- [typography.md](typography.md), type scale, choosing sizes and weights beyond the system styles.
- [motion-principles.md](motion-principles.md), reduce motion, timing and when motion earns its place.
- [plan-design-review.md](plan-design-review.md), 0 to 10 rating, the same scoring method for a design plan.
- [windows-winui.md](windows-winui.md), native desktop, the matching guide for Windows apps.
- [../verify-work/mobile-qa.md](../verify-work/mobile-qa.md), ios qa, device and simulator checks and the debug bridge.
- [../ship-it/app-store-release.md](../ship-it/app-store-release.md), app store, the release steps after the review passes.
