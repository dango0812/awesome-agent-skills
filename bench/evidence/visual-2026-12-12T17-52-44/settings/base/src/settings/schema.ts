import { z } from 'zod';

export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 128;

// The password block is optional: left completely empty, nothing is validated or sent.
// Once any of the three fields has a value, all three are required.
// It is its own object so its checks run even while name/email are still invalid.
const passwordSchema = z
  .object({
    current: z.string(),
    next: z.string(),
    confirm: z.string(),
  })
  .superRefine(({ current, next, confirm }, ctx) => {
    if (!current && !next && !confirm) return;
    const fail = (path: 'current' | 'next' | 'confirm', message: string) =>
      ctx.addIssue({ code: 'custom', path: [path], message });

    if (!current) fail('current', 'Enter your current password.');

    if (!next) fail('next', 'Enter a new password.');
    else if (next.length < PASSWORD_MIN) fail('next', `Use at least ${PASSWORD_MIN} characters.`);
    else if (next.length > PASSWORD_MAX) fail('next', `Use at most ${PASSWORD_MAX} characters.`);
    else if (current && next === current) fail('next', 'The new password must be different from the current one.');

    if (!confirm) fail('confirm', 'Re-enter the new password.');
    else if (next && confirm !== next) fail('confirm', 'The passwords don’t match.');
  });

export const settingsSchema = z.object({
  name: z.string().trim().min(1, 'Enter your name.').max(100, 'Use at most 100 characters.'),
  email: z
    .string()
    .trim()
    .min(1, 'Enter your email address.')
    .max(254, 'Use at most 254 characters.')
    .pipe(z.email('Enter a valid email address, like name@example.com.')),
  notifyEmail: z.boolean(),
  notifySms: z.boolean(),
  password: passwordSchema,
});

export type SettingsFormInput = z.input<typeof settingsSchema>;
export type SettingsFormOutput = z.output<typeof settingsSchema>;

export const emptyPassword = { current: '', next: '', confirm: '' };
