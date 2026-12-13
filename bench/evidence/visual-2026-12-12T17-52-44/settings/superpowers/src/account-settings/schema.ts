import { z } from 'zod';
import type { SaveSettingsInput, Settings } from '../api';

export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 128;

// The password block is its own object so its cross-field rules run even when
// name or email are invalid (object refinements are skipped if the object's own
// fields fail, and these three are plain strings that never fail on their own).
// Passwords are never trimmed: whitespace is a legitimate password character.
const passwordChangeSchema = z
  .object({
    currentPassword: z.string(),
    newPassword: z.string(),
    confirmPassword: z.string(),
  })
  .superRefine(({ currentPassword, newPassword, confirmPassword }, ctx) => {
    const isChanging = currentPassword !== '' || newPassword !== '' || confirmPassword !== '';
    if (!isChanging) return;

    if (currentPassword === '') {
      ctx.addIssue({ code: 'custom', path: ['currentPassword'], message: 'Enter your current password.' });
    }

    if (newPassword === '') {
      ctx.addIssue({ code: 'custom', path: ['newPassword'], message: 'Enter a new password.' });
    } else if (newPassword.length < PASSWORD_MIN_LENGTH) {
      ctx.addIssue({
        code: 'custom',
        path: ['newPassword'],
        message: `Use at least ${PASSWORD_MIN_LENGTH} characters.`,
      });
    } else if (newPassword.length > PASSWORD_MAX_LENGTH) {
      ctx.addIssue({
        code: 'custom',
        path: ['newPassword'],
        message: `Use ${PASSWORD_MAX_LENGTH} characters or fewer.`,
      });
    } else if (newPassword === currentPassword) {
      ctx.addIssue({
        code: 'custom',
        path: ['newPassword'],
        message: 'Choose a password that differs from your current one.',
      });
    }

    if (confirmPassword === '') {
      ctx.addIssue({ code: 'custom', path: ['confirmPassword'], message: 'Confirm your new password.' });
    } else if (confirmPassword !== newPassword) {
      ctx.addIssue({ code: 'custom', path: ['confirmPassword'], message: "Passwords don't match." });
    }
  });

export const settingsFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Enter your name.')
    .max(100, 'Use 100 characters or fewer.'),
  email: z
    .string()
    .trim()
    .min(1, 'Enter your email address.')
    .max(254, 'Use 254 characters or fewer.')
    .pipe(z.email('Enter a valid email address, like name@example.com.')),
  notifyEmail: z.boolean(),
  notifySms: z.boolean(),
  password: passwordChangeSchema,
});

export type SettingsFormInput = z.input<typeof settingsFormSchema>;
export type SettingsFormOutput = z.output<typeof settingsFormSchema>;

export const emptyPasswordChange: SettingsFormInput['password'] = {
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
};

export function toFormValues(settings: Settings): SettingsFormInput {
  return {
    name: settings.name,
    email: settings.email,
    notifyEmail: settings.notifyEmail,
    notifySms: settings.notifySms,
    password: emptyPasswordChange,
  };
}

// Only send password fields when the user is actually changing their password.
export function toSaveInput({ password, ...settings }: SettingsFormOutput): SaveSettingsInput {
  if (password.newPassword === '') return settings;
  return { ...settings, currentPassword: password.currentPassword, newPassword: password.newPassword };
}
