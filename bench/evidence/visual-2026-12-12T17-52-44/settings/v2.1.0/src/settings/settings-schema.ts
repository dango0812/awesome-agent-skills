import * as z from 'zod';

export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 128;

// The three password fields are all-or-nothing: leave them empty to keep the
// current password. Rules live on this nested object so they still run when
// name or email has an error.
const passwordChangeSchema = z
  .object({
    current: z.string(),
    next: z.string(),
    confirm: z.string(),
  })
  .superRefine(({ current, next, confirm }, ctx) => {
    if (!current && !next && !confirm) return;

    if (!current) {
      ctx.addIssue({ code: 'custom', path: ['current'], message: 'Enter your current password to change it.' });
    }
    if (!next) {
      ctx.addIssue({ code: 'custom', path: ['next'], message: 'Enter a new password.' });
    } else if (next.length < PASSWORD_MIN) {
      ctx.addIssue({ code: 'custom', path: ['next'], message: `Use at least ${PASSWORD_MIN} characters.` });
    } else if (next.length > PASSWORD_MAX) {
      ctx.addIssue({ code: 'custom', path: ['next'], message: `Use at most ${PASSWORD_MAX} characters.` });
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
    .max(100, { error: 'Use at most 100 characters.' }),
  email: z
    .string()
    .trim()
    .min(1, { error: 'Enter your email address.' })
    .max(254, { error: 'Use at most 254 characters.' })
    .pipe(z.email({ error: 'Enter an email address like name@example.com.' })),
  password: passwordChangeSchema,
  notifyEmail: z.boolean(),
  notifySms: z.boolean(),
});

export type SettingsFormValues = z.infer<typeof settingsSchema>;

export const emptyPassword: SettingsFormValues['password'] = { current: '', next: '', confirm: '' };
