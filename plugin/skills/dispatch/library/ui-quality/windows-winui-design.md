# WinUI 3 design, layout and accessibility

How to shape a WinUI 3 app's shell, controls, adaptive layout, theming, motion, accessibility and performance so it looks and behaves like a native Windows app, with the design review checklists.

Keywords: winui design, fluent design, navigationview, panedisplaymode, commandbar, adaptivetrigger, visualstatemanager, breakpoints, effective pixels, mica, acrylic, theme resources, high contrast, segoe ui variable, automationproperties, narrator, keyboardaccelerator, itemsrepeater, communitytoolkit, wpr, 윈도우 앱 디자인, 플루언트 디자인, 반응형 레이아웃, 고대비, 내레이터, 접근성

Setup, packaging, building, proving the launch and startup recovery are in [windows-winui.md](windows-winui.md). The ground rules there apply here too. Native controls first, light, dark and high contrast by default, and the conventions of the existing codebase over anything generic. The XAML snippets below were not compiled here.

## Shell, navigation and windowing

- `NavigationView` for a shell with a few stable top-level destinations. Left navigation when there are several, top navigation when there are few peers and width to spare, and a single page or document-first layout when navigation is shallow.
- Keep the pane functional. No logo blocks, taglines or hero content in it unless the product asks. Keep names and icons stable across pages.
- Let the pane adapt. With `PaneDisplayMode="Auto"` it is minimal below 641 effective pixels, compact from 641, and expanded from 1008, which are the default threshold values. At phone-like widths, stop reserving pane width, close the pane after navigating, and cut content padding so the page reads as one column.
- Use the built-in back behavior. Keep back, search and pane behavior consistent.
- The title bar is functional chrome first. When extending content into it, keep empty areas draggable, keep the caption buttons clear, and respect light, dark and high contrast.
- Start with one window, using `AppWindow` and the Windows App SDK windowing APIs. Add more only for workflows that benefit, such as detaching a document or a tool window.

```xml
<NavigationView PaneDisplayMode="Auto" IsBackButtonVisible="Auto" SelectionChanged="OnNavSelectionChanged">
  <NavigationView.MenuItems>
    <NavigationViewItem Content="Home" Icon="Home" Tag="home" />
    <NavigationViewItem Content="Documents" Icon="Document" Tag="docs" />
  </NavigationView.MenuItems>
  <Frame x:Name="ContentFrame" />
</NavigationView>
```

## Controls and adaptive layout

Choose the simplest built-in control that fits.

| Need | Use |
|---|---|
| Grouped page, document or formatting actions | `CommandBar`, with its overflow for secondary actions, before any custom toolbar row of panels and buttons |
| Text, numbers, choices | `TextBox`, `NumberBox`, `ComboBox` |
| Collections | `ListView`, `GridView`, or `ItemsRepeater` for custom layouts where performance matters |
| A modal decision | `ContentDialog` |
| Persistent status | `InfoBar` |
| Contextual onboarding | `TeachingTip` |
| Documents in tabs | `TabView` |

Search and filtering. For local or cheap data, one search box with live results. Add apply, refresh or mode controls only when the operation is expensive, remote or different in kind.

Scroll ownership. Decide which control owns each direction. A `GridView` nested in a page `ScrollViewer` often collapses a planned horizontal shelf into one vertical column. For a horizontal shelf inside a vertical page, use a horizontal `ScrollViewer` holding an `ItemsControl` or `ItemsRepeater` with a horizontal panel. Use `GridView` when it owns the whole collection surface.

No double cards. Do not wrap a section in a `Border` when its children are already cards, or when the header and spacing already group it. Every border should do work nothing else does.

