# Conversion tracking audit and mismatched numbers

Audit existing conversion tracking and explain numbers that never match: routing by symptom, verdict rules, pass, fail and unknown scoring, the quick first pass, static recon, the click ID chain, guided account checks, the report, and why GA4, Google Ads and Meta disagree (consent, blockers, Safari, cross-device, redirects, duplicates, bots, refunds).

Keywords: tracking audit, conversion discrepancy, ga4 vs google ads, numbers do not match, click id chain, gclid, consent mode, ad blockers, safari itp, duplicate conversions, spam leads, refund asymmetry, 추적 점검, 전환 불일치, 클릭 아이디, 동의 모드, 광고 차단기, 중복 전환, 스팸 리드, 환불 비대칭

The rules in [tracking-conversion-setup.md](tracking-conversion-setup.md) apply throughout: say how you know (observed, reported, inferred), diagnose before changing, and "I could not find the cause" is a valid finding. Loss figures below are compiled from vendors and practitioners in 2025 and 2026; treat vendor numbers as upper bounds and measure the account's own gap (CRM leads against platform conversions) before quoting any.

## Route on the symptom

| Symptom, in the user's words | Suspect first |
|---|---|
| "Never tracked anything" | A missing or mis-wired tag; recon the page, then classify the moment |
| "It worked, then stopped" | Date the breakage, check the platform calendar (store script removals, checkout redesigns, consent banner launch), ask what changed that week |
| "Spend and clicks, zero conversions" | The click ID chain, link by link |
| "GA4 and Google Ads do not match" | Usually nothing; read the verdict rules before digging |
| "Far too many conversions" | Duplicate senders (pixel and server without shared event IDs, a tag and a GA4 import both primary), every-versus-one counting, thank-you refreshes |
| "Leads in my inbox, platform shows nothing" | A capture gap; classify the moment, then the click ID chain |
| "Conversions record but bidding ignores them" | Primary against secondary, include in conversions, the campaign's goal setup |
| "Some come through, nowhere near all" | List every entry point before any verdict, then structural loss |
| "Ads reports leads, sales says junk" | The wrong moment, probably clicks or validation rather than confirmed success |
| "In GA4, but the campaign gets no credit" | Attribution loss; the click ID chain first |
| "Revenue is wrong" (stores) | Value integrity: tax and shipping, currency, refunds never adjusted |
| "Meta return looks far better than Google" (stores) | Windows differ, and refunds exist only on Google's side |
| "Plenty of leads, few customers" | Optimizing on form fills; feed CRM outcomes back ([tracking-server-side.md](tracking-server-side.md), after the lead) |

## Verdict rules

Apply before reporting anything.

- Normal, not broken: GA4 and Google Ads differing by 10% to 30%. Meta reading lower than Google on a slow lead cycle is usually the 7-day against 30-day window.
- Worth investigating: a gap above roughly 40%, a direction flip, a sudden change in a stable gap, or any platform at exactly zero.
- Recent data lies: conversions post against click dates and lag up to 72 hours; never judge the last three days.
- Thresholds trigger triage, not verdicts: before comparing two numbers, line up conversion action, date basis, time zone, attribution window and campaign scope.
- No browser tag does not mean no tracking: server sends, conversions APIs, native integrations and offline imports leave nothing in the page. Ask.
- Static analysis cannot conclude "this works". The most it can say is "no fault visible"; a paused tag, an exception trigger or unpublished work leave every visible signal looking right. Scope every verdict to what you checked.

## Scoring

Every check is pass (seen and right), fail (seen and wrong), unknown (could not see) or not applicable. Health is the pass and fail ratio on what you verified; coverage is the share of applicable checks you could verify. An unknown lowers coverage, never health: "I could not check your pixel" and "your pixel is broken" are different findings. Show a health score only when coverage supports it and label partial audits as partial. On any connected account, propose changes as a reviewable plan rather than applying them. The same scoring is used in [ads-audit.md](ads-audit.md).

## The quick first pass

- Does the tag fire on the confirmed action, not the click?
- Do parameters carry correct values (currency, amount, IDs)?
- Any double fire on one action (two tags, a refresh, pixel and server without deduplication)?
- Do events show in the platform's own diagnostics (Events Manager, DebugView, conversion action status)?
- Was a conversion action ever created? A pixel without one collects data and optimizes nothing.
- Is internal and test traffic excluded?
- Any hardcoded test values in live tags (a fixed value, a test event code, a placeholder ID)?
- Does it fire on mobile and inside in-app browsers (social app webviews)?
- Does anything date the breakage (a deprecation, a plugin update, a banner launch, a migration)?

