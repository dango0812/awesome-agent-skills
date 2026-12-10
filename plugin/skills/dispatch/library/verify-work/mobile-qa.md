# Mobile QA

How to `QA` an iOS or Android app on simulators, emulators and real devices, what to check that a desktop never shows, how an agent can drive a device through a debug-only bridge, and how to report what could not be checked.

Keywords: mobile qa, ios qa, android qa, iphone, ipad, simulator, emulator, real device, xcode, simctl, devicectl, adb, xcuitest, dynamic type, font scale, dark mode, deep link, push notification, permissions, rotation, offline, debug bridge, 모바일 테스트, 모바일 qa, 아이폰 테스트, 안드로이드 테스트, 시뮬레이터, 에뮬레이터, 실기기 테스트, 앱 테스트

## Which target proves what

| Target | Good for | Cannot show |
| --- | --- | --- |
| A desktop browser at phone width | Layout of a mobile web page | Touch, the real keyboard, safe areas, real browser engines, performance |
| iOS Simulator or Android Emulator | Flows, layout on many sizes, text size, dark mode, locale, deep links, most permissions, quick runs | Real performance and memory, camera, many sensors, push on older setups, real network radios, battery, thermal limits |
| A real device | Everything a user feels, gestures, speed, camera, push, biometrics, real network | Only what you have devices for |

Report which target each result came from. A pass in a simulator does not prove the real device, and a desktop browser at 375 pixels is not a phone. When a real device is still needed, say for what.

The commands on this page cannot run on the Windows machine where this library was checked. The `adb` subcommands were checked against `adb help` from Android platform tools 37, but with no device attached. Nothing here was run on a simulator or device; treat the commands as starting points and check them with the tool's own help.

## The mobile checklist

Run this on top of the normal `QA` pass in `qa-process.md`.

### Install and launch
- A fresh install, and an upgrade over the previous released version with its data in place. Data migrations break here.
- First launch with no network.
- Cold start after the app was killed, and warm start from the background.

### Lifecycle
- Send it to the background in the middle of a flow and bring it back. State, timers and half-filled forms survive.
- Kill it in the middle of a flow and relaunch. State is restored or cleanly reset, never half done.
- An interruption, such as a call, an alarm, or a system dialog, during a payment or upload.

### Permissions
- Each permission granted, denied, and granted then revoked in the system settings while the app is in the background.
- The app explains why before asking, and works in a reduced way when denied.

### Screens and input
- Small and large phones, and tablets if supported. Rotation, if supported, in the middle of a flow.
- Safe areas, the notch or dynamic island, the home indicator, and the gesture bar.
- The keyboard never covers the field being typed in or the submit button.
- Largest text size, such as Dynamic Type at the accessibility sizes on iOS or a font scale of 1.3 or more on Android. Text wraps, nothing is cut off.
- Dark mode, and high contrast where supported.
- Right to left and long translations. See `worst-case-inputs.md`.

### Network
- Offline, a slow connection, and losing the network in the middle of a request. Retries, queued actions and error messages.
- Switching between Wi-Fi and cellular.

### Entry points
- Deep links and universal or app links, with the app closed, in the background and open, signed in and signed out.
- Push notifications tapped with the app closed and open, and the screen they land on.
- Widgets, share sheets and shortcuts, if the app has them.

### Accessibility
- VoiceOver on iOS and TalkBack on Android through the main flow. Every control has a label, and the reading order makes sense.
- Touch targets of at least 44 by 44 points on iOS and 48 by 48 dp on Android, as the platform guidelines recommend.

### Builds
- Test the build type that ships. Debug builds hide problems that release builds show, such as code stripping, obfuscation and missing entitlements.
- Never replace an installed production or store build on someone's device for testing. Use a separate bundle id or application id and non-production entitlements so a `QA` build can sit next to it.

## iOS Simulator commands

Not run here. These are standard `xcrun simctl` subcommands on a Mac with Xcode.

