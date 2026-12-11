# Ad platform conversion diagnostics

Diagnose conversion tracking per ad platform: Google Ads statuses, tag anatomy, the gclid lifecycle and a failure catalog ranked by how common each is; Meta diagnostics, deduplication, match quality and Conversions API requirements; LinkedIn, TikTok and Microsoft failure modes; and a cross-platform cheat sheet.

Keywords: google ads conversion status, unverified tag, tag inactive, gclid lifecycle, conversion linker, offline conversion upload, meta events manager, event match quality, conversions api requirements, linkedin insight tag, tiktok events api, microsoft uet, 구글 애즈 전환 상태, 전환 태그 오류, 메타 이벤트 관리자, 이벤트 매칭 품질, 링크드인 전환, 틱톡 이벤트 API, 마이크로소프트 UET, 광고 플랫폼 진단

Setup code is in [tracking-browser-side.md](tracking-browser-side.md); the audit procedure and report in [tracking-discrepancies-and-audit.md](tracking-discrepancies-and-audit.md). Compiled in 2026 from platform help pages and practitioner write-ups; menu names, limits and dates change, so confirm on the platform before quoting. "Very common" and similar labels are practitioner judgment, not measured rates.

## Google Ads

### Statuses (Goals, Conversions, Summary)

The status column is the most valuable single signal.

| Status | Meaning | Implication |
|---|---|---|
| Unverified | Google has never seen the tag fire for this action; normal for up to 48 hours after setup | If it lasts days: never installed, wrong ID or label, or on a page nobody reaches |
| Recording conversions | Tag seen and conversions in the last 7 days | Healthy |
| No recent conversions | Tag detected, zero conversions in 7 days | The tag works; low volume or nothing converted. Not necessarily broken |
| Tag inactive or inactive | Tag no longer seen and no conversions in 7 days; shows last-detected and last-conversion dates | Broke on a date; ask what changed on the site, container or plugins that day |
| Needs attention | Active with errors, often enhanced conversions data | Partly working; open Diagnostics |
| Misconfigured | Conversions stopped entirely because of a setup error or broken tag | The most urgent: it worked and now does not |
| Awaiting conversions | No conversions in 7 days, expected if the action is under 48 hours old, campaigns are paused or traffic is tiny | Check campaigns are running before suspecting the tag |
| Removed | Deleted, disabled or archived on purpose | Ask before recreating; a previous agency may have done it |

Tag diagnostics grade tags separately, and there are separate enhanced conversions reports (web tag, web API, leads). When someone says "diagnostics shows a problem", ask which screen. Hovering a bad status offers a troubleshoot link into Tag Assistant.

Other surfaces: auto-tagging (Admin, Account settings) must be on for gclid attribution and any offline import; the tag maintenance page can warn that redirects are losing click data; each action's count, click window (30 days by default), model and primary or secondary setting; segmenting campaign tables by conversion action shows which action produced the numbers (catches double counting); "by conversion time" columns, since conversions otherwise report against the click date.

### Tag anatomy

- IDs: `AW-` Google Ads, `G-` GA4, `GTM-` container, `DC-` Floodlight. A page with only `G-` or `GTM-` can still track Ads conversions through the container; check its contents before calling anything missing.
- Event: `gtag('event', 'conversion', {send_to: 'AW-ID/LABEL', value, currency})`, in a page-load variant (thank-you page) or a click variant with a callback before navigation.
- Container pattern: a Google Ads conversion tag (ID and label) plus a conversion linker on all pages.
- Requests that prove a conversion fired: the classic conversion ping to `googleadservices.com/pagead/conversion/{ID}/` with the label, or consent-aware first-party paths. `gcs` encodes consent (`G111` granted, `G100` denied) and `gcd` the consent mode state; `G100` on the ping means modeled at best, not recorded.

### The gclid lifecycle

1. Auto-tagging appends `gclid` at the click (`gbraid` or `wbraid` in iOS and privacy contexts).
2. It must survive every redirect to the tagged page.
3. The Google tag or conversion linker stores it in first-party cookies: `_gcl_aw` (gclid), `_gcl_gb` (gbraid and wbraid), `_gcl_dc`. The linker must run on all pages before conversion tags.
4. The conversion event reads the cookie and sends it.
5. Google keeps clicks for 90 days; offline imports for older clicks fail, and the conversion must fall inside the action's window.

### Failure catalog

Tag missing or never firing:

