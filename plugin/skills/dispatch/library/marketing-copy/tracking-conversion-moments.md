# Conversion moments: how each tool signals success

Find the real success signal for a form, booking, chat or checkout so a conversion fires on confirmed success and not on the attempt: the four submit patterns, what common form and booking tools emit, how to spot tags in page source, headless and codebase checks, the install shapes for any tool, and ecommerce order moments.

Keywords: conversion moment, form submit tracking, success signal, thank you page, ajax form, iframe form, booking tracking, postmessage, datalayer event, phone call tracking, gtm container, tracking audit, 전환 시점, 폼 제출 추적, 성공 신호, 감사 페이지, 아이프레임 폼, 예약 전환, 전화 클릭 추적, 태그 점검

This is step 2 of [tracking-conversion-setup.md](tracking-conversion-setup.md). Tool behavior below was checked by the source in 2026 and changes with vendor updates; confirm against the vendor's current developer docs before relying on an event name.

## The four submit patterns

| Pattern | What happens | Why tracking breaks | Correct hook |
|---|---|---|---|
| Classic post and redirect | The server redirects to a thank-you page | Works only if tags are on that page; a thank-you page reachable directly counts false conversions; the redirect may drop parameters | Page view trigger on the thank-you path, guarded against refreshes and direct visits |
| AJAX submit with inline success | Script sends the form, the URL never changes | No page view, so a destination-page trigger silently counts nothing. The most common failure | A dataLayer push in the success callback, a visibility trigger on the success message, or the tool's own event |
| Third-party iframe | The form lives on the vendor's domain in a frame | The parent page cannot see inside, and the frame cannot read the parent's cookies | A `message` listener for the vendor's events, a vendor redirect to your own thank-you page, or the vendor webhook to a server send |
| Redirect to an outside processor | Hosted checkout, a full-page scheduler, a form backend service | The conversion finishes on a domain you do not control | The processor's redirect back to your thank-you page, or its webhook to a server send |

Complications that stack on top: multi-step forms (only the final step converts; step events get mistaken for submits; attribution scripts that run only on step 1), popup forms that are not in the page at load (use document-level listeners or a visibility trigger that watches page changes), and full reloads to the same URL with a confirmation block and no URL change (the confirmation element is the only hook).

## What common tools emit

| Tool | Embed | Success signal to use | Trap |
|---|---|---|---|
| Typeform | iframe | Parent `message` from the form origin with type `form-submit`, or the embed SDK `onSubmit` callback | "form-started" and screen changes are not submits |
| Calendly | iframe | Parent `message` whose event is `calendly.event_scheduled` | `date_and_time_selected` is not a booking; the payload has no email |
| Cal.com | iframe | Parent `message` with type `bookingSuccessfulV2` from the frame's origin | Reschedules and bookings awaiting host confirmation need filtering |
| Acuity Scheduling | iframe | Its custom conversion tracking field runs your HTML after a booking; post a message out from there | The embed itself tells the page nothing; package and gift purchases also run the field |
| HubSpot forms, legacy embed | mostly inline | `hsFormCallback` message with event `onFormSubmitted` | `onFormSubmit` fires before validation and for failed submissions |
| HubSpot forms, current embed | iframe | Window event `hs-form-event:on-submission:success` | The general HubSpot script on a page is not ad conversion tracking; spam-filtered submissions still fire |
| Jotform | iframe or script | `submission-completed` message, or the thank-you redirect setting that navigates the top window | The full source-code embed sends no message |
| Contact Form 7 | AJAX | Document event `wpcf7mailsent` | `wpcf7submit` fires for invalid and spam submissions too |
| Gravity Forms | AJAX or reload | jQuery event `gform_confirmation_loaded` (not catchable with plain `addEventListener`); without AJAX, the confirmation element | Multi-page forms fire page events that are not submits |
| WPForms | reload by default | The full confirmation container; with AJAX on, jQuery `wpformsAjaxSubmitSuccess` | |
| Elementor forms | AJAX | jQuery `submit_success` on the document | A plain listener will not catch it, a frequent audit finding |
| Webflow | AJAX | The success block `.w-form-done` becoming visible | No dataLayer event and no URL change by default |
| Framer | inline | A custom listener on success, or the redirect setting | No built-in tag event |
| Squarespace | inline | Only after the platform confirms the save; a submit alone may fail on field errors or the bot check | |
| Wix | inline | The platform's own integrations or its event API | Raw page listeners are unreliable in its framework |

