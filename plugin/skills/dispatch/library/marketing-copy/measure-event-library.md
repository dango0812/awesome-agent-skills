# Event library by business type

Pick events to track for a marketing site, a product, subscriptions, a store or a business software product, with the properties each needs and the funnel sequences they form.

Keywords: event library, event list, events to track, marketing site events, product events, ecommerce events, saas events, subscription events, funnel events, event properties, 이벤트 목록, 추적할 이벤트, 이벤트 예시, 이커머스 이벤트, 구독 이벤트, 퍼널 이벤트

Naming and plan rules are in [measure-analytics-plan.md](measure-analytics-plan.md). Where a provider has a recommended event for the same thing (for example sign_up, purchase or add_to_cart in Google Analytics 4), send the provider's name and keep yours in the plan as the internal name ([measure-ga4-gtm.md](measure-ga4-gtm.md)).

## Marketing site

| Event | When | Properties |
|---|---|---|
| page_view | Page loaded | page_title, page_location, content_group |
| scroll_depth | Scroll threshold reached | depth (25, 50, 75, 100) |
| outbound_link_clicked | Click to another site | link_url, link_text |
| internal_link_clicked | Click within the site | link_url, link_text, location |
| video_played, video_completed | Video start and finish | video_id, video_title, duration |
| cta_clicked | Call to action clicked | button_text, cta_location, page |
| form_started | First field touched | form_name, form_location |
| form_field_completed | Field filled | form_name, field_name |
| form_submitted | Form accepted by the server | form_name, form_location |
| form_error | Validation failed | form_name, error_type |
| resource_downloaded | Asset downloaded | resource_name, resource_type |
| signup_started, signup_completed | Signup begun and finished | method, plan, source |
| demo_requested | Demo form accepted | company_size, industry |
| contact_submitted | Contact form accepted | inquiry_type |
| newsletter_subscribed | List signup | source, list_name |
| trial_started | Trial began | plan, source |

## Product

| Event | When | Properties |
|---|---|---|
| onboarding_started, onboarding_step_completed, onboarding_completed, onboarding_skipped | Onboarding progress | step_number, step_name, time_to_complete, step_skipped_at |
| first_key_action_completed | The value moment | action_type |
| session_started | App session | session_number |
| feature_used | Feature interaction | feature_name, feature_category |
| action_completed | Core action | action_type, count |
| content_created, content_edited, content_deleted | Content changes | content_type |
| search_performed | In-app search | results_count (strip personal data from any query text) |
| settings_changed | Setting changed | setting_name, new_value |
| invite_sent | Invitation sent | invite_type, count |
| error_occurred | Error shown | error_type, page |
| help_opened, support_contacted, feedback_submitted | Help and feedback | help_type, contact_method, issue_type, rating |

## Money

| Event | When | Properties |
|---|---|---|
| pricing_viewed | Pricing seen | source |
| plan_selected | Plan chosen | plan_name, billing_cycle |
| checkout_started | Checkout begun | plan, value |
| payment_info_entered | Payment details submitted | payment_method |
| purchase_completed | Payment confirmed | plan, value, currency, transaction_id |
| purchase_failed | Payment failed | error_reason, plan |
| trial_started, trial_ended | Trial lifecycle | plan, trial_length, converted |
| subscription_upgraded, subscription_downgraded | Plan change | from_plan, to_plan, value |
| subscription_cancelled | Cancellation | plan, reason, tenure |
| subscription_renewed | Renewal | plan, value |
| billing_updated | Payment method changed | none |

## Store

| Event | When | Properties |
|---|---|---|
| product_viewed, product_list_viewed | Product or list seen | product_id, product_name, category, price, list_name |
| product_searched, product_filtered, product_sorted | Browsing tools | results_count, filter_type, filter_value, sort_by |
| product_added_to_cart, product_removed_from_cart | Cart changes | product_id, price, quantity |
| cart_viewed | Cart seen | cart_value, items_count |
| checkout_started, checkout_step_completed | Checkout progress | cart_value, step_number, step_name |
| shipping_info_entered, payment_info_entered | Checkout details | shipping_method, payment_method |
| coupon_applied | Coupon used | coupon_code, discount_value |
| purchase_completed | Order placed | transaction_id, value, currency, items |
| order_confirmed, refund_requested, refund_completed | After purchase | transaction_id, reason, value |
| review_submitted | Product reviewed | product_id, rating |

## Business software

| Event | When | Properties |
|---|---|---|
| team_created | Workspace created | team_size, plan |
| team_member_invited, team_member_joined, team_member_removed | Team changes | role, invite_method |
| role_changed | Permission change | old_role, new_role |
| integration_viewed, integration_started, integration_connected, integration_disconnected | Integration lifecycle | integration_name, reason |
| account_created, account_upgraded, account_churned, account_reactivated | Account lifecycle | source, from_plan, to_plan, reason, tenure, revenue_lost |

## Properties worth carrying

User context: user_id, user_type (free, trial, paid), account_id, plan_type. Session: session_id, session_number, page, referrer. Campaign: source, medium, campaign, content. Product: product_id, product_name, category, price, quantity, currency. Timing: an ISO timestamp, time on page, session duration. Keep personal data such as emails and names out of all of them.

## Funnel sequences

- Signup: signup_started, a signup_step_completed per step, signup_completed, onboarding_started.
- Purchase: pricing_viewed, plan_selected, checkout_started, payment_info_entered, purchase_completed.
- Store: product_viewed, product_added_to_cart, cart_viewed, checkout_started, shipping_info_entered, payment_info_entered, purchase_completed.

Fire conversion events on server-confirmed success, not on button clicks ([tracking-conversion-moments.md](tracking-conversion-moments.md)).

## Related

- [measure-analytics-plan.md](measure-analytics-plan.md), event naming, the plan these events go into.
- [measure-ga4-gtm.md](measure-ga4-gtm.md), ecommerce events, sending them with the data layer.
- [tracking-conversion-moments.md](tracking-conversion-moments.md), funnel events, which moments count as conversions.
- [../data-analysis/event-tracking-plan.md](../data-analysis/event-tracking-plan.md), subscription events, the analyst's catalog.