- Never installed, or on the wrong pages (very common): stuck unverified, spend with zero conversions. Check the landing and thank-you pages.
- Removed in a redesign, migration, theme or plugin update (very common): recording, then inactive, flatlining on a date.
- Container changes never published (very common): the tag exists only in a draft workspace; check the version history.
- Wrong conversion ID or label (common): preview shows the tag firing, Ads records nothing; compare character by character.
- Wrong account, often after an agency change (occasional): conversions land in the old agency's account.
- Performance and caching layers delaying or blocking scripts, or a content security policy (occasional): console errors, no request to the tag host.

Tag fires but misses the moment (the heart of lead-gen audits):

- The container's form submission trigger never fires on AJAX forms or with misconfigured conditions (very common). Use a thank-you page view, a visibility trigger, a vendor callback or a dataLayer push.
- Form in a cross-origin iframe (very common): the parent cannot see the submission and the frame cannot read `_gcl_aw`. Use message listeners, a vendor redirect to your own thank-you page, or a hidden gclid field plus offline import.
- The conversion fires on a page that redirects before the request completes (common): the browser kills it. Fire on the thank-you page or use the click variant's callback.
- Thank-you URL changed or the trigger condition breaks on a trailing slash or query string (very common).
- No thank-you page, only an inline message (common).
- Overcounting (common): snippet on every page, reloads with count every, a hardcoded tag plus a container tag, or a website tag and a GA4 import both primary.

Click ID chain broken:

- Auto-tagging off (common): tag verified, conversions near zero, Ads traffic shown as organic in GA4.
- gclid stripped by redirects (very common and invisible): follow each hop with a test parameter; fix with final URLs in ads or redirects that forward query strings.
- No conversion linker in a container setup (common): no `_gcl_aw`, heavy undercount, especially in Safari.
- Cross-domain journey (common): the cookie belongs to the first domain; use cross-domain linking or pass the gclid in the URL.
- gclid altered by scripts that lowercase or truncate it (rare).
- No ad click in the test path (a common false alarm): website conversions count only after an ad click, so a direct test never appears.

Consent and privacy:

- Consent mode misconfigured (very common in the EEA and UK): conversions drop 30% to 90% after a banner launch because `ad_storage` and `ad_user_data` never flip to granted; `gcs=G100` persists after accepting. Google has required `ad_user_data` and `ad_personalization` for the EEA since March 2024; stricter enforcement from mid-2025 is widely reported but not formally announced.
- Denied traffic is dropped or modeled, with Ads and GA4 modeling separately; URL passthrough recovers part of it.
- Blockers and Safari always cost something, often 10% to 30%; enhanced conversions and server sends mitigate it.

Account settings:

- Action set to secondary (very common confusion): counts only in "All conversions" and does not drive bidding. The reverse, two primaries for one event, double counts.
- Lag misread: conversions back-date to the click, recent days fill in later, processing can take up to 72 hours, GA4 imports add a day or two. Do not judge the last three days.
- Count every instead of one for leads.
- A campaign using custom goals that exclude the action.

GA4 imports: the key event was not marked, not imported, accounts not linked or data sharing off; imports count only forward. And the constant "GA4 and Ads do not match", which is not a bug ([tracking-discrepancies-and-audit.md](tracking-discrepancies-and-audit.md)). Pick one source per action and demote the other to secondary.

Offline imports and enhanced conversions:

- Upload errors: identifiers too old (over 90 days), click too recent (wait several hours), invalid conversion time (time zone bugs), unknown click (a malformed gclid, often mangled by a spreadsheet, the wrong account, or auto-tagging off at click time), conversion action not found (it must be an import-from-clicks action), unhashed or badly formatted user data (lowercase emails, phones in international E.164 format, SHA-256).
- gclid never captured into the CRM (the most common root failure): no hidden field, a field that reads only the URL and loses it on multi-page journeys (read the `_gcl_aw` cookie instead), multi-step forms dropping it.
- Enhanced conversions on but no user data mapped, broken selectors, or format errors; Tag Assistant should show hashed email and phone on the ping.
- Enhanced conversions for leads: the tag must capture hashed email or phone at submit, and later uploads must use the same normalized identifiers; terms accepted and the right action source.
- Google-hosted lead form assets count natively; leads sit in Ads for a limited time unless a webhook or CRM integration collects them. Website tags are irrelevant to them.

Phone calls: Google forwarding numbers or website call conversions with number swapping fail when the number is an image or formatted differently, when a call tracking tool swaps after Google's script, or on minimum call length filters.

Most common first: the tag or trigger never fires on the real form flow; a tag removed or a container unpublished after site changes; primary and secondary confusion; consent mode after a banner launch; a broken gclid chain; wrong ID or account; GA4 import confusion; timing misreads; duplicates; offline and enhanced conversion upload failures (rarer but the most complex per case).