## Step 1: static recon, no logins

Fetch the landing page, the form or checkout page, and the thank-you page if any (try /thank-you, /thanks, /confirmation).

1. Find what runs: ad tags, the consent platform, the form or cart tool, server-side signals (tags loaded from a first-party subdomain, an `FPID` cookie). Markers are in [tracking-conversion-moments.md](tracking-conversion-moments.md).
2. Separate presence from conversion coverage. A `G-` or bare `AW-` config is not conversion tracking; look for the conversion call itself (a Google Ads conversion event, `fbq('track', 'Lead')` or `'Purchase'`, the Microsoft event push). A pixel firing only PageView measures nothing.
3. Read the published container. A Google Ads conversion tag type in it proves a live tag, and the trigger conditions name the exact dataLayer event it waits for. Three cautions: check for an exception (blocking) trigger before calling a tag healthy; no conversion tag has two causes (none built, or built and paused), and only container access separates them, so say "no tag is live", never "you have no tag"; a clean read never clears an audit, because unpublished work, template source, lookup tables and enabled variables are invisible.
4. Duplicate scan: two pixel init calls, a hardcoded Google tag plus a container Ads tag, two containers.
5. Consent posture: a denied default with nothing updating it silently kills Google Ads conversions.

With the codebase, open every submit handler and check the success branch has a tracking call. When static recon stalls, reading the live container through the Tag Manager API resolves paused tags, unpublished workspaces, exception triggers and disabled variables. Offer it, never require it, and be honest about any third-party tool's access terms (some bundle their own sign-in client or ask for broad scopes).

## Step 2: classify the moment

- Lead generation: which submit pattern (redirect, AJAX inline, iframe, outside processor)? Then the decisive check: does the page push the exact event the trigger waits for? A site pushing `formSubmitted` while the container waits for `gravity_form_submitted` is a complete failure no dashboard shows.
- Ecommerce: where does the purchase event start (native channel, app or plugin, custom pixel, theme code, order webhook)? List every possible sender for the same order and check for a shared deduplication key, then value, currency and refunds ([tracking-ecommerce.md](tracking-ecommerce.md)).

## Step 3: walk the click ID chain

The click ID must be on the ad's final URL, survive every redirect, be stored in a first-party cookie, and be attached to the conversion. Any broken link kills attribution while dashboards stay green.

1. Redirect survival: request the landing URL with `?gclid=TEST123` and follow the chain. http to https, bare to www, trailing slashes, geo redirects and vanity URLs strip query strings. A made-up click ID tests transport only; it matches no real click, so its conversion is expected not to appear, and a pass never proves attribution.
2. Cookie write (needs a browser): after landing, `_gcl_aw` should hold the value (`_fbc` for Meta, `_uetmsclkid` for Microsoft, `li_fat_id` for LinkedIn). If it is missing, do not jump to "no conversion linker": the current Google tag includes linker behavior itself, so check whether the cookie is actually written first.
3. Beacon check (needs a browser): at the conversion, watch for the real requests ([tracking-conversion-moments.md](tracking-conversion-moments.md)). On Google requests read the `gcs` consent parameter; `gcs=G100` means consent was denied, so the conversion is dropped or only modeled although everything is installed.
4. Cross-domain funnels: a cookie on one domain is invisible on another; check cross-domain linker settings or click ID forwarding.
5. Environmental loss (Safari cookie caps, blockers) is not a bug but belongs in the verdict.

## Step 4: guided account checks

You usually cannot log in, so say exactly where to look and record the answers as reported. Platform detail is in [tracking-ad-platforms.md](tracking-ad-platforms.md).

- Google Ads (Goals, Conversions, Summary): unverified for over 48 hours means the tag never fired; inactive shows a last-detected date that dates the breakage; "no recent conversions" means the tag works and the problem may not be tracking. Then primary against secondary (secondary never shows in the Conversions column), count one for leads, auto-tagging on, and whether a website tag and an imported GA4 key event both count the same action.
- Meta (Events Manager): does the event appear, Test Events while walking the funnel, deduplicated markers on a healthy pixel and server pair, events blocked under event blocking, event match quality.
- Microsoft: the top failure is a tag with no conversion goal. URL goals break on trailing slashes and parameters; event goals are case-sensitive.
- LinkedIn: conversions record only when the rule is attached to a campaign; exact-match URL rules break on LinkedIn's appended parameters; test only through a real ad click.
- Stores: value settings per platform against a known test order, item data arriving in shopping and catalog diagnostics, and whether any refund adjustment was ever uploaded.

