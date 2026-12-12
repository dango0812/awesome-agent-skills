import { useEffect, useId, useState, type ComponentProps, type ReactNode } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldError, getSettings, saveSettings, type Settings } from '../api';
import {
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  settingsFormSchema,
  toFormValues,
  toSaveInput,
  type SettingsFormInput,
  type SettingsFormValues,
} from './settings-schema';

type LoadState = { status: 'loading' } | { status: 'error' } | { status: 'ready'; settings: Settings };

export default function AccountSettingsPage() {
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
    <main lang="en" className="min-h-dvh bg-zinc-50 px-4 py-8 text-zinc-900 sm:py-12">
      <div className="mx-auto w-full max-w-xl">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight">Account settings</h1>
          <p className="mt-1 text-sm text-zinc-600">Update your profile, password and how we contact you.</p>
        </header>

        {load.status === 'loading' && <LoadingSkeleton />}
        {load.status === 'error' && (
          <div role="alert" className="rounded-lg border border-red-200 bg-white p-5">
            <p className="font-medium text-red-800">We couldn't load your settings.</p>
            <p className="mt-1 text-sm text-zinc-600">Check your connection and try again.</p>
            <button type="button" onClick={() => setAttempt((n) => n + 1)} className={`${buttonClass} mt-4`}>
              Try again
            </button>
          </div>
        )}
        {load.status === 'ready' && <SettingsForm initial={load.settings} />}
      </div>
    </main>
  );
}