Audit order: account surface (statuses, dates, primary and secondary, counts, windows, auto-tagging, campaign goals, diagnostics, segment by action), then date correlation with deploys, container versions and banner launches, then page source, then a live walk (test gclid, redirects, cookie, submit, ping and consent value), then the back end (GA4 import, CRM gclid capture, upload errors). Only then conclude that tracking is fine and the campaign is not converting.

## Meta

Diagnostics tab behavior: an issue not re-detected the next day moves from active to previously detected, so a clean tab may mean "not seen again yet". Ask the user to check previously detected too. Deduplication also fails on formatting: `ord-123` from the browser and `ord_123` from the server, or a case difference, doubles conversions while both sources look correctly configured.

Pixel anatomy: script from `connect.facebook.net/.../fbevents.js`; `fbq('init', '<id>')`, with advanced matching passing hashed identifiers as a second argument; `fbq('track', 'Lead')` or `fbq('trackCustom', ...)`, with `{eventID: '...'}` as the fourth argument for deduplication. Ground truth is a successful request to `facebook.com/tr/?id=<pixel>&ev=<event>`.

Click IDs: `fbclid` on every ad click becomes the `_fbc` cookie (written only if the pixel loads on the landing page with the parameter present), `_fbp` is the browser ID. Safari caps, blockers stripping the parameter, redirects and a banner blocking the pixel on landing all mean no `_fbc`, so the conversion arrives unattributed and return is underreported.

Failure modes:

- Base code missing or not loading (very common): no activity in Events Manager.
- Wrong pixel ID or business account (common): firing into an old agency's dataset.
- Banner blocking the pixel (very common in the EU and UK): works when you test because you accepted. Test in a private window without accepting.
- Lead never fires on submit (very common, the top lead-gen failure): only base code, a click that redirects before the request completes, iframe embeds, a selector that changed, or single-page or multi-step flows.
- New custom events blocked until the owner approves them in event blocking settings (occasional); activation takes a few minutes.
- Duplicates (very common): several installs, click and thank-you both firing, pixel and server without matching event IDs. Meta deduplicates only on event name plus event ID; case mismatches, regenerated or reused IDs break it. A healthy pair shows one row marked deduplicated in Test Events.
- Low event match quality on server events (very common): a 1 to 10 score driven, in order, by hashed email, hashed phone in E.164, `fbc`, `fbp`, IP and user agent, name and postcode, external ID. Hash personal data with SHA-256 after lowercasing and trimming. Allow a day or two after changes.
- Conversions API plumbing (common): expired token, wrong dataset ID, `event_time` older than 7 days rejected (physical store events allow longer), missing `action_source`, no user data. Use Test Events with a test event code.
- Helper extension warnings: "did not load" means the script is blocked, "activated multiple times" a duplicate, "took too long" a loss on redirect, "new domain sending data" a hijacked pixel (restrict with traffic permissions).
- Device and browser loss (structural), worst on iOS; the core argument for the Conversions API.
- Old iOS-era limits (eight events, domain verification gate) are gone; what remains is modeled and delayed iOS conversions.
- A custom event cannot be picked in Ads Manager without a custom conversion wrapper; prefer the standard Lead event.

Conversions API essentials: the standalone offline conversions API shut down in May 2025, so offline and CRM events go through the Conversions API with an action source. You need a dataset ID and access token, and each event needs `event_name`, `event_time` (within 7 days), `action_source`, `event_id` for deduplication and `user_data` with at least one identifier (email and phone hashed; `fbp`, `fbc`, IP and user agent raw).

## LinkedIn

- Insight Tag: `_linkedin_partner_id`, the insight script, `window.lintrk('track', {conversion_id})` for event conversions.
- Click ID: `li_fat_id`, added when enhanced conversion tracking is on (the default for new tags), stored in a first-party cookie for 30 days; the strongest match key after hashed email. Otherwise matching relies on a signed-in LinkedIn session through third-party cookies, which degrades badly when blocked, and non-members never match.
- Failures: tag not installed or verified (very common); wrong partner or conversion ID (common); URL rule matching (very common, the top LinkedIn cause): "exact" breaks on appended parameters, LinkedIn's own included, protocol mismatches break "starts with", and the tag can reorder parameters, so use "contains" on a stable path fragment; a conversion not attached to a campaign records nothing (common); testing pitfalls: ad preview clicks never convert, testing while signed in to the advertiser account is suppressed, and data lags 2 to 24 hours, so test through a real ad click in a private window and wait a day; overlapping "contains" rules double count; content security policy, blockers and duplicate tags (one Insight Tag per page); single-page route changes need a track call.
- Conversions API: a direct token from Campaign Manager is the small-team path; the developer portal path needs app review. Identifiers are hashed email or `li_fat_id`. Personal against work email caps B2B match rates. There is no official browser test tool; use Campaign Manager status and network checks.