## Why the numbers never match

GA4 and Google Ads never match, even on a perfect setup:

1. Dates: Ads books conversions to the click date, GA4 to the conversion date; Ads conversions post up to 90 days later, so recent Ads ranges grow afterwards.
2. Model: Ads credits its own clicks; GA4's data-driven model splits across all channels, so GA4 always gives paid search fewer.
3. View-through, engaged views and cross-device: Ads and Meta count conversions GA4 cannot see.
4. Counting: every against one (Ads), all against first (Meta), per event against per session (GA4).
5. Modeling: with consent mode, Ads and GA4 each run their own model. Modeling needs a minimum of ad clicks per country and domain per week, so most small sites never get modeled backfill, and consented users convert more than average, so extrapolating over-corrects.
6. Lag: GA4 takes 24 to 48 hours, imports to Ads one to three more days.
7. Time zone and currency settings shift day boundaries.
8. Windows: Google Ads clicks 1 to 90 days (30 by default); Meta at most 7-day click and 1-day view. A day-10 lead exists for Google and is invisible to Meta.
9. GA4 thresholding and high-cardinality rows hide data as "(other)" or "(not set)".

### Undercounting with tracking installed correctly

- Consent banner blocking the tag scripts outright: a sharp drop in all metrics on the banner's launch date, skewed to the EU. Check in a private window without touching the banner. Fix with consent mode v2, so tags load and send cookieless pings when denied. Acceptance below 25% has been reported in some EU markets against 80% and more in the US, so losses can reach about half in strict markets.
- Consent mode v2 set up wrong: the banner looks fine but never sends `ad_user_data` and `ad_personalization`, and Google discards conversions; Ads conversions collapse while clicks continue (drops of about 90% overnight are documented). Check the consent tab in preview and the `gcs` and `gcd` parameters; Google's diagnostics lag 48 to 72 hours. Modeling recovers only part of the loss after the fix.
- Blockers: roughly 30% of users run one globally by survey; vendor estimates run 40% to 60% for developer and SaaS audiences and 15% to 25% for consumer ecommerce. Blocking the container silences every tag in it. Default server-container loaders are still on blocklists; custom loaders help partly. Never fully fixable.
- Safari: script-set first-party cookies capped at 7 days, 24 hours when the landing URL carries a known click parameter; `CNAME` cloaking is detected and capped. Symptoms are rising direct conversions and long cycles losing attribution. Cookies set by your own server over HTTP are exempt (up to 400 days), which is part of the server-side argument; on the client, capture attribution into the CRM at first touch.
- Firefox and Edge tracking prevention block common pixels in some modes, a smaller share of traffic.
- iOS: app tracking consent limits in-app identifiers, Private Relay masks IP, link tracking protection strips click IDs in Mail, Messages and private browsing. iOS leads skew to direct or unassigned; hashed email through enhanced conversions or a conversions API is the partial fix.
- Cross-device: the click ID lives on the phone, the form is filled on a laptop. Only identity data (hashed email and phone) lets the platform match it; Google and Meta also use signed-in graphs, which is part of why their totals exceed GA4's.

### Site-level causes

- Redirects stripping gclid or fbclid (http to https, bare to www, trailing slash, migrations, vanity and geo redirects, cross-domain hops): 100% loss on the affected path. Preserve query strings in the redirect rules or point ads at the final URL.
- Auto-tagging off or a framework stripping query parameters on first load: GA4 shows paid traffic as google organic.
- Single-page apps and inline success: no page load, so page view triggers never fire. Use history change triggers or a dataLayer push on success.
- Third-party iframe forms: the parent cannot see inside and cross-domain hops reset attribution. Use the vendor's message callbacks, referral exclusions, or the vendor webhook to a server send.
- Duplicates: a tag installed twice, thank-you refreshes and back-button visits, count every, an import and a native tag both primary (up to double), no shared event ID across browser and server.

### Conversions without real leads, and the reverse

