import { z } from 'zod';
import type { SaveSettingsInput, Settings } from './api';

export const NAME_MAX = 100;
export const EMAIL_MAX = 254;
export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 128;

const passwordFields = ['currentPassword', 'newPassword', 'confirmPassword'] as const;

export const settingsSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, 'Enter your name.')
      .max(NAME_MAX, `Use ${NAME_MAX} characters or fewer.`),
    email: z
      .string()
      .trim()
      .min(1, 'Enter your email address.')
      .max(EMAIL_MAX, `Use ${EMAIL_MAX} characters or fewer.`)
      .pipe(z.email('Enter an email address like name@example.com.')),
    notifyEmail: z.boolean(),
    notifySms: z.boolean(),
    // Passwords are never trimmed: spaces can be part of a password.
    currentPassword: z.string(),
    newPassword: z.string(),
    confirmPassword: z.string(),
  })
  .superRefine((values, ctx) => {
    const { currentPassword, newPassword, confirmPassword } = values;
    if (!currentPassword && !newPassword && !confirmPassword) return;

    if (!currentPassword) {
      ctx.addIssue({ code: 'custom', path: ['currentPassword'], message: 'Enter your current password to set a new one.' });
    }
    if (!newPassword) {
      ctx.addIssue({ code: 'custom', path: ['newPassword'], message: 'Enter a new password.' });
    } else if (newPassword.length < PASSWORD_MIN) {
      ctx.addIssue({ code: 'custom', path: ['newPassword'], message: `Use at least ${PASSWORD_MIN} characters.` });
    } else if (newPassword.length > PASSWORD_MAX) {
      ctx.addIssue({ code: 'custom', path: ['newPassword'], message: `Use ${PASSWORD_MAX} characters or fewer.` });
    } else if (newPassword === currentPassword) {
      ctx.addIssue({ code: 'custom', path: ['newPassword'], message: 'Choose a password different from your current one.' });
    }
    if (!confirmPassword) {
      ctx.addIssue({ code: 'custom', path: ['confirmPassword'], message: 'Enter the new password again.' });
    } else if (newPassword && confirmPassword !== newPassword) {
      ctx.addIssue({ code: 'custom', path: ['confirmPassword'], message: "The passwords don't match." });
    }
  }, {
    // Check the password group even when name or email has errors, so one submit shows every problem.
    when: (payload) =>
      typeof payload.value === 'object' &&
      payload.value !== null &&
      passwordFields.every((key) => typeof (payload.value as Record<string, unknown>)[key] === 'string'),
  });

export type SettingsFormInput = z.input<typeof settingsSchema>;
export type SettingsFormOutput = z.output<typeof settingsSchema>;

export function toFormValues(settings: Settings): SettingsFormInput {
  return { ...settings, currentPassword: '', newPassword: '', confirmPassword: '' };
}

// Builds the API payload. Password fields are sent only when the user is changing the password,
// and the confirmation never leaves the browser.
export function toSaveInput(values: SettingsFormOutput): SaveSettingsInput {
  const input: SaveSettingsInput = {
    name: values.name,
    email: values.email,
    notifyEmail: values.notifyEmail,
    notifySms: values.notifySms,
  };
  if (values.newPassword) {
    input.currentPassword = values.currentPassword;
    input.newPassword = values.newPassword;
  }
  return input;
}
