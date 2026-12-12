import * as z from 'zod';

export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 72;

export const settingsSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, { error: '이름을 입력하세요.' })
      .max(50, { error: '이름은 50자 이하로 입력하세요.' }),
    email: z
      .string()
      .trim()
      .min(1, { error: '이메일을 입력하세요.' })
      .pipe(z.email({ error: 'name@example.com 형식으로 입력하세요.' })),
    currentPassword: z.string(),
    newPassword: z.string(),
    confirmPassword: z.string(),
    notifyEmail: z.boolean(),
    notifySms: z.boolean(),
  })
  .superRefine((v, ctx) => {
    const changing = v.currentPassword !== '' || v.newPassword !== '' || v.confirmPassword !== '';
    if (!changing) return;

    if (v.currentPassword === '') {
      ctx.addIssue({ code: 'custom', path: ['currentPassword'], message: '현재 비밀번호를 입력하세요.' });
    }
    if (v.newPassword === '') {
      ctx.addIssue({ code: 'custom', path: ['newPassword'], message: '새 비밀번호를 입력하세요.' });
    } else if (v.newPassword.length < PASSWORD_MIN) {
      ctx.addIssue({ code: 'custom', path: ['newPassword'], message: `새 비밀번호는 ${PASSWORD_MIN}자 이상이어야 합니다.` });
    } else if (v.newPassword.length > PASSWORD_MAX) {
      ctx.addIssue({ code: 'custom', path: ['newPassword'], message: `새 비밀번호는 ${PASSWORD_MAX}자 이하여야 합니다.` });
    } else if (v.currentPassword !== '' && v.newPassword === v.currentPassword) {
      ctx.addIssue({ code: 'custom', path: ['newPassword'], message: '현재 비밀번호와 다른 비밀번호를 입력하세요.' });
    }
    if (v.confirmPassword === '') {
      ctx.addIssue({ code: 'custom', path: ['confirmPassword'], message: '새 비밀번호를 한 번 더 입력하세요.' });
    } else if (v.confirmPassword !== v.newPassword) {
      ctx.addIssue({ code: 'custom', path: ['confirmPassword'], message: '새 비밀번호와 일치하지 않습니다.' });
    }
  }, {
    // Check passwords even while name or email has an error, so every error shows on one submit
    when: ({ value }) => {
      const v = value as Record<string, unknown> | null;
      return typeof v?.currentPassword === 'string' && typeof v.newPassword === 'string' && typeof v.confirmPassword === 'string';
    },
  });

export type SettingsFormValues = z.input<typeof settingsSchema>;
export type SettingsFormOutput = z.output<typeof settingsSchema>;