function SettingsForm({ initial }: { initial: Settings }) {
  const [showPasswords, setShowPasswords] = useState(false);
  const [savedMessage, setSavedMessage] = useState('');
  const {
    register,
    handleSubmit,
    setError,
    setValue,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<SettingsFormInput, unknown, SettingsFormValues>({
    resolver: zodResolver(settingsFormSchema),
    defaultValues: toFormValues(initial),
    mode: 'onTouched',
  });

  useEffect(() => {
    if (!isDirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [isDirty]);

  const onSubmit = handleSubmit(async (values) => {
    setSavedMessage('');
    const input = toSaveInput(values);
    try {
      await saveSettings(input);
    } catch (error) {
      if (error instanceof FieldError) {
        if (error.field === 'currentPassword') setValue('currentPassword', '');
        setError(error.field, { type: 'server', message: error.message }, { shouldFocus: true });
      } else {
        setError('root.serverError', {
          type: 'server',
          message: "We couldn't save your changes. Check your connection and try again.",
        });
      }
      return;
    }

    for (const field of ['currentPassword', 'newPassword', 'confirmPassword'] as const) setValue(field, '');
    // Saved values become the new baseline; anything edited while the request was in flight stays as typed.
    reset(toFormValues(input), { keepDirtyValues: true });
    setSavedMessage(input.newPassword ? 'Changes saved. Your password has been updated.' : 'Changes saved.');
  });

  const passwordType = showPasswords ? 'text' : 'password';

  return (
    <form onSubmit={onSubmit} onChange={() => setSavedMessage('')} noValidate className="grid gap-6">
      <Section title="Profile">
        <TextField
          label="Name"
          autoComplete="name"
          error={errors.name?.message}
          {...register('name')}
        />
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          spellCheck={false}
          autoCapitalize="off"
          error={errors.email?.message}
          {...register('email')}
        />
      </Section>

      <Section
        title="Change password"
        description="Optional. Leave these fields blank to keep your current password."
      >
        <TextField
          label="Current password"
          type={passwordType}
          autoComplete="current-password"
          error={errors.currentPassword?.message}
          {...register('currentPassword')}
        />
        <TextField
          label="New password"
          hint={`At least ${PASSWORD_MIN_LENGTH} characters.`}
          type={passwordType}
          autoComplete="new-password"
          maxLength={PASSWORD_MAX_LENGTH}
          error={errors.newPassword?.message}
          {...register('newPassword')}
        />
        <TextField
          label="Confirm new password"
          type={passwordType}
          autoComplete="new-password"
          maxLength={PASSWORD_MAX_LENGTH}
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />
        <label className="flex w-fit cursor-pointer items-center gap-2 text-sm text-zinc-700">
          <input
            type="checkbox"
            checked={showPasswords}
            onChange={(event) => setShowPasswords(event.target.checked)}
            className={checkboxClass}
          />
          Show passwords
        </label>
      </Section>

      <fieldset className={sectionClass}>
        <legend className="float-left mb-1 w-full text-base font-semibold">Notifications</legend>
        <p className="mb-2 text-sm text-zinc-600">Choose how we let you know about orders and account activity.</p>
        <CheckboxField label="Email notifications" description="Sent to the email address above." {...register('notifyEmail')} />
        <CheckboxField label="SMS notifications" description="Text messages to your phone." {...register('notifySms')} />
      </fieldset>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <button type="submit" disabled={isSubmitting} className={`${buttonClass} min-w-32`}>
          {isSubmitting ? 'Saving…' : 'Save changes'}
        </button>
        <p aria-live="polite" className="text-sm">
          {errors.root?.serverError ? (
            <span className="flex items-start gap-1.5 text-red-700">
              <ErrorIcon />
              {errors.root.serverError.message}
            </span>
          ) : (
            savedMessage && <span className="text-emerald-700">{savedMessage}</span>
          )}
        </p>
      </div>
    </form>
  );
}

function Section({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId} className={sectionClass}>
      <h2 id={headingId} className="text-base font-semibold">
        {title}
      </h2>
      {description && <p className="mt-1 text-sm text-zinc-600">{description}</p>}
      <div className="mt-4 grid gap-3">{children}</div>
    </section>
  );
}

type TextFieldProps = Omit<ComponentProps<'input'>, 'id'> & { label: string; hint?: string; error?: string };

function TextField({ label, hint, error, ...inputProps }: TextFieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="grid gap-1">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {hint && (
        <p id={hintId} className="text-sm text-zinc-600">
          {hint}
        </p>
      )}
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className="w-full min-w-0 rounded-md border border-zinc-300 bg-white px-3 py-2 text-base outline-none focus-visible:border-zinc-900 focus-visible:ring-2 focus-visible:ring-zinc-900/20 aria-invalid:border-red-600 aria-invalid:focus-visible:ring-red-600/20 sm:text-sm"
        {...inputProps}
      />
      {/* The slot keeps its height when empty so the page doesn't jump when an error appears on blur. */}
      <p id={errorId} className="flex min-h-5 items-start gap-1.5 text-sm text-red-700 [overflow-wrap:anywhere]">
        {error && (
          <>
            <ErrorIcon />
            {error}
          </>
        )}
      </p>
    </div>
  );
}

type CheckboxFieldProps = Omit<ComponentProps<'input'>, 'id' | 'type'> & { label: string; description: string };

function CheckboxField({ label, description, ...inputProps }: CheckboxFieldProps) {
  const id = useId();
  return (
    <div className="flex items-start gap-3 py-2">
      <input
        id={id}
        type="checkbox"
        aria-describedby={`${id}-description`}
        className={`${checkboxClass} mt-0.5`}
        {...inputProps}
      />
      <div className="grid min-w-0 gap-0.5">
        <label htmlFor={id} className="cursor-pointer text-sm font-medium">
          {label}
        </label>
        <p id={`${id}-description`} className="text-sm text-zinc-600">
          {description}
        </p>
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div aria-busy="true" className="grid gap-6">
      <p className="sr-only" role="status">
        Loading your settings…
      </p>
      {[2, 3, 2].map((rows, i) => (
        <div key={i} aria-hidden="true" className={`${sectionClass} grid gap-4`}>
          <div className="h-5 w-32 rounded bg-zinc-200 motion-safe:animate-pulse" />
          {Array.from({ length: rows }, (_, j) => (
            <div key={j} className="h-14 rounded bg-zinc-100 motion-safe:animate-pulse" />
          ))}
        </div>
      ))}
    </div>
  );
}

function ErrorIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="mt-0.5 size-4 shrink-0">
      <path
        fillRule="evenodd"
        d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5A.75.75 0 0 1 10 5Zm0 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

const sectionClass = 'min-w-0 rounded-lg border border-zinc-200 bg-white p-5';
const checkboxClass = 'size-4 shrink-0 cursor-pointer accent-zinc-900';
const buttonClass =
  'inline-flex items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 disabled:cursor-not-allowed disabled:opacity-60';
