import { useCallback, useEffect, useId, useState, type ComponentProps, type ReactNode } from 'react';
import { useForm, type FieldPath } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldError, getSettings, saveSettings } from '../api';
import {
  NAME_MAX,
  PASSWORD_MIN,
  settingsSchema,
  toFormValues,
  toSaveInput,
  type SettingsFormInput,
  type SettingsFormOutput,
} from './settings-schema';

type LoadState = { status: 'loading' } | { status: 'error' } | { status: 'ready'; values: SettingsFormInput };

const SERVER_FIELD: Record<FieldError['field'], FieldPath<SettingsFormInput>> = {
  name: 'name',
  email: 'email',
  currentPassword: 'password.current',
  newPassword: 'password.next',
};

const PASSWORD_FIELDS = ['password.current', 'password.next', 'password.confirm'] as const;

export default function AccountSettingsPage() {
  const [load, setLoad] = useState<LoadState>({ status: 'loading' });

  const fetchSettings = useCallback(() => {
    let ignore = false;
    setLoad({ status: 'loading' });
    getSettings()
      .then((settings) => {
        if (!ignore) setLoad({ status: 'ready', values: toFormValues(settings) });
      })
      .catch(() => {
        if (!ignore) setLoad({ status: 'error' });
      });
    return () => {
      ignore = true;
    };
  }, []);

  useEffect(fetchSettings, [fetchSettings]);

  return (
    <main className="mx-auto w-full max-w-xl px-4 py-10 text-slate-900">
      <h1 className="text-2xl font-semibold">계정 설정</h1>
      <p className="mt-1 text-sm text-slate-600">프로필, 비밀번호, 알림 수신 방법을 관리합니다.</p>

      {load.status === 'loading' && (
        <p role="status" className="mt-8 text-sm text-slate-600">
          설정을 불러오는 중…
        </p>
      )}

      {load.status === 'error' && (
        <div role="alert" className="mt-8 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <p>설정을 불러오지 못했습니다. 네트워크 연결을 확인하고 다시 시도하세요.</p>
          <button
            type="button"
            onClick={fetchSettings}
            className="mt-3 rounded-md border border-red-300 bg-white px-3 py-1.5 font-medium hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          >
            다시 시도
          </button>
        </div>
      )}

      {load.status === 'ready' && <SettingsForm initialValues={load.values} />}
    </main>
  );
}

