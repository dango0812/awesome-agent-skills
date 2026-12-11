# Releasing an Apple platform app

How to take an iOS, iPadOS or macOS app from a repository to TestFlight or App Store review with fastlane, with one authorization up front, signing and upload keys handled safely, and every upload and submission guarded so a retry never sends twice.

Keywords: app store, app store connect, testflight, ios release, apple release, fastlane, gym, pilot, deliver, xcode archive, ipa upload, code signing, api key, app review, build number, store screenshots, app icon, 앱스토어, 앱 스토어 출시, 테스트플라이트, 아이폰 앱 배포, 패스트레인, 앱 심사, 코드 서명, 빌드 번호

## When to open this

- The ship target is an Apple platform app. The repository has an `.xcodeproj` or `.xcworkspace`, or a Swift package with an app product.
- The request is to put a build on TestFlight, submit to App Store review, or update the store listing.

Read this before any branch or preflight step. A store release is its own path, not a repository landing. The branch, commit and PR steps of the rest of this card apply only when the request also asks to land code. A clean working tree on the base branch is a normal place to archive and upload from. Never abort a store release because of which branch you are on. Do record the exact commit you built, and offer to tag it, see [release-versioning-changelog.md](release-versioning-changelog.md).

The facts about Apple's tools below come from fastlane's and Apple's documentation and from a source that ran many real releases. Nothing here was run when this was written, which is Windows. Treat command names and option names as (not verified here) and check them against the installed fastlane version.

## The toolchain

One tool runs the whole release, fastlane, installed on the machine (`brew install fastlane`, or as a Ruby gem).

| fastlane tool | Job |
|---|---|
| `produce` | Creates the app record and bundle ID in App Store Connect |
| `cert`, `sigh` | Create the distribution certificate and the App Store provisioning profile |
| `gym` | Archives and exports the signed Release build as an `.ipa` |
| `pilot` | Uploads to TestFlight, manages testers and groups |
| `deliver` | Uploads metadata and screenshots, attaches the build, submits for review |
| `frameit` | Puts screenshots into device frames |
| `spaceauth` | Signs in to Apple and caches the session |

When the release is authorized and fastlane is missing, install it with a one-line note rather than a question. Do not install other App Store command line tools. The release adds no dependency to the user's project.

### Without a Mac

Archiving, signing and the binary upload need Xcode, which runs only on macOS. No tool gets around that. On Windows or Linux, say so plainly, then run exactly those legs on a macOS CI runner, such as a GitHub Actions job with `runs-on: macos-latest` running the same `gym` and `pilot` or `deliver` commands, with the upload key stored as a CI secret. Sign-in, key creation, metadata, screenshots, pricing and the submission decision are plain API work and stay on the user's machine. Never claim the whole release is impossible without a Mac, and never pretend the build leg works without one. Pipeline setup is in [ci-pipelines.md](ci-pipelines.md).

## One authorization moment

Plan for at most two routine questions. A real blocker, such as a safety issue or a documentation risk, still stops the run for a decision. Authorization is not a waiver for those.

The first question, up front, covers everything below in one breath.

1. Membership. Confirm the user has a paid Apple Developer Program membership. It costs US$99 a year, and both TestFlight and the App Store require it.
2. Authorization for this release.
3. Price, once per app ever. Free, or paid and at what price. Ask inside this same question, never as a separate interruption. Check the project's notes first in case it was already settled, and record the answer there so no later release asks again. A paid answer comes with the honest note that nothing sells until the one-time Paid Apps agreement with banking and tax is signed. Never default the price silently. Once users have an app for free, charging later is a different launch.
4. App Review contact details. Name and email can come from the Apple ID and the git config. Ask for the phone number here, once, and record it. These are metadata, not a gate to announce mid-run.
5. Sign-in, when needed. The user runs `fastlane spaceauth -u <apple-id>` through the host's interactive command path, so their password and the two-factor code go straight to Apple. In Claude Code that means the user types it with the `!` prefix. A separate terminal is the fallback only when the host has no interactive path. Keep the printed session token out of the transcript. The cached cookie under `~/.fastlane/spaceship/` is what fastlane uses. Never store, echo or log the password or the token. When the session expires, the same one command renews it.

