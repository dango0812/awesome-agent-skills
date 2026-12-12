The account settings page is built and working in the browser. It loads with `getSettings`, saves with `saveSettings`, and uses one zod schema with react-hook-form. Typecheck passes, 11 schema tests pass, and a browser run in Edge passed every check except one 404 that the project already had (`/favicon.ico`, noted below).

**Files**
- `src/account/settings-schema.ts`: the form rules, plus `toSaveInput`, which drops the confirm field and only sends the password fields when the password is actually being changed.
- `src/account/AccountSettingsPage.tsx`: the page. `src/App.tsx` now renders it.
- `tests/settings-schema.test.ts`, run with `npm test` (Node's built-in test runner, so no new dependency).

**How it behaves**
- **Loading and load failure:** a placeholder layout shows while settings load. If loading fails, there's an error message and a "Try again" button.
- **Password change is optional:** leave all three fields blank to keep the current password. Filling in any of them requires all three. The new password must be 8–128 characters, differ from the current one, and match the confirmation. Passwords are never trimmed; name and email are.
- **Errors from `saveSettings`:** "email already in use" and "wrong current password" appear under the right field and move the cursor there. A wrong current password clears only that field; everything else you typed stays. Any other failure shows a "couldn't save" message, keeps all your input, and lets you retry.
- **Errors in general:** a field is checked when you leave it, and on Save the cursor moves to the first problem. Space under each field is held for its error message, so the Save button doesn't jump when one appears.
- **Saving:** the button reads "Saving…" and is disabled, so a double-click saves once. On success the password fields clear and a "Changes saved" message appears. If you edit a field while a save is in progress, your edit is kept.
- **Unsaved changes:** the browser warns before you leave the page.

**Tested in the browser:** every behaviour above, the tab order, the "Show passwords" toggle, and 320px width with very long names and emails (no sideways scrolling).

The browser run caught one real problem, which I fixed: the Email field and the email notification checkbox were both labelled "Email", which is ambiguous for screen-reader and voice-control users. The checkboxes are now "Email notifications" and "SMS notifications".

**Before this goes live**
- **Server checks:** `saveSettings` in `src/api.ts` is still a mock. Your backend has to do all of these checks again itself. It should also limit how many wrong current-password attempts it accepts, and decide whether a new email address needs confirming before it takes effect.
- **8-character minimum:** I chose this. Change `PASSWORD_MIN_LENGTH` if your backend's rule is different.
- **Page language:** `index.html` says `lang="ko"` but the text is English, so I set `lang="en"` on the page. If the admin is meant to be in Korean, the text needs translating.
- **Not checked:** dark mode (the project has none), a real screen reader, 200% zoom, and mobile Safari.
- **`/favicon.ico`:** the browser requests it and gets a 404 because the project has no favicon. This happens on any page, not just this one.

I removed the build output and stopped the dev server. The browser test tooling is in the scratchpad, not the project.
