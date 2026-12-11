# Google Analytics 4 and Google Tag Manager setup

Implement marketing tracking in Google Analytics 4 and Google Tag Manager, covering streams and settings, automatic and recommended events, sending custom and ecommerce events, key events, custom dimensions, audiences, debugging, data quality, Google Ads links, container structure and naming, data layer patterns, consent mode, versions and safe custom variables.

Keywords: ga4, google analytics 4, google tag manager, gtm, gtag, data layer, datalayer, key events, enhanced measurement, recommended events, custom dimensions, consent mode, debugview, gtm preview, 구글 애널리틱스 4, 구글 태그 매니저, 데이터 레이어, 키 이벤트, 향상된 측정, 맞춤 측정기준, 동의 모드

Product menus and names change often; the paths below were right in early 2026, so check the current help pages if a menu is missing. Plan and naming are in [measure-analytics-plan.md](measure-analytics-plan.md). Diagnosis of broken tags is in [../data-analysis/tracking-debugging.md](../data-analysis/tracking-debugging.md).

## Property and stream settings

- One data stream per platform (web, iOS, Android).
- Turn on enhanced measurement.
- Event data retention defaults to two months; set it to the maximum (14 months on the standard product) so explorations can look back a year.
- Google signals adds cross-device data only for consenting, signed-in users and can trigger data thresholds in reports; turn it on deliberately.
- Define internal traffic (office IPs) and developer traffic, then activate the filter after testing.
- Cross-domain measurement: list every domain that should share sessions in the tag settings.
- Session timeout defaults to 30 minutes and an engaged session to 10 seconds; change them only with a reason.

## Automatic and recommended events

Enhanced measurement sends these names. Use them exactly in filters and triggers; the setting labels (outbound clicks, site search, video engagement) are not event names.

| Event | What it records |
|---|---|
| page_view | Page loads |
| scroll | First time a visitor reaches 90 percent depth |
| click | Outbound link clicks (outbound set to true); cross-domain domains excluded |
| view_search_results | Search results pages, using the configured query parameters |
| video_start, video_progress, video_complete | Embedded YouTube videos with the JS API enabled. Report them separately; adding all three double-counts one viewing |
| file_download | Documents and other configured file types |

Prefer Google's recommended events so built-in reports work: login, sign_up, share and search for any property; view_item, view_item_list, add_to_cart, remove_from_cart, begin_checkout, add_payment_info, purchase and refund for stores; level_up, unlock_achievement, post_score and spend_virtual_currency for games. Your plan can call it signup_completed internally; map it to sign_up explicitly.

## Sending events

With gtag.js:

```javascript
gtag('event', 'sign_up', { method: 'email', plan: 'free' });

gtag('event', 'purchase', {
  transaction_id: 'T12345', value: 99.99, currency: 'USD',
  items: [{ item_id: 'SKU123', item_name: 'Product name', price: 99.99 }]
});

gtag('set', 'user_properties', { user_type: 'premium', plan_name: 'pro' });
gtag('config', 'G-XXXXXXXX', { user_id: 'internal-id-not-an-email' });
```

With Tag Manager, push to the data layer and let a GA4 event tag send it:

```javascript
window.dataLayer = window.dataLayer || [];
dataLayer.push({ event: 'signup_completed', method: 'email', plan: 'free' });

dataLayer.push({ ecommerce: null }); // clear the previous ecommerce object
dataLayer.push({
  event: 'purchase',
  ecommerce: {
    transaction_id: 'T12345', value: 99.99, currency: 'USD', tax: 5.00, shipping: 10.00,
    items: [{ item_id: 'SKU123', item_name: 'Product name', price: 99.99, quantity: 1 }]
  }
});
```

A user ID must be your internal identifier, never an email or other personal data. Always send a transaction ID with purchases so duplicates can be removed.

## Key events

Google Analytics 4 now calls conversions "key events"; "conversion" is reserved for what you import into Google Ads.
1. Make sure the event is being collected.
2. Mark it as a key event in Admin under events or key events.
3. Choose counting: once per session for leads and signups, every event for purchases.
4. Send a value and currency with the event, or set a default value.
5. Import into Google Ads only the actions you want bidding to optimize for ([tracking-ad-platforms.md](tracking-ad-platforms.md)).

## Custom dimensions and metrics

Use dimensions for things you segment by (plan type, industry, author, category) and metrics for numbers you add up (scores, counts, durations). Create them under Admin, custom definitions, choosing scope: event (content_type), user (account_type) or item (item_category). The parameter name must match exactly what you send. Reports only show values collected after the dimension exists.

## Audiences