```bash
xcrun simctl list devices available
xcrun simctl boot "iPhone 16"                       # or a device UDID
xcrun simctl install booted path/to/App.app
xcrun simctl launch booted com.example.app
xcrun simctl openurl booted "myapp://orders/42"      # deep link
xcrun simctl io booted screenshot shot.png
xcrun simctl io booted recordVideo run.mov            # Ctrl+C to stop
xcrun simctl ui booted appearance dark
xcrun simctl ui booted content_size accessibility-extra-extra-extra-large
xcrun simctl privacy booted grant photos com.example.app
xcrun simctl push booted com.example.app payload.json
xcrun simctl location booted set 37.5665,126.9780
xcrun simctl status_bar booted override --time 9:41   # tidy screenshots
xcrun simctl spawn booted log stream --predicate 'process == "MyApp"'
xcrun simctl erase "iPhone 16"                        # wipe to a fresh state
```

Running the app's `UI` tests on a simulator.

```bash
xcodebuild test -scheme MyApp -destination 'platform=iOS Simulator,name=iPhone 16'
```

A real device over `USB` on recent Xcode uses `devicectl`.

```bash
xcrun devicectl list devices
xcrun devicectl device install app --device <UDID> path/to/App.app
xcrun devicectl device process launch --device <UDID> com.example.app
```

With more than one device connected, always pick one by id. Never guess.

## Android commands

Subcommands checked against `adb help`; not run on a device here.

```bash
adb devices                                     # pick one with -s <serial> when several are listed
adb install -r app-debug.apk                    # -r keeps the data, an upgrade
adb shell am start -n com.example.app/.MainActivity
adb shell am start -a android.intent.action.VIEW -d "myapp://orders/42"
adb exec-out screencap -p > shot.png
adb shell screenrecord /sdcard/run.mp4          # Ctrl+C, then adb pull /sdcard/run.mp4
adb logcat -v time                              # add a filter for your tag
adb shell pm grant com.example.app android.permission.CAMERA
adb shell pm revoke com.example.app android.permission.CAMERA
adb shell pm clear com.example.app              # wipe app data for a fresh start
adb shell settings put system font_scale 1.3
adb shell cmd uimode night yes                  # dark mode, Android 10 and later
adb shell wm size 1080x1920                     # wm size reset to undo
adb shell input text "hello"
adb shell input keyevent KEYCODE_BACK
adb shell uiautomator dump /sdcard/ui.xml       # the current screen's view tree
adb reverse tcp:3000 tcp:3000                   # the device reaches a dev server on your machine
```

Instrumented `UI` tests run with the project's Gradle task, commonly `./gradlew connectedAndroidTest`.

## Driving a device with a debug-only bridge

When no `UI` test harness exists and an agent needs to explore an app on a device, one approach is a small server compiled into debug builds only. Prefer an existing XCUITest, Espresso or similar harness when the project has one; a bridge is for when it does not.

### Design rules

- Debug builds only. The bridge code is linked only in the debug configuration, and release builds refuse to link it. Keep a `CI` check that builds release and fails if the bridge is present, and remove the wiring before release work.
- Loopback only on the device. The server listens on `127.0.0.1` and `::1`, never on all interfaces. The host machine reaches it through the platform's device tunnel.
- A one-use start token. On launch the app writes a short-lived token to a private file with owner-only permissions in its own temporary folder, never to the system log. The host copies it, then at once rotates to a fresh token kept only in memory, which deletes the file. A copy taken after that is dead.
- One host process per device, guarded by a lock file, so two agents cannot fight over one device. A second start finds the running one and connects to it.
- A device lock per action. Acquire it, act, release it.
- Typed state access from the source. Generate accessors from the app's observable state types for fields marked as safe to read and write, with types that map cleanly to `JSON`, such as strings, booleans, numbers, arrays, string-keyed dictionaries and optionals of these, and keys unique across the app. Stop with a clear error rather than generate a lossy accessor.
- Snapshot and restore of that state, with a schema version. A snapshot from an older build is discarded, not forced in.
- Do not commit generated bridge code unless the team builds debug without the generator; otherwise ignore it in version control and regenerate. Say which you chose.

