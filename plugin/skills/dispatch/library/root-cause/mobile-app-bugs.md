# Debugging and fixing mobile app bugs

How to take a bug in an iOS or Android app from a report to a captured reproducing state, the cause in the view and data flow, a minimal fix verified on a simulator or device, and a regression test.

Keywords: ios bug, iphone app bug, android bug, mobile app bug, swift, xcode, xcodebuild, simulator, simctl, adb, logcat, crash log, anr, app lifecycle, state snapshot, regression fixture, instruments, 모바일 버그, 아이폰 앱 버그, 안드로이드 버그, 앱 크래시, 시뮬레이터, 앱 디버깅, 로그캣

## The rule

No fix without a reproducing state. Before editing any source, bring the app into the bug state and capture it, as a saved state, a screenshot and a one line description of what is wrong and what was expected. That capture becomes the fixture of the regression test. A fix that lands without one tends to be fixed again months later.

The general method in `debugging-process.md` applies. This topic adds what is specific to mobile.

None of the commands below could be run on the lab machine, which has no Xcode, simulator or Android tools. They are the documented forms of those tools. Check them against `xcrun simctl help` and `adb help` on the machine you use.

## Phase 1. Reproduce and capture

1. Read the report or the `QA` finding. The description, the screenshot, the screen and the element involved, the `OS` version and device.
2. Bring the app into the bug state. Drive it through the steps (taps, swipes, typing), a deep link, or by setting state directly where the project supports it (a debug menu, a launch argument, a test hook that loads a saved state).
3. Capture the state. Whatever the project can save and restore. A state snapshot from a test hook, the app's data container, a database file, the network responses that led there. Save it under the test fixtures folder with a short name for the bug, for example `fixtures/<bug-slug>-pre.json`.
4. Capture a screenshot as `<bug-slug>-pre.png`.
5. Write one line on what is wrong and one line on the expected behavior.

Useful commands.

```bash
# iOS simulator
xcrun simctl list devices                                   # names and ids of simulators
xcrun simctl boot "iPhone 16"
xcrun simctl install booted path/to/App.app
xcrun simctl launch booted com.example.app
xcrun simctl openurl booted "exampleapp://orders/42"        # jump to a screen by deep link
xcrun simctl io booted screenshot bug-pre.png
xcrun simctl get_app_container booted com.example.app data  # the app's data folder
xcrun simctl spawn booted log stream --predicate 'subsystem == "com.example.app"'

# Android emulator or device
adb devices
adb install -r app-debug.apk
adb shell am start -n com.example.app/.MainActivity
adb shell am start -a android.intent.action.VIEW -d "exampleapp://orders/42"
adb exec-out screencap -p > bug-pre.png
adb logcat -v time                                          # all logs with timestamps
adb logcat '*:E'                                            # errors only
```

## Phase 2. Find the cause

Trace from the broken screen back through the layers until you reach the state change that is wrong.

1. The view that shows the wrong thing.
2. The view model, presenter or controller that feeds it.
3. The data flow into that state. Network response, local database, cache, user defaults or preferences.
4. The mutation that set the wrong value, and what triggered it.

Find the smallest change that fixes the behavior. When several causes are plausible, list them with their evidence. In an interactive session, let the person pick which to fix. In a headless run, pick the best supported one and say why.

Mobile specific suspects.

| Suspect | Signs |
|---|---|
| App lifecycle | Breaks after backgrounding, returning from another app, a phone call, or the system killing the app to free memory |
| State restoration | Wrong after relaunch, the screen restored with old data |
| Main thread rules | `UI` updated from a background thread. Crashes or stale views. The Main Thread Checker in Xcode and `StrictMode` on Android report these |
| Configuration changes | Android activity recreated on rotation, a theme change or a font size change, losing state |
| Permissions | Behaves differently when camera, location, notifications or photos are denied or limited |
| Network transitions | Offline, slow networks, switching between Wi-Fi and cellular, requests finishing after the screen closed |
| Layout | Safe areas and notches, small screens, large text sizes, right to left languages, dark mode |
| `OS` version | An `API` that behaves differently or is missing on older versions |
| Release builds only | Optimizations, code shrinking (R8 or ProGuard removing classes reached by reflection), different config. Reproduce with a release build |
| Memory | Killed in the background, crashes on large images. Instruments (Allocations, Leaks) on iOS, the Android Studio memory profiler |

