# Forms

How to build forms people finish: fewer fields, real labels, the right input types and autofill, errors at the right moment in words that help, and submission that never loses what the user typed.

Keywords: form, form design, input, label, placeholder, autocomplete, autofill, input type, inputmode, validation, inline validation, error message, error summary, required field, multi-step form, wizard, conditional fields, file upload, autosave, double submit, unsaved changes, 폼, 입력 폼, 입력 필드, 유효성 검사, 오류 메시지, 자동 완성, 회원가입 폼, 파일 업로드

## Ask for less

Every field is work for the user and a chance to give up. Before building, list each field and the reason the product needs it now.

- Cut what you can collect later. Start with the minimum (often just an email) and ask for the rest when it is needed.
- Derive what you can. Country from the address lookup, company from the email domain, city from the postal code where that is reliable.
- Default to the most common choice when a default is safe, such as the most popular plan.
- A widely quoted claim says each extra field costs about 10 percent of conversions. It is not a measured constant, so treat it as a reason to test, not a fact.
- Conversion tactics for signup and lead forms are marketing work. See `marketing-copy`.

## Layout and structure

- One column. People read a form top to bottom; two columns make them zigzag and skip fields. Short related pairs (expiry month and year) can share a row.
- Labels above the field. They survive long translations and narrow screens better than labels to the left.
- Group related fields with `<fieldset>` and `<legend>`. Radio groups and checkbox groups always get one, so the question is read with each option.
- Put fields in the order people think about them, easiest first. On long forms that builds momentum.
- Mark the minority. If most fields are required, mark the optional ones "(optional)". If most are optional, mark the required ones. Never rely on a red asterisk alone; say "required" in text the first time or in the label.
- Size fields to their expected input. A postal code field that spans the page suggests a long answer.
- Help text goes between the label and the field, tied to the input with `aria-describedby`, so it is read before the user types.

## Labels

- Every field has a visible label. A placeholder is not a label. It disappears on input, often fails contrast, and is not reliably read as the field name.
- Tie label and control together with `for` and `id`, or wrap the control in the label. Then clicking the label focuses or toggles the control.
- Checkboxes and radios share one hit target with their label, with no dead gap between them.
- The accessible name contains the visible label text, best at its start (WCAG 2.5.3 Label in Name asks that it contain it), so voice users can say what they see.
- If you show an example, put it in the help text ("For example, 1990-04-23"). If you also use a placeholder, keep it an example pattern and end it with `…` when it is a prompt.

## Input types, keyboards and autofill

The right `type`, `inputmode` and `autocomplete` give mobile users the right keyboard and let browsers and password managers fill the form. Fields that collect information about the user must say their purpose with `autocomplete`, which is WCAG 1.3.5 Identify Input Purpose (AA).

| Field | `type` | `inputmode` | `autocomplete` | Notes |
|---|---|---|---|---|
| Full name | `text` | | `name` | One field works for every culture. Split only if the system truly needs given and family names (`given-name`, `family-name`) |
| Email | `email` | | `email` | `spellcheck="false"`, `autocapitalize="off"` |
| Phone | `tel` | | `tel` | Accept spaces, dashes and brackets; normalize on the server |
| Website | `url` | | `url` | |
| Username | `text` | | `username` | `spellcheck="false"`, `autocapitalize="off"` |
| Current password | `password` | | `current-password` | Offer a show password toggle |
| New password | `password` | | `new-password` | Say the rules before the user types |
| One-time code | `text` | `numeric` | `one-time-code` | Lets phones offer the code from a message |
| Street address | `text` or `textarea` | | `street-address`, or `address-line1` and `address-line2` | |
| Postal code | `text` | | `postal-code` | Not `number`. Many countries use letters, and leading zeros matter |
| Country | `select` or combobox | | `country` or `country-name` | |
| Card number | `text` | `numeric` | `cc-number` | Not `number`. Allow spaces |
| Card expiry, security code | `text` | `numeric` | `cc-exp`, `cc-csc` | |
| Organization | `text` | | `organization` | |
| Birthday | three `text` fields or one with a pattern | `numeric` | `bday-day`, `bday-month`, `bday-year` or `bday` | Date pickers are slow for dates far in the past |
| Search | `search` | | `off` | Add `enterkeyhint="search"` |
| Quantity, amounts | `text`, or `number` for small integers with a spinner | `decimal` for amounts, `numeric` for whole counts | | |

Why to avoid `type="number"` for codes and identifiers. It accepts `e`, `+` and `-`, drops leading zeros, and a mouse wheel over a focused field can silently change the value. Use it only for real quantities where a spinner makes sense.

More input attributes worth knowing.

