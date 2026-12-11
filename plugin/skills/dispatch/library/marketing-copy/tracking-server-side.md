# Server-side conversion tracking options

Decide whether and how to send conversions from a server: what server-side recovers and what it must not, when it matters less, native integrations first, how to choose, the option range for lead generation and ecommerce, deduplication, and feeding CRM outcomes back to ad platforms within their volume and window limits.

Keywords: server-side tracking, conversions api, capi, server container, sgtm, offline conversion import, enhanced conversions for leads, event deduplication, click id capture, value-based bidding, crm conversion sync, match quality, 서버 사이드 추적, 전환 API, 서버 컨테이너, 오프라인 전환 업로드, 이벤트 중복 제거, 클릭 아이디 수집, 가치 기반 입찰, CRM 전환 연동

Use this when the delivery decision comes up in [tracking-conversion-setup.md](tracking-conversion-setup.md), when an audit finds loss no browser fix recovers, or when someone asks "should we go server-side?" Lay out the range with honest costs; there is never one answer. Vendor names and prices change often and are left out on purpose; when you quote a price, check it live and say it may have changed.

## What it is and what it changes

Browser tags fire from the visitor's device and a share of conversions is never credited: blockers stop the tag (more often in B2B and developer audiences), Safari caps script-set cookies at seven days (24 hours when the landing URL carries a click ID), so people who return later convert without a click ID, and cross-device journeys leave the converting browser without one. A well-configured browser setup still undercounts, often by 10% to 30% depending on audience.

A server send listens for the conversion and posts it to the platforms from a server. Done properly it:

- resists blockers, since the conversion travels server to server;
- carries identity data reliably: hashed and normalized name, email and phone, the click IDs, IP and user agent, which platforms match on. That is also what recovers cross-device conversions, because the platform can match the hashed email to the signed-in person who clicked on another device. Practitioners report Meta match quality around 3 to 5 for a bare browser event and 8 to 10 for a full server send (practitioner figures, not published by Meta).

It cannot, and must not, recover visitors who declined tracking. Server-side changes how data travels, not whether you may collect it.

## When it matters less

Say so when true, before discussing options:

- Google Ads only, with enhanced conversions on and a clean click ID chain, unless the audience is heavy on blockers (enhanced conversions send nothing when the tag is blocked).
- A short test phase while the conversion setup is still changing.
- Meta with advanced matching on, where blockers are the only gap left.
- Analytics-only destinations: server sends still recover blocked conversions, but analytics tools take no personal data, so there is no match-rate gain.
- A native integration already covers the moment and destination.

Spend alone does not decide it. Google's bidding wants roughly 30 conversions a month to optimize well, so a low-volume business losing a fifth of its conversions may never feed the algorithm enough, while a high-volume one loses reporting accuracy but keeps optimizing.

## Native integrations first

Where the user's own platform ships server-side sending to their destination, lead with it, then show the alternatives. Patterns seen across platforms in 2026 (check the platform's current docs):

- Store platforms are the standout: a major store platform's Google and Meta sales channels send purchases server-side for free, deduplicated against the tag.
- Marketing automation and CRM suites often send forms and lifecycle changes to Meta, Google, LinkedIn and TikTok on paid tiers, with event caps, and may lack a meeting-booked trigger.
- Site builders, course platforms and cart tools usually offer Meta only, and purchases rather than leads. Some warn against running a second sender beside theirs because purchases double.
- Booking is the biggest gap; schedulers rarely have a native server path.
- Many popular form and scheduling tools have none, so the decision below is live for them.

Tell a real integration from a lookalike: a real one has an access token, a dataset ID or an OAuth connection. A screen with only a "paste your pixel ID" box is a browser pixel with every browser loss.

## How to choose

In roughly this order:

1. Does a native integration cover the moment and the destination?
2. How many destinations? Every do-it-yourself path multiplies build and upkeep by the number of platforms; managed tools spread that cost.
3. Can a server see the moment at all? A purchase has an order record and webhooks; a submission on someone else's embed may exist only in the browser.
4. How much loss is acceptable? Thin bidding volume needs every conversion; high volume still suffers inaccurate cost per conversion and return figures, which can decide whether a campaign looks worth keeping.
5. Engineering capacity, honestly: self-hosted paths are cheap in cash, expensive in attention, and fail quietly when the builder leaves.
6. Budget, last.

