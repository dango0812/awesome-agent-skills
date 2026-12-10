# Tracking debugging

Finds why analytics events are missing, doubled or wrong by checking each layer from the application code up to the reports, and fixes the cause instead of the symptom.

Keywords: tracking debugging, missing events, duplicate events, double counting, event not firing, parameters not set, data layer, tag manager, google tag manager, gtm preview, debugview, network tab, collect request, sessions inflated, self-referral, cross-domain tracking, conversions mismatch, 이벤트 누락, 중복 이벤트, 태그 디버깅, 추적 오류, 트래킹 디버깅, 전환 불일치, 태그 매니저

## When to open this

- An event that should exist does not show up, or shows up twice.
- Parameters arrive empty or as "(not set)".
- Sessions or users look too high or too low.
- Conversions differ between the analytics tool and an ad platform.

Designing the events in the first place is [event-tracking-plan.md](event-tracking-plan.md).

## How tracking fails

Tracking bugs are quieter than code bugs. Nothing throws an error, data is just missing or wrong. They often appear only in production, and can come from timing, consent, ad blockers or configuration. Work layer by layer and verify each one before moving up. Do not guess.

## The layers, bottom up

| Layer | What to check | Tool |
|---|---|---|
| 1. Application code | Did the app push the event with the right name and keys at the right moment? | Browser console, for example `dataLayer.filter(e => e.event === 'signup_completed')` |
| 2. Tag manager | Did the trigger fire, and did variables resolve to real values? | The tag manager's preview or debug mode |
| 3. Network | Was a request sent, once, with the right payload? | Browser developer tools, Network tab, filtered to the analytics endpoint (for Google Analytics 4 the path contains `/g/collect`) |
| 4. Processing | Did the tool accept it, or was it filtered (internal traffic filter, consent, wrong property)? | The tool's live debug view |
| 5. Reports | Does it appear in reports? Standard reports can lag by a day or two. | Reports, after the delay |

When something is missing at layer 5, start at layer 1 and walk up.

## Common problems

### Fires in the tag manager but not in the analytics tool

1. Consent denied for analytics in the test browser. Test with consent granted.
2. An internal traffic filter is excluding your own visits. Check filter settings and your IP rule.
3. The debug view only shows traffic flagged as debug. Turn on debug mode for the test.
4. Wrong property or measurement id. Compare the id in the tag with the property you are viewing.
5. Two configuration tags. Remove the duplicate and keep one on all pages.

### Does not fire at all

1. The trigger did not fire. Check it appears under the action in preview.
2. Trigger conditions do not match. Compare variable values at the moment of the action with the conditions.
3. Event name mismatch between the code push and the trigger. Matching is exact and case-sensitive.
4. Timing. The element did not exist yet at page view. Use a DOM ready or window loaded trigger.
5. Single-page app route changes do not fire a page view. Use a history change trigger or push from the router.
6. A form submitted by script does not fire a form trigger. Push an event from the success callback instead.

### Parameters missing or "(not set)"

1. Check the parameter in the network payload. Missing there means the tag variable did not resolve.
2. Check the variable value in preview. Undefined means the push lacked the key or the key is misspelled.
3. Check the push in the console. Is the key present and spelled the same?
4. Some tools only show custom parameters in reports after you register them as custom dimensions. Unregistered parameters exist in raw data but not in reports.

### Duplicate events

Count tags fired in preview and requests in the Network tab for one action. Common causes:
- Automatic tracking (such as enhanced measurement of outbound clicks, scrolls, video or file downloads) plus a manual tag for the same thing. Turn one off.
- Two configuration tags.
- A single-page app firing a page view from the router and from a history change trigger, or from the automatic page view. Keep one source.
- Two triggers that both match. Make triggers specific and add exclusions.
- The analytics library hardcoded in the page and also loaded by the tag manager.

### Sessions or users look wrong

Too many sessions. Several configuration tags, double page views on a single-page app, or the client id cookie not persisting (blocked or cleared).

Too few. Consent refusals (expected under strict consent), overly broad filters, tags missing on some pages.

Users counted as new on every page. Cross-domain tracking not set up, cookie domain mismatch, or your own domains not excluded as referrers.

### Conversions differ between analytics and an ad platform

1. Attribution windows and models differ. Each tool has its own defaults, and the gap is often legitimate.
2. The imported conversion is linked to a differently named event.
3. The accounts are not linked, or sync has not run yet (often a day or two after a change).
4. Matching is weak. Enhanced matching features that send hashed identifiers improve it, where privacy rules allow.

Report both numbers, name the gap and say which one you use, see [attribution-models.md](attribution-models.md).

### Signals to raise without being asked

- Events firing on every page load. A trigger is too broad and counts are inflated.
- No user id sent. Analytics cannot join the CRM or build cohorts.
- Analytics and ad platform conversions far apart. Window mismatch or double firing.
- No consent handling for markets that need it. Legal exposure and undercounting.
- Every page reported as one generic path. Single-page routing not handled.
- Paid traffic arriving as direct. Campaign tags missing or stripped.

## Tag manager hygiene

Vendor practice for Google Tag Manager, summarized. Check the vendor's current docs for exact menu names.

- Names that say what things are, such as "GA4 - signup_completed" for tags, "DL Event - signup_completed" for triggers and "DLV - plan_name" for data layer variables.
- One configuration tag on all pages. One event tag per event.
- A constant variable for the measurement id.
- Separate development, staging and production environments, with developers testing against staging.
- Publishing routine. Test in preview, confirm in the analytics debug view, read the change diff, write version notes saying what changed and why (for example "v1.2 fix duplicate page view on single-page app"), publish, then confirm in the real-time view.

Common mistakes and fixes.

| Mistake | Symptom | Fix |
|---|---|---|
| Tag on all pages when it should be scoped | Inflated counts | Add page conditions |
| Wrong data layer variable path | Parameter undefined | Inspect the data layer structure in preview |
| Configuration tag fires more than once | Duplicate sessions | One trigger, all pages |
| Automatic and manual tracking of the same thing | Duplicates | Turn one off |
| Trigger fires before the element exists | Element not found | Use DOM ready or window loaded |
| Form trigger silent | Form submits by script | Push an event from the success callback |

## Debug checklist

```
[ ] Exact event name and parameters written down
[ ] App pushes the event (console check)
[ ] Tag manager preview shows the trigger at the right moment
[ ] Variables resolve to real values
[ ] Network shows one request with the right payload
[ ] Debug view shows the event within about a minute
[ ] Parameters present and correct in the debug view
[ ] Event appears in reports after the processing delay
[ ] Tested with analytics consent granted
[ ] Internal traffic filter not hiding the test
```

## Cases to cover

- The bug only happens in production. Test against the production container with preview, never by guessing from staging.
- Ad blockers in the tester's browser. Use a clean profile.
- Events sent from the server do not appear in browser tools. Check server logs and the tool's server-side debug options.
- Historical data stays wrong after the fix. Note the fix date on every chart and do not compare across it.

## Check

- The failing layer is identified, and every layer below it is verified.
- The fix is tested end to end with the checklist.
- The tracking plan is updated with the fix and its date.
- Reports note the period with bad data.

## Related

- [event-tracking-plan.md](event-tracking-plan.md) shares "data layer" and "event naming". The plan the fix should match.
- [attribution-models.md](attribution-models.md) shares "conversions mismatch". Why tools credit differently.
- [funnel-analysis.md](funnel-analysis.md) shares "drop-off". A stage drop that is really a tracking gap.
- [data-quality-audit-and-cleaning.md](data-quality-audit-and-cleaning.md) shares "duplicates". Cleaning duplicated data after the fact.
