# Lead and contact form optimization

Raise completion of lead capture, contact, demo, quote, application, survey and checkout forms while keeping the data that matters, covering field costs, field-by-field rules, layout, multi-step forms, errors, the submit button, trust, form types, mobile, measurement, an audit shape and experiments.

Keywords: form optimization, form cro, lead form, contact form, demo request form, form fields, multi step form, inline validation, error messages, submit button, form abandonment, progressive profiling, 폼 최적화, 리드 양식, 문의 양식, 입력 필드, 다단계 양식, 오류 메시지, 양식 이탈

Account creation forms belong to [cro-signup.md](cro-signup.md), forms inside modals to [cro-popups.md](cro-popups.md), and the surrounding page to [cro-page.md](cro-page.md).

## First identify

The form type (lead capture, contact, demo or sales, application, survey, checkout, quote); its current state (field count, completion rate, mobile and desktop split, where people abandon); and the business context (what happens to submissions, which fields are really used in follow-up, any legal requirements). Ask whether field-level analytics exist.

Headless default: if follow-up usage is unknown, treat only email (plus name for demos and contacts) as required and mark every other field optional pending confirmation.

## Principles

Every field has a cost. A rough rule from the sources: three fields as baseline, four to six cut completion about 10 to 25 percent, seven or more about 25 to 50 percent or more (practitioner estimates, unverified). For each field ask whether you truly need it before you can help, whether you can get it another way, and whether you can ask later. For lead forms, three to five fields is a working ceiling, and seven or more required fields is a high-priority finding unless qualification value is proven. Each required field must justify itself with a downstream use; "nice for sales" is not a justification. Phone, company size and address are the biggest abandonment drivers on top-of-funnel forms, so justify them, move them to a second step or collect them over time.

Value must exceed effort, so state clearly above the form what they get and reduce perceived effort. Reduce mental load with one question per field, plain conversational labels, logical grouping and order, and smart defaults.

## Field by field

- Email. One field with no confirmation field, validation when they leave the field, typo suggestions for common domains, the email keyboard on mobile.
- Name. Test one name field against first and last; split only if personalization needs it.
- Phone. Optional where possible, and if required say why; format as they type; handle country codes.
- Company. Auto-suggest; infer from the email domain or enrich after submission instead of asking.
- Job title. A dropdown if categories matter, free text if answers vary widely; consider optional.
- Free-text message. Optional, with light length guidance, expanding on focus.
- Dropdowns. A "select one" placeholder, search for long lists, radio buttons when under five options, and "other" with a text box.
- Checkboxes. Clear parallel labels, a reasonable number, and a "select all that apply" note.

## Layout

Order fields from easiest (name, email) through commitment-building ones to sensitive ones last (phone, company size), grouped logically. Keep labels visible above fields, because placeholders vanish while typing and leave people unsure what they are filling in; use placeholders for examples such as name@company.com and help text only when it truly helps. Give fields room, make the button stand out, use tap targets of at least 44 pixels, and default to a single column (two columns only for short related pairs like first and last name).

Go multi-step when there are more than five or six fields, distinct sections, conditional paths or complex forms such as applications and quotes. Show progress (step x of y), start easy and end sensitive, one topic per step, allow going back, save progress across refreshes, and mark required versus optional. A progressive commitment pattern runs email only, then name and company, then qualifying questions, then contact preferences.

## Errors

Validate when people leave a field, not aggressively while they type, with clear visual states. Messages name the specific problem and the fix, sit next to the field and never clear the input ("enter a work email, such as name@company.com", not "invalid input"). On submit, focus the first error, summarize several errors, and preserve everything entered.

## Submit button

Use action plus what they get ("get my free quote", "download the guide", "request a demo", "start free trial") instead of "submit" or "send". Place it right after the last field, aligned with the fields, large and high contrast, and sticky or clearly visible on mobile. Show a loading state that disables the button, a success state with clear next steps, and a clear error state. Offer at least three button text options with reasoning.

## Trust and perceived effort

Near the form, add a privacy line, security badges if the data is sensitive, a testimonial and the expected response time. Reduce perceived effort with "takes 30 seconds", a field count, less clutter and white space. Answer objections with "no spam, unsubscribe any time", "we will not share your number" and "no card required".

## By form type

- Lead capture for gated content. The minimum (often email only), a clear statement of what they get, enrichment questions after download, and a test of email only against email plus name ([cro-lead-magnets.md](cro-lead-magnets.md)).
- Contact. Email or name plus message, optional phone, response time expectations, alternatives such as chat or phone, and a topic dropdown for routing.
- Demo request. Name, email and company required, phone optional with a preferred contact choice, a use case or goal question to personalize, and an inline calendar that can raise show rates ([revops-routing.md](revops-routing.md)).
- Quote. Multi-step, easy questions first, technical detail later, saved progress.
- Survey. A progress bar, one question per screen, skip logic, maybe an incentive.

## Mobile

Touch targets of at least 44 pixels, the right keyboard for each field, autofill support, a single column, a sticky submit button and minimal typing through buttons and dropdowns. Treat mobile separately from desktop in every audit.

## Measurement

Track form views, first field focus, each field completed, errors by field, submit attempts and successful submissions. From these get the start rate (views to starts), completion rate (starts to submissions), drop-off by field, error rate by field, time to complete in total and per field, and completion by device ([tracking-conversion-setup.md](tracking-conversion-setup.md)). If field-level data does not exist, instrument it before optimizing.

## Audit output

1. Form audit. For each issue, the issue, its likely impact, the specific fix and a high, medium or low priority. Never just say "remove fields"; name which and why.
2. Recommended design. Required fields with justification, optional fields with rationale, field order, labels, placeholders and button copy, error messages per field, and layout guidance, with the qualifying reason for any single versus multi-step choice.
3. Test hypotheses with expected outcomes.

Raise a form review unasked when a lead form underperforms, when a demo or contact page is being built, when leads arrive but quality is poor (often wrong fields or missing qualification questions), when mobile completion lags desktop, or when a form has seven or more fields.

## Experiments

- Structure. Single versus multi-step with progress; one versus two columns; embedded versus a separate page; above the fold versus after content; minimum fields; phone or company field in or out; required versus optional balance; enrichment to prefill; hiding fields for known visitors.
- Smart forms. Real-time validation, progressive profiling over several visits, conditional fields, company auto-suggest.
- Copy and design. Label clarity, placeholder text, help text shown, hidden or on hover, error tone, button text, color, size and placement, and trust elements near the button.
- Type-specific. Demo forms with or without phone, a preferred contact choice, a "biggest challenge" question, a calendar instead of a form; lead forms email only versus email plus name, value messaging above, gated versus open, follow-up enrichment; contact forms with a routing dropdown, optional message, alternative channels and response time.
- Mobile. Larger targets, keyboards per field, sticky button, auto-focus on the first field, card versus minimal styling.

## Related

- [cro-page.md](cro-page.md), form cro, the page around the form.
- [cro-signup.md](cro-signup.md), form fields, account creation forms.
- [revops-routing.md](revops-routing.md), demo request form, what happens after submit.
- [copy-headlines-and-ctas.md](copy-headlines-and-ctas.md), submit button, button and microcopy craft.
- [measure-ab-testing.md](measure-ab-testing.md), form abandonment, testing form changes.