function SettingsForm({ initialValues }: { initialValues: SettingsFormInput }) {
  const [showPassword, setShowPassword] = useState(false);
  const [saved, setSaved] = useState(false);
  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    reset,
    trigger,
    getFieldState,
    formState,
  } = useForm<SettingsFormInput, unknown, SettingsFormOutput>({
    resolver: zodResolver(settingsSchema),
    defaultValues: initialValues,
    mode: 'onTouched',
  });
  const { errors, isDirty, isSubmitting } = formState;

  // Warn before closing or reloading the tab with unsaved edits.
  useEffect(() => {
    if (!isDirty) return;
    const onBeforeUnload = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [isDirty]);

  useEffect(() => {
    if (isDirty) setSaved(false);
  }, [isDirty]);

  // The three password fields depend on each other, so re-check the ones the user has already visited.
  const revalidatePasswords = () => {
    const visited = PASSWORD_FIELDS.filter((name) => {
      const state = getFieldState(name, formState);
      return state.isTouched || state.error;
    });
    if (visited.length > 0) void trigger(visited);
  };

  const onSubmit = handleSubmit(async (values) => {
    setSaved(false);
    clearErrors('root.serverError');
    try {
      await saveSettings(toSaveInput(values));
    } catch (error) {
      if (error instanceof FieldError) {
        setError(SERVER_FIELD[error.field], { type: 'server', message: error.message }, { shouldFocus: true });
      } else {
        setError('root.serverError', {
          type: 'server',
          message: '저장하지 못했습니다. 입력한 내용은 그대로 있으니 잠시 후 다시 시도하세요.',
        });
      }
      return;
    }
    // New baseline: trimmed values, password fields cleared.
    reset({ ...values, password: { current: '', next: '', confirm: '' } });
    setShowPassword(false);
    setSaved(true);
  });

  const passwordType = showPassword ? 'text' : 'password';
  const statusMessage = errors.root?.serverError?.message ?? (saved ? '변경 사항을 저장했습니다.' : '');

  return (
    <form onSubmit={onSubmit} noValidate className="mt-8 grid gap-8">
      <Section title="프로필">
        <TextField
          label="이름"
          autoComplete="name"
          maxLength={NAME_MAX}
          error={errors.name?.message}
          {...register('name')}
        />
        <TextField
          label="이메일"
          type="email"
          autoComplete="email"
          spellCheck={false}
          autoCapitalize="off"
          error={errors.email?.message}
          {...register('email')}
        />
      </Section>

      <Section title="비밀번호 변경" description="변경하지 않으려면 세 칸 모두 비워 두세요.">
        <TextField
          label="현재 비밀번호"
          type={passwordType}
          autoComplete="current-password"
          error={errors.password?.current?.message}
          {...register('password.current', { onChange: revalidatePasswords })}
        />
        <TextField
          label="새 비밀번호"
          type={passwordType}
          autoComplete="new-password"
          hint={`${PASSWORD_MIN}자 이상, 현재 비밀번호와 다르게 입력하세요.`}
          error={errors.password?.next?.message}
          {...register('password.next', { onChange: revalidatePasswords })}
        />
        <TextField
          label="새 비밀번호 확인"
          type={passwordType}
          autoComplete="new-password"
          error={errors.password?.confirm?.message}
          {...register('password.confirm', { onChange: revalidatePasswords })}
        />
        <label className="flex w-fit cursor-pointer items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={showPassword}
            onChange={(event) => setShowPassword(event.target.checked)}
            className="size-4 accent-slate-900"
          />
          비밀번호 표시
        </label>
      </Section>

      <fieldset className="grid gap-3">
        <legend className="mb-1 text-base font-semibold">알림 수신</legend>
        <CheckboxField
          label="이메일 알림"
          hint="주문, 배송, 계정 보안 소식을 이메일로 받습니다."
          {...register('notifyEmail')}
        />
        <CheckboxField label="SMS 알림" hint="주문과 배송 소식을 문자로 받습니다." {...register('notifySms')} />
      </fieldset>

      <div className="flex flex-wrap items-center gap-4 border-t border-slate-200 pt-6">
        <button
          type="submit"
          disabled={isSubmitting}
          className="min-w-28 rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? '저장 중…' : '저장'}
        </button>
        <p
          aria-live="polite"
          className={`text-sm ${errors.root?.serverError ? 'text-red-700' : 'text-emerald-700'}`}
        >
          {statusMessage}
        </p>
      </div>
    </form>
  );
}

function Section({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="grid gap-4">
      <div>
        <h2 id={id} className="text-base font-semibold">
          {title}
        </h2>
        {description && <p className="mt-0.5 text-sm text-slate-600">{description}</p>}
      </div>
      {children}
    </section>
  );
}

type TextFieldProps = Omit<ComponentProps<'input'>, 'id'> & { label: string; hint?: string; error?: string };

function TextField({ label, hint, error, className, ...inputProps }: TextFieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {hint && (
        <p id={hintId} className="text-sm text-slate-600">
          {hint}
        </p>
      )}
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`rounded-md border bg-white px-3 py-2 text-sm outline-none focus-visible:ring-2 ${
          error
            ? 'border-red-600 focus-visible:ring-red-600/40'
            : 'border-slate-300 focus-visible:border-slate-900 focus-visible:ring-slate-900/20'
        } ${className ?? ''}`}
        {...inputProps}
      />
      {error && (
        <p id={errorId} className="flex items-start gap-1 text-sm text-red-700">
          <span aria-hidden="true">⚠</span>
          {error}
        </p>
      )}
    </div>
  );
}

type CheckboxFieldProps = Omit<ComponentProps<'input'>, 'id' | 'type'> & { label: string; hint: string };

function CheckboxField({ label, hint, ...inputProps }: CheckboxFieldProps) {
  const id = useId();
  return (
    <div className="flex items-start gap-3">
      <input
        id={id}
        type="checkbox"
        aria-describedby={`${id}-hint`}
        className="mt-0.5 size-4 shrink-0 cursor-pointer accent-slate-900"
        {...inputProps}
      />
      <div>
        <label htmlFor={id} className="cursor-pointer text-sm font-medium">
          {label}
        </label>
        <p id={`${id}-hint`} className="text-sm text-slate-600">
          {hint}
        </p>
      </div>
    </div>
  );
}
