import { useCallback, useEffect, useId, useRef, useState, type ComponentProps, type FormEvent, type ReactNode } from 'react';
import { useForm, type FieldPath } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldError, getSettings, saveSettings, type SaveSettingsInput, type Settings } from '../api';
import { emptyPassword, PASSWORD_MIN, settingsSchema, type SettingsFormValues } from './settings-schema';

type LoadState = { status: 'loading' } | { status: 'error' } | { status: 'ready'; settings: Settings };

export function SettingsPage() {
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
    <main lang="en" className="min-h-dvh bg-slate-50 px-4 py-8 text-slate-900 sm:py-12">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-2xl font-semibold tracking-tight">Account settings</h1>
        <p className="mt-1 text-sm text-slate-600">Update your profile, password and notifications.</p>

        <div className="mt-8">
          {load.status === 'loading' && <SettingsSkeleton />}
          {load.status === 'error' && (
            <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
              <p>We couldn't load your settings. Check your connection and try again.</p>
              <button
                type="button"
                onClick={() => setAttempt((n) => n + 1)}
                className="mt-3 rounded-md border border-red-300 bg-white px-3 py-1.5 font-medium text-red-800 hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
              >
                Try again
              </button>
            </div>
          )}
          {load.status === 'ready' && <SettingsForm settings={load.settings} />}
        </div>
      </div>
    </main>
  );
}

const serverFieldPath: Record<FieldError['field'], FieldPath<SettingsFormValues>> = {
  name: 'name',
  email: 'email',
  currentPassword: 'password.current',
  newPassword: 'password.next',
};

function toFormValues(settings: Settings): SettingsFormValues {
  return { ...settings, password: emptyPassword };
}

function toSaveInput({ password, ...rest }: SettingsFormValues): SaveSettingsInput {
  return password.next ? { ...rest, currentPassword: password.current, newPassword: password.next } : rest;
}

function SettingsForm({ settings }: { settings: Settings }) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    setFocus,
    setValue,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: toFormValues(settings),
  });

  const [showPasswords, setShowPasswords] = useState(false);
  const [saved, setSaved] = useState<null | { passwordChanged: boolean }>(null);
  // The fieldset is disabled while saving, so focus can only move once it is enabled again.
  const focusAfterSave = useRef<FieldPath<SettingsFormValues> | 'submit' | null>(null);
  const submitRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isSubmitting || !focusAfterSave.current) return;
    const target = focusAfterSave.current;
    focusAfterSave.current = null;
    if (target === 'submit') submitRef.current?.focus();
    else setFocus(target);
  }, [isSubmitting, setFocus]);

  // Warn before leaving the page with unsaved edits.
  useEffect(() => {
    if (!isDirty) return;
    const onBeforeUnload = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [isDirty]);

  // The disabled button only takes effect after a render, so block a second submit in the same tick.
  const inFlight = useRef(false);
  const submitSettings = handleSubmit(async (values) => {
    setSaved(null);
    try {
      await saveSettings(toSaveInput(values));
    } catch (error) {
      if (error instanceof FieldError) {
        const path = serverFieldPath[error.field];
        if (path === 'password.current') setValue(path, '');
        setError(path, { type: 'server', message: error.message });
        focusAfterSave.current = path;
      } else {
        setError('root.serverError', {
          type: 'server',
          message: "We couldn't save your settings. Check your connection and try again.",
        });
        focusAfterSave.current = 'submit';
      }
      return;
    }
    // The saved values become the new baseline, and the password fields are cleared.
    reset({ ...values, password: emptyPassword });
    setSaved({ passwordChanged: Boolean(values.password.next) });
    focusAfterSave.current = 'submit';
  });

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;
    try {
      await submitSettings(event);
    } finally {
      inFlight.current = false;
    }
  };

  const onDiscard = useCallback(() => {
    reset();
    setSaved(null);
  }, [reset]);

  const showSaved = saved && !isDirty;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <fieldset disabled={isSubmitting} className="space-y-6">
        <Section title="Profile">
          <TextInput
            label="Name"
            autoComplete="name"
            error={errors.name?.message}
            {...register('name')}
          />
          <TextInput
            label="Email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            error={errors.email?.message}
            {...register('email')}
          />
        </Section>

        <Section
          title="Change password"
          description="Leave these fields empty to keep your current password."
        >
          <TextInput
            label="Current password"
            type={showPasswords ? 'text' : 'password'}
            autoComplete="current-password"
            error={errors.password?.current?.message}
            {...register('password.current')}
          />
          <TextInput
            label="New password"
            type={showPasswords ? 'text' : 'password'}
            autoComplete="new-password"
            hint={`At least ${PASSWORD_MIN} characters.`}
            error={errors.password?.next?.message}
            {...register('password.next')}
          />
          <TextInput
            label="Confirm new password"
            type={showPasswords ? 'text' : 'password'}
            autoComplete="new-password"
            error={errors.password?.confirm?.message}
            {...register('password.confirm')}
          />
          <label className="flex w-fit cursor-pointer items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={showPasswords}
              onChange={(event) => setShowPasswords(event.target.checked)}
              className="size-4 shrink-0 rounded border-slate-300 accent-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            />
            Show passwords
          </label>
        </Section>

        <Section title="Notifications" description="Choose how we contact you about your account and orders.">
          <Checkbox label="Email notifications" description="Sent to your account email." {...register('notifyEmail')} />
          <Checkbox label="SMS notifications" description="Sent as text messages to your phone." {...register('notifySms')} />
        </Section>
      </fieldset>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
        <div className="min-h-5 min-w-0 text-sm sm:me-auto">
          <p role="status" className="text-green-700">
            {showSaved && (saved.passwordChanged ? 'Settings saved. Your password has been changed.' : 'Settings saved.')}
          </p>
          <p role="alert" className="text-red-700">
            {errors.root?.serverError?.message}
          </p>
        </div>
        <button
          type="button"
          onClick={onDiscard}
          disabled={!isDirty || isSubmitting}
          className="shrink-0 whitespace-nowrap rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Discard changes
        </button>
        <button
          ref={submitRef}
          type="submit"
          disabled={isSubmitting}
          className="min-w-32 shrink-0 whitespace-nowrap rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? 'Saving…' : 'Save changes'}
        </button>
      </div>
    </form>
  );
}

