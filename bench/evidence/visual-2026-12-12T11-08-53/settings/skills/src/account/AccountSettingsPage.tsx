import { useEffect, useId, useRef, useState, type ComponentProps, type FormEvent } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldError, getSettings, saveSettings, type Settings } from '../api';
import {
  accountSettingsSchema,
  NAME_MAX_LENGTH,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  toFormValues,
  toSaveInput,
  type AccountSettingsValues,
} from './accountSettingsSchema';

type LoadState = { status: 'loading' } | { status: 'error' } | { status: 'ready'; settings: Settings };

export function AccountSettingsPage() {
  const [load, setLoad] = useState<LoadState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;
    getSettings().then(
      (settings) => { if (!ignore) setLoad({ status: 'ready', settings }); },
      () => { if (!ignore) setLoad({ status: 'error' }); },
    );
    return () => { ignore = true; };
  }, [attempt]);

  function retry() {
    setLoad({ status: 'loading' });
    setAttempt((n) => n + 1);
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-10">
      <h1 className="text-2xl font-semibold text-zinc-900">계정 설정</h1>
      <div className="mt-8">
        {load.status === 'loading' && (
          <p role="status" className="text-sm text-zinc-600">설정을 불러오는 중…</p>
        )}
        {load.status === 'error' && (
          <div role="alert" className="rounded-md border border-red-200 bg-red-50 p-4">
            <p className="text-sm text-red-800">설정을 불러오지 못했습니다. 잠시 후 다시 시도해 주십시오.</p>
            <button type="button" onClick={retry} className={`mt-3 ${secondaryButton}`}>다시 시도</button>
          </div>
        )}
        {load.status === 'ready' && <AccountSettingsForm initialSettings={load.settings} />}
      </div>
    </main>
  );
}

const SETTINGS_FIELDS = ['name', 'email', 'notifyEmail', 'notifySms'] as const;
const PASSWORD_FIELDS = ['currentPassword', 'newPassword', 'confirmPassword'] as const;