Adaptive layout.
- Think in effective pixels. Microsoft's breakpoints are small up to 640, medium 641 to 1007, and large from 1008.
- Make the smallest supported layout fully usable first. Add columns and density only when width allows.
- Use the four techniques on purpose. Reposition, resize, reflow, and show or hide.
- Decide breakpoint intent in words. When does a shelf become a stacked list? When does a footer drop secondary controls? When does the page become a single column?
- As width shrinks, drop or move secondary controls behind shell affordances instead of squeezing them. A desktop horizontal shelf gets a phone-width version that stacks its items.
- No hard-coded sizes that only look right at one width. When a dense section will not adapt, remove redundant outer surfaces before adding more adaptive rules, since fewer layers adapt more cleanly.
- Keep commands and primary content reachable after any resize, and keep keyboard, mouse, touch and pen able to reach the same core actions.

```xml
<VisualStateManager.VisualStateGroups>
  <VisualStateGroup>
    <VisualState x:Name="Narrow">
      <VisualState.StateTriggers><AdaptiveTrigger MinWindowWidth="0" /></VisualState.StateTriggers>
      <VisualState.Setters>
        <Setter Target="ContentGrid.Padding" Value="12" />
        <Setter Target="DetailsPane.Visibility" Value="Collapsed" />
      </VisualState.Setters>
    </VisualState>
    <VisualState x:Name="Wide">
      <VisualState.StateTriggers><AdaptiveTrigger MinWindowWidth="1008" /></VisualState.StateTriggers>
      <VisualState.Setters>
        <Setter Target="ContentGrid.Padding" Value="36" />
        <Setter Target="DetailsPane.Visibility" Value="Visible" />
      </VisualState.Setters>
    </VisualState>
  </VisualStateGroup>
</VisualStateManager.VisualStateGroups>
```

## Styling, theming, materials and icons

- Use theme resources and system brushes, never hard-coded light-only colors. For grouped surfaces use the system ones, such as `CardBackgroundFillColorDefaultBrush`, `CardStrokeColorDefaultBrush` and `LayerFillColorDefaultBrush`, instead of a parallel surface language.
- Put brushes, type, corner radius and spacing in shared resource dictionaries, with `ThemeDictionaries` entries for `Light`, `Dark` and `HighContrast`. In high contrast, use the system color resources so the person's chosen palette wins.
- Materials by surface lifetime. Mica for long-lived base layers such as the window background and title bar area. Acrylic for transient, light-dismiss surfaces such as flyouts and menus, and not where Mica or a plain theme-aware surface would be cheaper and clearer. Mica needs Windows 11 and falls back to a solid color elsewhere, so check the fallback.
- Type. Segoe UI Variable, the Windows 11 default, through the built-in text styles. Build hierarchy with type, not extra borders.
- Icons. Fluent system icons (the Segoe Fluent Icons font on Windows 11) with one consistent weight. Do not mix icon styles.
- Metadata tags. Use them sparingly, as quiet small rounded rectangles, not rows of bright oval pills.

## Motion

Motion should explain where content came from and where it went. Prefer built-in theme transitions and connected animation (for a real source to destination link, such as a thumbnail opening into a detail page) before custom animation. Keep entrances and exits subtle, never animate the same change twice, never hide focus or selection behind an animation, and keep the app responsive while anything moves. Reach for CommunityToolkit animation helpers only when the built-ins fall short. See [motion-principles.md](motion-principles.md).

## Accessibility, input and localization

- Name what matters. `AutomationProperties.Name` on icon-only controls, `AutomationProperties.HelpText` where the purpose is not obvious, `AutomationProperties.HeadingLevel` on section headings, and `AutomationProperties.LandmarkType` on major regions.
- Keyboard. The main workflow works by keyboard alone, with visible focus and a logical tab order. Test context menus, flyouts and dialogs by keyboard, not only by mouse. Add `KeyboardAccelerator` shortcuts and `AccessKey` hints for frequent commands. No focus traps, hidden tab stops or dead ends.
- Narrator. Walk the main flow with Narrator (Windows key, Ctrl and Enter toggle it) and check that it can describe every important element. Accessibility Insights for Windows finds missing names and broken patterns.
- High contrast and text scaling. Turn on a contrast theme and the text size setting, and make sure nothing disappears or clips.
- Input parity. Mouse, touch, pen and keyboard all reach the same actions, and targets stay usable on touch hardware.
- Localization. No hard-coded strings in XAML or code. Use `x:Uid` with `.resw` resource files, leave room for text that grows, and test right-to-left with `FlowDirection`.

