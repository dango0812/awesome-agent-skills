import * as z from 'zod';

export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 64;
export const NAME_MAX = 50;

// All three fields stay empty when the password is not being changed.
const passwordSchema = z
  .object({
    current: z.string(),
    next: z.string(),
    confirm: z.string(),
  })
  .superRefine(({ current, next, confirm }, ctx) => {
    if (!current && !next && !confirm) return;

    if (!current) {
      ctx.addIssue({ code: 'custom', path: ['current'], message: '현재 비밀번호를 입력하세요.' });
    }

    if (!next) {
      ctx.addIssue({ code: 'custom', path: ['next'], message: '새 비밀번호를 입력하세요.' });
    } else if (next.length < PASSWORD_MIN) {
      ctx.addIssue({ code: 'custom', path: ['next'], message: `새 비밀번호는 ${PASSWORD_MIN}자 이상으로 입력하세요.` });
    } else if (next.length > PASSWORD_MAX) {
      ctx.addIssue({ code: 'custom', path: ['next'], message: `새 비밀번호는 ${PASSWORD_MAX}자 이하로 입력하세요.` });
    } else if (next === current) {
      ctx.addIssue({ code: 'custom', path: ['next'], message: '현재 비밀번호와 다른 비밀번호를 입력하세요.' });
    }

    if (!confirm) {
      ctx.addIssue({ code: 'custom', path: ['confirm'], message: '새 비밀번호를 한 번 더 입력하세요.' });
    } else if (confirm !== next) {
      ctx.addIssue({ code: 'custom', path: ['confirm'], message: '새 비밀번호와 일치하지 않습니다.' });
    }
  });

export const settingsSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { error: '이름을 입력하세요.' })
    .max(NAME_MAX, { error: `이름은 ${NAME_MAX}자 이하로 입력하세요.` }),
  email: z
    .string()
    .trim()
    .min(1, { error: '이메일을 입력하세요.' })
    .pipe(z.email({ error: '이메일 형식을 확인하세요. 예: name@example.com' })),
  notifyEmail: z.boolean(),
  notifySms: z.boolean(),
  password: passwordSchema,
});

export type SettingsFormInput = z.input<typeof settingsSchema>;
export type SettingsFormOutput = z.output<typeof settingsSchema>;

export const emptyPassword = { current: '', next: '', confirm: '' };
