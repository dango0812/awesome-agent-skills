import { useEffect, useId, useState, type ComponentProps } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldError, getSettings, saveSettings, type SaveSettingsInput, type Settings } from '../api';
import {
  emptyPassword,
  PASSWORD_MAX,
  PASSWORD_MIN,
  settingsSchema,
  type SettingsFormInput,
  type SettingsFormOutput,
} from './settings-schema';

type LoadState = { status: 'loading' } | { status: 'error' } | { status: 'ready'; settings: Settings };

export function AccountSettingsPage() {
  const [load, setLoad] = useState<LoadState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    getSettings().then(
      (settings) => active && setLoad({ status: 'ready', settings }),
      () => active && setLoad({ status: 'error' }),
    );
    return () => {
      active = false;
    };
  }, [attempt]);

  function retry() {
    setLoad({ status: 'loading' });
    setAttempt((n) => n + 1);
  }

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8 sm:py-12">
      <h1 className="text-2xl font-semibold tracking-tight">계정 설정</h1>
      <p className="mt-1 text-muted">이름, 이메일, 비밀번호와 알림 수신 여부를 관리합니다.</p>

      <div className="mt-8">
        {load.status === 'loading' ? <SettingsSkeleton /> : null}
        {load.status === 'error' ? (
          <div role="alert" className="rounded-lg border border-line bg-surface p-6">
            <p className="font-medium">설정을 불러오지 못했습니다.</p>
            <p className="mt-1 text-sm text-muted">네트워크 연결을 확인한 뒤 다시 시도하세요.</p>
            <button
              type="button"
              onClick={retry}
              className="mt-4 rounded-md border border-field px-4 py-2 font-medium hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              다시 불러오기
            </button>
          </div>
        ) : null}
        {load.status === 'ready' ? <SettingsForm initial={load.settings} /> : null}
      </div>
    </main>
  );
}

function SettingsSkeleton() {
  return (
    <div role="status" aria-busy="true" className="rounded-lg border border-line bg-surface p-6">
      <span className="sr-only">설정을 불러오는 중입니다.</span>
      <div aria-hidden="true" className="animate-pulse space-y-6 motion-reduce:animate-none">
        {[0, 1, 2].map((i) => (
          <div key={i} className="space-y-2">
            <div className="h-4 w-20 rounded bg-line" />
            <div className="h-11 rounded-md bg-line" />
          </div>
        ))}
      </div>
    </div>
  );
}

const toFormValues = (s: Settings): SettingsFormInput => ({
  name: s.name,
  email: s.email,
  notifyEmail: s.notifyEmail,
  notifySms: s.notifySms,
  password: { ...emptyPassword },
});

const serverFieldNames = {
  name: 'name',
  email: 'email',
  currentPassword: 'password.current',
  newPassword: 'password.next',
} as const satisfies Record<FieldError['field'], string>;

const passwordKeys = ['current', 'next', 'confirm'] as const;

