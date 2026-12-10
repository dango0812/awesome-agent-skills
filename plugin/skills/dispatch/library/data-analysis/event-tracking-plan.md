# Event tracking plan and taxonomy

Designs the analytics events a product or site sends, with one naming convention, required parameters, campaign tags and a tracking plan with owners, so later analysis rests on clean data.

Keywords: tracking plan, event taxonomy, event naming, analytics events, instrumentation, product analytics events, data layer, datalayer, event parameters, user properties, custom dimensions, utm, utm parameters, campaign tagging, key events, conversion tracking, consent mode, google analytics 4, ga4, 이벤트 설계, 이벤트 택소노미, 트래킹 플랜, 태깅, 이벤트 명명 규칙, UTM 파라미터, 전환 추적, 데이터 레이어

## When to open this

- Analytics is being set up from scratch, or a new feature needs events.
- Someone does not trust the numbers and wants an audit of what is tracked.
- Campaign traffic shows up as direct, or channel data looks like noise.
- A metric or experiment needs an event that may not exist.

Fixing events that misfire is in [tracking-debugging.md](tracking-debugging.md). Choosing the metrics these events feed is in [metric-frameworks.md](metric-frameworks.md).

## Procedure

1. Gather context. Current analytics and tag tools and what is broken, the tech stack (single-page app, server-rendered, site builder), the consent tool, the events already sent, the main conversions (signup, purchase, lead form, trial start), the micro-conversions (pricing view, demo request, feature discovery), paid channels in use, cross-domain needs.
2. Pick the mode. Build from scratch, audit what exists, or debug one issue.
3. Design the taxonomy on paper before touching any tool. Retrofitting names later is painful and splits history.
4. Write the tracking plan (template below), get it signed off, then implement.
5. Prefer events pushed from application code over clicks scraped from the page. Page scraping breaks when the design changes.
6. Verify every event end to end before release, see [tracking-debugging.md](tracking-debugging.md).
7. Mark only a few events as conversions or key events.
8. Report findings bottom line first, each with what, why and how, actions with owners and dates, and a confidence tag (verified, estimated or assumed).

## Naming convention

Format is object then action, in snake case, for example `form_submitted`, `plan_selected`, `video_started`, `checkout_completed`.

| Rule | Right | Wrong |
|---|---|---|
| Lower case only | `video_started` | `Video_Started` |
| Underscores only | `form_submitted` | `form-submit`, `formSubmit` |
| Noun before verb | `plan_selected` | `selected_plan`, `clickPricingPlan` |
| Past tense or clear state, consistently | `checkout_completed` | `checkout_complete`, `checkoutDone` |
| Specific | `trial_started` | `event_triggered` |
| Four words at most | `onboarding_step_completed` | a sentence |

Disagreement noted. One source mixed present forms such as `form_submit` with past forms. This file uses past tense throughout, as the fuller source's verb list does, because one tense keeps event lists sortable and unambiguous.

Standard verbs. Use only these and do not invent synonyms.

| Verb | Use for |
|---|---|
| `_started` | Start of a multi-step process |
| `_completed` | Successful end of a process |
| `_failed` | An attempt that errored |
| `_submitted` | A form or data submission |
| `_viewed` | Passive view of a page, modal or content |
| `_clicked` | A click on a specific element |
| `_selected` | A choice among options |
| `_opened`, `_closed` | Modal, drawer or chat |
| `_downloaded` | File download |
| `_activated` | Feature turned on for the first time |
| `_upgraded` | Plan or feature upgrade |
| `_cancelled` | Intentional termination |
| `_dismissed` | A prompt explicitly closed or ignored |
| `_searched` | Search query submitted |

## Standard parameters

| Parameter | Type | Example | Purpose |
|---|---|---|---|
| `page_location` | string | full URL | Often captured automatically |
| `page_title` | string | page title | Often captured automatically |
| `user_id` | string | internal id | Join to the CRM or database and build cohorts. Never an email or other personal data. |
| `plan_name` | string | `professional` | Segment by plan |
| `value` | number | `99` | Order or revenue value |
| `currency` | string | `USD` | Required whenever `value` is sent, as an ISO 4217 code |
| `content_group` | string | `onboarding` | Group pages or flows |
| `method` | string | `google_oauth` | How something was done |

## Event catalog for a subscription product

Adapt names to the product. Required parameters first, optional after the semicolon.

