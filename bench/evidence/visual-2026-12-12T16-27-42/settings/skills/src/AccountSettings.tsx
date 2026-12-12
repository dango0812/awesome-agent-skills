import { useEffect, useId, useState, type ComponentProps } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldError, getSettings, saveSettings, type Settings } from './api';
import {
  accountSettingsSchema,
  emptyPassword,
  NAME_MAX,
  PASSWORD_MIN,
  serverFieldPath,
  toFormValues,
  toSaveInput,
  type AccountSettingsInput,
  type AccountSettingsOutput,
} from './accountSettingsSchema';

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
    <main className="mx-auto w-full max-w-xl px-4 py-8 sm:py-12">
      <h1 className="text-2xl font-semibold text-zinc-900">계정 설정</h1>
      <p className="mt-1 text-sm text-zinc-600">이름, 이메일, 비밀번호와 알림 수신 방법을 바꿀 수 있습니다.</p>

      {load.status === 'loading' ? <LoadingSkeleton /> : null}

      {load.status === 'error' ? (
        <div role="alert" className="mt-8 rounded-lg border border-red-200 bg-red-50 p-4">
          <p className="text-sm text-red-800">설정을 불러오지 못했습니다. 네트워크 연결을 확인한 뒤 다시 불러와 주십시오.</p>
          <button
            type="button"
            onClick={() => setAttempt((n) => n + 1)}
            className="mt-3 rounded-md border border-red-300 bg-white px-3 py-2 text-sm font-medium text-red-800 hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          >
            다시 불러오기
          </button>
        </div>
      ) : null}

      {load.status === 'ready' ? <SettingsForm initialValues={toFormValues(load.settings)} /> : null}
    </main>
  );
}

function LoadingSkeleton() {
  return (
    <div aria-busy="true" className="mt-8 space-y-6">
      <p role="status" className="sr-only">
        설정을 불러오는 중…
      </p>
      {[0, 1, 2].map((i) => (
        <div key={i} className="space-y-2">
          <div className="h-4 w-20 animate-pulse rounded bg-zinc-200 motion-reduce:animate-none" />
          <div className="h-11 animate-pulse rounded-md bg-zinc-100 motion-reduce:animate-none" />
        </div>
      ))}
    </div>
  );
}

const SAVE_FAILED = '저장하지 못했습니다. 네트워크 연결을 확인한 뒤 다시 저장해 주십시오.';

function SettingsForm({ initialValues }: { initialValues: AccountSettingsInput }) {
  const [showPassword, setShowPassword] = useState(false);
  const [saved, setSaved] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<AccountSettingsInput, unknown, AccountSettingsOutput>({
    resolver: zodResolver(accountSettingsSchema),
    defaultValues: initialValues,
    mode: 'onTouched',
  });

  useEffect(() => {
    if (!isDirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [isDirty]);

  const onSubmit = handleSubmit(async (values) => {
    setSaved(false);
    try {
      await saveSettings(toSaveInput(values));
    } catch (error) {
      if (error instanceof FieldError) {
        setError(serverFieldPath[error.field], { type: 'server', message: error.message }, { shouldFocus: true });
      } else {
        setError('root.serverError', { type: 'server', message: SAVE_FAILED });
      }
      return;
    }
    reset({ ...values, password: emptyPassword });
    setSaved(true);
  });

  const passwordType = showPassword ? 'text' : 'password';
  const formMessage = errors.root?.serverError?.message;

  return (
    <form onSubmit={onSubmit} noValidate aria-busy={isSubmitting} className="mt-8 space-y-8">
      <fieldset className="space-y-5">
        <legend className="mb-4 text-lg font-semibold text-zinc-900">기본 정보</legend>
        <TextField
          label="이름"
          hint={`${NAME_MAX}자 이하`}
          autoComplete="name"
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
      </fieldset>

      <fieldset className="space-y-5 border-t border-zinc-200 pt-8">
        <legend className="float-left mb-1 w-full text-lg font-semibold text-zinc-900">비밀번호 변경</legend>
        <p className="clear-left text-sm text-zinc-600">바꿀 때만 입력하십시오. 비워 두면 지금 비밀번호를 그대로 씁니다.</p>
        <TextField
          label="현재 비밀번호"
          type={passwordType}
          autoComplete="current-password"
          error={errors.password?.current?.message}
          {...register('password.current')}
        />
        <TextField
          label="새 비밀번호"
          hint={`${PASSWORD_MIN}자 이상, 현재 비밀번호와 다르게 입력하십시오.`}
          type={passwordType}
          autoComplete="new-password"
          error={errors.password?.next?.message}
          {...register('password.next')}
        />
        <TextField
          label="새 비밀번호 확인"
          type={passwordType}
          autoComplete="new-password"
          error={errors.password?.confirm?.message}
          {...register('password.confirm')}
        />
        <Checkbox label="비밀번호 표시" checked={showPassword} onChange={(e) => setShowPassword(e.target.checked)} />
      </fieldset>

      <fieldset className="space-y-3 border-t border-zinc-200 pt-8">
        <legend className="float-left mb-1 w-full text-lg font-semibold text-zinc-900">알림 수신</legend>
        <p className="clear-left pb-1 text-sm text-zinc-600">알림을 받을 방법을 고르십시오.</p>
        <Checkbox label="이메일로 받기" {...register('notifyEmail')} />
        <Checkbox label="SMS로 받기" {...register('notifySms')} />
      </fieldset>

      <div className="flex flex-col-reverse gap-3 border-t border-zinc-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div aria-live="polite" className="text-sm">
          {formMessage ? <p className="text-red-700">{formMessage}</p> : null}
          {saved && !isDirty && !formMessage ? <p className="text-emerald-700">변경 사항을 저장했습니다.</p> : null}
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="min-h-11 min-w-32 shrink-0 rounded-md bg-zinc-900 px-5 text-sm font-medium text-white hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 disabled:cursor-wait disabled:bg-zinc-500"
        >
          {isSubmitting ? '저장 중…' : '변경 사항 저장'}
        </button>
      </div>
    </form>
  );
}

type TextFieldProps = Omit<ComponentProps<'input'>, 'id'> & { label: string; hint?: string; error?: string };

function TextField({ label, hint, error, ...inputProps }: TextFieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-zinc-900">
        {label}
      </label>
      {hint ? (
        <p id={hintId} className="text-sm text-zinc-600">
          {hint}
        </p>
      ) : null}
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className="block h-11 w-full min-w-0 rounded-md border border-zinc-400 bg-white px-3 text-base text-zinc-900 focus-visible:border-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-zinc-900 aria-invalid:border-red-600 aria-invalid:focus-visible:outline-red-600"
        {...inputProps}
      />
      {error ? (
        <p id={errorId} className="flex gap-1 text-sm text-red-700 [overflow-wrap:anywhere]">
          <span aria-hidden="true">⚠</span>
          {error}
        </p>
      ) : null}
    </div>
  );
}

function Checkbox({ label, ...inputProps }: Omit<ComponentProps<'input'>, 'type'> & { label: string }) {
  return (
    <label className="flex min-h-11 w-fit cursor-pointer items-center gap-3 text-base text-zinc-900">
      <input
        type="checkbox"
        className="size-5 shrink-0 accent-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
        {...inputProps}
      />
      {label}
    </label>
  );
}
