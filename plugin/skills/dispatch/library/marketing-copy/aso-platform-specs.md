# App store field limits, rules and benchmarks

Look up what Apple and Google index, field limits, asset specs, testing and custom page tools, in-app events and promotional content, quality thresholds, metadata rejection triggers and the conversion benchmarks behind listing decisions.

Keywords: app store limits, character limits, keyword field 100, promotional text, custom product pages, product page optimization, custom store listings, store listing experiments, in-app events, android vitals, feature graphic, conversion benchmarks, 앱스토어 글자수 제한, 키워드 필드, 커스텀 제품 페이지, 스토어 등록정보 실험, 인앱 이벤트, 앱 전환율 벤치마크

Figures were gathered from the stores' developer documentation and ASO industry reports as of early 2026. Stores change limits and policies often; check the current documentation before relying on any number here. Method is in [aso-strategy.md](aso-strategy.md).

## What each store indexes

| Field | Apple | Google |
|---|---|---|
| Title | Yes | Yes, the strongest signal |
| Subtitle or short description | Yes | Yes |
| Hidden keyword field | Yes | Does not exist |
| Long description | No | Yes, heavily |
| Screenshot captions | Reported by practitioners since mid-2025 (text read from images); not documented | No |
| In-app events | Yes | Promotional content instead |
| Developer name | No | Partly |
| In-app purchase names | Yes | Yes |

## Apple App Store

| Field | Limit | Notes |
|---|---|---|
| App name | 30 characters | Unique; no trademarks, competitor names or prices |
| Subtitle | 30 characters | No claims you cannot back |
| Keywords | 100 bytes, hidden | Commas, no spaces. Bytes, not characters: Korean, Chinese, Japanese and Arabic take two to three bytes per character, so far fewer words fit |
| Description | 4,000 characters | Plain text, not indexed |
| Promotional text | 170 characters | Not indexed; change any time without a new version |
| What's new | 4,000 characters | Required for every version after the first |
| In-app purchase name and description | 35 and 55 characters | Names appear in search |
| In-app event name, short and long description | 30, 50 and 120 characters | Name and short description indexed |

Words count once across name, subtitle and keyword field, so never repeat them. Changes to name, subtitle and keywords ship with a new app version.

Assets. Screenshots up to ten per device size, JPEG or PNG; the largest iPhone size (6.9 inch, for example 1260 by 2736 portrait) and the 13-inch iPad size are the required bases and Apple scales down from them. Up to three preview videos of 15 to 30 seconds, under 500 MB, which autoplay muted. Icon 1024 by 1024 PNG without transparency.

Custom product pages. Up to 70 alternative pages with their own screenshots, videos and promotional text (raised from 35 in 2025), reviewed separately from app updates. Since mid-2025 they can be tied to keywords and appear in organic search; each keyword can map to only one page.

Product page optimization. Test icons, screenshots and videos (not text) with up to three treatments against the original, one test at a time, for up to 90 days. Icon variants must ship in the app binary. A test cannot be edited once started; Apple reports results with a 90 percent confidence threshold.

In-app events. Up to 15 approved and 10 published at once, each up to 31 days, promotable up to 14 days before the start. Badges include challenge, competition, live event, major update, new season, premiere and special event. Not for daily routines, discounts without new content or general awareness.

Ratings. The system review prompt shows at most three times per user in 365 days, and the system may show it less. No custom buttons that steer who reviews. Developers can reply to every review. Ratings are per country.

Metadata rejection triggers in the App Review Guidelines (section 2.3): hidden features or false pricing, undisclosed in-app purchases, screenshots that do not show the app in use (only splash or login), previews with non-app footage, the wrong category, keyword stuffing with trademarks, competitor names, prices or irrelevant terms, metadata not suitable for all ages, other platforms' names or imagery, generic release notes for significant changes, and inaccurate event metadata. Age rating tiers were revised in 2025; answer the current questionnaire rather than an old table.

## Google Play

| Field | Limit | Notes |
|---|---|---|
| Title | 30 characters | Cut from 50 in 2021 |
| Short description | 80 characters | Visible without expanding, indexed |
| Full description | 4,000 characters | Indexed heavily through language understanding |
| Developer name | 64 characters | Same restrictions as title |
| Release notes | 500 characters | Per release |

