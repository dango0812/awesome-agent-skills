I built the account settings page. It loads with `getSettings`, saves with `saveSettings`, and every path I tested works in a real browser.

**Files**
- `src/settings/settings-schema.ts` is the one zod schema. The form type comes from it.
- `src/settings/SettingsPage.tsx` is the page.
- `src/App.tsx` now renders the page.

**What it does**
- **Loading:** a placeholder layout shows while settings load. If loading fails, an error appears with a "Try again" button.
- **Validation:**
  - Name and email are required and trimmed. Name is at most 100 characters; email must be a valid address.
  - The password change is optional: leave all three fields empty to keep the current password. If any is filled, all three are required.
  - A new password needs 8–128 characters, must differ from the current one, and must match the confirmation. Password errors also show when name or email has an error.
- **Errors from `saveSettings`:**
  - A `FieldError` shows on its field, and focus moves to that field.
  - If the current password is wrong, that field is cleared; everything else the user typed is kept.
  - Any other failure shows "We couldn't save your settings" near the Save button.
- **While saving:** the fields and button are disabled and the button reads "Saving…". Clicking Save twice sends only one save.
- **After saving:** "Settings saved." appears (it also says when the password was changed), and the password fields are cleared.
- **Extras I added:** a "Discard changes" button, a browser warning before leaving with unsaved edits, and a "Show passwords" checkbox.
- **Accessibility:** proper labels, error text linked to each field, password manager hints, visible keyboard focus, and status messages that screen readers announce.

**How I checked it**
- Typecheck and the production build pass.
- 17 of 17 tests of the schema rules pass.
- 43 of 43 checks pass in headless Chrome, with no console errors or warnings:
  - validation errors, and focus landing on the first bad field
  - "email already in use", "wrong current password", and a successful password change
  - double submit, discard, keyboard tab order
  - a failed load with retry, and a save that fails on the network
  - no sideways scrolling at 375px and 1280px wide
- I looked at the screenshots, found the "Discard changes" button wrapping onto two lines next to a long error, and fixed it.

**Before this goes live**
- **Server checks:** the browser rules don't protect anything on their own. The backend needs to run the same checks, rate-limit wrong current-password attempts, and ideally confirm a new email address before switching to it.
- **SMS has no phone number:** your `Settings` type doesn't include one, so the SMS option is just an on/off switch. You probably need a phone number field before SMS can work.
- **Page language:** `index.html` says the page is Korean, but the page text is English. I marked the settings page as English so screen readers pronounce it correctly. If the app should be in Korean, the text needs translating.
- **No tests in the repo:** the project has no test runner, so my tests live outside it. I can add Vitest and move them in if you want them kept.
- **Not checked:** screen-reader output, 200% zoom, and browsers other than Chrome.
