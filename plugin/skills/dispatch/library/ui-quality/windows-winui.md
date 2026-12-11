# Windows apps with WinUI 3

How to set up a machine for, start, structure, build and verify a WinUI 3 desktop app on the Windows App SDK in C#, choosing packaged or unpackaged on purpose and proving the launch instead of assuming it.

Keywords: winui, winui 3, windows app sdk, xaml, c#, wpf alternative, packaged, unpackaged, msix, dotnet new winui, winget configure, developer mode, visual studio, xamlcompiler, msb3073, window.current, x:bind, applifecycle, launch verification, hot reload, live visual tree, 윈도우 앱, 윈도우 데스크톱 앱, WinUI 개발, 플루언트 디자인, 다크 모드

## When to open this

Building or changing a Windows desktop app in WinUI 3, checking whether a machine can build one, choosing packaged or unpackaged, fixing a XAML compiler or startup failure, or reviewing a WinUI app's code.

First classify the task. Environment and setup, a new app, design, implementation, review, or troubleshooting. Then read only the sections that match. Shell, navigation, controls, adaptive layout, theming, materials, motion, accessibility, performance and the design checklists are in [windows-winui-design.md](windows-winui-design.md).

No app on this page was built or run here, since the machine used to check it has no .NET `SDK` or Visual Studio. The XAML and C# snippets are not verified. The template facts were checked against Microsoft's announcement of its `dotnet new` templates and the Windows App SDK docs in December 2026. The PowerShell audit lines (apart from the `dotnet` ones and the two `vswhere` calls, since `vswhere` is installed with Visual Studio) and the window check pattern marked below were run.

## Ground rules

- C# is the main path. Mention C++ or C++/WinRT only when the difference matters.
- Native first. Use WinUI's own shells, controls, command surfaces and chrome. Customize by composing, templating or restyling built-in controls and system resources. Add CommunityToolkit only for a real gap, and a custom control only when the owner asks for it, the product's design system already requires it, or a checked platform gap leaves no native option.
- Light and dark are both supported by default, plus high contrast. A single theme needs an explicit request or an existing product rule.
- Keep the conventions of an existing codebase over any generic structure here.
- Environment readiness, packaging choice and a working launch are three separate checks. Passing one proves nothing about the others.

## Checking the machine

Do not guess whether a machine can build WinUI apps. Verify it, and keep uncertain signals uncertain.

Required for C# WinUI 3 work.
- Windows 10 version 1809 (build 17763) or later. The Windows App SDK supports nothing older, and no installer fixes an old OS.
- Visual Studio with the WinUI application development workload, which brings the Windows SDK (10.0.19041.0 or later is the practical baseline) and MSBuild for XAML compilation.
- A supported .NET `SDK`. Prefer the current long-term support release for new work. The source this came from said .NET 6 or later, but .NET 6 and 7 are out of support.

Usually optional but useful. Developer Mode for local deploy and debugging (not every task needs it), WinGet for remediation, and Visual Studio's Hot Reload and Live Visual Tree.

A read-only audit.

```powershell
[Environment]::OSVersion.Version          # build 17763 or higher
dotnet --list-sdks
dotnet new list winui                     # is a WinUI template pack installed?
& "${env:ProgramFiles(x86)}\Microsoft Visual Studio\Installer\vswhere.exe" -latest -products * -property displayName
Get-ChildItem "${env:ProgramFiles(x86)}\Windows Kits\10\Include" -Name   # installed Windows SDK versions
(Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\AppModelUnlock' -ErrorAction SilentlyContinue).AllowDevelopmentWithoutDevLicense   # 1 means Developer Mode is on
& "${env:ProgramFiles(x86)}\Microsoft Visual Studio\Installer\vswhere.exe" -latest -requires Microsoft.Component.MSBuild -find 'MSBuild\**\Bin\MSBuild.exe'   # MSBuild for XAML compilation
```

The Developer Mode line was run when this was written. The MSBuild line could not, because the machine it was written on had no Visual Studio, so treat an empty result from it as uncertain until Visual Studio is confirmed. Check Developer Mode only when the task needs local deploy or `dotnet run` of a packaged app.

Report the result under four headings. Present, missing, uncertain, and recommended optional tools.

Fixing gaps. A WinGet configuration file can enable Developer Mode and install Visual Studio with the needed workloads in one run, for example `winget configure -f config.yaml --accept-configuration-agreements --disable-interactivity`. It changes the machine, so for an audit-only request, say that and get consent first. Judge the result rather than the exit code. If the run partly failed but the toolchain works, note the failure and go on. If prerequisites are still missing, stop and report the blocker instead of inventing install steps one component at a time. If the configuration file you expected is missing, say so and follow Microsoft's documented setup path.

## Starting a new app

1. Name it. Use the owner's name when it is a safe folder name. Otherwise derive a short PascalCase name from the request and state it.
2. Create it in the current workspace unless told otherwise. Never pass `--force` unless the owner asked to overwrite.
3. Choose the packaging model now, before writing startup, storage or launch code (next section).
4. Scaffold from a template and build on what it generates. Do not copy in a prebuilt baseline.
5. Confirm the project file exists, build it, launch it, and confirm a real window.

