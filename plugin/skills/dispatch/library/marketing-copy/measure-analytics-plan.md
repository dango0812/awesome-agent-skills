# Marketing analytics plan

Set up or audit marketing analytics so every number can support a decision, covering the measurement rules (compute, match windows, argue from the goal), the tracking plan, event naming, campaign tags with fixed patterns per partner type, traffic from AI assistants, revenue per visitor by source, validation and privacy.

Keywords: analytics plan, tracking plan, marketing analytics, event naming, utm, utm parameters, campaign tagging, partner utm, custom channel group, ai assistant traffic, revenue per visitor, observation window, pending cohort, 마케팅 분석, 트래킹 플랜, 이벤트 이름 규칙, UTM 태그, 캠페인 태깅, 채널 그룹, 방문자당 매출

The full event catalog is in [measure-event-library.md](measure-event-library.md). Google Analytics 4 and Tag Manager setup is in [measure-ga4-gtm.md](measure-ga4-gtm.md). Getting conversions into ad platforms is in [tracking-conversion-setup.md](tracking-conversion-setup.md). Which channel deserves credit is in [measure-attribution.md](measure-attribution.md). Tests are in [measure-ab-testing.md](measure-ab-testing.md). The deeper analyst versions of the tracking plan and of tracking debugging live in `data-analysis` ([../data-analysis/event-tracking-plan.md](../data-analysis/event-tracking-plan.md), [../data-analysis/tracking-debugging.md](../data-analysis/tracking-debugging.md)).

## First understand

What decisions will the data inform and what are the key conversions? What is tracked now and with which tools? What is the stack, who implements (developers or marketing), and what privacy or consent rules apply? Read the product marketing context first.

Headless default: produce a tracking plan for the key conversions only, one naming convention, a tagging sheet, and a validation checklist, and list what you assumed.

## Rules for every number

1. Track for decisions. Each event should change a decision; skip vanity events. Start from the questions, work back to what you must track, and keep quality over quantity.
2. Name consistently. Agree the pattern before implementing and document it.
3. Keep data clean. Validate, monitor, and prefer clean data to more data.
4. Compute, do not eyeball. Derive every total, rate and change from row-level data with a script or spreadsheet, never by scanning rows and adding in your head. One dropped row corrupts everything after it. Check each headline figure a second way (a reconciliation total, a recount by another grouping) and chase any mismatch to the row. When a claim is about one segment (a campaign, ad set, channel or week), report that segment's own numbers; never let a neighboring group's total speak for it.
5. Match observation windows. A rate divides a numerator and a denominator from the same closed window. Never divide a full period's spend by a partial period's conversions or revenue; restate both over the weeks that have data and name those weeks. Cohort rates use only cohorts whose window has ended. A trial still inside its window is pending, not failed; leave it out of the denominator and label it pending.
6. Recommend against the stated goal. Analysis ends in a recommendation argued from the goal in the brief (the launch target, audience, revenue or positioning objective), not only from what is easiest. Name which goal each option serves and what it gives up.

## The tracking plan

One row per event: name, category, properties, trigger, notes. Event types: page views (automatic, enriched with metadata), user actions (clicks, form submits, feature use), system events (signup completed, purchase, subscription changed) and custom conversions (goal completions, funnel stages).

Output document:

```markdown
# [Site or product] tracking plan
Tools: [analytics tool, tag manager]. Last updated: [date]

## Events
| Event | Description | Properties | Trigger |
|---|---|---|---|
| signup_completed | User finishes signup | method, plan | Success page or server confirmation |

## Custom dimensions
| Name | Scope | Parameter |
|---|---|---|
| user_type | User | user_type |

## Conversions (key events)
| Conversion | Event | Counting |
|---|---|---|
| Signup | signup_completed | Once per session |
```

## Naming events

Object then action, lower case with underscores: signup_completed, form_submitted, article_read, checkout_payment_completed. Be specific where it matters (cta_hero_clicked rather than button_clicked) but put most context in properties, not the name. No spaces or special characters. Keep the provider's names for its automatic and recommended events (for example click, view_search_results, purchase and sign_up in Google Analytics 4) and map your internal names to them explicitly; giving a custom event a name does not make the provider collect it.

Standard properties: page (title, location, referrer), user (user_id, user_type, account_id, plan_type), campaign (source, medium, campaign, content, term), product (id, name, category, price). Keep property names consistent, do not duplicate automatic properties, and never put personal data in them.

## Campaign tags

| Parameter | Purpose | Example |
|---|---|---|
| utm_source | Who sent the traffic | google, newsletter-name |
| utm_medium | Kind of channel | cpc, email, social |
| utm_campaign | Campaign | spring-sale |
| utm_content | Version or placement | hero-cta |
| utm_term | Paid search keyword | running-shoes |

