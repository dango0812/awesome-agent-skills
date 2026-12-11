# Popups, slide-ins and banners

Decide whether a popup will help or annoy and build ones that convert, covering purpose, triggers, popup types, design, copy, frequency and targeting, privacy and accessibility, search engine rules on interstitials, measurement, strategies by business type and experiments.

Keywords: popup, modal, exit intent, slide in, sticky bar, announcement banner, email capture popup, popup trigger, scroll trigger, frequency capping, intrusive interstitial, popup copy, 팝업, 모달, 이탈 의도 팝업, 슬라이드인, 띠배너, 이메일 수집 팝업, 노출 빈도 제한

Forms and pages outside popups belong to [cro-forms.md](cro-forms.md) and [cro-page.md](cro-page.md). Fix the core page before reaching for a popup.

## First understand

The purpose (email or newsletter capture, lead magnet delivery, discount, announcement, exit save, feature promotion, feedback), the current state (existing performance, triggers, complaints, mobile experience) and the traffic (sources, new versus returning, page types where shown). Ask what incentive is available, any compliance requirements, and the mobile and desktop split.

Headless default: propose one click-triggered or scroll-triggered popup tied to the page topic, capped at once per session with a 7 to 30-day rest after dismissal, and no full-screen mobile overlay.

## Principles

Timing decides everything: too early interrupts, too late misses, the right moment offers help when it is needed. The value must be obvious, immediate, relevant to the page and worth the interruption. Respect people: easy to dismiss, no traps or tricks, remembered preferences, no ruined experience.

## Triggers

| Trigger | Notes | Good for |
|---|---|---|
| Time | Not after 5 seconds; 30 to 60 seconds shows real engagement | General visitors |
| Scroll | Usually 25 to 50 percent depth ("halfway through, get more like this") | Articles and long content |
| Exit intent | Cursor heading to close or leave; on mobile use back button or scroll-up signals instead | Shops, lead generation |
| Click | The visitor opens it, so no annoyance ("download the guide" opens the form) | Lead magnets, gated content, demos |
| Page count or session | After several pages, signalling research ("comparing options? here is a summary") | Multi-page journeys |
| Behavior | Cart abandonment, pricing page visits, repeat visits | High-intent segments |

## Types

- Email capture. A clear reason beyond "subscribe", the specific benefit, one email field, maybe an incentive. Headline as a benefit or curiosity hook, subhead on what they get and how often, a specific button ("get weekly tips").
- Lead magnet. Show what they get (cover or preview), a concrete promise, minimal fields, instant delivery ([cro-lead-magnets.md](cro-lead-magnets.md)).
- Discount. A clear amount (10 percent, 20 dollars, free shipping), a deadline, one use per visitor, an easy-to-apply code ([offers-design.md](offers-design.md)).
- Exit intent. Acknowledge they are leaving, offer something different from the entry popup, answer a common objection, give one last reason ("before you go", "forget something?", "questions? chat with us").
- Announcement banner. Top of page, one message, dismissible, linking to more, and time-limited rather than permanent.
- Slide-in. From a corner or the bottom without blocking content, easy to dismiss or minimize; suits chat, support and secondary actions.

## Design

Hierarchy runs headline, offer, form or button, close option. On desktop about 400 to 600 pixels wide and never the whole screen; on mobile full-width at the bottom or centered, not full screen, with space to close. Keep a visible close button (top right by convention) big enough to tap, plus a "no thanks" link and click-outside closing; people who cannot find the close button often leave the site entirely. Mobile cannot detect exit intent, full-screen overlays feel aggressive, and bottom slide-ups work well with large targets and easy dismiss gestures. Images are optional: a product preview, or a face for trust, kept light for speed.

## Copy

Headlines: benefit ("get x in y time"), question ("want x?"), command ("do not miss x"), proof ("join x people who"), curiosity ("the one thing this audience gets wrong about x"). Subheads expand the promise, answer an objection ("no spam, ever") or set expectations ("weekly tips, five minutes"). Buttons in first person and specific ("get my discount", "send me the guide", "claim my 10 percent off") instead of "submit" or "subscribe". Decline options stay polite ("no thanks", "maybe later") and never guilt the reader ("no, I do not want to save money") ([psychology-principles.md](psychology-principles.md)).

## Frequency and targeting

Show at most once per session, remember dismissals in a cookie or local storage, wait 7 to 30 days before showing again. Target new and returning visitors differently, match the message to the traffic source and page type, and exclude converted and recently dismissed visitors. Keep popups out of checkout and conversion flows, and match the offer to the page.

## Privacy, accessibility and search

Use clear consent language with a privacy policy link, never prechecked opt-ins, and honor unsubscribes. Make popups keyboard navigable (tab, enter, escape), trap focus while open, work with screen readers, keep sufficient contrast and never rely on color alone. Search engines penalize intrusive interstitials, especially on mobile: cookie notices, age checks and reasonable banners are fine, but a full-screen popup before content on mobile is not.

## Measurement

Track views, form focus, submission attempts, successful submissions, close button clicks, outside clicks and escape presses. Report impression rate, conversion rate (impressions to submissions), immediate close rate, engagement before closing and time to close. Rough benchmarks from the source: email popups convert about 2 to 5 percent, exit intent 3 to 10 percent, click-triggered 10 percent or more because visitors self-select (unverified).

## Output

For each popup give type, trigger, targeting, frequency, copy (headline, subhead, button, decline) and design notes including mobile. When recommending several, list each one's purpose, trigger and audience plus conflict rules so they never overlap. Add test hypotheses with expected outcomes.

## Strategies by business

- Shops. Entry or scroll first-purchase discount, exit intent with a bigger discount or reminder, cart abandonment prompt.
- Business software. Click-triggered demo and lead magnets, scroll-triggered newsletter, exit intent trial reminder or content offer.
- Media. Scroll-triggered newsletter after engagement, page-count subscribe prompt, exit intent "do not miss future pieces".
- Lead generation. Time-delayed list building, click-triggered magnets, exit intent final capture.

## Experiments

- Placement. Top bar versus below-header banner, sticky versus static, full-width versus contained, countdown or not; center modal versus corner slide-in, full-screen versus small, bottom bar versus corner; sizes on desktop and mobile; left versus right corner.
- Triggers. Exit intent versus 30-second delay versus 50 percent scroll; delays of 10, 30 or 60 seconds; scroll depth of 25, 50 or 75 percent; page count; specific page visits; return versus new visitors; referral source; button versus link triggers; in-content versus sidebar triggers.
- Messaging. Attention-grabbing versus informational headlines; "limited-time offer" versus "new feature" framing; urgency versus value; headline length; button text and color; one versus two buttons; decline tone; countdown timers (only for real deadlines); images or not; product preview versus generic imagery; proof inside the popup.
- Personalization. Content by visitor data, industry or pages viewed; progressive profiling across visits; segments by source and engagement; converted visitors excluded.
- Frequency. Once per session versus once per week, the rest period after dismissal, dismiss behaviors, and escalating offers across visits.

## Related

- [cro-lead-magnets.md](cro-lead-magnets.md), email capture popup, what to offer in exchange.
- [cro-forms.md](cro-forms.md), popup copy, the form inside the popup.
- [lifecycle-email-sequences.md](lifecycle-email-sequences.md), email capture popup, what happens after signup.
- [measure-ab-testing.md](measure-ab-testing.md), popup trigger, testing variations.
- [psychology-principles.md](psychology-principles.md), exit intent, persuasion without manipulation.
