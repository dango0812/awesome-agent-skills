import { z } from 'zod';

export const PASSWORD_MIN = 8;
const PASSWORD_MAX = 128;

// 세 칸이 모두 비어 있으면 비밀번호를 바꾸지 않는 것으로 본다.
// 하나라도 채워지면 세 칸 모두 검증한다.
// 별도 object로 둬서 이름/이메일 오류가 있어도 이 검증이 함께 실행되게 한다.
const passwordSchema = z
  .object({
    current: z.string(),
    next: z.string(),
    confirm: z.string(),
  })
  .superRefine(({ current, next, confirm }, ctx) => {
    if (!current && !next && !confirm) return;

    const issue = (path: 'current' | 'next' | 'confirm', message: string) =>
      ctx.addIssue({ code: 'custom', path: [path], message });

    if (!current) issue('current', '현재 비밀번호를 입력하세요.');

    if (!next) issue('next', '새 비밀번호를 입력하세요.');
    else if (next.length < PASSWORD_MIN) issue('next', `${PASSWORD_MIN}자 이상 입력하세요.`);
    else if (next.length > PASSWORD_MAX) issue('next', `${PASSWORD_MAX}자 이하로 입력하세요.`);
    else if (next === current) issue('next', '현재 비밀번호와 다른 비밀번호를 입력하세요.');

    if (!confirm) issue('confirm', '새 비밀번호를 한 번 더 입력하세요.');
    else if (confirm !== next) issue('confirm', '새 비밀번호와 일치하지 않습니다.');
  });

export const settingsSchema = z.object({
  name: z.string().trim().min(1, '이름을 입력하세요.').max(50, '50자 이하로 입력하세요.'),
  email: z
    .string()
    .trim()
    .min(1, '이메일을 입력하세요.')
    .max(254, '이메일이 너무 깁니다.')
    .pipe(z.email('올바른 이메일 형식이 아닙니다.')),
  notifyEmail: z.boolean(),
  notifySms: z.boolean(),
  password: passwordSchema,
});

export type SettingsFormInput = z.input<typeof settingsSchema>;
export type SettingsFormOutput = z.output<typeof settingsSchema>;

export const emptyPassword = { current: '', next: '', confirm: '' };