Compare options on what actually differs, not the recovered share (a property of server delivery in general):

1. What travels with the conversion: an event alone, or the lead's identity and click IDs hashed per platform. Do-it-yourself and server container paths make you build capture and hashing; managed tools do it.
2. Whether delivery is observable: a log organised by conversion (who, which form, what was captured, whether each platform accepted it) lets a marketer answer "did this lead reach Google Ads?"; request-level logs suit an engineer; a pure build leaves you to make your own, and breakage is silent.
3. Who can do the setup: an option with a real agent path (command line, a tool server, a machine-readable install guide) can be finished in the conversation; one without becomes a project.
4. Price.

## The range: lead generation

| Option | What it involves | Cost shape | Effort | Fits |
|---|---|---|---|---|
| Native integration | Switch it on | Usually a paid-tier feature | Minutes | Platforms and destinations it covers |
| Browser identity options | Turn on hashed email and phone in existing tags (enhanced conversions for web, advanced matching, TikTok identify) | Free | Minutes to an hour | Everyone, first; shares the tag's losses |
| First-party tag serving | Serve Google's tags and requests from your own domain through a CDN; Google reports more signal, likely from fewer blocked loads | Free to low on some CDNs | Under an hour with CDN access | Google-heavy accounts losing to blockers; still browser-side |
| Meta's own gateway | Meta's server mirrors pixel events to its Conversions API | Free software, you pay cloud or partner hosting | An hour or two | Meta-heavy accounts; Meta only |
| Tool webhook plus automation | The form or scheduler posts each submission to an automation that sends it on | Free tiers with limits; the tool's webhook may need a paid plan | Hours | Iframe tools whose details never reach the page, low to moderate volume. For Google, pass the click ID through a hidden field, because Google matches email only when its own tag saw it. Turn off any pixel event for the same form |
| Direct platform APIs | Your backend sends per platform; you own hashing, click ID capture, deduplication and retries | Free plus engineering | Days per platform, maintenance forever | One or two destinations, real engineers, backend-confirmed moments |
| Server container, self-hosted | Google's server container on your cloud; you build every tag and rule | Cloud cost, roughly tens of dollars a month and up with traffic | Weeks; you own uptime | Teams wanting full ownership |
| Server container, hosted | Same container, hosting handled; detection per form tool, wiring, destination tags, deduplication, identity mapping, consent and monitoring are still your build | Free tier, then low monthly hosting; the build is the real cost | Days to weeks for someone fluent | Technical teams and agencies |
| Customer data platform | Route events to ad destinations | Scales with traffic | Weeks; a data project | Companies that already run one; overkill just for this |
| CRM offline sync | Sync CRM leads to offline conversion endpoints | Free tiers, then per lead or task | Hours, if the click ID already reaches the CRM | Teams whose CRM reliably stores click IDs; capture is the hard part |
| Turnkey managed tool | Detects the moment on many form, booking and chat tools, captures identity and click IDs, hashes, sends to the main platforms with a per-conversion log | Monthly plans with conversion caps | Minutes | Lead-gen teams without container capacity |

Hosted server containers and managed tools get compared often. A hosting fee buys infrastructure and helpers; the container's contents are a build you own. A managed fee buys those prebuilt, within its plan limits and supported tools. Compare total cost: hosting plus build and upkeep against the plan you would need at your volume. A team that has or wants the build (an agency reusing one pattern) is better served by the container, and a working container is not something to migrate off. For backend-confirmed moments, direct APIs and a managed tool's API solve the same problem; the difference is who owns hashing, deduplication, retries and logging.

If you name a tool, name its nearest alternative alongside it, and disclose any relationship a source has with a vendor it recommends.

## The range: ecommerce