function SettingsForm({ initial }: { initial: Settings }) {
  const [savedMessage, setSavedMessage] = useState('');
  const {
    register,
    handleSubmit,
    reset,
    setError,
    trigger,
    watch,
    formState: { errors, isDirty, isSubmitting, isSubmitted, touchedFields },
  } = useForm<SettingsFormInput, unknown, SettingsFormOutput>({
    resolver: zodResolver(settingsSchema),
    defaultValues: toFormValues(initial),
    mode: 'onTouched',
  });

  // The three password fields validate against each other, so editing one
  // re-checks the others the user has already seen errors for.
  const [current, next, confirm] = watch(['password.current', 'password.next', 'password.confirm']);
  useEffect(() => {
    const names = passwordKeys
      .filter((key) => isSubmitted || touchedFields.password?.[key])
      .map((key) => `password.${key}` as const);
    if (names.length > 0) void trigger(names);
  }, [current, next, confirm]);

  useEffect(() => {
    if (isDirty) setSavedMessage('');
  }, [isDirty]);

  useEffect(() => {
    if (!isDirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [isDirty]);

  const onSubmit = handleSubmit(async (values) => {
    setSavedMessage('');
    const changingPassword = values.password.next !== '';
    const input: SaveSettingsInput = {
      name: values.name,
      email: values.email,
      notifyEmail: values.notifyEmail,
      notifySms: values.notifySms,
      ...(changingPassword ? { currentPassword: values.password.current, newPassword: values.password.next } : {}),
    };

    try {
      await saveSettings(input);
    } catch (error) {
      if (error instanceof FieldError) {
        setError(serverFieldNames[error.field], { type: 'server', message: error.message }, { shouldFocus: true });
      } else {
        setError('root.serverError', {
          type: 'server',
          message: '저장하지 못했습니다. 네트워크 연결을 확인한 뒤 다시 시도하세요.',
        });
      }
      return;
    }

    reset(toFormValues(values));
    setSavedMessage(changingPassword ? '변경사항을 저장했습니다. 비밀번호도 변경되었습니다.' : '변경사항을 저장했습니다.');
  });

  return (
    <form onSubmit={onSubmit} noValidate aria-busy={isSubmitting} className="rounded-lg border border-line bg-surface">
      <section aria-labelledby="profile-heading" className="space-y-5 p-6">
        <h2 id="profile-heading" className="text-lg font-semibold">
          기본 정보
        </h2>
        <TextField
          label="이름"
          autoComplete="name"
          readOnly={isSubmitting}
          error={errors.name?.message}
          {...register('name')}
        />
        <TextField
          label="이메일"
          type="email"
          autoComplete="email"
          spellCheck={false}
          readOnly={isSubmitting}
          error={errors.email?.message}
          {...register('email')}
        />
      </section>

      <fieldset aria-describedby="password-desc" className="space-y-5 border-t border-line p-6">
        <legend className="float-left w-full text-lg font-semibold">비밀번호 변경</legend>
        <p id="password-desc" className="clear-both -mt-3 pt-1 text-sm text-muted">
          변경할 때만 입력하세요. 비워 두면 지금 비밀번호가 그대로 유지됩니다.
        </p>
        <TextField
          label="현재 비밀번호"
          type="password"
          autoComplete="current-password"
          readOnly={isSubmitting}
          error={errors.password?.current?.message}
          {...register('password.current')}
        />
        <TextField
          label="새 비밀번호"
          type="password"
          autoComplete="new-password"
          hint={`${PASSWORD_MIN}~${PASSWORD_MAX}자, 현재 비밀번호와 다르게 입력하세요.`}
          readOnly={isSubmitting}
          error={errors.password?.next?.message}
          {...register('password.next')}
        />
        <TextField
          label="새 비밀번호 확인"
          type="password"
          autoComplete="new-password"
          readOnly={isSubmitting}
          error={errors.password?.confirm?.message}
          {...register('password.confirm')}
        />
      </fieldset>

      <fieldset className="border-t border-line p-6">
        <legend className="float-left w-full text-lg font-semibold">알림 수신</legend>
        <div className="clear-both divide-y divide-line pt-2">
          <Checkbox
            label="이메일 알림"
            description="계정과 서비스 알림을 이메일로 받습니다."
            locked={isSubmitting}
            {...register('notifyEmail')}
          />
          <Checkbox
            label="SMS 알림"
            description="계정과 서비스 알림을 문자 메시지로 받습니다."
            locked={isSubmitting}
            {...register('notifySms')}
          />
        </div>
      </fieldset>

      <div className="flex flex-col-reverse gap-3 border-t border-line p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm">
          <p role="alert" className="text-danger">
            {errors.root?.serverError?.message}
          </p>
          <p role="status" className="text-success">
            {savedMessage}
          </p>
        </div>
        <div className="flex shrink-0 gap-3">
          {isDirty ? (
            <button
              type="button"
              onClick={() => reset()}
              disabled={isSubmitting}
              className="flex-1 rounded-md border border-field px-4 py-2.5 font-medium hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50 sm:flex-none"
            >
              변경 취소
            </button>
          ) : null}
          <button
            type="submit"
            disabled={isSubmitting}
            className="min-w-32 flex-1 rounded-md bg-accent px-4 py-2.5 font-medium text-white hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-wait disabled:opacity-70 sm:flex-none"
          >
            {isSubmitting ? '저장 중…' : '변경사항 저장'}
          </button>
        </div>
      </div>
    </form>
  );
}

type TextFieldProps = Omit<ComponentProps<'input'>, 'id'> & {
  label: string;
  hint?: string;
  error?: string;
};

function TextField({ label, hint, error, ...inputProps }: TextFieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className="h-11 w-full min-w-0 rounded-md border border-field bg-surface px-3 text-base outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/30 aria-invalid:border-danger aria-invalid:focus-visible:ring-danger/30"
        {...inputProps}
      />
      {hint ? (
        <p id={hintId} className="text-sm text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

type CheckboxProps = Omit<ComponentProps<'input'>, 'id' | 'type' | 'disabled'> & {
  label: string;
  description: string;
  locked?: boolean;
};

// `locked` blocks changes without the native `disabled` attribute:
// react-hook-form reads a disabled checkbox as unchecked.
function Checkbox({ label, description, locked = false, ...inputProps }: CheckboxProps) {
  const id = useId();
  return (
    <div className="flex items-start gap-3 py-3">
      <input
        id={id}
        type="checkbox"
        aria-describedby={`${id}-desc`}
        aria-disabled={locked || undefined}
        onClick={locked ? (event) => event.preventDefault() : undefined}
        className="mt-0.5 size-5 shrink-0 accent-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-disabled:opacity-50"
        {...inputProps}
      />
      <div className="min-w-0">
        <label htmlFor={id} className="font-medium">
          {label}
        </label>
        <p id={`${id}-desc`} className="text-sm text-muted">
          {description}
        </p>
      </div>
    </div>
  );
}
