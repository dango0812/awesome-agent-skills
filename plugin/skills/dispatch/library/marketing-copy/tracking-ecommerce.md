# Ecommerce conversion tracking on store platforms

Track purchases correctly on store platforms: deduplicating senders, value and currency correctness, item IDs that match the product feed, funnel events, refunds, the store-platform script removal calendar, web pixels, the two WooCommerce checkouts, order hooks, and how to audit a store.

Keywords: ecommerce tracking, purchase tracking, shopify tracking, web pixel, checkout_completed, woocommerce tracking, blocks checkout, order hook, transaction id, event id deduplication, refund adjustment, product feed ids, 이커머스 추적, 구매 전환 추적, 쇼피파이, 우커머스, 주문 훅, 거래 아이디, 중복 제거, 환불 조정

This is the store side of [tracking-conversion-setup.md](tracking-conversion-setup.md). Dates and platform behavior below come from the platforms' developer notes as of 2026; recheck them in any audit, because "my tracking died" increasingly has a calendar explanation.

## What every store shares

The order record is the source of truth.

- Deduplication is mandatory. Nearly every store ends up with two senders for the same purchase (a browser pixel and a server event, or a native channel and an app someone installed). Both fire, both count, revenue doubles. Every pair of senders must share an ID per purchase (Meta deduplicates on `event_id` plus event name; GA4 on `transaction_id`), or one sender goes. When auditing overcounting, list the senders before touching any tag.
- Value correctness is where trust dies quietly. Decide once whether value includes tax and shipping, apply it the same on every sender, and check currency. A multi-currency store can send the shopper's currency to one platform and the store currency to another, making return figures wrong in both directions at once.
- Item IDs must match the product feed. Dynamic remarketing and shopping campaigns join purchase items to the feed; a variant ID where the feed has the parent product ID (or the reverse) breaks the join silently.
- Platforms optimize on the funnel, not only the purchase. View item, add to cart and begin checkout feed bidding and retargeting; a purchase-only setup works but underfeeds them.
- Refunds are an asymmetry, not a setting. Google Ads supports conversion adjustments: restate the value for a partial refund, retract for a full one, with gclid or gbraid (not wbraid), generally keyed on order ID, within 54 days of the conversion and within 7 days for bidding to use them; a retracted conversion can never be adjusted again. GA4 has a standard `refund` event keyed on `transaction_id`. Meta documents no refund mechanism. Almost nobody wires this up, so "are refunds adjusted anywhere?" is a fair audit question whose usual answer is no.

## Shopify

### The script removal calendar, check first

| Date | What stopped |
|---|---|
| 1 Feb 2025 | Apps can no longer create script tags scoped to the order status page |
| 28 Aug 2025 | Script tags and Additional Scripts stop on Thank you and Order status pages for Plus stores |
| 26 Aug 2026 | The same for all remaining stores, applied by auto-upgrade whether or not the merchant migrated |
| 1 Oct 2026 | Apps can no longer create or update storefront script tags; existing ones run until 1 Mar 2027 |
| 1 Mar 2027 | Storefront script tags stop on the storefront itself |

The failure is silent: checkout works, the thank-you page renders, only the tags are gone. Any store whose conversions "just stopped" in late August 2026 should be checked for this first: did the missing tag live in checkout's Additional Scripts, or come from an app that customized the order pages? Many tutorials still teach the removed method, so a recent-looking guide can produce an already-broken setup.

### What works now

- Native channels first. The Google sales channel installs the Google tag, sets up purchase conversions with enhanced conversions from checkout data, and also imports completed-checkout purchases server to server, deduplicated against the tag. The Meta sales channel at its higher data-sharing settings sends purchases through the Conversions API. For a store whose destinations are Google Ads and Meta this is complete, free and maintained, so lead with it; other tools earn their fee for other destinations, deeper funnel events, parameter control or agency multi-store needs ([tracking-server-side.md](tracking-server-side.md)).
- Web pixels for everything else. Custom pixels (Settings, Customer events) subscribe to standard events: `page_viewed`, `product_viewed`, `product_added_to_cart`, `checkout_started`, `checkout_completed`. Apps ship app pixels through the same interface. This is the only supported way to run your own code through checkout and the order pages.
- Know the sandbox. Pixels run sandboxed (custom pixels in a looser sandbox, app pixels stricter) with limited browser access, so a script that assumed full page access can misbehave inside one. Check the pixel-specific install docs before blaming the tag.
- `checkout_completed` fires on the platform's own order flow, so "fire on confirmed success" is satisfied by construction.

### Auditing a Shopify store

1. Date the breakage against the calendar.
2. List the senders: native channels, app pixels, custom pixels, leftover theme code. Overcounting is almost always two of these for the same purchase without deduplication.
3. Check value settings per sender (tax and shipping, shopper against store currency).
4. Verify with a real low-value test order if policy allows, then refund it, noting the refund will not reach Meta.

## WooCommerce

### Two checkouts, two behaviors

The classic shortcode checkout renders through PHP templates and fires the hooks and jQuery events a decade of plugins rely on. The Blocks checkout (the default for new installs since version 8.3) renders through React and does not fire many of them, quietly breaking older plugins and homemade jQuery listeners. A store that redesigned its checkout and lost tracking usually crossed this line. Version updates matter too: when tracking stops, ask what updated that week and read the changelog.

### What works now

- Hook the order, not the page. The server-side order hooks (`woocommerce_payment_complete`, with `woocommerce_thankyou` as the page-side companion) fire whichever checkout renders, so tracking keyed on them survives redesigns.
- Guard the thank-you page. It gets refreshed, bookmarked and revisited. Record a "tracked" flag in order metadata the first time tracking fires for an order and check it before firing again, so each order counts once. A thank-you tag without such a guard overcounts.
- Plugin route: official Google and Meta plugins and independent multi-integration plugins handle detection and sending across WordPress. What each sends server-side differs and shifts between versions, so check its current docs; the same order-hook and deduplication rules apply.
- Page caching can serve stale checkout and thank-you markup. If tracking works logged in and fails logged out, suspect the cache.
- Digital download stores on WordPress follow the same shape with their own order-status and refund hooks.

### Auditing a WooCommerce store

1. Classic or Blocks checkout? Everything downstream depends on it.
2. What updated recently (core, the tracking plugin, the theme)?
3. Where does the purchase event start: a page template, a plugin or an order hook? Page-origin tracking gets the double-fire and cache checks; hook-origin tracking mostly needs deduplication and value checks.
4. The same sender list and value checks as above.

## Other platforms

- Hosted carts vary in script access and native integrations and change often. Apply the shared rules: find the order-confirmed moment the platform exposes, list senders, deduplicate, check value. Treat any "paste your pixel ID" field as browser-side with the usual losses.
- Custom-built stores are the cleanest case. The backend knows the order: send from the order-confirmation webhook or handler through platform APIs or a server container, attach click IDs captured at landing, and deduplicate against any browser pixel.

## Related

- [tracking-conversion-setup.md](tracking-conversion-setup.md), setup flow and rules.
- [tracking-server-side.md](tracking-server-side.md), native channels and paid options.
- [tracking-discrepancies-and-audit.md](tracking-discrepancies-and-audit.md), refund asymmetry, overcounting.
- [tracking-ad-platforms.md](tracking-ad-platforms.md), Google Ads and Meta settings.
- [measure-event-library.md](measure-event-library.md), ecommerce event names.
- [ads-meta.md](ads-meta.md), Meta campaigns that use these events.