Acquisition and registration.
- `ad_clicked` with `utm_source`, `utm_campaign`; `utm_content`, `utm_term`
- `landing_page_viewed` with `page_location`, `utm_source`; `variant`
- `pricing_viewed` with `page_location`; `referrer_page`
- `demo_requested` with `source`; `plan_interest`
- `content_downloaded` with `content_name`, `content_type`; `gated`
- `signup_started`; `plan_name`, `method`
- `signup_completed` with `method`; `user_id`, `plan_name`
- `email_verified`; `method`
- `trial_started` with `plan_name`; `trial_length_days`
- `invitation_accepted` with `inviter_user_id`; `plan_name`

Onboarding.
- `onboarding_started`; `onboarding_variant`
- `onboarding_step_completed` with `step_name`, `step_number`; `time_spent_seconds`
- `onboarding_completed` with `steps_total`; `time_to_complete_seconds`
- `onboarding_skipped` with `step_name`; `step_number`
- `feature_activated` with `feature_name`; `activation_method`
- `integration_connected` with `integration_name`; `integration_type`
- `team_member_invited`; `invite_method`

Conversion.
- `plan_selected` with `plan_name`, `billing_period`; `previous_plan`
- `checkout_started` with `plan_name`, `value`, `currency`; `billing_period`
- `checkout_completed` with `plan_name`, `value`, `currency`, `transaction_id`; `billing_period`, `coupon_code`
- `checkout_failed` with `plan_name`, `error_reason`; `value`, `currency`
- `upgrade_completed` with `from_plan`, `to_plan`, `value`, `currency`; `trigger`
- `coupon_applied` with `coupon_code`, `discount_value`; `plan_name`

Engagement.
- `feature_used` with `feature_name`; `feature_area`, `usage_count`
- `search_performed` with `search_term`; `results_count`, `search_area`
- `filter_applied` with `filter_name`, `filter_value`; `result_count`
- `export_completed` with `export_type`, `export_format`; `record_count`
- `report_generated` with `report_name`; `date_range`
- `notification_clicked` with `notification_type`; `notification_id`

Retention.
- `subscription_cancelled` with `cancel_reason`; `plan_name`, `save_offer_shown`, `save_offer_accepted`
- `save_offer_accepted` with `offer_type`; `plan_name`, `discount_pct`
- `subscription_paused` with `pause_duration_days`; `pause_reason`
- `subscription_reactivated`; `plan_name`, `days_since_cancel`
- `churn_risk_detected`; `risk_score`, `risk_signals`

Support.
- `help_article_viewed` with `article_name`; `article_id`, `source`
- `chat_opened`; `page_location`, `trigger`
- `support_ticket_submitted` with `ticket_category`; `severity`
- `error_encountered` with `error_type`, `error_message`; `page_location`, `feature_name`

Micro-conversions worth tracking on most sites. `pricing_viewed`, `demo_requested`, `form_submitted` (with `form_name`, `form_location`), `content_downloaded`, `video_started`, `video_completed` (with `percent_watched`), `chat_opened`, `help_article_viewed`.

## User and event properties

Register as user-level properties the things you segment by. User id, plan, billing period, account creation date, onboarding completed, company size band. Register as event-level properties the details of one action, such as cancel reason, feature name, content name, signup method, error type. Analytics tools cap how many custom properties you can register (for example, Google Analytics 4 standard properties allow 50 event-scoped and 25 user-scoped custom dimensions as of 2024, check current limits), so choose the ones that matter for segmentation.

## Pushing events from code

The most reliable pattern is a small helper the application calls after the action succeeds, which a tag manager or analytics library then forwards.

```javascript
function trackEvent(eventName, parameters) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: eventName, ...parameters });
}

// after the account is created, not when the button is clicked
trackEvent('signup_completed', { method: 'email', user_id: newUser.id, plan_name: 'trial' });
```

Fire on success, not on intent. A click on "Sign up" is `signup_started`. The account existing is `signup_completed`.

Where code cannot change, track clicks on elements tagged with a stable attribute such as `data-track="demo-cta"` rather than on CSS classes or button text, which change with design.

Single-page apps do not reload on route changes, so page views must be sent on each route change, either from the router or from a history change trigger, and the automatic page view must be turned off to avoid doubles.

## The tracking plan

One shared table, the single source of truth.

| Event | Trigger (plain words) | Parameters | Implemented in | Status | Owner |
|---|---|---|---|---|---|
| `checkout_completed` | Payment confirmed by the payment provider | `value`, `currency`, `plan_name`, `transaction_id` | Server | Draft, implemented or verified | Engineering |

