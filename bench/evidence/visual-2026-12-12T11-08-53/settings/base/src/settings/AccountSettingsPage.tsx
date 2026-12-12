import { useCallback, useEffect, useState, type ComponentPropsWithRef, type ReactNode } from 'react';
import { useForm, type FieldPath } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldError, getSettings, saveSettings, type SaveSettingsInput, type Settings } from '../api';
import {
  emptyPassword,
  PASSWORD_MIN,
  settingsSchema,
  type SettingsFormInput,
  type SettingsFormOutput,
} from './schema';

type LoadState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; settings: Settings };

export default function AccountSettingsPage() {
  const [state, setState] = useState<LoadState>({ status: 'loading' });

  const load = useCallback(() => {
    let cancelled = false;
    setState({ status: 'loading' });
    getSettings().then(
      (settings) => !cancelled && setState({ status: 'ready', settings }),
      () => !cancelled && setState({ status: 'error' }),
    );
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(load, [load]);

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-semibold text-gray-900">계정 설정</h1>
      <p className="mt-1 text-sm text-gray-600">프로필, 비밀번호, 알림 수신 여부를 관리합니다.</p>

      <div className="mt-8">
        {state.status === 'loading' && <LoadingSkeleton />}
        {state.status === 'error' && (
          <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            설정을 불러오지 못했습니다.{' '}
            <button type="button" onClick={load} className="font-medium underline underline-offset-2">
              다시 시도
            </button>
          </div>
        )}
        {/* 불러온 값으로 폼을 처음 마운트해서 defaultValues가 곧 초기값이 되게 한다. */}
        {state.status === 'ready' && <AccountSettingsForm initial={state.settings} />}
      </div>
    </main>
  );
}

const serverFieldMap: Record<FieldError['field'], FieldPath<SettingsFormInput>> = {
  name: 'name',
  email: 'email',
  currentPassword: 'password.current',
  newPassword: 'password.next',
};

function AccountSettingsForm({ initial }: { initial: Settings }) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isDirty, isSubmitting, isSubmitSuccessful },
  } = useForm<SettingsFormInput, unknown, SettingsFormOutput>({
    resolver: zodResolver(settingsSchema),
    mode: 'onTouched',
    defaultValues: { ...initial, password: emptyPassword },
  });

  // 저장하지 않은 변경이 있으면 페이지를 떠날 때 확인한다.
  useEffect(() => {
    if (!isDirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [isDirty]);

  const onSubmit = async ({ password, ...profile }: SettingsFormOutput) => {
    const payload: SaveSettingsInput = { ...profile };
    if (password.next) {
      payload.currentPassword = password.current;
      payload.newPassword = password.next;
    }

    try {
      await saveSettings(payload);
    } catch (err) {
      if (err instanceof FieldError) {
        setError(serverFieldMap[err.field], { type: 'server', message: err.message }, { shouldFocus: true });
      } else {
        setError('root.server', { type: 'server', message: '저장하지 못했습니다. 잠시 후 다시 시도해 주세요.' });
      }
      // 다시 던져야 isSubmitSuccessful이 false로 남는다.
      throw err;
    }

    // 저장된 값을 새 기준값으로 삼고, 비밀번호 칸은 비운다.
    reset({ ...profile, password: emptyPassword });
  };

  const submit = handleSubmit(onSubmit);

  return (
    <form
      noValidate
      onSubmit={(e) => submit(e).catch(() => {})}
      className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white shadow-sm"
    >
      <Section title="프로필">
        <TextField
          label="이름"
          autoComplete="name"
          error={errors.name?.message}
          {...register('name')}
        />
        <TextField
          label="이메일"
          type="email"
          autoComplete="email"
          inputMode="email"
          error={errors.email?.message}
          {...register('email')}
        />
      </Section>

      <Section title="비밀번호 변경" description="변경하지 않으려면 비워 두세요.">
        <TextField
          label="현재 비밀번호"
          type="password"
          autoComplete="current-password"
          error={errors.password?.current?.message}
          {...register('password.current', { deps: ['password.next'] })}
        />
        <TextField
          label="새 비밀번호"
          type="password"
          autoComplete="new-password"
          hint={`${PASSWORD_MIN}자 이상`}
          error={errors.password?.next?.message}
          {...register('password.next', { deps: ['password.confirm'] })}
        />
        <TextField
          label="새 비밀번호 확인"
          type="password"
          autoComplete="new-password"
          error={errors.password?.confirm?.message}
          {...register('password.confirm')}
        />
      </Section>

      <Section title="알림 수신">
        <CheckboxField
          label="이메일 알림"
          description="주문, 공지 등 알림을 이메일로 받습니다."
          {...register('notifyEmail')}
        />
        <CheckboxField
          label="SMS 알림"
          description="주문, 공지 등 알림을 문자로 받습니다."
          {...register('notifySms')}
        />
      </Section>

      <div className="flex flex-wrap items-center justify-end gap-3 px-6 py-4">
        <p aria-live="polite" className="mr-auto text-sm">
          {errors.root?.server ? (
            <span className="text-red-700">{errors.root.server.message}</span>
          ) : isSubmitSuccessful && !isDirty ? (
            <span className="text-green-700">저장되었습니다.</span>
          ) : null}
        </p>
        <button
          type="button"
          onClick={() => reset()}
          disabled={!isDirty || isSubmitting}
          className="rounded-md px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
        >
          되돌리기
        </button>
        <button
          type="submit"
          disabled={!isDirty || isSubmitting}
          aria-busy={isSubmitting}
          className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? '저장 중…' : '저장'}
        </button>
      </div>
    </form>
  );
}

function Section({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <fieldset className="px-6 py-6">
      <legend className="contents">
        <span className="block text-base font-semibold text-gray-900">{title}</span>
      </legend>
      {description && <p className="mt-1 text-sm text-gray-600">{description}</p>}
      <div className="mt-4 space-y-4">{children}</div>
    </fieldset>
  );
}

type TextFieldProps = ComponentPropsWithRef<'input'> & {
  label: string;
  hint?: string;
  error?: string;
};

function TextField({ label, hint, error, name, ...inputProps }: TextFieldProps) {
  const id = `field-${name}`;
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-800">
        {label}
      </label>
      <input
        id={id}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined}
        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 shadow-xs focus:border-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-900 aria-invalid:border-red-500 aria-invalid:focus:ring-red-500"
        {...inputProps}
      />
      {hint && (
        <p id={hintId} className="mt-1 text-xs text-gray-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-1 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

type CheckboxFieldProps = Omit<ComponentPropsWithRef<'input'>, 'type'> & {
  label: string;
  description: string;
};

function CheckboxField({ label, description, name, ...inputProps }: CheckboxFieldProps) {
  const id = `field-${name}`;
  return (
    <div className="flex items-start gap-3">
      <input
        id={id}
        name={name}
        type="checkbox"
        aria-describedby={`${id}-desc`}
        className="mt-0.5 size-4 rounded border-gray-300 accent-gray-900"
        {...inputProps}
      />
      <div>
        <label htmlFor={id} className="text-sm font-medium text-gray-800">
          {label}
        </label>
        <p id={`${id}-desc`} className="text-sm text-gray-600">
          {description}
        </p>
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div aria-busy="true" aria-label="설정을 불러오는 중" className="space-y-4 rounded-xl border border-gray-200 p-6">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="h-10 animate-pulse rounded-md bg-gray-100" />
      ))}
    </div>
  );
}
