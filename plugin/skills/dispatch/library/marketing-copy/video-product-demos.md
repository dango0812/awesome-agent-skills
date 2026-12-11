# Product demo videos, scripted recordings and code-rendered films

Two repeatable ways to make product videos without a human recording session: a scripted in-app recording that drives the live app in a headless browser with captions, a visible cursor and optional narration, and a library of code-rendered films built from real interface snapshots that stays accurate as the product changes.

Keywords: product demo video, demo recording, scripted demo, playwright recording, feature walkthrough, launch film, hero video, code rendered video, dom snapshot, narration timing, demo checklist, 제품 데모 영상, 기능 시연 영상, 자동 녹화, 워크스루 영상, 런칭 영상, 히어로 영상

## Which format

| Situation | Format |
|---|---|
| A feature flow re-recorded every release | Scripted in-app recording |
| A personality-led narrated walkthrough | Live screen recording |
| A homepage hero or launch video with motion design | Programmatic video over screen captures, or code-rendered films |
| A talking-head explainer with interface cutaways | Avatar plus screen recording ([video-production.md](video-production.md)) |
| A sales demo for one prospect | Live recording or an interactive demo tool |
| A library of walkthroughs that must stay accurate | Code-rendered films |

Scripted recording pays off when the interface changes often, runs must be identical, the demo must run on a local or staging build before launch, or several flows need one branded look. Skip it for a one-off that takes a person ten minutes. Code-rendered films cost an upfront kit that pays back from about the third or fourth video.

## Scripted in-app recording

Gather first. The audience (prospects, customers, developers, internal QA), which sets caption tone and pace. The entry URL and a one-line-per-scene list, which doubles as the captions. Auth state (a seeded user with programmatic login or injected cookies). Narration, silent with subtitles by default. Brand details (app name, a public demo domain for a fake address bar, title-card colors, logo).

Steps.
1. Run the app at a stable local address and click through the flow once in a real browser.
2. Install a headless browser automation tool and a video tool (for example Playwright and ffmpeg).
3. Create the browser context with the viewport and recording size equal (1280 by 800 is a good default), content security policy bypassed so overlays are not blocked, certificate errors ignored for self-signed local certificates, and an init script injecting the overlay (subtitle bar, step badge, fake cursor) on every page. Record the start time, since every subtitle logs its offset from it for narration later.
4. Wrap each scene in a step helper that shows the caption and logs the step, text and offset, waits for narration, runs the actions, and on failure saves a screenshot named for the step. Keep captions about 50 to 80 characters, show a "step N of total" badge, reset backend state at the top, and use explicit waits rather than fixed sleeps.
5. Make the cursor visible. Automation clicks show no pointer, so inject a cursor and wrap clicks and fills in helpers that scroll the target into view, animate the cursor to its center over about 500 ms, show a ripple, then act. Keep targets above the subtitle bar.
6. Add a title card (logo or wordmark on the brand background, held at the start, doubling as the thumbnail) and a separate rendered browser frame showing the public demo domain stacked above the recording, which keeps the local address out of the video.
7. Export. Save the timings as a sidecar file, stack the frame and recording into an MP4, trim the blank first-paint frames (start about 150 ms before the first subtitle), and export at the platform's aspect ratio.

```bash
ffmpeg -y -i recording.webm -i browser-frame.png \
  -filter_complex "[1:v][0:v]vstack=inputs=2" -c:v libx264 -crf 23 out.mp4
```

### Step modes keep audio and action aligned

| Mode | Order | Use for |
|---|---|---|
| Before (default) | Caption and narration finish, then the action | A click that navigates to a new page |
| During | Narration and action in parallel, both must finish | Filling a form, dragging, opening a menu, landing on a final state |
| After | Action, then caption | Describing a state just produced (rare) |

Before is the default because an early navigating click leaves the narrator describing the old page while the viewer sees the new one, and the whole video reads one scene off. Narration clips run 3 to 7 seconds while actions take 1.5 to 2, so one fixed mode drifts over a long demo. Clicks that open a modal you want to describe use before, hovers and menus use during.

### Local app pitfalls

- Secure, cross-site cookies are rejected over plain HTTP on hosts other than localhost (LAN addresses, custom dev domains), so the session never sticks. Use localhost or drop the secure flag for the recording run only.
- Strict style policies block inline overlay styles, so keep the policy bypass on.
- An app that crashes on boot (a missing environment variable) records a blank video silently. Check it renders first.
- Re-runs against a fixed account leave extra rows that make selectors ambiguous, so reset only the rows the demo touches.
- Some sessions export production database credentials. Pass an explicit environment with the local database to any reset or seed command, never the inherited shell environment.
- Revert recording-only config before committing.

### Optional narration

Reuse the captions as the script. Generate one clip per caption with a speech tool, cached per step. Measure real clip lengths and use them as step waits (without speech, estimate about 12 characters a second). Narrate the title card with a one-sentence intro. Mux each clip at its subtitle offset, push back any overlap, mix, and pad the video tail if audio runs longer. Keep keys in environment variables or a secret manager, never in chat or the repository.

Delivery checklist. Renders in a real browser first, session persists across pages, right mode per step, cursor visible on every click and fill, subtitles readable and never covering the active element, public domain in the address bar, a title card that works as a thumbnail, recording-only config reverted, and the MP4 handed back with a one-line summary.

## Code-rendered product films

