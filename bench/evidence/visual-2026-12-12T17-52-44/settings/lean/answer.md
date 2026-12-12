I've built the account settings page, and it works in a real browser. Typecheck and production build pass.

**Files**
- `src/settings/settings-schema.ts`: one zod schema for the whole form. The form's types come from it, so they can't drift from the rules. The password-change rules:
  - Leave all three password fields blank to keep the current password.
  - If any of them is filled, all three are required.
  - The new password needs at least 8 characters, must differ from the current one, and the confirmation must match.
  - These rules still run when the name or email also has an error, so all errors show at once.
- `src/settings/SettingsPage.tsx`: loads values with `getSettings` and saves with `saveSettings`. Password fields are only sent when a new password was entered.
- `src/App.tsx`: now renders the page.

**What I tried in headless Chrome**
- **Loading:** a placeholder layout shows while loading. If loading fails, an error box with a "Try again" button appears, and retrying loads the values.
- **Invalid input:** with an empty name and a bad email, one click on Save shows both errors and moves focus to the first one. Screen readers get each error linked to its field.
- **Partial password change:** filling only "New password" shows errors on all three password fields.
- **Email already in use** (`taken@example.com`): the server's message appears under Email, focus moves there, and everything typed is kept.
- **Wrong current password:** that field is cleared and focused with the server's message. The new password and confirmation are kept.
- **Success:** a "Settings saved. Your password has been changed." message is announced, and the password fields are cleared.
- **Double submit:** click, click and Enter in quick succession called `saveSettings` exactly once.
- **Long values:** at 375px wide, a very long name and email cause no sideways scrolling.
- **Console:** no errors except the deliberately forced load failure.

**Behaviour you might not expect**
- The Save button shows "Saving…" and ignores presses, but isn't truly disabled. A truly disabled button made keyboard focus jump to the top of the page.
- The browser warns before closing the tab while there are unsaved changes.
- Errors show when you press Save, not when you leave a field. That way error text can't push the Save button out from under the cursor.

**Before this goes live**
- **Backend:** `src/api.ts` is a mock. The real save endpoint must check the same rules itself, verify the current password, and limit repeated wrong-password attempts. The page's checks don't protect the server.
- **Language:** `index.html` declares `lang="ko"`, but the page text is English, as you asked. Screen readers will read it with Korean pronunciation. Change the declared language or translate the text.
- **SMS:** the SMS hint says "Sent to the phone number on your account", but there's no phone field. Change the wording if phone numbers live somewhere else.

**Not tested:** real screen readers, 200% zoom, and right-to-left layout. Dark mode wasn't styled because the project doesn't have one yet.
