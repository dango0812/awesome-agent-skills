import * as z from 'zod';
import type { SaveSettingsInput, Settings } from './api';

export const NAME_MAX = 50;
export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 128;

// Kept in its own object so its rules still run while name or email has an error;
// zod skips an object's refinements when any of its own fields fail.
const passwordSchema = z
  .object({ current: z.string(), next: z.string(), confirm: z.string() })
  .superRefine(({ current, next, confirm }, ctx) => {
    if (!current && !next && !confirm) return;

    if (!current) ctx.addIssue({ code: 'custom', path: ['current'], message: '현재 비밀번호를 입력해 주십시오.' });

    if (!next) {
      ctx.addIssue({ code: 'custom', path: ['next'], message: '새 비밀번호를 입력해 주십시오.' });
    } else if (next.length < PASSWORD_MIN) {
      ctx.addIssue({ code: 'custom', path: ['next'], message: `새 비밀번호는 ${PASSWORD_MIN}자 이상으로 입력해 주십시오.` });
    } else if (next.length > PASSWORD_MAX) {
      ctx.addIssue({ code: 'custom', path: ['next'], message: `새 비밀번호는 ${PASSWORD_MAX}자 이하로 입력해 주십시오.` });
    } else if (next === current) {
      ctx.addIssue({ code: 'custom', path: ['next'], message: '현재 비밀번호와 다른 비밀번호를 입력해 주십시오.' });
    }

    if (!confirm) {
      ctx.addIssue({ code: 'custom', path: ['confirm'], message: '새 비밀번호를 한 번 더 입력해 주십시오.' });
    } else if (next && confirm !== next) {
      ctx.addIssue({ code: 'custom', path: ['confirm'], message: '새 비밀번호와 일치하지 않습니다. 다시 확인해 주십시오.' });
    }
  });

export const accountSettingsSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { error: '이름을 입력해 주십시오.' })
    .max(NAME_MAX, { error: `이름은 ${NAME_MAX}자 이하로 입력해 주십시오.` }),
  email: z
    .string()
    .trim()
    .min(1, { error: '이메일 주소를 입력해 주십시오.' })
    .pipe(z.email({ error: '이메일 주소 형식을 확인해 주십시오. 예: name@example.com' })),
  password: passwordSchema,
  notifyEmail: z.boolean(),
  notifySms: z.boolean(),
});

export type AccountSettingsInput = z.input<typeof accountSettingsSchema>;
export type AccountSettingsOutput = z.output<typeof accountSettingsSchema>;

export const emptyPassword = { current: '', next: '', confirm: '' };

export function toFormValues(settings: Settings): AccountSettingsInput {
  return { ...settings, password: emptyPassword };
}

// Password fields are sent only when the user is changing the password.
export function toSaveInput({ password, ...rest }: AccountSettingsOutput): SaveSettingsInput {
  if (!password.next) return rest;
  return { ...rest, currentPassword: password.current, newPassword: password.next };
}

export const serverFieldPath = {
  name: 'name',
  email: 'email',
  currentPassword: 'password.current',
  newPassword: 'password.next',
} as const;
