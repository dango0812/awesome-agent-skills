import * as z from 'zod';
import type { SaveSettingsInput, Settings } from '../api';

export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 128;
const NAME_MAX_LENGTH = 100;
const EMAIL_MAX_LENGTH = 254;

export const settingsFormSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, { error: 'Enter your name.' })
      .max(NAME_MAX_LENGTH, { error: `Use ${NAME_MAX_LENGTH} characters or fewer.` }),
    email: z
      .string()
      .trim()
      .min(1, { error: 'Enter your email address.' })
      .max(EMAIL_MAX_LENGTH, { error: `Use ${EMAIL_MAX_LENGTH} characters or fewer.` })
      .pipe(z.email({ error: 'Enter an email address like name@example.com.' })),
    // Passwords are never trimmed: leading and trailing spaces are part of the password.
    currentPassword: z.string(),
    newPassword: z.string(),
    confirmPassword: z.string(),
    notifyEmail: z.boolean(),
    notifySms: z.boolean(),
  })
  .superRefine((values, ctx) => {
    const { currentPassword, newPassword, confirmPassword } = values;
    // The password change is optional: all three fields empty means "keep the current password".
    if (!currentPassword && !newPassword && !confirmPassword) return;

    if (!currentPassword) {
      ctx.addIssue({ code: 'custom', path: ['currentPassword'], message: 'Enter your current password to change it.' });
    }

    if (!newPassword) {
      ctx.addIssue({ code: 'custom', path: ['newPassword'], message: 'Enter a new password.' });
    } else if (newPassword.length < PASSWORD_MIN_LENGTH) {
      ctx.addIssue({ code: 'custom', path: ['newPassword'], message: `Use at least ${PASSWORD_MIN_LENGTH} characters.` });
    } else if (newPassword.length > PASSWORD_MAX_LENGTH) {
      ctx.addIssue({ code: 'custom', path: ['newPassword'], message: `Use ${PASSWORD_MAX_LENGTH} characters or fewer.` });
    } else if (newPassword === currentPassword) {
      ctx.addIssue({ code: 'custom', path: ['newPassword'], message: 'Choose a password different from your current one.' });
    }

    if (!confirmPassword) {
      if (newPassword) ctx.addIssue({ code: 'custom', path: ['confirmPassword'], message: 'Enter the new password again.' });
    } else if (confirmPassword !== newPassword) {
      ctx.addIssue({ code: 'custom', path: ['confirmPassword'], message: 'The passwords do not match.' });
    }
  });

export type SettingsFormInput = z.input<typeof settingsFormSchema>;
export type SettingsFormValues = z.output<typeof settingsFormSchema>;

export function toFormValues(settings: Settings): SettingsFormInput {
  return {
    name: settings.name,
    email: settings.email,
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    notifyEmail: settings.notifyEmail,
    notifySms: settings.notifySms,
  };
}

// The confirmation never leaves the browser, and password fields are sent only when changing it.
export function toSaveInput(values: SettingsFormValues): SaveSettingsInput {
  const { name, email, notifyEmail, notifySms, currentPassword, newPassword } = values;
  const input: SaveSettingsInput = { name, email, notifyEmail, notifySms };
  if (newPassword) {
    input.currentPassword = currentPassword;
    input.newPassword = newPassword;
  }
  return input;
}