Created under Admin, audiences, for remarketing exports, analysis and triggers. Examples: high intent (viewed pricing, did not convert, last 7 days), engaged (three or more sessions or five minutes of engagement), purchasers (for exclusion or as a seed). Linked to Google Ads, they can be used for remarketing; check consent before exporting.

## Debugging

DebugView shows events from a debug session: add debug_mode in the config, use the Tag Manager preview, or a debugger extension. Real-time reports show the last 30 minutes. Standard reports can take 24 to 48 hours.

| Symptom | Likely cause |
|---|---|
| Event missing | Tag not firing (check DebugView and preview first), filter excluding it |
| Parameter missing | Custom dimension not created, name mismatch, still processing |
| Key event not counting | Not marked, name mismatch, counting method |

## Google Ads link

Link under Admin, product links; turn on auto-tagging in Google Ads; import key events as conversions; share audiences.

## Tag Manager structure

Tags run code (the Google tag, GA4 events, ad platform tags, custom HTML for other pixels). Triggers decide when (page view, DOM ready, window loaded, clicks, form submit, scroll depth, timer, element visibility, custom data layer events, trigger groups). Variables hold values (built-in click, page, referrer and form variables; user-defined data layer, JavaScript, lookup table, regex table and constant variables).

Naming pattern "type, description, detail":

```
Tags:      GA4 - Event - Signup Completed | Google Tag - Base | Meta - Pixel - Page View | HTML - Chat Widget
Triggers:  Click - CTA Button | Submit - Contact Form | View - Pricing Page | Custom - signup_completed
Variables: DL - user_id | JS - Current Timestamp | LT - Campaign Source Map
```

The base Google tag (formerly the GA4 configuration tag) fires on all pages with your measurement ID; GA4 event tags take the event name from a data layer variable or a fixed value, add parameters from the data layer, and fire on a custom event trigger.

Data layer patterns: initialize the data layer in the head before the container and push page context there (page type, content group, logged-in state, internal user ID). Push form and click events from the site's code at the moment of success; prefer a server-confirmed success event over the browser's submit event for conversions ([tracking-conversion-moments.md](tracking-conversion-moments.md)).

## Workspaces and versions

Use a separate workspace for large changes and merge when ready. Name every published version and write notes, for example "v15, purchase tracking: new GA4 purchase tag, custom event trigger, transaction_id and value variables; tested in Chrome, Safari and mobile". Note which version is live so you can roll back.

## Consent mode

Set defaults before any tag fires and update them when the visitor chooses. Consent mode version 2 has four signals for Google tags: analytics_storage, ad_storage, ad_user_data and ad_personalization. Google requires the last two for ads features for visitors in the European Economic Area.

```javascript
gtag('consent', 'default', {
  analytics_storage: 'denied', ad_storage: 'denied',
  ad_user_data: 'denied', ad_personalization: 'denied'
});
// after the visitor accepts
gtag('consent', 'update', {
  analytics_storage: 'granted', ad_storage: 'granted',
  ad_user_data: 'granted', ad_personalization: 'granted'
});
```

In Tag Manager, turn on the consent overview and set consent requirements per tag, usually through a consent platform template. Google Analytics 4 does not store IP addresses, so the old IP anonymization setting no longer applies.

## Advanced

- Tag sequencing: fire a setup tag before an event tag, or a cleanup tag after.
- Exceptions: block tags on certain pages, for internal traffic or during tests.
- Custom JavaScript variables, for example reading a URL parameter, a cookie, or a machine-readable price:

```javascript
function () {
  var params = new URLSearchParams(window.location.search);
  return params.get('campaign') || '(not set)';
}

function () {
  // <span class="product-price" data-price="1234.56">$1,234.56</span>
  var el = document.querySelector('.product-price');
  var raw = el ? el.getAttribute('data-price') : null;
  if (raw === null || !/^(?:0|[1-9][0-9]*)(?:\.[0-9]+)?$/.test(raw)) return null;
  var amount = Number(raw);
  return isFinite(amount) ? amount : null;
}
```

For money, take the numeric amount and currency from the application's data layer. If you must read the page, have the application render an unformatted decimal attribute and pass currency separately; never parse a localized display string.

## Related

- [measure-analytics-plan.md](measure-analytics-plan.md), ga4, what to track and why.
- [measure-event-library.md](measure-event-library.md), recommended events, event lists by business.
- [tracking-conversion-setup.md](tracking-conversion-setup.md), key events, sending conversions to ad platforms.
- [tracking-server-side.md](tracking-server-side.md), google tag manager, server-side containers.
- [../data-analysis/tracking-debugging.md](../data-analysis/tracking-debugging.md), gtm preview, finding broken tags.