## Crashes

- iOS crash reports (`.ips` files) appear in Xcode's Organizer for distributed builds, and in the device's analytics data. They need the matching `dSYM` to show function names. Without it, you get addresses only. Keep the `dSYM` of every build you ship.
- On Android, the stack is in `adb logcat` under `AndroidRuntime` for a crash. An app not responding (`ANR`) means the main thread was blocked for several seconds. `adb bugreport` collects the traces and system state.
- Read the first frame in app code, and the exception type and reason, as in `crashes-and-errors.md`.
- Sanitizers help with memory and threading bugs in native code. Address Sanitizer and Thread Sanitizer can be turned on in the Xcode scheme's diagnostics.

## Phase 3. Apply the fix

1. Edit the source. Keep the diff minimal and limited to the cause.
2. Rebuild and install.

```bash
xcodebuild -scheme <Scheme> -destination 'platform=iOS Simulator,name=iPhone 16' build
xcodebuild -scheme <Scheme> -destination 'platform=iOS,id=<device-udid>' build    # a physical device
./gradlew installDebug                                                            # Android
```

3. If the build fails, revert your source edits first, read the compile error, and understand it before applying the fix again. Do not pile fixes for the compile error on top of an unproven fix.

## Phase 4. Verify

1. Restore the captured pre-bug state, the same way as in phase 1.
2. Take a fresh screenshot and compare it with `<bug-slug>-pre.png`. Read both, and say what changed. See `verify-work` for comparing screenshots as evidence.
3. If the bug is still visible, the fix did not work. Revert it and form a new hypothesis. After three attempts, stop and report the current best hypothesis to the person (`when-stuck.md`).
4. If the bug is gone, capture `<bug-slug>-post.png` for the record.

## Phase 5. Regression test

Write the test with the project's own runner and conventions. Find the test command in the project's instruction file or build config. If there is none, ask, or in a headless run use the platform default (`xcodebuild test` with the app's test scheme, `./gradlew test` or `./gradlew connectedAndroidTest`) and say so in the report. The test does three things.

1. Loads the pre-bug fixture.
2. Restores it into the app or the unit under test.
3. Asserts the fixed behavior. A test that needs a real device or simulator should skip clearly when none is connected, rather than fail or pass silently.

Prefer a unit test of the view model or the state logic when the bug lives there. It is faster and more stable than a `UI` test. Commit the fixture, the screenshots if the project keeps them, and the test together with the fix.

## Failure modes during a fix

| Symptom | Action |
|---|---|
| Three attempts and the bug is still there | Stop and report with the current best hypothesis |
| The saved state no longer loads after a rebuild because its shape changed | Regenerate whatever reads and writes the state, then capture a new snapshot of the bug |
| The device or simulator disconnects mid-fix | Reconnect, reinstall the build, resume from verification |
| The build fails | Revert the edits, investigate the compile error, then reapply |
| The bug does not reproduce on the simulator | Try a physical device, the same `OS` version, a release build, low memory, a slow network |

## Related

- [debugging-process.md](debugging-process.md): debugging, the general method this topic builds on.
- [crashes-and-errors.md](crashes-and-errors.md): crash log, reading a stack trace.
- [environment-and-build.md](environment-and-build.md): build error, build and version problems.
- [when-stuck.md](when-stuck.md): three fix rule, stopping after three attempts.
- [../verify-work/mobile-qa.md](../verify-work/mobile-qa.md): simulator, mobile `QA` and screenshots as evidence.
- [../ui-quality.md](../ui-quality.md): dark mode, layout and accessibility on small screens.