- `enterkeyhint` labels the mobile enter key (`next`, `done`, `go`, `search`, `send`).
- `spellcheck="false"` on emails, codes and usernames, or the browser underlines them as typos.
- `autocomplete="off"` on fields that are not about the user, such as a one-off search or a code that should not be remembered. Browsers often ignore it on login fields, which is fine there.
- `name` attributes that mean something. They help autofill and make server handling readable.
- Never block paste with `onPaste` and `preventDefault`. Blocking paste on password and code fields fights password managers and fails WCAG 3.3.8 Accessible Authentication (Minimum), which asks that login not depend on remembering or retyping.

## Names, addresses and phones across countries

- Do not force a first name and last name split. Many people have one name, several family names, or the family name first.
- Do not validate names against a letter list. Accents, apostrophes, hyphens, spaces and non-Latin scripts are all real names.
- Postal codes, states and address lines vary by country. Ask for the country first and adapt the rest, or use one free address field plus a lookup.
- Phone numbers. Accept what people type, with spaces and punctuation, and a country selector or a leading `+`. Normalize on the server.
- Punishing people for formatting (rejecting a phone number because it has spaces) drains goodwill fast. Accept the input and clean it up yourself.
- Locale rules for dates, numbers and text direction are in [i18n-and-rtl.md](i18n-and-rtl.md).

## When to validate

Validate at the moment an error is useful, never before the user has had a chance.

| Moment | What to check | Why |
|---|---|---|
| On submit | Everything, always | The last line of defense. Required fields are best checked here |
| On blur (leaving the field) | Format, length, matching fields such as confirm password | The user has finished that field and can fix it now |
| On input, while typing | Only to clear an error the user is fixing | Rewarding a fix right away feels good. Showing new errors on every keystroke feels like nagging |
| Never | Errors on fields the user has not touched yet | Red borders on a fresh form read as an accusation |

- In CSS, `:user-invalid` matches only after the user has interacted with the field, unlike `:invalid`, which matches from the start. All current major browsers support it.
- Password rules shown live as a checklist (length, character types) are the exception to the typing rule. They are guidance, not errors.
- Server checks such as "email already registered" can run on blur with a short debounce, with a visible checking state.
- Always validate again on the server. Client validation is for the user's convenience, not for security.

The submit button stays enabled until the request starts. Disabling it until the form is valid hides why it cannot be pressed and gives keyboard and screen reader users nothing to act on. Some sources and design systems disable it; this file picks enabled because the error on press explains itself.

## Error messages

- Put the error next to the field, below the label or below the input, in the same place every time.
- Link it to the input with `aria-describedby` and mark the input `aria-invalid="true"`. Both get read when the field takes focus.
- Say what is wrong and how to fix it. "Enter an email address like name@example.com", not "Invalid input". Words for errors are in [ux-copy.md](ux-copy.md).
- Do not rely on red alone. Add an icon and the text.
- Keep what the user typed. The one common exception is a password field, which some security policies clear.
- On submit with errors, move focus to the first invalid field, or to an error summary at the top on long forms. The summary lists each error as a link to its field. This pattern comes from the GOV.UK Design System.
- WCAG 3.3.1 Error Identification (A) asks that errors are identified in text. WCAG 3.3.3 Error Suggestion (AA) asks that you suggest the fix when you know it.

```html
<div class="field">
  <label for="email">Email</label>
  <p id="email-hint" class="hint">We send the receipt here.</p>
  <input id="email" name="email" type="email" autocomplete="email"
         spellcheck="false" autocapitalize="off"
         aria-describedby="email-hint email-error" aria-invalid="true">
  <p id="email-error" class="error">Enter an email address like name@example.com</p>
</div>
```

When there is no error, remove `aria-invalid` and the error element (or empty it), and drop its id from `aria-describedby`.

## Submitting

A form has four states at submit time, and each one needs a design.

1. Submitting. The button shows progress ("Saving…") and ignores further presses. Guard double submits in code too, and make the server tolerate a repeat request where it matters.
2. Success. Say what happened and what comes next, inline or by moving to the next page. Clear any saved draft.
3. Field errors from the server. Map them onto the fields, the same way as client errors.
4. Server or network failure. Say it plainly, keep all input, and offer to try again. A failed save that empties the form is the worst outcome a form can have.

More rules.

- Changing a field must not submit the form or jump to a new page by itself (WCAG 3.2.2 On Input). Let the user press the button.
- A reset or clear button is rarely needed and easy to hit by mistake. Leave it out unless users ask for it.
- Warn before leaving a page with unsaved changes. Browsers show their own generic message, ignore custom text, and only show it once the user has interacted with the page.

```js
let dirty = false;
form.addEventListener('input', () => { dirty = true; });
form.addEventListener('submit', () => { dirty = false; });
window.addEventListener('beforeunload', (event) => {
  if (dirty) event.preventDefault(); // shows the browser's own "leave site?" prompt
});
```

In a single page app, also add a guard in the router for in-app navigation, since `beforeunload` only fires when the document unloads.

- For legal, financial or data changing submissions, let the user review before submitting, or make the action reversible, or ask for confirmation (WCAG 3.3.4 Error Prevention, AA).
- Do not ask for the same information twice in one process. Prefill it or offer "same as billing address" (WCAG 3.3.7 Redundant Entry, A).