If an upload key already exists on disk (see below) and no new app record is needed, skip the sign-in entirely. Repeat releases of the same app then need no sign-in at all.

The second question happens only if preflight finds the icon or screenshots missing. See store assets.

After blockers clear, tool installs, upload, storefront updates and submission proceed under the authorization without further questions. Do not ask which auth method to use, which tool to pick, or for step-by-step confirmation.

No membership. Stop the App Store path. The user can enroll at developer.apple.com themselves. It is a purchase, and activation can take a day or two. Be honest about the free account's limit. It can install on the user's own devices from a personal team, the install expires after 7 days, and there is no TestFlight and no App Store.

Headless with no recorded authorization, do the read-only preflight, then stop before any sign-in, upload or submission and report what is ready and what needs a person.

## Documentation check, read-only

Before archive, upload or submission, run the docs audit from [documentation-release.md](documentation-release.md) in read-only mode against the commit you will build, even on the base branch. It edits nothing and runs no git command that changes state. Resolve blockers or get the owner's named exception for the documentation risk. Report the outcome (updated, current or blocked, with any exception) in the final report.

## Release preflight

Check before archiving. Fix what you are allowed to fix. Report the rest as blocking findings.

- Signing. A development team is set on the app target. When no distribution certificate or App Store profile exists, `cert` and `sigh` create them.
- Versions. A marketing version users should see (`CFBundleShortVersionString`, the `MARKETING_VERSION` build setting) and a build number (`CFBundleVersion`, `CURRENT_PROJECT_VERSION`) strictly greater than any build already uploaded for that version. fastlane's `latest_testflight_build_number` and `increment_build_number` actions help here.
- Dependencies. `xcodebuild -resolvePackageDependencies` succeeds. If a `Podfile` or `Cartfile` exists, its install step ran and the lockfiles are current.
- Store validation blockers.
  - A complete app icon including the 1024 by 1024 marketing icon. Recent Xcode versions can derive every size from that one image.
  - A launch screen.
  - A usage description string for every privacy-gated API the app touches, such as camera, location, contacts or tracking.
  - The required privacy manifest (`PrivacyInfo.xcprivacy`) where the app or its SDKs use APIs Apple requires reasons for.
  - The export compliance answer, `ITSAppUsesNonExemptEncryption` in `Info.plist`.
  - A sensible deployment target.

## Store assets

Only when preflight finds the icon or screenshots missing, ask once. This is the second and last routine question. First check the project's notes for a settled choice, such as "defer screenshots" or "TestFlight only", and apply it silently. Record the answer so no later run asks again. The user changes it by saying so, not by being asked again.

Build the options from a live check of what is installed at the moment you ask, never from memory.

- App icon. An icon generator that uses the user's own image generation key, producing the single 1024 by 1024 image.
- Marketing screenshots, free and local. A screenshot layout tool, if one is installed, filled with simulator captures and short benefit headlines, exported for every required iPhone size. Marketing-grade screenshots do not need an image generation key. Never claim they do while such a tool is available.
- Plain frames, free and local. Capture the built app in the simulator and frame the shots with `frameit`. The minimal option.
- Generated marketing screenshots. Only this option needs the user's own image generation key. If a dedicated tool for it is installed, follow its workflow.
- Files the user supplies. Always valid. Check the dimensions and move on.

Assets that already exist skip this entirely. At the end, say what was generated.

## Archive and upload

