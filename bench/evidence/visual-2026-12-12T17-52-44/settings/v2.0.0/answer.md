The account settings page is built and working. It typechecks, builds, and passed every check I ran in a real browser and on the validation rules.

**Files**
- `src/settingsSchema.ts`: the zod schema, plus helpers that turn the API data into form values and back into the `saveSettings` input.
- `src/AccountSettings.tsx`: the page. It loads the settings, then shows the form with react-hook-form and `zodResolver`.
- `src/App.tsx`: now renders the page.

**How it behaves**
- **Loading:** shows "Loading your settings…" while `getSettings` runs. If loading fails, it shows an error with a Try again button.
- **Validation:**
  - Name and email are trimmed and required. Email must be a valid address.
  - Errors appear when the user leaves a field or presses Save, never on a fresh form. Each error sits under its field, is read out by screen readers, and goes away as soon as it's fixed.
  - Pressing Save with errors moves focus to the first one.
- **Password change:**
  - Leaving all three password fields blank keeps the current password. Once any of them is filled, all three are required.
  - The new password must be at least 8 characters, different from the current one, and match the confirmation.
  - Each field has a Show/Hide toggle, and password managers can fill them.
  - The password fields are only sent to `saveSettings` when the user is changing the password. The confirmation is never sent.
- **Saving:**
  - The button reads "Saving…" and pressing it again or hitting Enter doesn't send a second request.
  - Errors from `saveSettings` for a specific field, such as "email already in use" or "current password is wrong", appear under that field and focus it.
  - Any other failure shows a message and keeps everything the user typed.
  - On success it shows "Your settings were saved." and clears the password fields. Anything typed during the save is kept.
- **Unsaved changes:** the browser asks for confirmation before closing or reloading the tab.

**How I checked it**
- 15 tests on the validation rules, all passing.
- 32 checks in headless Chrome covering loading, every error path, both server errors, blocking a second save, and a successful save. All passed with no console errors.
- Screenshots at 1280px and 360px wide look right, with no sideways scrolling.

I couldn't make the mock fail, so the "couldn't load" and "couldn't save" messages weren't run in the browser. I checked them by reading the code only.

**Decisions for you**
- **Limits I picked:** name up to 100 characters, email up to 254, new password 8 to 128 characters. Change them to match what your server enforces; they're constants at the top of `settingsSchema.ts`.
- **Page language:** `index.html` has `lang="ko"`, but all the page text is in English (as are the `saveSettings` errors), so screen readers will read it with Korean pronunciation. Either change `lang` or translate the text. I didn't change it.
- **SMS without a phone number:** there's no phone number in `Settings`, so the SMS option has nowhere visible to send to. You may want to show the number or add a field for it.
- **No automated tests in the project:** it has no test runner, so the test scripts are in my scratch folder, not the repo. I can add them as a proper test setup (for example Vitest) if you want them to run with the project.