A library of product videos (landing hero, launch films, about fifteen walkthroughs) made entirely in code with agents producing and a person giving taste feedback. One company that did this reported well under $1 of generation cost per video (as reported).

### Every frame is a function of time

Each video is a page where every frame is a pure function of `t`. A headless browser screenshots frames and a video tool encodes them. Copy changes are re-renders, frames render in parallel, and purity is mandatory (no clocks, no unseeded randomness, no state carried between frames, since workers start mid-timeline). Hide scenes with `display:none`, not hidden visibility. Camera moves, cursor paths, typing and highlights are transforms computed from `t` with springs and easing. Preview by jumping to a time with a parameter (`?t=17`). A few hundred lines of engine suffice, or use a programmatic framework built on the same model.

### Repository

Keep videos in their own private repository with a read-first agent guide (pipeline, taste rules, past mistakes), a catalog (every video, branch, length, status, where used), a brief (product truths, fictional cast, kit interface, end-card and taste rules), the engine, a parallel renderer, a mix script, captured app screens, overlays (captions, callouts, cursor, toasts, end card, third-party interface mocks) and shared music beds. Use one branch and worktree per video, keep only shared things on the main branch, and commit kit fixes separately so they can be cherry-picked. Commit each video's web encode, poster, captions file and a variant note (script, timings, chapters, claim checks, docs-versus-interface discrepancies), ignoring masters. Every reviewer note and agent mistake becomes a one-line rule in the guide, which is what makes the tenth video right first time.

### Capture the real interface

1. Run the app on a seeded database of fictional data with one consistent cast (a main user, four or five contacts, a fictional company), using local emulators for third-party services.
2. Visit each needed screen and state and save the rendered page with inlined styles as a standalone snapshot plus a reference image.
3. Derive missing states from the nearest snapshot by editing it to match the real component source. Never invent interface.
4. Audit every snapshot for leaks before committing (real names, emails, avatars, keys, the machine's timezone and locale), since committed leaks live in history.

### Script for accuracy

Read the docs page and the app source. Every label, button and step must match the product. When docs and interface disagree, the interface wins, so log the discrepancy and fix the docs later (a steady source of docs fixes and bug reports). Check claims in code. Keep product truths in the brief (platforms, trial terms, what is early access). Walkthroughs open with a one to two second product payoff, then numbered steps with one caption each, one result shot and a minimal end card. Hero and launch openers say what the product is in the first line, offered as several candidates for the reviewer to pick.

### Starter taste rules

- Openers light and product-native, reaching the payoff within about two seconds, no dark gradients, fake badge icons or captions over blurred clutter.
- No recaps in words or montage.
- End cards with a centered logo lockup, one line and a quiet URL, landing cuts with one call to action at most.
- Body text at least 20 pixels at 1080p, no wide shot of unreadable interface for more than about a second, no words cut at frame edges, captions settled at least 0.4 seconds before the click they describe.
- No long crossfades between busy screens, use a cut, a camera push or a short blur.

### Audio, render and review

Generate two or three takes per narration line with style instructions and one voice per format, and have an audio-capable model score pacing, mispronunciations, stress and clipped endings, then verify by ear. Use one music bed per format, cutting or looping at phrase boundaries found by beat detection, since music models ignore requested lengths. Duck music under the voice and normalize to about −14 LUFS integrated and −1.2 dB true peak. Agents cannot listen, so flag endings and loop points for a human.

Split frames across workers, encode a high-quality master (CRF around 12) and a web copy (around 20), add screenshot timeouts and retries, support rendering a sub-range, and on shared machines cap workers and stop only your own processes by ID.

Review by sampling frames into two-by-two contact sheets and looking yourself, zooming into captions, edges and data. A video-capable model can check timing and caption order, but treat its reports as hints, since judges report glitches that are not there. Check claims against code, fictional cast only, no leaks, legibility and the end card, and hand the reviewer the files with the discrepancy list.

Once the kit exists, run one subagent per video in its own worktree with the brief, the relevant docs page and an instruction to read the guide first, each reporting back its file and discrepancies, with a coordinator merging kit fixes and uploading.

### Publish and measure

Host on a clean player without recommendations and with captions rather than embedding a video site, record asset IDs, keep tokens in environment variables, and make upload scripts surface errors (a silently swallowed plan limit is a missing video). Lazy-load players in the app and docs. On a landing hero, track click, start, progress, completion and close by video ID. Do not test the hero video on overall sign-ups, since only visitors who press play can be affected and the test is underpowered. Compare cuts on watch-through and viewer-to-sign-up rate ([measure-ab-testing.md](measure-ab-testing.md)). Some video sites keep uploads from unaudited automated projects private, so upload through the site's studio and read back every field before scheduling.

| Mistake | Rule |
|---|---|
| Invented interface | Real snapshots only |
| A claim the product does not make | Check claims in code |
| A tagline the company does not use | Offer options, record the pick |
| A real timezone in a snapshot | Audit before committing |
| Agents killing each other's renders | Stop only your own processes |
| A judge model inventing glitches | Verify against frames |
| An upload script swallowing an error | Surface interface errors |

## Related

- [video-production.md](video-production.md), video production, choosing the overall approach.
- [video-editing.md](video-editing.md), edit structure, cut rhythm and edit specs.
- [launch-strategy.md](launch-strategy.md), launch film, where launch videos fit.
- [cro-onboarding.md](cro-onboarding.md), walkthrough, in-app guidance that videos support.