1. Archive and export the signed Release build with `gym`. It drives `xcodebuild` with the signing from preflight. A project with special archive needs may call `xcodebuild archive` directly. Either way the result is an App Store signed `.ipa`.
2. Guard the upload so it never runs twice. Keep a small release log outside the repository, for example in the user's state folder. Before running `pilot` (TestFlight) or `deliver` (App Store), append the key `appstore.upload.<bundle-id>.<build>`. If the key is already there from an earlier run that crashed or was retried, treat the upload as possibly done and do not run it again. Check App Store Connect for that build first (`fastlane pilot builds` lists them). Never re-upload on doubt.
3. Every credential stays in files or environment variables. The cached session, the upload key and its JSON file never go on a command line, never get echoed, never get committed.
4. Do not ask the user for an app-specific password as a first step. Use an App Store Connect API key.

### Why an API key, and where it comes from

Apple's binary upload tool, Transporter (`iTMSTransporter`), which `pilot` and `deliver` call for the `.ipa`, does not accept the web session. It takes only an App Store Connect API key or an app-specific password. Apple's error `-22938`, "Sign in with the app-specific password", is Transporter saying exactly this.

The source this file restores creates the key from the signed-in session, with no extra step for the user. Through fastlane's bundled spaceship client, which reuses the cached session, it calls App Store Connect's internal web endpoint for keys. This is not the public App Store Connect API and could change without notice (not verified here).

- Create the key scoped to the one app being released, not to all apps, with the App Manager role. The request is a JSON:API body of type `apiKeys` with a nickname such as `release-upload`, `allAppsVisible` false, roles `APP_MANAGER`, key type `PUBLIC_API`, and an `apps` relationship holding the App Store Connect app id. Find the app id in `produce` output or by looking the app up by bundle id. A key with no app attached can see nothing, and uploads fail with a permissions error. An all-apps key would be standing power over every app on the team, a needless risk if the machine is ever compromised.
- Create the key only after the app record exists, so `produce` runs first for a new app.
- Fetch the key's private key once, right after creation. It is base64 of the complete PEM file and can only be downloaded at creation. Decode it exactly once and write it to `~/.appstoreconnect/private_keys/AuthKey_<key-id>.p8` with mode 0600.
- Read the issuer id from the session information.
- Save the key id, issuer id and key content as a fastlane API key JSON file with mode 0600, and pass it to `pilot` and `deliver` with `api_key_path` from then on.

```json
{
  "key_id": "<KEY_ID>",
  "issuer_id": "<ISSUER_ID>",
  "key": "-----BEGIN PRIVATE KEY-----\n<PLACEHOLDER>\n-----END PRIVATE KEY-----",
  "in_house": false
}
```

The key does not expire, so later releases of the same app skip sign-in. Releasing a different app means adding that app to the key's `apps` relationship, or creating a new app-scoped key, since the key is deliberately not all-apps. The session is needed only for `produce` (Apple's public API cannot create app records), for adding an app to the key, and for creating a key again if it is ever revoked.

The documented route, for teams that prefer it, is that an Account Holder or Admin creates a team API key in App Store Connect under Users and Access, Integrations, downloads the `.p8` once, and gives you the key id and issuer id through a file. The agent never drives a browser to create any credential.

### When an upload or call fails

1. Quote the error exactly.
2. Classify it before touching credentials. It is an authentication failure only when it says so, such as 401 or 403, an invalid or expired session, "sign in", or Apple's own words about an app-specific password. An unexpected response, a missing or invalid attribute, a validation or precheck error is a metadata problem. Fix the payload and retry from the command line. For example, newer age rating questions (attributes such as `lootBox`, `ageAssurance`, `parentalControls` and `messagingAndChat` in the file passed as `app_rating_config_path`) must be answered (not verified here). Treating a metadata error as a credential problem wastes the user's time.
3. For a real upload authentication error, escalate in this order.
   1. No key on disk means the key step was skipped. Create the key from the session as above and retry with `api_key_path`.
   2. Creating the key fails with a session error. Ask the user to sign in again with the same `fastlane spaceauth -u <apple-id>` moment, create the key, retry.
   3. A fresh session still cannot create a key because the Apple ID is not an Admin or the Account Holder on the team. Only now does the app-specific password path open, and only as self-service. The user generates the password on any device and enters it through the host's masked prompt into the macOS keychain with `fastlane fastlane-credentials add --username <apple-id>`. Then retry the upload.