More on the standards in [accessibility-wcag-22.md](accessibility-wcag-22.md) and [accessibility-keyboard-and-focus.md](accessibility-keyboard-and-focus.md).

## Performance

- Keep the `UI` thread free for layout, rendering and input. Move I/O and heavy computation off it, and defer work that does not need to block interaction.
- Use virtualizing controls for long lists, and keep item templates and the visual tree shallow. Re-templating a control can multiply layout cost.
- Cut needless layout invalidation, such as size changes that ripple through measure and arrange on every update.
- Measure before claiming a fix. Record with Windows Performance Recorder (`WPR`) and read it in Windows Performance Analyzer (`WPA`) with the XAML Frame Analysis plugin. Treat slow frames as a sign the `UI` thread is overloaded, not as a reason to micro-tune blindly.

## CommunityToolkit, only for a real gap

Good candidates are `SettingsControls` for settings pages and cards, `Segmented` when a segmented choice is clearer than tabs or radio buttons, `HeaderedControls` for labeled groups, the animation helpers, and helpers that remove repetitive plumbing. Add the smallest package set that solves the problem, check it supports WinUI 3, and note in the change why it was added and which built-in option was rejected. Check that the new control matches the rest of the app's design language and really cuts custom code or improves the experience. Never use a new dependency to paper over a design problem.

## Design review checklists

Design.
- [ ] Shell and navigation are simple, and `NavigationView` still reads as standard chrome.
- [ ] Checked at more than one width, including phone-like width if the window can get that small, where it reads as one column.
- [ ] Shelves in mixed scroll pages render in the intended direction at run time.
- [ ] Contrast, hierarchy and state visibility hold in light, dark and high contrast.
- [ ] Type and icons feel native to Windows. Commands are placed clearly.
- [ ] Standard surfaces carry the layout. No redundant outer borders, no double cards, quiet tags.
- [ ] Search and filter use no more controls than the data flow needs.
- [ ] At narrow and phone widths, nonessential controls are simplified, hidden or moved behind shell affordances, not just compressed.

Accessibility and performance.
- [ ] Keyboard-only flow works end to end, with visible focus.
- [ ] Automation names where needed. High contrast and text scaling do not break the layout.
- [ ] No blocking work in interactive paths. Large collections virtualize.
- [ ] Scroll ownership is deliberate on collection pages. A `GridView` nested in an outer `ScrollViewer` is justified or replaced.
- [ ] Costly styling or re-templating is justified.
- [ ] Profiling data backs any performance claim.

## Related

- [windows-winui.md](windows-winui.md), winui, setup, packaging, build and launch verification.
- [ios-and-apple-platforms.md](ios-and-apple-platforms.md), native platform guidelines, the matching guide for Apple apps.
- [responsive-design.md](responsive-design.md), breakpoints, the same adaptive thinking for the web.
- [color-and-contrast.md](color-and-contrast.md), high contrast and dark mode, color roles across themes.
- [theming-and-dark-mode.md](theming-and-dark-mode.md), dark mode and high contrast, theme structure and forced colors on the web.
- [motion-principles.md](motion-principles.md), motion, when animation earns its place.
- [accessibility-keyboard-and-focus.md](accessibility-keyboard-and-focus.md), keyboard, tab order and focus rules.
- [accessibility-testing-and-audit.md](accessibility-testing-and-audit.md), narrator and audit, running the manual and tool passes.
- [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md), custom chrome, why stock controls beat a bespoke look.
- [../experiment-loop/profiling-tools.md](../experiment-loop/profiling-tools.md), profiling, measuring before and after a performance fix.