function Section({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <h2 id={id} className="text-base font-semibold">
        {title}
      </h2>
      {description && <p className="mt-1 text-sm text-slate-600">{description}</p>}
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

type TextInputProps = Omit<ComponentProps<'input'>, 'id'> & { label: string; hint?: string; error?: string };

function TextInput({ label, hint, error, className, ...inputProps }: TextInputProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="grid min-w-0 gap-1">
      <label htmlFor={id} className="text-sm font-medium text-slate-800">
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
        className="w-full min-w-0 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-slate-900 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-slate-900 disabled:bg-slate-100 disabled:text-slate-500 aria-invalid:border-red-600"
        {...inputProps}
      />
      {error && (
        <p id={errorId} className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

type CheckboxProps = Omit<ComponentProps<'input'>, 'id' | 'type'> & { label: string; description: string };

function Checkbox({ label, description, ...inputProps }: CheckboxProps) {
  const id = useId();
  return (
    <div className="flex items-start gap-3">
      <input
        id={id}
        type="checkbox"
        aria-describedby={`${id}-description`}
        className="mt-0.5 size-4 shrink-0 cursor-pointer rounded border-slate-300 accent-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
        {...inputProps}
      />
      <div className="min-w-0">
        <label htmlFor={id} className="cursor-pointer text-sm font-medium text-slate-800">
          {label}
        </label>
        <p id={`${id}-description`} className="text-sm text-slate-600">
          {description}
        </p>
      </div>
    </div>
  );
}

function SettingsSkeleton() {
  return (
    <div aria-busy="true" className="space-y-6">
      <p role="status" className="sr-only">
        Loading settings…
      </p>
      {[2, 3, 2].map((rows, i) => (
        <div key={i} aria-hidden="true" className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="h-5 w-32 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
          <div className="mt-4 space-y-4">
            {Array.from({ length: rows }, (_, j) => (
              <div key={j} className="h-14 animate-pulse rounded bg-slate-100 motion-reduce:animate-none" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
