import * as z from 'zod';

export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 128;

// The password fields live in their own object so its cross-field rules still run
// while a profile field (name, email) has an error.
const passwordSchema = z
  .object({
    current: z.string(),
    next: z.string(),
    confirm: z.string(),
  })
  .superRefine(({ current, next, confirm }, ctx) => {
    // All three empty means "keep my password".
    if (!current && !next && !confirm) return;

    if (!current) {
      ctx.addIssue({ code: 'custom', path: ['current'], message: 'Enter your current password to change it.' });
    }
    if (!next) {
      ctx.addIssue({ code: 'custom', path: ['next'], message: 'Enter a new password.' });
    } else if (next.length < PASSWORD_MIN) {
      ctx.addIssue({ code: 'custom', path: ['next'], message: `Use at least ${PASSWORD_MIN} characters.` });
    } else if (next.length > PASSWORD_MAX) {
      ctx.addIssue({ code: 'custom', path: ['next'], message: `Use ${PASSWORD_MAX} characters or fewer.` });
    } else if (current && next === current) {
      ctx.addIssue({ code: 'custom', path: ['next'], message: 'Choose a password different from your current one.' });
    }
    if (!confirm) {
      ctx.addIssue({ code: 'custom', path: ['confirm'], message: 'Enter the new password again.' });
    } else if (next && confirm !== next) {
      ctx.addIssue({ code: 'custom', path: ['confirm'], message: 'The passwords do not match.' });
    }
  });

export const settingsSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { error: 'Enter your name.' })
    .max(100, { error: 'Use 100 characters or fewer.' }),
  email: z
    .string()
    .trim()
    .min(1, { error: 'Enter your email address.' })
    .max(254, { error: 'Use 254 characters or fewer.' })
    .pipe(z.email({ error: 'Enter an email address like name@example.com.' })),
  password: passwordSchema,
  notifyEmail: z.boolean(),
  notifySms: z.boolean(),
});

export type SettingsFormInput = z.input<typeof settingsSchema>;
export type SettingsFormValues = z.output<typeof settingsSchema>;
