import { useEffect, useId, useState, type ComponentProps, type ReactNode } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldError, getSettings, saveSettings, type SaveSettingsInput, type Settings } from './api';
import { PASSWORD_MIN, settingsSchema, type SettingsFormOutput, type SettingsFormValues } from './settings-schema';

const emptyPasswords = { currentPassword: '', newPassword: '', confirmPassword: '' };

function toFormValues(s: Settings): SettingsFormValues {
  return { ...s, ...emptyPasswords };
}

type LoadState = { status: 'loading' } | { status: 'error' } | { status: 'ready'; settings: Settings };

export default function AccountSettings() {
  const [load, setLoad] = useState<LoadState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;
    setLoad({ status: 'loading' });
    getSettings().then(
      (settings) => !ignore && setLoad({ status: 'ready', settings }),
      () => !ignore && setLoad({ status: 'error' }),
    );
    return () => {
      ignore = true;
    };
  }, [attempt]);

  return (
    <section className="mx-auto w-full max-w-xl px-4 py-8" aria-labelledby="account-settings-title">
      <h1 id="account-settings-title" className="text-2xl font-semibold text-gray-900">
        계정 설정
      </h1>
      {load.status === 'loading' && (
        <p className="mt-6 text-sm text-gray-600" role="status">
          설정을 불러오는 중…
        </p>
      )}
      {load.status === 'error' && (
        <div className="mt-6 rounded-md border border-red-200 bg-red-50 p-4" role="alert">
          <p className="text-sm text-red-800">설정을 불러오지 못했습니다. 네트워크 연결을 확인한 뒤 다시 시도하세요.</p>
          <button
            type="button"
            onClick={() => setAttempt((n) => n + 1)}
            className="mt-3 rounded-md border border-red-300 bg-white px-3 py-1.5 text-sm font-medium text-red-800 hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
          >
            다시 시도
          </button>
        </div>
      )}
      {load.status === 'ready' && <SettingsForm initial={load.settings} />}
    </section>
  );
}

function SettingsForm({ initial }: { initial: Settings }) {
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<SettingsFormValues, unknown, SettingsFormOutput>({
    resolver: zodResolver(settingsSchema),
    defaultValues: toFormValues(initial),
  });
  const [saved, setSaved] = useState(false);

  // Warn before closing or reloading the tab with unsaved edits
  useEffect(() => {
    if (!isDirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [isDirty]);

  useEffect(() => {
    if (isDirty) setSaved(false);
  }, [isDirty]);

  async function onSubmit(values: SettingsFormOutput) {
    setSaved(false);
    const { currentPassword, newPassword, confirmPassword: _confirm, ...settings } = values;
    const input: SaveSettingsInput = newPassword ? { ...settings, currentPassword, newPassword } : settings;
    try {
      await saveSettings(input);
    } catch (err) {
      if (err instanceof FieldError) {
        setError(err.field, { type: 'server', message: err.message }, { shouldFocus: true });
      } else {
        setError('root.serverError', {
          type: 'server',
          message: '저장하지 못했습니다. 잠시 후 다시 시도하세요. 입력한 내용은 그대로 남아 있습니다.',
        });
      }
      return;
    }
    // Saved values become the new baseline; password fields are cleared
    reset(toFormValues(settings));
    setSaved(true);
  }

  const statusMessage = errors.root?.serverError?.message ?? (saved ? '설정을 저장했습니다.' : '');

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 grid gap-8">
      <fieldset className="grid gap-4">
        <legend className="mb-2 text-lg font-medium text-gray-900">기본 정보</legend>
        <Field label="이름" error={errors.name?.message}>
          {(a) => <input {...a} type="text" autoComplete="name" maxLength={50} {...register('name')} />}
        </Field>
        <Field label="이메일" error={errors.email?.message}>
          {(a) => (
            <input
              {...a}
              type="email"
              autoComplete="email"
              spellCheck={false}
              autoCapitalize="off"
              {...register('email')}
            />
          )}
        </Field>
      </fieldset>

      <fieldset className="grid gap-4">
        <legend className="text-lg font-medium text-gray-900">비밀번호 변경</legend>
        <p className="-mt-2 text-sm text-gray-600">변경하지 않으려면 비워 두세요.</p>
        <Field label="현재 비밀번호" error={errors.currentPassword?.message}>
          {(a) => <input {...a} type="password" autoComplete="current-password" {...register('currentPassword')} />}
        </Field>
        <Field label="새 비밀번호" hint={`${PASSWORD_MIN}자 이상`} error={errors.newPassword?.message}>
          {(a) => <input {...a} type="password" autoComplete="new-password" {...register('newPassword')} />}
        </Field>
        <Field label="새 비밀번호 확인" error={errors.confirmPassword?.message}>
          {(a) => <input {...a} type="password" autoComplete="new-password" {...register('confirmPassword')} />}
        </Field>
      </fieldset>

      <fieldset className="grid gap-3">
        <legend className="mb-2 text-lg font-medium text-gray-900">알림 수신</legend>
        <Checkbox label="이메일로 알림 받기" {...register('notifyEmail')} />
        <Checkbox label="SMS로 알림 받기" {...register('notifySms')} />
      </fieldset>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="min-w-24 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? '저장 중…' : '저장'}
        </button>
        <p
          aria-live="polite"
          className={`text-sm ${errors.root?.serverError ? 'text-red-700' : 'text-green-700'}`}
        >
          {statusMessage}
        </p>
      </div>
    </form>
  );
}

type ControlAttrs = {
  id: string;
  'aria-invalid': true | undefined;
  'aria-describedby': string | undefined;
  className: string;
};

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: (attrs: ControlAttrs) => ReactNode;
}) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="grid gap-1">
      <label htmlFor={id} className="text-sm font-medium text-gray-800">
        {label}
      </label>
      {hint && (
        <p id={hintId} className="text-sm text-gray-600">
          {hint}
        </p>
      )}
      {children({
        id,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': describedBy,
        className: `w-full rounded-md border px-3 py-2 text-base text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-1 ${
          error ? 'border-red-600 focus-visible:outline-red-600' : 'border-gray-300 focus-visible:outline-blue-600'
        }`,
      })}
      {error && (
        <p id={errorId} className="text-sm text-red-700">
          <span aria-hidden="true">⚠ </span>
          {error}
        </p>
      )}
    </div>
  );
}

function Checkbox({ label, ...inputProps }: { label: string } & Omit<ComponentProps<'input'>, 'type'>) {
  return (
    <label className="flex w-fit cursor-pointer items-center gap-3 py-1 text-sm text-gray-800">
      <input type="checkbox" className="size-4 accent-blue-600" {...inputProps} />
      {label}
    </label>
  );
}