Banned in title, icon and developer name: emoji and repeated special characters, all caps unless it is the registered brand, performance or price claims ("top", "best", "number one", "free", "no ads"), misleading endorsements, and calls to action such as "download now". The short description also bans those claims, calls to action and unattributed testimonials. Screenshots, feature graphic and video may not carry time-limited taglines or calls to action and must show the real app.

Assets. Phone screenshots two to eight, 9:16 or 16:9, at least 320 pixels on the short side and at most 3,840 on the long side, JPEG or 24-bit PNG without transparency, up to 8 MB each (1080 by 1920 portrait is a safe choice); tablets and Chromebooks need four to eight. Feature graphic exactly 1024 by 500, required for featured placements. Icon 512 by 512 32-bit PNG up to 1 MB, full square (Google rounds the corners). Video is a public or unlisted YouTube link without ads; it can autoplay muted inline for up to 30 seconds depending on device and settings, so make the opening clear without sound and judge it with an experiment, not by tap-to-play rates.

Store listing experiments. Up to three variants plus control for icon, feature graphic, screenshots, video and descriptions; one default graphics experiment at a time; signed-in users only; measured on first-time installers and one-day retained installers; run at least seven days; up to five languages at once.

Custom store listings. Up to 50 per app, targeted by country, pre-registration, install state, ad campaign, or users inactive for 28 days or more.

Promotional content. Offers (up to 28 days), time-limited events, major updates (up to a week) and crossovers. Submit at least four days ahead for review, 14 days ahead to be considered for featuring. Google reports more than twice the explore acquisitions during featuring.

Android vitals. Above a 1.09 percent user-perceived crash rate or a 0.47 percent user-perceived ANR rate overall (8 percent on any single device model), an app can lose visibility and show warnings, measured on a 28-day rolling average. Fix stability before polishing copy.

Ranking factors Google names: metadata relevance (title most of all), quality (vitals), ratings and review text, install volume and velocity, engagement and retention, update frequency and localization.

## Benchmarks

These come from vendor reports and case studies, mostly US data from 2024. Treat them as context, not targets, and test against your own numbers.

| Measure | Figure |
|---|---|
| Page view to install | About 25 percent on Apple and 27 percent on Google overall; categories range from single digits (board games, Apple) to around 70 percent (auto, Google). Above 100 percent happens when people install from search without opening the page |
| Rating from 3 to 4 stars | Roughly 89 percent more conversions in one report |
| Rating from 4.0 to 4.5 | 20 to 30 percent more |
| Thresholds | 4.0 is the practical minimum for trust and featuring; 4.1 to 4.9 is the healthy band; a perfect 5.0 can look suspicious; below 3.5 visibility drops sharply |
| Preview video on Apple | 20 to 40 percent lift reported; watch time averages only four to six seconds, so the first five seconds matter |
| Screenshots | Most users do not scroll past the third; well-designed sets lift 20 to 35 percent; winning tests 10 to 25 percent; four to six is usually enough |
| Apple custom product pages | About 6 percent average lift for apps and 3.5 for games; only about a third of apps use them |
| Apple in-app events | 15 to 20 percent more impressions from browse placements; the boost ends when the event ends; two to four events a month is a common rhythm |
| Google promotional content | About 2 percent more 28-day active users and 4 percent more revenue on average, per Google |

Reading a listing test: over 10 percent lift is a strong winner, 5 to 10 meaningful, 2 to 5 marginal, under 2 is noise. Those bands only mean something when the test had enough traffic ([aso-strategy.md](aso-strategy.md) has the sample sizes).

## Related

- [aso-strategy.md](aso-strategy.md), keyword field 100, how to use the limits.
- [aso-audit-and-scoring.md](aso-audit-and-scoring.md), conversion benchmarks, judging a listing.
- [adcreative-platform-specs.md](adcreative-platform-specs.md), feature graphic, other image specs.
- [../ship-it/app-store-release.md](../ship-it/app-store-release.md), app store, release mechanics.
