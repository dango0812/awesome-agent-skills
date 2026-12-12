export type Settings = {
  name: string;
  email: string;
  notifyEmail: boolean;
  notifySms: boolean;
};

export type SaveSettingsInput = Settings & {
  currentPassword?: string;
  newPassword?: string;
};

export class FieldError extends Error {
  constructor(
    public field: 'name' | 'email' | 'currentPassword' | 'newPassword',
    message: string,
  ) {
    super(message);
  }
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getSettings(): Promise<Settings> {
  await wait(300);
  return { name: '김민지', email: 'minji@example.com', notifyEmail: true, notifySms: false };
}

// Rejects with FieldError when the server refuses a field.
export async function saveSettings(input: SaveSettingsInput): Promise<void> {
  await wait(1200);
  if (input.email === 'taken@example.com') throw new FieldError('email', '이미 사용 중인 이메일입니다.');
  if (input.newPassword && input.currentPassword !== 'old-pass-123') throw new FieldError('currentPassword', '현재 비밀번호가 맞지 않습니다.');
}