Conversions without leads: bot submissions (gibberish names, empty messages, near-100% conversion on odd search terms, high conversion rates with no callbacks), low-quality search partner and automated placements, test submissions not excluded, duplicate counting, or the notification email failing (check the form tool's own entry list before blaming tracking). Fixes: drop search partners, add a challenge or honeypot, exclude IPs, and import CRM-qualified leads so only real leads train bidding.

Leads without conversions: blockers, consent, Safari, a thank-you that never loads, an iframe, a stripped click ID (the lead lands as organic), a lead through an untracked path (phone, email reply, chat), an expired window, a secondary or different conversion action, or simple reporting lag.

### What server-side recovers

Vendor claims of extra attributed conversions are upper bounds; measure your own gap. Real recovery comes from server-set cookies with full lifetimes, first-party subdomain serving that evades some blocklists, and server-to-server delivery. Self-built server containers cost hosting plus a substantial build, break silently, and consent still applies on the server; firing for people who opted out is a violation ([tracking-server-side.md](tracking-server-side.md)).

### The refund asymmetry

Google Ads restates or retracts refunded conversions (within its time limits), GA4 has a refund event, and Meta documents no refund mechanism. A store that adjusts Google and GA4 shows structurally higher Meta return than Google return, a platform difference rather than a bug. Most stores adjust nothing, so every platform's return is overstated by roughly the refund rate.

### Magnitude table

| Cause | Direction | Size | Fix class |
|---|---|---|---|
| Click date against conversion date | Ads earlier | Whole recent window | Inherent |
| Model scope | GA4 lower | Part of the normal 10% to 30% | Inherent |
| View-through | Ads and Meta higher | Grows with display and video | Inherent |
| Import and tag both primary | Ads inflated | Up to double | Settings |
| Duplicate tags, refreshes | Inflated | Case by case | Client side |
| Consent blocking scripts | All lower | Up to about half in strict EU markets | Client side (consent mode) |
| Consent mode broken | Ads collapse | Up to about 90% | Client side |
| Blockers | All lower | About 30% global, more for B2B and developers | Server side, partial |
| Safari cookie caps | Shifts to direct | Safari share times long-cycle converters | Server side |
| Cross-device | Unattributed | Grows with mobile ad share | Identity data |
| Redirect stripping click IDs | Ads to zero on the path | 100% of affected path | Client side |
| Single-page or iframe thank-you | To zero | All or nothing | Client side |
| Bot fills | Conversions above leads | Can be about half | Client side |
| Window mismatch | Meta below Google | Slow-cycle leads | Inherent |

## The report

```markdown
## Conversion tracking audit: {site}
Verdict: {broken / partly working / working and numbers are normal / working, campaign issue}
Evidence coverage: {n of m applicable checks verified; graded, provisional or insufficient}
### Findings, ranked by impact
1. {severity} {finding}
   Evidence: {what, exactly, and how: observed, reported or inferred}
   Mechanism: {why it loses or inflates conversions}
   Fix: {concrete action}, {settings | client side | structural}
### What is working
### What I could not check
{Never empty: unpublished or paused tags without access, server and native senders, the ad account itself, whether attribution works}
### Expected losses even after fixes
{blockers, Safari and cross-device for this traffic, plus consent loss stated as unrecoverable}
### Recommended next steps
{settings first, then client-side fixes, then anything structural}
```

Classify every fix: settings (a toggle in the platform, say exactly where), client side (a container or code change, offered on the spot) or structural (losses no client fix recovers, named and sized, with options pointed to rather than a vendor pushed). The audit ends in the complete fix for what you found. When evidence does not resolve, say what you ruled out, what you could not reach, and the single next step that would settle it, usually container access, a screen only the user can see, or a real ad click test.

## Related

- [tracking-conversion-setup.md](tracking-conversion-setup.md), rules and setup flow.
- [tracking-conversion-moments.md](tracking-conversion-moments.md), success signals and page markers.
- [tracking-ad-platforms.md](tracking-ad-platforms.md), per-platform statuses and failures.
- [tracking-server-side.md](tracking-server-side.md), recovering structural loss.
- [tracking-ecommerce.md](tracking-ecommerce.md), store audits.
- [measure-attribution.md](measure-attribution.md), reconciling credit across platforms.
- [../data-analysis/tracking-debugging.md](../data-analysis/tracking-debugging.md), event debugging.