Templates. Microsoft ships a `dotnet new` pack, installed with `dotnet new install Microsoft.WindowsAppSDK.WinUI.CSharp.Templates`, with the short names `winui` (blank app), `winui-navview`, `winui-tabview` and `winui-mvvm`, plus item templates for pages, windows, dialogs and resource dictionaries. The pack was still a prerelease when checked (0.0.8 alpha, November 2026), so its options can change. Its apps are packaged by default, and `dotnet run` builds, registers and launches a packaged app with package identity, which needs Developer Mode. That release also lists a `--packaging` option with `Packaged` or `Unpackaged`. A community pack also uses the short name `winui` and adds flags such as `--use-mvvm` and `--unpackaged`. Which flags exist depends on the pack and version installed, so run `dotnet new winui --help` and use only flags it lists. Start from the blank `winui` app and layer in navigation, title bar or windowing as the app grows. Add options only when the owner asked for them.

## Packaged or unpackaged

| | Packaged (MSIX) | Unpackaged |
|---|---|---|
| Pick it when | The default path, Store-like distribution, Visual Studio deploy and debug, or the app needs package identity | Direct `.exe` launches after every change, an existing installer, or an external install location |
| Identity | Has package identity and package-backed storage | No identity unless the deployment deliberately sets one up |
| Runtime | Framework package dependency on the Windows App SDK runtime | Bootstrapper or self-contained runtime initialization |
| Watch for | Launch through a package-aware path | APIs that need identity, such as `Windows.Storage.ApplicationData.Current`, fail at run time even though the build succeeds |

Keep startup, settings, storage, notifications and activation code consistent with the model. In an unpackaged app, guard or replace every identity-dependent call. State the model before giving build or publish steps, and never mix guidance for the two in one answer.

## Build, run and prove the launch

