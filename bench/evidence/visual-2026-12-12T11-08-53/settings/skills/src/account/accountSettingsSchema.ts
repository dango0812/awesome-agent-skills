import * as z from 'zod';
import type { SaveSettingsInput, Settings } from '../api';

export const NAME_MAX_LENGTH = 50;
export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 128;

export const accountSettingsSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, { error: '이름을 입력해 주십시오.' })
      .max(NAME_MAX_LENGTH, { error: `이름은 ${NAME_MAX_LENGTH}자 이하로 입력해 주십시오.` }),
    email: z
      .string()
      .trim()
      .min(1, { error: '이메일 주소를 입력해 주십시오.' })
      .pipe(z.email({ error: '이메일 주소 형식을 확인해 주십시오. 예: name@example.com' })),
    // Passwords are never trimmed: leading and trailing spaces are part of the password.
    currentPassword: z.string(),
    newPassword: z.string(),
    confirmPassword: z.string(),
    notifyEmail: z.boolean(),
    notifySms: z.boolean(),
  })
  .superRefine(({ currentPassword, newPassword, confirmPassword }, ctx) => {
    // Leaving all three empty means the password stays as it is.
    if (!currentPassword && !newPassword && !confirmPassword) return;

    if (!currentPassword) {
      ctx.addIssue({ code: 'custom', path: ['currentPassword'], message: '현재 비밀번호를 입력해 주십시오.' });
    }
    if (!newPassword) {
      ctx.addIssue({ code: 'custom', path: ['newPassword'], message: '새 비밀번호를 입력해 주십시오.' });
    } else if (newPassword.length < PASSWORD_MIN_LENGTH) {
      ctx.addIssue({ code: 'custom', path: ['newPassword'], message: `새 비밀번호는 ${PASSWORD_MIN_LENGTH}자 이상으로 입력해 주십시오.` });
    } else if (newPassword.length > PASSWORD_MAX_LENGTH) {
      ctx.addIssue({ code: 'custom', path: ['newPassword'], message: `새 비밀번호는 ${PASSWORD_MAX_LENGTH}자 이하로 입력해 주십시오.` });
    } else if (newPassword === currentPassword) {
      ctx.addIssue({ code: 'custom', path: ['newPassword'], message: '새 비밀번호는 현재 비밀번호와 다르게 입력해 주십시오.' });
    }
    if (!confirmPassword) {
      ctx.addIssue({ code: 'custom', path: ['confirmPassword'], message: '새 비밀번호를 한 번 더 입력해 주십시오.' });
    } else if (newPassword && confirmPassword !== newPassword) {
      ctx.addIssue({ code: 'custom', path: ['confirmPassword'], message: '새 비밀번호와 일치하지 않습니다. 다시 입력해 주십시오.' });
    }
  }, {
    // Run even while name or email has an error, so every problem shows on the first submit.
    when: () => true,
  });

export type AccountSettingsValues = z.infer<typeof accountSettingsSchema>;

export function toFormValues(settings: Settings): AccountSettingsValues {
  return { ...settings, currentPassword: '', newPassword: '', confirmPassword: '' };
}

// Sends password fields only when the user is changing the password.
export function toSaveInput({ confirmPassword: _confirm, currentPassword, newPassword, ...settings }: AccountSettingsValues): SaveSettingsInput {
  return newPassword ? { ...settings, currentPassword, newPassword } : settings;
}
