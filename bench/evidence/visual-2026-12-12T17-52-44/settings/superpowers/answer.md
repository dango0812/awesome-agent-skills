I've built the account settings page. Typecheck and production build both pass, and I ran the form's validation rules against sample inputs and they behaved as intended. I haven't opened it in a browser or tried the save errors by hand.

**Files**
- `src/account-settings/schema.ts`: the zod rules, plus helpers that convert between what `getSettings`/`saveSettings` use and the form's values.
- `src/account-settings/fields.tsx`: reusable text and checkbox fields, each with a label, hint and error message that screen readers can link to the field.
- `src/account-settings/AccountSettingsPage.tsx`: the page. `App.tsx` now renders it.

**Behaviour**
- **Loading:** a placeholder shows while `getSettings` runs. If it fails, an error appears with a "Try again" button. The form only appears once the real values have loaded, so a slow load can't overwrite anything the user has typed.
- **Validation:** name and email are required. Spaces at either end are removed, and email must be a valid address. Passwords are never trimmed.
- **Password change:** leaving all three password boxes empty keeps the current password. Once any of them is filled in:
  - all three are required;
  - the new password needs at least 8 characters;
  - it must differ from the current one;
  - the confirmation must match.

  "Passwords don't match" updates as the user types in any of the three boxes. These errors show at the same time as name and email errors, not one after the other.
- **Saving:**
  - Password fields are only sent to `saveSettings` when the user is actually changing the password.
  - When the server rejects a field, the message appears under that field and the cursor moves there. For example, "email already in use" shows under Email and "current password is wrong" under Current password.
  - Any other failure shows a general error message on the form.
  - The form is locked while saving, so it can't be submitted twice.
  - After a successful save, the password boxes are cleared and a "saved" message appears.
- **Unsaved changes:** Save and "Discard changes" only work when something has changed. The browser warns before leaving the page with unsaved edits.
- **Accessibility and autofill:** inputs have proper labels, and error and status messages are announced to screen readers. Name, email and password fields carry the right autocomplete hints, so password managers fill them correctly.

**Decisions for you**
- **Minimum password length:** I set it to 8 (`PASSWORD_MIN_LENGTH`). The server's own rule should match it, so check that.
- **SMS phone number:** you can turn SMS notifications on, but `Settings` has no phone number field, so there's nowhere to send them. If the number lives somewhere else, the page may need to show or require it.