Rules:
- Lower case everything. Analytics treats "LinkedIn" and "linkedin" as two sources and never merges them.
- One separator for the whole company (hyphens here), no spaces, underscores or plus signs.
- One spelling per source ("linkedin", never also "li" or "linkedin.com"). Keep allowed values in a shared sheet and build links from it.
- No personal data: no emails, names, phone numbers or user IDs. They land in reports and referrer logs, and Google's terms forbid sending personal data to Analytics.
- Specific but short: blog-footer-cta, not cta1.
- Click the final link and check the landing URL; shorteners and redirects can drop or double parameters.

### Fixed patterns per partner type

Partner links break most often because each deal is named on the spot. Fix the pattern once: medium names the kind of deal, source names who sent the traffic.

| Partner type | utm_source | utm_medium | utm_campaign | utm_content |
|---|---|---|---|---|
| Newsletter | partner (one per partner across its publications) | newsletter | partner-publication-yyyy-mm | placement-yyyy-mm-dd |
| Creator | platform | creator | creator name | post date or video ID |
| Podcast | podcast | podcast | podcast-yyyy-mm | spot-yyyy-mm-dd (pre-roll, mid-roll) |
| Affiliate | partner | affiliate | partner-affiliate | placement if several |
| Community | community | community | community-program | channel or post if known |

Use "creator" as the medium for paid creator deals, not "social" (mixes with organic posts) or "video" (mixes with paid video ads). One link per placement: a newsletter that runs you on two dates gets two links, and the monthly campaign value rolls them up. Google Analytics 4's default channel grouping sends mediums such as newsletter, creator, podcast and community to Unassigned (affiliate and email map to default channels), so add a custom channel group with a rule per medium. Podcast and video links are often not clickable; pair them with a promo code or vanity URL ([partners-influencers.md](partners-influencers.md)).

### Traffic from AI assistants

You cannot tag links that chat assistants put in answers. Some visits arrive with an assistant referrer (such as chatgpt.com or perplexity.ai) or an assistant-added source; many arrive as direct or later through branded search. Add a channel group rule that matches known assistant referrers and sources into an "AI assistants" channel and update the list as assistants appear. Treat it as a floor; most of the effect may be hidden in direct and branded search. Measuring the full effect belongs to `seo` ([../seo/ai-referral-attribution.md](../seo/ai-referral-attribution.md)).

## Revenue per visitor by source

Show it beside conversion rate when comparing sources. Revenue per visitor for a source is the revenue linked to that source's visitor cohort divided by the unique visitors in that cohort, counting visitors who did not buy. Pick one identity and source rule (for example first-touch source), document it, and keep unknown sources visible. Sessions, clicks and purchasers are different denominators. With zero visitors the rate is undefined.

Use a fixed follow-up window (for example revenue within 30 days of the first visit), compare only cohorts whose window is complete, and show newer ones as pending. Join payments once, subtract refunds within the window, treat tax and pass-through amounts consistently, use one currency or a stated conversion, and state the policy for later refunds. Never divide all-time customer revenue by this month's new visitors.

| Source, same 30-day window | Visitors | Buyers | Conversion | Net revenue | Revenue per visitor |
|---|---|---|---|---|---|
| A | 1,000 | 50 | 5 percent | 2,500 | 2.50 |
| B | 1,000 | 20 | 2 percent | 4,000 | 4.00 |

B converts fewer visitors but earns more per visitor (lab-checked). Revenue per visitor equals conversion rate times revenue per buyer for the same cohort; repeat purchases belong in revenue per buyer. When the two disagree, look at order value, repeats, refunds and customer mix before favoring the higher conversion rate. Use it with acquisition cost per visitor and contribution margin before moving budget; a higher figure alone does not mean more profit or incremental impact. Show cohort counts and uncertainty, especially when a few large buyers dominate, and reconcile summed cohort revenue to the backend total for the same visitors and window.

## Validation

Tools: the analytics debug view, the tag manager's preview mode, browser extensions that show tags and the data layer. Check that events fire on the right triggers, properties fill correctly, nothing duplicates, it works across browsers and phones, conversions record correctly and no personal data leaks.

| Symptom | Look at |
|---|---|
| Events not firing | Trigger setup, tag manager loaded |
| Wrong values | Variable path, data layer structure |
| Duplicates | Two containers, a trigger firing twice |

## Privacy

Consent is required before analytics and ad cookies in the EU, UK and several other places; wait for it with consent mode or your consent platform, collect only what you need, set retention, support deletion requests, and keep personal data out of events and tags. Rules differ by country and change; check the current law where you operate ([outbound-compliance.md](outbound-compliance.md) covers marketing consent).

## Related

- [measure-event-library.md](measure-event-library.md), event naming, events by business type.
- [measure-ga4-gtm.md](measure-ga4-gtm.md), tracking plan, implementing it.
- [tracking-conversion-setup.md](tracking-conversion-setup.md), utm, conversions sent to ad platforms.
- [measure-attribution.md](measure-attribution.md), campaign tagging, credit across channels.
- [../data-analysis/event-tracking-plan.md](../data-analysis/event-tracking-plan.md), tracking plan, the analyst's full version.
- [../data-analysis/funnel-analysis.md](../data-analysis/funnel-analysis.md), pending cohort, cohort and funnel method.
