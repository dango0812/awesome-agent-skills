# Browser-side conversion tags

Install ad pixels and conversion tags in the page or through Tag Manager, the free self-serve path: Google tag and conversion actions, enhanced conversions, Meta pixel events, LinkedIn and TikTok tags, GA4 as a conversion destination with an optional Google Ads import, the double-count trap, and the debugging tools.

Keywords: browser-side tracking, google tag, gtag, conversion action, conversion label, enhanced conversions, meta pixel, insight tag, tiktok pixel, generate_lead, key event import, debugview, 브라우저 추적, 구글 태그, 전환 액션, 메타 픽셀, 링크드인 인사이트 태그, 틱톡 픽셀, 키 이벤트, 태그 디버깅

Whatever you install, fire on confirmed success ([tracking-conversion-moments.md](tracking-conversion-moments.md)) and verify arrival in the platform, not only firing in the browser ([tracking-conversion-setup.md](tracking-conversion-setup.md)). Account-side settings and per-platform diagnostics are in [tracking-ad-platforms.md](tracking-ad-platforms.md); general Tag Manager craft is in [measure-ga4-gtm.md](measure-ga4-gtm.md). Menu paths change often; treat the ones below as current at writing and check the platform's help if a screen differs.

## The ceiling, stated honestly

This path is free and complete for many setups, and a sound default for analytics-only destinations. With an ad platform as the destination it has two limits: some conversions (often 10% to 30%, depending on audience) are never credited to the ad, because of blockers, browser cookie limits and cross-device journeys; and a default tag carries little to match on. Turn on hashed email and phone matching first (below); beyond that, see [tracking-server-side.md](tracking-server-side.md).

## Platforms at a glance

| Platform | Browser tag | Server counterpart | Typical events |
|---|---|---|---|
| Google Ads | Google tag (gtag.js) | Offline and enhanced conversions for leads uploads through Google's data API | purchase, sign_up, generate_lead |
| Meta | Meta pixel | Conversions API | Purchase, Lead, ViewContent, AddToCart |
| LinkedIn | Insight Tag | Conversions API | URL-based or event-based conversions |
| TikTok | TikTok pixel | Events API | Purchase, ViewContent, AddToCart, CompleteRegistration |
| X | X pixel | Conversion API | Purchase, SignUp, Download |

## Google Ads

Install the Google tag in the head of every page with your `AW-` conversion ID (shown in the conversion action's tag setup):

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=AW-XXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'AW-XXXXXXXXX');
</script>
```

Create conversion actions under Goals, Conversions, Summary:

| Conversion | Category | Value | Count |
|---|---|---|---|
| Purchase | Purchase | Dynamic (order value) | Every |
| Sign up or lead | Sign up | Fixed estimated value | One |
| Demo request | Submit lead form (or Book appointment for a booked demo) | Fixed estimated value | One |
| Free trial start | Sign up | Fixed estimated value | One |

Fire the conversion on the success signal:

```javascript
gtag('event', 'conversion', {
  send_to: 'AW-XXXXXXXXX/CONVERSION_LABEL',
  value: 99.00, currency: 'USD',
  transaction_id: 'ORDER-123'   // purchases: lets Google drop duplicates
});
```

Enhanced conversions send hashed email and phone to recover matches lost to cookie limits. Turn them on in the conversion settings, then set user data before the conversion fires (gtag hashes it):

```javascript
gtag('set', 'user_data', { email: 'user@example.com', phone_number: '+11234567890' });
```

With Tag Manager, prefer importing a prebuilt container over hand-building: one file with the tool's success listener, a custom event trigger on its dataLayer event, the conversion linker and the conversion tag. Import under Admin, Import Container, existing workspace, merge with rename; check the preview shows additions and no deletions; test in preview; then publish. Without Tag Manager, paste the success detector into the site head through the platform's custom code setting and wire the tag to the event it pushes.

## Meta

Install the pixel base code in the head of every page with your pixel ID from Events Manager; it ends with `fbq('init', 'PIXEL_ID'); fbq('track', 'PageView');`. Then fire standard events on success:

```javascript
fbq('track', 'Lead', { content_name: 'Demo Request', value: 50.00, currency: 'USD' });
fbq('track', 'Purchase', { value: 99.00, currency: 'USD',
  content_type: 'product', contents: [{ id: 'pro-plan', quantity: 1 }] });