## Multi-step forms

- Split a long form into steps only when the steps are real chunks of the task. Two or three steps is common for signup and checkout.
- Show progress. A step list with the current step marked `aria-current="step"` and a visible "Step 2 of 3".
- Validate each step before Next. Stay on the step and show the errors if something is missing.
- Back keeps the data. So does the browser's back button, which means each step needs its own history entry or URL.
- Completed steps can be revisited from the step list. Future steps stay locked until the earlier ones are done.
- End with a review step that shows what the user entered, with links to change each part, before the final submit.
- For long forms, save progress so people can return later.
- Move focus to the new step's heading when a step changes, so screen reader users know where they are.

## Conditional fields

- Show a field only when an earlier answer makes it relevant (a "Company name" field after choosing "Business account").
- Validate only the fields that are visible. A hidden required field must not block submit.
- Decide what happens to a value when its field hides. The default here is to clear it, so data the user can no longer see is never submitted. If you keep it, keep it on purpose and say so in the review step.
- Reveal the field right after its trigger, without moving focus. A radio or checkbox that reveals more can carry `aria-controls` and the revealed block should follow it in the reading order.

## File upload

- Use a real `<input type="file">` with a label. Drag and drop is an extra path, never the only one.
- Say the limits before the user picks a file: accepted types and maximum size. Set `accept` to match, and check type and size again on the server.
- Show the chosen files in a queue with their names and a remove button each.
- During upload show progress per file with `role="progressbar"` or a native `<progress>`, and a way to cancel.
- Errors are per file and specific: "report.exe is not a supported type. Upload a PDF or JPG", "scan.pdf is 18 MB. The limit is 10 MB".
- Multiple files need `multiple` and a clear count ("2 files uploaded").

## Autosave and drafts

- Save drafts on a short interval or on pause in typing, and show a quiet "Draft saved" with the time.
- If saving fails, say "Could not save. Retrying" and keep the text locally until it works.
- On return, restore the draft and say so, with a choice to discard it.
- After a successful submit, delete the draft so the restore message does not appear again.

## Forms in React

- Prefer uncontrolled inputs (`defaultValue`, read on submit or through `FormData`) unless a parent truly needs every keystroke. Controlled inputs must stay cheap per keystroke.
- An input with `value` needs an `onChange`, or React makes it read only. Use `defaultValue` when you only need an initial value.
- React 19 form actions and `useActionState` handle pending and error state for server submissions; `useFormStatus` reads the pending state from inside the form.
- Keep the user's input on a failed server action. Return the submitted values with the errors and put them back in the fields.

## Scenarios to test

Each line is a test worth automating, or at least running by hand.

- Valid data submits and shows success or goes to the success page.
- Empty submit shows the required errors and focuses the first one.
- A bad email or phone shows a format error on blur.
- Too short password and mismatched confirmation show their errors.
- Errors disappear once fixed, and the error is linked to the field through `aria-describedby`.
- Over the maximum length shows an error or stops input, with a visible counter.
- A server 500 shows an error and keeps the input.
- A double click submits once.
- Multi-step: full completion, step indicator updates, back keeps data, browser back keeps data, Next blocked by a missing field, future steps locked.
- Conditional: the field shows and hides with its trigger, is required only while visible, and is cleared when hidden.
- Upload: one file, several files, drag and drop, remove before upload, too large, wrong type, progress shown.
- Autosave: indicator appears, draft restores after reload, discard works, draft cleared after submit, failure message on network error.

## Check

1. Every field has a visible label, the right type, and an `autocomplete` value where it asks about the user.
2. Nothing blocks paste.
3. Errors appear on blur or submit, next to the field, linked with `aria-describedby`, and say how to fix.
4. Submit with errors moves focus to the first error or the summary.
5. A failed submission keeps every value.
6. Double submit is impossible.
7. The form works with the keyboard alone, at 320 pixels wide and at 200 percent zoom.

## Related

- [components-and-states.md](components-and-states.md), submitting state, busy, error and success states of the controls in a form.
- [ux-copy.md](ux-copy.md), error message, wording errors, hints and button labels.
- [i18n-and-rtl.md](i18n-and-rtl.md), locale formats, names, addresses and numbers across countries.
- [accessibility-wcag-22.md](accessibility-wcag-22.md), wcag, the criteria for labels, errors and authentication.
- [accessibility-keyboard-and-focus.md](accessibility-keyboard-and-focus.md), focus management, moving focus to errors and new steps.
- [html-css-craft.md](html-css-craft.md), form rules, the interface guideline rules for forms in a review.
- [../code-review/security-frontend.md](../code-review/security-frontend.md), validation, why client checks never replace server checks.
- [../verify-work/playwright-scripts.md](../verify-work/playwright-scripts.md), playwright, scripting the form scenarios above.