A tested detector per tool should push one named dataLayer event only on success (for example `calendly_event_scheduled`, `typeform_form_submitted`) and never the lead's personal details. Diagnose against the exact event name the container waits for.

## Universal patterns

Two of these are the primary answer for whole kinds of business, not a fallback.

| Pattern | Covers | Notes |
|---|---|---|
| Phone click | A click on a `tel:` link | The most under-tracked conversion. For a plumber, dentist, roofer or lawyer the call is the conversion and no form exists. Counts intent, not answered calls; use a call tracking number for answered calls |
| Thank-you page | Arrival on a confirmation path | Watch history changes too: single-page apps change the URL without a page view, so a plain page view trigger counts nothing |
| Generic AJAX form | Inline success for unknown tools | Wait for a success signal and bail if a visible validation error appears; weaker than a named detector |
| File download | Clicks on documents and media | GA4 records downloads itself; use this when Google Ads or Meta need the signal |

## Spotting what is on a page

Search fetched HTML and inline scripts for these markers.

| Technology | Look for | Meaning |
|---|---|---|
| Google tag | `googletagmanager.com/gtag/js?id=`, `gtag('config'` | `G-` is GA4 only, `AW-` is Google Ads |
| Google Ads conversion | `'send_to': 'AW-`, `gtag('event', 'conversion'` | An `AW-` config with no send_to event is remarketing only; the conversion may live in the container |
| Tag Manager | `GTM-`, `gtm.js?id=` | A container on the page is not a conversion tag |
| Meta pixel | `fbevents.js`, `fbq('track'` | Only Lead or custom events are conversions; a bare PageView is not |
| TikTok, LinkedIn, Microsoft | `ttq.track(`, `_linkedin_partner_id`, `bat.bing.com/bat.js` | Pixel present |
| Consent platform | the consent vendor's script, `gtag('consent', 'default'` | Denied by default with no wiring to the banner means silent loss |
| Server-side container | `gtm.js` or `gtag/js` loaded from your own subdomain, `server_container_url`, `transport_url` | A server-side tagging setup exists |
| Form embeds and plugins | the scheduler or form vendor script, plugin paths | Tells you which signal from the table above to expect |
| Attribution capture | hidden inputs named `utm_source` or `gclid` | Someone tried to capture click data |

What static fetch cannot tell you: whether events fire on submit, whether the banner blocks tags for unconsented users, what is in the container until you fetch it, tags injected per page (fetch the thank-you variants too), and any server-side sending, which is invisible.

### Reading a published container without access

The container is a public script at `googletagmanager.com/gtm.js?id=GTM-...` and carries its full configuration. Search it for `__awct` (a Google Ads conversion tag, with its conversion ID and label nearby), `__gaawe` (a GA4 event tag), `__html` (custom HTML, often pixel code), `__cvt_` (community templates), trigger types such as `__fsl` (form submit), `__evl` (element visibility) and `__hl` (history change), and the custom event names the triggers wait for.

Tag Manager shows configuration errors as absence. A paused tag, a tag with an empty required field (a blank conversion label), an invalid value (the conversion ID pasted with its `AW-` prefix) or no firing trigger is simply left out of the published file. So no `__awct` means no conversion tag is live, not that none was built; a user who says "the tag is right there" is usually telling the truth. Name paused or unpublished as likely causes and confirm through the account. Do not read `__paused` in the file as evidence: it appears in every container as part of the built-in list of tag types.

## Headless checks

Record network requests on load and on a test submit.

| Vendor | Request that proves a hit left |
|---|---|
| GA4 | `/g/collect` with `tid=G-...&en=<event>`, on Google's domain or a first-party server container |
| Google Ads | `googleadservices.com/pagead/conversion/<id>/`, `google.com/pagead/1p-conversion/` |
| Meta | `facebook.com/tr` with `ev=Lead` on submit |
| TikTok | `analytics.tiktok.com/api/v2/pixel` |
| LinkedIn | `px.ads.linkedin.com/collect?pid=` |
| Microsoft | `bat.bing.com/action/0?ti=` |