function AccountSettingsForm({ initialSettings }: { initialSettings: Settings }) {
  const [saved, setSaved] = useState(false);
  const inFlight = useRef(false);
  const {
    register,
    handleSubmit,
    setError,
    setValue,
    getValues,
    getFieldState,
    trigger,
    reset,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<AccountSettingsValues>({
    resolver: zodResolver(accountSettingsSchema),
    defaultValues: toFormValues(initialSettings),
    mode: 'onTouched',
  });

  useEffect(() => {
    if (!isDirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [isDirty]);

  // The password rules depend on all three fields, so editing one re-checks the others that were already
  // left or already show an error.
  function registerPassword(name: (typeof PASSWORD_FIELDS)[number]) {
    return register(name, {
      onChange: () => {
        const others = PASSWORD_FIELDS.filter((other) => {
          const state = getFieldState(other);
          return other !== name && (state.isTouched || state.invalid);
        });
        if (others.length > 0) void trigger(others);
      },
    });
  }

  const save = handleSubmit(async (values) => {
    setSaved(false);
    const submitted = getValues();
    try {
      await saveSettings(toSaveInput(values));
    } catch (error) {
      if (error instanceof FieldError) {
        setError(error.field, { type: 'server', message: error.message }, { shouldFocus: true });
      } else {
        setError('root.serverError', { type: 'server', message: '저장하지 못했습니다. 입력한 내용은 그대로 있으니 잠시 후 다시 저장해 주십시오.' });
      }
      return;
    }

    // The saved values become the new baseline and the password fields empty out. Anything the user
    // typed into the other fields while the request was running is kept as an unsaved change.
    const current = getValues();
    const { name, email, notifyEmail, notifySms } = values;
    reset(toFormValues({ name, email, notifyEmail, notifySms }));
    for (const field of SETTINGS_FIELDS) {
      if (current[field] !== submitted[field]) setValue(field, current[field], { shouldDirty: true });
    }
    setSaved(true);
  });

  // handleSubmit does not block a second submit, and a second run would flip isSubmitting off early.
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    if (inFlight.current) {
      event.preventDefault();
      return;
    }
    inFlight.current = true;
    try {
      await save(event);
    } finally {
      inFlight.current = false;
    }
  }

  const status = errors.root?.serverError?.message ?? (saved && !isDirty ? '저장했습니다.' : '');

  return (
    <form onSubmit={onSubmit} noValidate aria-busy={isSubmitting}>
      <div className="grid gap-10">
        <section aria-labelledby="profile-heading" className="grid gap-5">
          <h2 id="profile-heading" className="text-lg font-semibold text-zinc-900">기본 정보</h2>
          <TextField
            label="이름"
            autoComplete="name"
            maxLength={NAME_MAX_LENGTH}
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
        </section>

        <fieldset aria-describedby="password-hint" className="grid min-w-0 gap-5">
          <legend className="mb-1 text-lg font-semibold text-zinc-900">
            비밀번호 변경 <span className="text-sm font-normal text-zinc-600">(선택)</span>
          </legend>
          <p id="password-hint" className="text-sm text-zinc-600">
            바꾸지 않으려면 비워 두십시오. 바꾸려면 세 칸을 모두 입력해 주십시오.
          </p>
          <TextField
            label="현재 비밀번호"
            type="password"
            autoComplete="current-password"
            error={errors.currentPassword?.message}
            {...registerPassword('currentPassword')}
          />
          <TextField
            label="새 비밀번호"
            type="password"
            autoComplete="new-password"
            hint={`${PASSWORD_MIN_LENGTH}자 이상, ${PASSWORD_MAX_LENGTH}자 이하로 입력해 주십시오.`}
            error={errors.newPassword?.message}
            {...registerPassword('newPassword')}
          />
          <TextField
            label="새 비밀번호 확인"
            type="password"
            autoComplete="new-password"
            error={errors.confirmPassword?.message}
            {...registerPassword('confirmPassword')}
          />
        </fieldset>

        <fieldset className="grid min-w-0 gap-3">
          <legend className="mb-1 text-lg font-semibold text-zinc-900">알림 수신</legend>
          <Checkbox label="이메일로 알림 받기" {...register('notifyEmail')} />
          <Checkbox label="SMS로 알림 받기" {...register('notifySms')} />
        </fieldset>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-zinc-200 pt-6">
        {/* aria-disabled rather than disabled keeps keyboard focus on the button while saving. */}
        <button type="submit" aria-disabled={isSubmitting} className={`min-w-24 ${primaryButton}`}>
          {isSubmitting ? '저장 중…' : '저장'}
        </button>
        <p
          aria-live="polite"
          className={`text-sm ${errors.root?.serverError ? 'text-red-700' : 'text-emerald-700'}`}
        >
          {status}
        </p>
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
      <label htmlFor={id} className="text-sm font-medium text-zinc-900">{label}</label>
      {hint && <p id={hintId} className="text-sm text-zinc-600">{hint}</p>}
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-base text-zinc-900 outline-none focus-visible:border-zinc-900 focus-visible:ring-2 focus-visible:ring-zinc-900/20 disabled:bg-zinc-100 disabled:text-zinc-500 aria-invalid:border-red-600 aria-invalid:focus-visible:ring-red-600/20"
        {...inputProps}
      />
      {error && (
        <p id={errorId} className="flex items-start gap-1.5 text-sm text-red-700">
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="mt-0.5 size-4 shrink-0">
            <path fillRule="evenodd" d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5A.75.75 0 0 1 10 5Zm0 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

function Checkbox({ label, ...inputProps }: Omit<ComponentProps<'input'>, 'type'> & { label: string }) {
  return (
    <label className="flex w-fit cursor-pointer items-center gap-3 py-1 text-sm text-zinc-900 has-disabled:cursor-not-allowed has-disabled:text-zinc-500">
      <input type="checkbox" className="size-4 accent-zinc-900" {...inputProps} />
      {label}
    </label>
  );
}

const primaryButton =
  'rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 aria-disabled:cursor-wait aria-disabled:bg-zinc-600';

const secondaryButton =
  'rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900';