1. Know the real target. The solution or project, the configuration, the platform and the packaging model.
2. Build after each meaningful edit and again at the end. If `AnyCPU` is ambiguous, build for `x64`, such as `dotnet build MyApp.sln -c Debug -p:Platform=x64`.
3. Run the app after every change that touches startup, navigation, resources or packaging, and always at the end of app work.
4. Launch the way the model expects. Packaged apps through Visual Studio deploy, `dotnet run` with the official template's build tools, or another package-aware path. Unpackaged apps from the built `.exe` in the project's output folder, such as `bin\x64\Debug\...\win-x64\`.
5. Prove it with objective signals. A non-zero main window handle, the expected window title, a responding process with a visible shell, and no startup exception. A process that started is not proof.
6. Stop old instances before rebuilding when they lock output files.
7. When the work is done and the launch is verified, leave the final instance running for the owner unless they asked otherwise.

Checking the window from PowerShell. This pattern was run here. The process you start is not always the process that owns the window. Starting Windows 11's packaged Notepad returned a process whose window handle stayed 0, while a second Notepad process owned the real window. So look the window up by process name and start time.

```powershell
$started = Get-Date
Start-Process -FilePath .\bin\x64\Debug\net9.0-windows10.0.19041.0\win-x64\MyApp.exe
$deadline = (Get-Date).AddSeconds(20)
do {
  Start-Sleep -Milliseconds 500
  $w = Get-Process -Name MyApp -ErrorAction SilentlyContinue |
    Where-Object { $_.StartTime -ge $started -and $_.MainWindowHandle -ne 0 } | Select-Object -First 1
} until ($w -or (Get-Date) -gt $deadline)
if ($w) { "window $($w.MainWindowHandle) title '$($w.MainWindowTitle)' responding $($w.Responding)" } else { 'no window, debug startup' }
```

The output path in the example depends on the project's target framework and platform. Fail closed. If the result is unclear, keep debugging and do not call the app ready.

If `dotnet run` raises bootstrapper, deployment or `COM` activation errors on a project not set up for it, the launch path or packaging setup is wrong for that app. Fix the model, not the symptom.

## When startup or the XAML compiler fails

Opaque errors such as `MSB3073` or a failing `XamlCompiler.exe` rarely point at the line you edited last. Recover by moving back toward the template.

1. Confirm the intended packaging model and launch path.
2. Scaffold a temporary comparison app with the same packaging choice, such as `dotnet new winui -n RecoveryReference -o RecoveryReference`, plus the unpackaged option when the target is unpackaged and the pack supports it.
3. Diff only the startup and shared resource areas. `App.xaml`, `App.xaml.cs`, `MainWindow.xaml` and its code-behind (or the real shell entry point), merged resource dictionaries, and startup project properties.
4. Revert the suspect area toward the generated shape until it builds. A minimal `App.xaml` and a minimal `MainWindow` are a valid isolation step.
5. Build for a concrete platform, launch through the right path, and confirm a window.
6. Reapply custom changes in small slices, building and running after each.

Checks along the way.
- No `Window.Current` in WinUI 3 startup code. It is a UWP pattern and is null in desktop apps. Create the window with `new MainWindow()` and keep a reference.
- `x:Class`, namespaces and code-behind class names still match.
- Merged dictionaries load cleanly before adding more.
- Project content items still include the data and asset files the app reads at run time.
- One clean build when diagnostics look stale.
- When the process dies before a window appears, first decide whether it is the environment or the app's own startup code. Then read the startup exception, the debugger output, or Event Viewer, and inspect the startup path in order. `App.xaml`, merged dictionaries, converters, `MainWindow`, and services that run at startup.
- In an unpackaged app, look through persistence, notifications, storage and activation code for hidden package identity assumptions.

Avoid as a first move. Swapping in alternate baseline files or scripts, replacing the generated `.csproj` or manifest, and inlining every style into pages as the permanent fix.

## App structure

| Place | Holds |
|---|---|
| `App.xaml` and `App.xaml.cs` | Global resources, startup, window creation, app-level exception handling |
| `MainWindow.xaml` | The shell, title bar and top-level navigation host |
| `Pages/` | Page views and page logic |
| `Controls/` | Reusable user controls |
| `ViewModels/` | State and commands, when the app benefits from the split |
| `Styles/` | Resource dictionaries, theme tokens, shared control styles |
| `Services/` or `Helpers/` | Windowing, navigation, persistence, OS integration |

One main window owns navigation and common chrome. Keep shell logic out of pages, keep brushes and styles in shared dictionaries rather than scattered page dictionaries, and skip MVVM ceremony the team will not maintain.

Bindings. Prefer `x:Bind` for page properties, event handlers and typed view model access, since it is checked at compile time and faster. Note that `x:Bind` defaults to `OneTime`, so a value that changes needs `Mode=OneWay`, while `{Binding}` defaults to `OneWay`. Use `{Binding}` where the data context is dynamic or a template must stay flexible. Avoid bindings that depend on an unclear page lifetime or an implicit data context.

## Lifecycle, notifications and deployment

Learn the scenario from the matching Windows App SDK sample before designing an abstraction. Use the AppLifecycle APIs for activation, single or multi instancing, restart and state notifications, and the notifications APIs for app and push notifications, rather than hand-built delivery. Packaged apps must account for the framework package dependency. Unpackaged apps must initialize the runtime through the bootstrapper or ship it self-contained.

## Where to look first

| Question | First source | Backup |
|---|---|---|
| Requirements and behavior | Microsoft Learn Windows apps docs | The Windows App SDK release notes |
| How a control or shell looks and is used | The WinUI Gallery app and its source | Learn design guidance |
| Windowing, lifecycle, notifications, deployment, Mica | The WindowsAppSDK-Samples repository | Learn Windows App SDK docs |
| Settings pages and Toolkit controls | WinUI Gallery control pages | The CommunityToolkit Windows repository |
| Responsiveness | Learn's WinUI performance page | `WPR` and `WPA` with XAML Frame Analysis |

## Debugging tools

Hot Reload for fast visual changes. Live Visual Tree and Live Property Explorer for layout and property bugs, including checking which `ScrollViewer` owns scrolling before rewriting an item template. `WPR` and `WPA` for frame and responsiveness problems. Reproduce resize, theme and input-mode changes on the running app before calling anything fixed, and check wide, medium and phone-like widths on the running app, not by reading the XAML.

## Review checklists

The design, accessibility and performance checklists are in [windows-winui-design.md](windows-winui-design.md).

Code.
- [ ] Coherent structure, centralized resources, platform controls over custom ones.
- [ ] Every new dependency is justified.
- [ ] The packaging model matches startup, storage and launch code.
- [ ] It builds from the workflow the owner will use.

Done means the build succeeds, the app launches and shows its window from the intended workflow, the feature works, light, dark and high contrast are usable, the main flows work by keyboard, and resize, startup and responsiveness were checked.

## Related

- [windows-winui-design.md](windows-winui-design.md), winui design, shell, controls, theming and accessibility for the same app.
- [ios-and-apple-platforms.md](ios-and-apple-platforms.md), native platform guidelines, the matching guide for Apple apps.
- [color-and-contrast.md](color-and-contrast.md), high contrast and dark mode, color roles across themes.
- [components-and-states.md](components-and-states.md), control states, focus, disabled, loading and error states.
- [accessibility-keyboard-and-focus.md](accessibility-keyboard-and-focus.md), keyboard, tab order and focus rules.
- [accessibility-testing-and-audit.md](accessibility-testing-and-audit.md), narrator and audit, running the manual and tool passes.
- [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md), custom chrome, why stock controls beat a bespoke look.
- [../experiment-loop/profiling-tools.md](../experiment-loop/profiling-tools.md), profiling, measuring before and after a performance fix.
- [../root-cause/environment-and-build.md](../root-cause/environment-and-build.md), build failure, separating environment problems from code problems.