1. Consent gating: load without touching the banner and see which hits fire; accept and run again.
2. Runtime state: dump `window.dataLayer`, check the pixel objects exist.
3. Submit on staging with test data: attach the listeners from the table first, submit, then confirm the dataLayer event was pushed once, a conversion request left, and whether success was a URL change or an inline swap.
4. Load the thank-you page directly: if conversion tags fire on a bare load, it counts false conversions.
5. Log every `message` event before touching embeds to see what the vendor posts.

## Codebase checks

Search for the tag libraries and helpers (`gtag(`, `dataLayer`, `fbq(`, `ttq.`, framework tag helpers), then for the wiring that is usually missing: `send_to`, `'event', 'conversion'`, `generate_lead`. Open every submit handler and read the success branch. The classic silent failure is a fetch to the contact endpoint, a "submitted" state, and no tracking call in that branch. Single-page apps add more: tags loaded once with no history tracking, tags in only one layout, a thank-you page reached by client-side navigation so the first page view trigger never fires. For server sending, search for the Meta graph API host, the GA4 Measurement Protocol endpoint with `api_secret`, Google Ads offline conversion uploads, and click ID capture (`gclid`, `wbraid`, `gbraid`, `fbclid`, `msclkid`, `li_fat_id`).

Cross-check: the event name pushed in code must exactly match the name the container's trigger waits for. `formSubmitted` in code against `form_submit` in the container is a complete, silent failure.

## Install shapes for any tool

Never tell someone their tool is unsupported; every moment fits one of these.

1. A page listener works: the tool renders in the page and emits an event, a callback or a success element. Most email, CRM, landing page builder, popup and chat widgets fall here. Use the generic pattern or write a named detector.
2. Same domain, but not a form submit: an enrolment, a membership signup, a course completion. Use the thank-you pattern on the post-enrolment URL or a platform hook.
3. Half the code goes inside the vendor's tool: classic iframe forms served from the vendor's domain. Paste code into the vendor's thank-you or completion field that posts a message to the parent page, plus a listener that catches it.
4. Only the backend knows: a SaaS signup, an account created, a lead received by an API. No browser event exists, so the backend reports it ([tracking-server-side.md](tracking-server-side.md)) and the click ID must be carried from the browser session separately.
5. The conversion finishes on a domain the user does not own: course platforms, cart tools, hosted checkouts. A pixel may fire through a checkout tracking field, but the click ID lives in a cookie on the user's own domain and cannot cross. That is a structural limit, not a configuration mistake. The options are cross-domain linking where the vendor supports it, or server-to-server capture. This is the strongest real case for server-side tracking, so earn the recommendation carefully.

When nothing fits: ask what happens after submit (new URL, inline message, nothing visible), look at the page, check for a native integration, and only then use the generic AJAX or thank-you pattern.

## Ecommerce moments

The inference problem mostly disappears because an order record exists. Use the platform's confirmed-order surface: the checkout-completed event in a store platform's web pixel or native channel, server-side order hooks with a "tracked" flag in order metadata so refreshes never double count, or the order-confirmation webhook in a custom store. Hosted checkouts on a vendor's domain are shape 5. Store detail is in [tracking-ecommerce.md](tracking-ecommerce.md).

## Related

- [tracking-conversion-setup.md](tracking-conversion-setup.md), the setup flow and rules.
- [tracking-browser-side.md](tracking-browser-side.md), pixels and container builds.
- [tracking-server-side.md](tracking-server-side.md), backend moments, webhooks.
- [tracking-discrepancies-and-audit.md](tracking-discrepancies-and-audit.md), audit procedure.
- [tracking-ecommerce.md](tracking-ecommerce.md), store platforms.
- [cro-forms.md](cro-forms.md), improving the forms themselves.
- [../data-analysis/tracking-debugging.md](../data-analysis/tracking-debugging.md), debugging events.