### The loop for each step

1. Take a screenshot.
2. Read the accessibility tree.
3. Read the state snapshot.
4. Decide the next action from the screen and the test goal.
5. Take the device lock.
6. Tap, swipe, type, or write a state value.
7. Take a new screenshot, compare, and record a finding if something is wrong.
8. Release the lock.

In a demo, or whenever someone is watching, drive everything through visible taps and typing rather than state writes, so each step can be seen. Mark recordings as agent driven, such as with a small watermark.

### Known limits

- Synthesized touches can report success and still never reach a gesture recognizer, such as a drag gesture on recent iOS versions. Buttons and standard controls still respond. For gesture-driven views, expose the input handlers to the bridge in debug builds and drive them through a state write, or cover that flow with a `UI` test harness.
- A swipe that scrolls the nearest scroll view is not a drag. Custom pan and drag views need the approach above.
- The in-process accessibility tree may be empty or nearly so for some frameworks and `OS` versions. Find controls in the screenshot and tap by coordinate, and say so in the report.
- Multi-window modes on tablets may behave differently. Report what you see.

### Failure handling

| Symptom | Likely cause | Action |
| --- | --- | --- |
| Connection refused from the host process | It crashed | Restart it; the lock file keeps a second one from racing |
| A lost response to a tap, swipe or typing | The cable dropped, the app stopped or relaunched | Never replay the action blindly. Take a screenshot and check what happened first |
| The app relaunched after the host process restarted | The new process has no token and the start token was used up | Expected once; keep one host process alive for a session |
| Several devices connected | No target chosen | Choose one by its id and restart |
| A restore refused for a schema mismatch | The snapshot is from an older build | Discard it and take a new one |
| The start token could not be written | The app's temporary folder is not writable | Fix the container and relaunch |

### Reaching a device from another machine

Keep the device server on loopback. If a remote agent must reach it, expose only the host process, only on a private network interface, never on `0.0.0.0`. Check each caller's identity against an allowlist, mint short-lived session tokens, about an hour by default with a hard maximum, rate limit token requests, cap request sizes, and log every changing request with who, what and when. Grant tiers, observe, interact, change state, restore state, with observe as the default for read-only agents. Fail closed if identity cannot be checked. Network-level access rules come on top of this, never instead of it.

## Evidence tiers for apps that call outside services

Report how far each flow was proven, since a simulator can rarely complete a real payment or sign-in.

- State driven by a fixture, such as a fake provider answer.
- The provider's own screen reached, such as the real sign-in sheet.
- A real success with the outside provider in a test account.

## Mobile web

For a website on phones, start with the device emulation in `browser-checks.md`, then check a real phone browser for touch, the on-screen keyboard, safe areas and the address bar resizing the viewport. Record which phone profiles were emulated and what still needs a real device.

## Related

- [qa-process.md](qa-process.md), mobile qa, the `QA` run this checklist adds to.
- [browser-checks.md](browser-checks.md), mobile web, phone widths and device emulation in a browser.
- [screenshots-and-visual-evidence.md](screenshots-and-visual-evidence.md), screenshot, taking and reading screenshots as proof.
- [worst-case-inputs.md](worst-case-inputs.md), dynamic type, long text, locales and right to left on small screens.
- [evidence-by-claim.md](evidence-by-claim.md), evidence tiers, how far a flow was proven.
- [../ui-quality/accessibility-testing-and-audit.md](../ui-quality/accessibility-testing-and-audit.md), accessibility, screen reader and touch target checks.
- [../root-cause.md](../root-cause.md), mobile bugs, debugging a crash or a wrong state found on a device.
- [../root-cause/mobile-app-bugs.md](../root-cause/mobile-app-bugs.md), mobile bugs, debugging what mobile QA finds.