4. Never use a browser, driven or by hand, for App Store Connect, the Apple ID or any credential in this flow. The only browser steps that exist are the web-only items at the end.

## Storefront and submission

1. `produce` already made the app record and bundle ID. Never call the app record a manual step.
2. Pricing. Apply the price settled at authorization through the App Store Connect API's price schedule endpoint (`POST /v1/appPriceSchedules`), using the session or the key. The source found fastlane's `price_tier` option broken against the current API, failing with "'prices' is not a relationship on 'apps'". Do not route pricing through it, and do not call that failure an account problem (not verified here).
3. `deliver` handles the rest of the listing. Description, keywords, localizations, screenshots per device size, attaching the uploaded build, and Submit for Review.
4. A TestFlight round with testers, when the user asked for one, goes through `pilot`, which manages groups and testers.
5. Guard the submission the same way as the upload, with the key `appstore.submit.<bundle-id>.<version>`. On doubt, check App Store Connect before running it again.
6. Check review status from the command line or the API afterwards. Review usually answers within a day or two. Report that and close the run. The review outcome is not something this run can wait on.

### Web-only steps

Only two things ever need the web.

- Buying the Apple Developer Program membership, which is a precondition, not a release step.
- For paid apps only, the one-time Paid Apps agreement with banking and tax in App Store Connect.

A free app needs no browser at any point. For those two items, the user completes them. Offer a short checklist.

### Sending a build to someone else

When a TestFlight build goes to someone trying a first version, not to the person running the release, send the invitation only after the build passes a first-use check. The message names the build they will get and its known defects. See [../verify-work/mobile-qa.md](../verify-work/mobile-qa.md).

## The closing report

- What was built, from which commit, with which marketing version and build number.
- What was uploaded and submitted, each with its guard key.
- The documentation check outcome.
- Store assets generated, if any.
- What needs a person, if anything.
- One line, once, about the standing credential the release created. For example, "This release created an App Store Connect API key named release-upload, scoped to this app, which stays for future releases. Revoke it any time in App Store Connect under Users and Access, Integrations, or delete the local key file." This is the only place the key is mentioned to the user. Without it, they would never know a lasting credential now exists on their account and their disk.

## Headless defaults

| Question | Default |
|---|---|
| Authorization not recorded | Read-only preflight, then stop before sign-in, upload or submission |
| Price not settled | Stop and ask. Never default it |
| Screenshots missing, no settled choice | Stop the App Store submission. A TestFlight upload can still proceed if authorized |
| Not on a Mac | Report the build legs for a macOS runner and do the rest |
| Upload guard key already present | Do not upload. Check App Store Connect and report |

State each default you used in the report.

## Common mistakes

- Aborting a store release because the tree is on the base branch.
- Asking for an app-specific password before trying an API key.
- An all-apps key when one app is being released.
- Treating a metadata validation error as a login problem.
- A build number equal to one already uploaded.
- Re-running an upload after a crash without checking App Store Connect.
- Passing a key or password as a command line argument, or committing the key file.

## Related

- [release-versioning-changelog.md](release-versioning-changelog.md) shares "version". Choosing and tagging the release version.
- [documentation-release.md](documentation-release.md) shares "release docs". The docs audit run read-only before upload.
- [ci-pipelines.md](ci-pipelines.md) shares "macos runner". Running the build legs in CI.
- [destructive-command-guardrails.md](destructive-command-guardrails.md) shares "publishing". Actions that reach people need a yes.
- [land-and-deploy.md](land-and-deploy.md) shares "release". The landing path when code must merge too.
- [../verify-work/mobile-qa.md](../verify-work/mobile-qa.md) shares "testflight". Checking a build before someone else tries it.