fbq('track', 'ViewContent', { content_name: 'Pro Plan', value: 29.00, currency: 'USD' });
fbq('track', 'AddToCart', { content_ids: ['SKU-123'], content_type: 'product', value: 49.00, currency: 'USD' });
```

The Conversions API runs alongside the pixel: send the same events from browser and server with a shared `event_id` so Meta keeps one. Routes are a direct server integration, a store or CDP partner integration, or Meta's own gateway hosted in your cloud or by a hosting partner.

Out of date guidance to ignore: the eight-event limit and domain-verification requirement of Aggregated Event Measurement were dropped from 2023 and the configuration tab was gone by mid-2025. What remains from that era is modeled and delayed iOS conversions, which belong in expectation setting. Domain verification is still good practice for account security and some features.

## LinkedIn

Install the Insight Tag before the closing body tag on every page with your partner ID. Conversions are URL-based (a visit to a thank-you URL, set up in Campaign Manager) or event-based:

```javascript
window.lintrk('track', { conversion_id: 1234567 });
```

LinkedIn's Conversions API does not deduplicate automatically: create one conversion rule per source and send the same event ID from tag and server so the duplicate is dropped.

## TikTok

Install the pixel base code in the head with your pixel ID (it calls `ttq.load('PIXEL_ID'); ttq.page();`). Standard events:

```javascript
ttq.track('CompleteRegistration', { content_name: 'Free Trial' });
ttq.track('Purchase', { content_id: 'pro-plan', content_type: 'product', value: 99.00, currency: 'USD', quantity: 1 });
ttq.identify({ email: 'user@example.com', phone_number: '+11234567890' });  // advanced matching, hashed by the pixel
```

The Events API sends the same events from your server, deduplicated by `event_id`.

## GA4 as a conversion destination

Account steps are guided (tell the user where to click and have them report back); site and container steps you may be able to do directly.

1. Check GA4 is not already running: look for `gtag/js?id=G-` or `gtag('config', 'G-` in the source, or a container that may load GA4 inside it. A bare `G-` string can be a false match.
2. If none, the user creates a property (Admin, Create, Property) and a web data stream, then reads back the Measurement ID, which starts with `G-`. An `AW-` or `GTM-` value is the wrong thing.
3. Wire the conversion on one path, never both (that double counts):
   - With Tag Manager: import a container holding the tool's success listener plus a GA4 event tag sending `generate_lead` on the tool's dataLayer event, merge with rename, preview a test submission (ask before submitting on production), confirm the detection event appears exactly once and the GA4 tag fired, then publish. For a brand-new property also add the base Google tag on initialization.
   - Without Tag Manager: paste the detector into the head, load gtag with the Measurement ID if GA4 is not already present, and add a small listener that wraps `dataLayer.push` and calls `gtag('event', 'generate_lead')` when the tool's event name is pushed. On a test, the network tab shows a collect request containing `en=generate_lead`.
4. After one test submission, mark `generate_lead` as a key event (Admin, Data display, Events). The table can take up to 24 hours to list it.
5. Verify in DebugView: enable debug mode with Tag Assistant or Tag Manager preview, then watch the event arrive within seconds. Empty DebugView means debug mode is off or a blocker is eating hits; events in DebugView but never in reports point to consent or filters ([tracking-discrepancies-and-audit.md](tracking-discrepancies-and-audit.md)).

Importing the key event into Google Ads makes sense only when there is no direct Ads conversion tag; a direct tag is faster and more complete, and imports arrive one to three days late. Link the property to the Ads account (Admin, Product links, Google Ads links; editor rights on the property and admin in Ads), confirm auto-tagging is on, then in Ads create a conversion action by importing the GA4 web key event.

The double-count trap: never leave an Ads website conversion and an imported GA4 key event both set as primary for the same real action, or bidding counts every lead twice. Google often marks the import secondary when it detects overlap; check the Summary table. Keep the direct tag primary and the import secondary.

Verification: DebugView within seconds, Realtime within minutes, Key events and Events reports the next day (processing takes 24 to 48 hours, so never judge same-day numbers). Expect GA4 never to match Google Ads exactly.

## Debugging tools

| Platform | Tool |
|---|---|
| Google | Tag Assistant, the browser network tab |
| Meta | Meta's pixel helper extension, Events Manager Test Events |
| LinkedIn | Insight Tag status in Campaign Manager (active can take up to 24 hours), a network request to the LinkedIn ads collector returning a redirect |
| TikTok | TikTok's pixel helper extension, Events Manager |
| All | Tag Manager preview mode |

## Container recipes and consent

A useful container recipe has two layers: a detection layer (the tool's listener that pushes a named dataLayer event on success) and a send layer (the destination tag triggered by that event, plus the conversion linker for Google). Keep event names consistent so any detector pairs with any destination. After import, review the diff, test in preview, publish, and verify arrival. Ad tags in the recipe should require `ad_storage` consent and GA4 tags `analytics_storage`, so they wait where the banner defaults to denied; never remove that requirement to make a tag fire. What browser recipes cannot do: read inside cross-origin iframes beyond the messages the vendor posts, carry a click ID onto a domain you do not own, or report a backend-only moment.

## Related

- [tracking-conversion-setup.md](tracking-conversion-setup.md), setup flow and rules.
- [tracking-conversion-moments.md](tracking-conversion-moments.md), which signal to fire on.
- [tracking-ad-platforms.md](tracking-ad-platforms.md), account settings and diagnostics.
- [tracking-server-side.md](tracking-server-side.md), server delivery and deduplication.
- [tracking-discrepancies-and-audit.md](tracking-discrepancies-and-audit.md), numbers that do not match.
- [measure-ga4-gtm.md](measure-ga4-gtm.md), GA4 and Tag Manager basics.