The baseline every paid option must beat is the store platform's native channels, which cover purchases into Google Ads and Meta for free. Beyond that: hosted server containers with prebuilt store connectors and automatic deduplication (good for non-technical owners or destinations beyond the native pair), done-for-you managed tracking, per-order priced services strong on analytics accuracy and subscriptions, event-level data layer plus identity stitching services for higher volume, a self-built server container (easier here, because store apps build the data layer), and direct APIs from order webhooks for custom stores. WordPress stores also have plugin routes ([tracking-ecommerce.md](tracking-ecommerce.md)).

Two structural points outrank the tool. Any server path beside a browser pixel counts every purchase twice unless both share an event ID. And refunds are one-sided: Google Ads supports conversion adjustments while Meta documents no refund mechanism, so high-return stores inflate Meta relative to Google whatever the tool ([tracking-discrepancies-and-audit.md](tracking-discrepancies-and-audit.md)).

## Tracking what happens after the lead

A form fill that never becomes a customer teaches the platform the wrong lesson, and only the CRM knows which leads closed. Feeding that back works, but two gates come first.

Gate one, volume. Moving the optimization event down the funnel divides volume by the close rate.

| Platform | Needs to optimize | Click-to-conversion window |
|---|---|---|
| Google Ads | Target return needs about 15 conversions in 30 days; target CPA has no hard minimum, about 30 recommended | Up to 90 days |
| Meta website conversions | About 50 events per ad set per week (guidance) | 7-day click at most |
| Meta instant forms with CRM stage events | Published minimums on monthly leads, stage timing and stage rate | Keyed on the lead ID, not the click window |
| TikTok | About 50 per ad group per week (guidance) | 7-day click, typically |
| LinkedIn | About 50 per campaign per month (practitioner guidance) | Up to 90 days |
| Microsoft Ads | About 30 per 30 days for target-CPA style bidding | Configurable, up to 90 days |

These figures come from the platforms' help pages or practitioner guidance as of 2026; check them before quoting. Run the arithmetic first: 100 leads a month closing at 15% is 15 customers a month, which clears almost nothing except, marginally, Google.

Gate two, the window. For website leads Meta's 7-day click window means a deal closing three weeks after the click never attributes, whatever the volume. Meta's standalone offline conversions API was retired in 2025; offline events now go through the Conversions API with an action source. Long cycles make Meta hostile at the deal stage; Google and LinkedIn are friendlier.

Three modes, picked by the gates:

1. Optimize on the deal stage, only with real volume inside the window, which for most lead-gen businesses means Google only, through offline conversion import or enhanced conversions for leads.
2. Value-based bidding on the lead, the right answer for most: keep the lead as the conversion so volume survives, but assign values from CRM outcomes so deal quality steers bidding without starving it.
3. Reporting only: import deal stages as secondary conversions or events nothing bids on, to see which campaigns produce customers. No volume gate; worth doing at any size.

The chain is capture, store, upload. Click IDs (gclid, fbclid and others) must land in the CRM with each lead, because the browser is long gone when the deal closes. Capture options, free first: a small hidden-field script that copies the click ID from the URL into the form (simple for one landing page, fragile across many), a CRM that captures ad click data natively, an attribution capture tool that fills hidden fields across form tools, or a server tool that stored the identifiers at lead time. The upload then runs from the CRM through native connectors, sync tools or direct APIs. Lead stages themselves are defined in [revops-lifecycle-and-scoring.md](revops-lifecycle-and-scoring.md).

## Handovers

Every option ends with steps only the account owner can do: signing in to grant access, adding DNS records, pasting a snippet, approving the real test conversion. Say up front which are coming.

## Related

- [tracking-conversion-setup.md](tracking-conversion-setup.md), delivery choice in context.
- [tracking-browser-side.md](tracking-browser-side.md), the free path and its matching options.
- [tracking-ad-platforms.md](tracking-ad-platforms.md), per-platform API and deduplication details.
- [tracking-ecommerce.md](tracking-ecommerce.md), store platforms.
- [tracking-discrepancies-and-audit.md](tracking-discrepancies-and-audit.md), loss magnitudes.
- [measure-first-party-tracking.md](measure-first-party-tracking.md), identity stitching across domains.