Change rules.
1. New event. Add it to the plan and get sign-off before building.
2. Rename. Send old and new together for about 30 days, then drop the old one.
3. Remove. Archive the row in the plan, never delete it, so history stays readable.
4. Add a parameter. Safe, build it and update the plan.
5. Remove a parameter. Treat as a rename, with an overlap period.
6. For fast-changing schemas, add a `schema_version` parameter to critical events so old and new can be told apart.

## Conversions and key events

Mark only the few events that represent real business outcomes, such as signup completed, checkout completed, demo requested and trial started. Do not mark micro-conversions unless ad campaigns optimize toward them. In Google Analytics 4, these are called key events since March 2024, and "conversion" now refers to ad platform conversion actions. Marking an event as key applies from then on, so mark them before you need the history (vendor behavior, check current docs).

For ad platforms, prefer importing the same conversion events from the analytics tool so there is one definition. Pick the platform attribution setting deliberately and write it down. Server-side conversion feeds recover conversions that browser tags lose to blockers and privacy settings.

## Campaign tags (`UTM` parameters)

| Parameter | Convention | Examples |
|---|---|---|
| `utm_source` | Platform or sender, lower case | `google`, `linkedin`, `newsletter` |
| `utm_medium` | Traffic type | `cpc`, `email`, `social`, `affiliate` |
| `utm_campaign` | Campaign id or name | `q1-trial-push` |
| `utm_content` | Creative or link variant | `hero-cta-blue` |
| `utm_term` | Paid keyword | `analytics-software` |

Rules.
- One lower-case vocabulary, kept in a shared sheet. `Email`, `email` and `e-mail` become three channels otherwise.
- Never put campaign tags on internal links between your own pages. They overwrite the visitor's real source.
- Do not tag organic or direct traffic.
- Paid traffic that shows up as direct means tags are missing or stripped by a redirect.

## Consent and privacy

- Where consent is required (for example under GDPR and ePrivacy rules in Europe), visitors who refuse are missing from data. Plan for the gap and say so in reports.
- Consent modes in some tools can send cookieless signals for refusing visitors and model the missing share. Data is then partly estimated, which must be stated.
- Consent rates vary a lot by region and banner design. Measure your own rate rather than assuming one.
- Never send names, emails, phone numbers or other personal data as event parameters.
- Filter internal and developer traffic, and check that known bots are excluded.

## Audit checklist

- Every conversion in the business has an event, fired on success.
- Names follow the convention, no duplicates in different spellings.
- `user_id` is sent after login, so analytics joins to the CRM.
- `value` always comes with `currency`.
- No event fires on every page load by mistake.
- No double firing from two tools tracking the same thing.
- Campaign tags follow the vocabulary, paid traffic is not landing in direct.
- Consent is handled for markets that need it.
- Every event in the plan has a status and an owner.

A simple score helps an audit report. Score coverage, naming, parameters, duplicates, consent and attribution out of 100 against the checklist, and list fixes in priority order.

## Cases to cover

- Several domains in one funnel, such as a marketing site and an app. Configure cross-domain measurement, or sessions restart at the hop.
- Mobile app and web in one product. Use the same event names and a shared user id.
- Events that happen on the server, such as renewals and refunds. Send them from the server, not the browser.
- Ad blockers and privacy settings. Expect undercounts on the client side.
- A legacy taxonomy. Map old names to new in the plan and run both through an overlap period.

## Check

- Tracking plan exists with trigger, parameters, location, status and owner per event.
- Names follow the convention and the verb list.
- Events fire on success and once per action.
- Campaign tags follow one vocabulary and never sit on internal links.
- Personal data never appears in event parameters.

## Related

- [tracking-debugging.md](tracking-debugging.md) shares "analytics events" and "data layer". Verifying and fixing what this plan builds.
- [metric-frameworks.md](metric-frameworks.md) shares "activation event". The metrics these events feed.
- [product-analytics.md](product-analytics.md) shares "event data". Cohorts and adoption built on these events.
- [attribution-models.md](attribution-models.md) shares "utm". Using campaign tags to credit channels.
- [ab-test-design.md](ab-test-design.md) shares "tracking". Checking a test is measured before launch.
- [data-quality-audit-and-cleaning.md](data-quality-audit-and-cleaning.md) shares "data quality". Cleaning what arrives anyway.
