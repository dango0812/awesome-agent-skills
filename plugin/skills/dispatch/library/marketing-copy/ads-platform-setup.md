# Ad platform setup checklists

Get each ad platform ready before spending, from account foundations and tracking to audiences, extensions, catalogs, creative sizes, lead forms and compliance, ending with a universal pre-launch checklist.

Keywords: ad account setup, pixel setup, conversion tracking, pre launch checklist, ad extensions, sitelinks, lead gen form, catalog, special ad categories, insight tag, events api, 광고 계정 설정, 픽셀 설치, 전환 추적, 출시 전 체크리스트, 광고 확장 소재, 리드 양식, 카탈로그

Install and test tracking with [tracking-conversion-setup.md](tracking-conversion-setup.md); this file covers what each platform needs around it. Platform menus change often, so confirm each item in the current interface.

## Google

- Foundation. Account verified, billing added, time zone and currency correct (they cannot easily change later), team access granted.
- Conversions. Site tag on every page; conversion actions for purchase, lead and signup; values assigned where it applies; enhanced conversions on; test conversions fire; optionally import conversions from the analytics tool.
- Analytics. Analytics property linked, auto-tagging on, analytics audiences shared to ads, cross-domain tracking if you use several domains.
- Audiences. Remarketing tag verified; visitor audiences for all visitors (180 days), key pages (pricing, demo, features) and converters for exclusion; customer match lists uploaded. Older checklists say to enable similar audiences, which were retired in 2023.
- Campaign readiness. Negative lists for universal junk (free, jobs, careers, reviews, complaints), competitors if needed and unrelated industries; location and language set; ad schedule for business hours if you sell to businesses; device adjustments considered.
- Extensions, now called assets. Four to six sitelinks, callouts for benefits and offers, structured snippets, call asset if phone leads matter, lead form if used, prices where relevant, images where available.
- Brand protection. A brand campaign running, competitor campaigns considered, brand terms as negatives in non-brand campaigns.

## Meta

- Foundation. Business portfolio created and verified where required, ad account inside it, payment method, roles assigned.
- Pixel and tracking. Pixel on every page; standard events for page view (automatic), view content, lead and purchase, plus add to cart and initiate checkout for shops; the server-side conversions interface set up; event match quality above about 6; events tested in the events tool.
- Domain. Verify the domain, which controls who can edit link previews. The platform said in 2023 that verification would no longer be required for event configuration and that the old eight-event limit and prioritization would go away; older checklists still list them, so confirm in the events tool.
- Audiences. Visitors over 30, 60, 90 and 180 days, key page visitors, video viewers by depth, page and Instagram engagers, customer list, lookalikes at 1 and 1 to 3 percent, saved audiences.
- Catalog for shops. Catalog connected, feed updating, catalog sales campaigns and dynamic product ads set up.
- Creative. Feed 1080 by 1080, stories and reels 1080 by 1920, landscape 1200 by 628, video in the right formats, copy variations ready, tracking parameters on every destination link.
- Compliance. Declare special ad categories for housing, credit, employment or politics; landing pages meet policy; no prohibited content.

## LinkedIn

- Foundation. Campaign manager account, company page connected, billing, team access.
- Tracking. Insight tag on every page and verified; conversions by page address or event; values where useful.
- Audiences. Website retargeting, company list for named accounts, contact list, lookalikes, saved audiences. Create retargeting audiences before launch, since they only collect from creation onward.
- Native lead forms. Templates with the fewest fields that work, privacy policy link, thank-you message, and a database integration or export process.
- Document ads. Files uploaded, gating chosen (full gate or preview), form connected.
- Creative. Single image 1200 by 627 or 1080 by 1080, carousel images, video specs met. Intro text up to 600 characters with about 150 recommended; headline up to 200 with about 70 recommended.
- Budget. Realistic for click costs (about 8 to 15 dollars or more is typical), audience of about 50,000 or more for cold campaigns, daily or lifetime budget decided, bid strategy chosen.

## X

Ads account and payment, verification if required; pixel installed with conversion events and the site tag verified; uploaded audiences for visitors and customers; follower lookalikes, interests and keywords researched; posts within 280 characters; images 1200 by 675 or 1200 by 1200; video specs met; cards configured.

## TikTok

Ads manager account, business verification and payment; pixel with events such as view content and purchase plus the server-side events interface; custom and lookalike audiences and interest categories; vertical 9 by 16 video that feels native, a strong first three seconds, captions, and licensed music or sounds.

## Universal pre-launch checklist

- Tracking tested with a real conversion.
- Landing page loads in under about three seconds and works on mobile.
- Tracking parameters work.
- Budget type (daily or lifetime) and amount correct.
- Start and end dates correct.
- Targeting matches the intended audience.
- Creative approved.
- Team told about the launch.
- Reporting dashboard ready.

Headless default: run through the universal list and report each item as pass, fail or not checked, never assuming a pass.

## Related

- [tracking-conversion-setup.md](tracking-conversion-setup.md), pixel setup, installing and testing conversion events.
- [ads-audiences.md](ads-audiences.md), conversion tracking, which audiences to create.
- [ads-strategy.md](ads-strategy.md), pre launch checklist, the wider launch decision.
- [adcreative-platform-specs.md](adcreative-platform-specs.md), catalog, creative size and spec details.
- [launch-site-qa.md](launch-site-qa.md), pre launch checklist, site checks before traffic arrives.