## TikTok

- Pixel: global `ttq`, `ttq.load(id)`, `ttq.page()`, `ttq.track('SubmitForm' | 'Lead' | 'Contact')`, `ttq.identify({email, phone_number})`.
- Click ID: `ttclid` stored in a first-party cookie, `_ttp` browser ID, both long-lived; `ttclid` is the strongest server match signal. Same stripping risks as `fbclid`.
- Failures: base code missing or wrong ID (very common); code loaded too late so queued events drop; Lead at the wrong moment or missing parameters; first-party cookies turned off in pixel settings; advanced matching format errors (lowercase email, E.164 phone, or it is silently useless); consent and blocker loss; pixel and Events API deduplication on event ID and name within 48 hours misconfigured; token, timestamp or unhashed data errors; single-page routes needing `ttq.page()`; legacy or misspelled event names.
- Events API: self-serve token, event ID mirrored with the pixel, hashed email and phone, raw IP and user agent, `ttclid`. Test with the pixel helper extension and the Test Events and Diagnostics tabs.

## Microsoft Ads

- UET: `bat.bing.com/bat.js`, queue `window.uetq`, tag ID; custom events `uetq.push('event', action, {event_category, event_label, event_value})`.
- Click ID: `msclkid` auto-tagging on by default, stored in `_uetmsclkid`; strip risks from redirects and cross-domain hops, where it must be carried manually.
- Failures: assuming an installed tag tracks conversions (very common, the top Microsoft failure): nothing counts until a conversion goal exists; destination URL goals not matching (trailing slash, protocol, case, extensions, parameters; use "contains"); status decoder: unverified (wait 24 hours), tag inactive (no hits in 24 hours), inactive after a permission change, no recent conversions (rule not matching), recording; the UI lags up to 24 hours while the tag helper is real time; event goal matching is case-sensitive; the tag only on landing pages or removed by a theme update; container misconfiguration; duplicate tags; goals copied from Google without adjustment.
- Consent (widely missed): Microsoft has required consent signals since May 2025, and in basic mode denied conversions are lost entirely, with no modeling. Container users can pass Google consent mode through the UET tag's consent setting, which must be switched on.
- Server-side: a Conversions API with a token from the UET tag settings, still rolling out to accounts as of late 2026, taking events from the last 7 days in batches; otherwise offline imports by `msclkid`.

## Cross-platform cheat sheet

| | Meta | LinkedIn | TikTok | Microsoft |
|---|---|---|---|---|
| Beacon | `facebook.com/tr` | `px.ads.linkedin.com/collect` | `analytics.tiktok.com` | `bat.bing.com/action/0` |
| Global object | `fbq` | `lintrk` | `ttq` | `uetq` |
| Click ID and cookie | `fbclid`, `_fbc` (Safari caps apply) | `li_fat_id`, 30 days | `ttclid`, long-lived | `msclkid`, `_uetmsclkid` |
| Deduplication key | event name plus event ID | shared event ID, one rule per source | event ID plus name, 48 hours | goal level |
| Server path | Conversions API | Conversions API | Events API | Conversions API (rolling out) or offline import |
| Test tool | Test Events, helper extension | Campaign Manager status | Test Events, helper extension | UET tag helper |

Universal checks: accept against decline test on the banner; blocker loss; redirect-before-request races; iframe embeds; single-page routes; thank-you pages missing the base tag; duplicate installs; wrong account or ID; URL rule mismatches; test hygiene (private window, real ad clicks, 24-hour lags).

## Related

- [tracking-browser-side.md](tracking-browser-side.md), tag install code.
- [tracking-discrepancies-and-audit.md](tracking-discrepancies-and-audit.md), audit procedure and loss magnitudes.
- [tracking-server-side.md](tracking-server-side.md), server delivery options.
- [tracking-conversion-moments.md](tracking-conversion-moments.md), success signals.
- [ads-google-audit-checklist.md](ads-google-audit-checklist.md), Google Ads account audit.
- [ads-meta.md](ads-meta.md), Meta campaign setup.
- [ads-linkedin-b2b.md](ads-linkedin-b2b.md), LinkedIn campaigns.
