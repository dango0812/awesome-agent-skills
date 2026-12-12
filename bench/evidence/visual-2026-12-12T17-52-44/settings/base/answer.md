I've built the account settings page and wired it into `App.tsx`. Typecheck and production build both pass, and I ran the validation rules against nine sample inputs; all behaved as expected. I haven't opened the page in a browser or clicked through it, so run `npm run dev` and try it once before shipping.

**Files**
- `src/settings/schema.ts`: the zod validation rules.
- `src/settings/AccountSettingsPage.tsx`: the page and form.

**Loading**
- While `getSettings` runs, a skeleton placeholder shows.
- If it fails, an error message with a "Try again" button appears instead.
- The form only shows once real values have arrived, so nobody can edit or save placeholder data.

**Validation**
- Leading and trailing spaces are removed from name and email before saving. Name can't be blank and is capped at 100 characters; email must be valid and at most 254 characters.
- **Password change is all-or-nothing.** If all three password fields are empty, nothing about the password is checked or sent. Once any of them has a value, all three are required. The new password must be 8–128 characters, differ from the current one, and match the confirmation.
- Password errors show even while name or email are also invalid, so users see all problems at once.

**Saving**
- `saveSettings` only receives `currentPassword` and `newPassword` when the user is actually changing the password.
- Errors the server reports for a field ("email already in use", "current password is wrong") appear under that field, and the cursor moves there. Any other failure shows a general "couldn't save" message.
- After a successful save, the password fields are cleared and the saved values become the new starting point.
- The Save button is disabled when nothing has changed and while saving, so it can't be double-submitted. There's also a "Discard changes" button.
- The browser asks for confirmation if the user closes or reloads the tab with unsaved changes.

**Accessibility:** every field has a label, errors are linked to their fields so screen readers announce them, and the password fields are marked so password managers fill and save them correctly.

**Questions for you:**
- **Language:** `index.html` declares the page as Korean (`lang="ko"`), but the user asked in English and the error messages from `src/api.ts` are in English. I wrote the page in English. If the live service is Korean, the page text needs translating; otherwise change `lang` to `en`.
- **Phone number for SMS:** the settings data has no phone number, so users can turn on SMS notifications without having one on file. If the server doesn't check for a number, you'll probably want a phone field or a check that blocks turning SMS on without one.
- **Password length:** I set 8–128 characters as a guess. Please make it match what the server enforces; it's one constant in `schema.ts`.
