import { useEffect, useId, useRef, useState, type ComponentProps, type FormEvent, type ReactNode } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldError, getSettings, saveSettings, type SaveSettingsInput, type Settings } from '../api';
import {
  PASSWORD_MIN,
  settingsSchema,
  type SettingsFormInput,
  type SettingsFormValues,
} from './settings-schema';

const emptyPassword = { current: '', next: '', confirm: '' };

// Server field names → form field paths.
const serverFieldPath = {
  name: 'name',
  email: 'email',
  currentPassword: 'password.current',
  newPassword: 'password.next',
} as const;

type LoadState = { status: 'loading' } | { status: 'error' } | { status: 'ready'; settings: Settings };

export default function SettingsPage() {
  const [load, setLoad] = useState<LoadState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoad({ status: 'loading' });
    getSettings().then(
      (settings) => !cancelled && setLoad({ status: 'ready', settings }),
      (error: unknown) => {
        console.error('Failed to load settings', error);
        if (!cancelled) setLoad({ status: 'error' });
      },
    );
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  return (
    <main className="mx-auto w-full max-w-xl px-4 py-8 sm:py-12">
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Account settings</h1>
      <p className="mt-1 text-sm text-zinc-600">Update your profile, password and how we contact you.</p>

      <div className="mt-8">
        {load.status === 'loading' && <SettingsSkeleton />}
        {load.status === 'error' && (
          <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900">
            <p className="font-medium">We couldn't load your settings.</p>
            <p className="mt-1">Check your connection and try again.</p>
            <button
              type="button"
              onClick={() => setAttempt((n) => n + 1)}
              className="mt-3 rounded-md border border-red-300 bg-white px-3 py-1.5 font-medium text-red-900 hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
            >
              Try again
            </button>
          </div>
        )}
        {load.status === 'ready' && <SettingsForm initial={load.settings} />}
      </div>
    </main>
  );
}

function SettingsSkeleton() {
  return (
    <div aria-busy="true" aria-live="polite" className="animate-pulse motion-reduce:animate-none">
      <span className="sr-only">Loading your settings…</span>
      {[0, 1].map((i) => (
        <div key={i} className="mb-6">
          <div className="h-4 w-24 rounded bg-zinc-200" />
          <div className="mt-2 h-10 rounded-md bg-zinc-200" />
        </div>
      ))}
      <div className="h-40 rounded-lg bg-zinc-100" />
    </div>
  );
}

function toFormValues(settings: Settings): SettingsFormInput {
  return { ...settings, password: emptyPassword };
}

function SettingsForm({ initial }: { initial: Settings }) {
  const {
    register,
    handleSubmit,
    setError,
    setValue,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<SettingsFormInput, unknown, SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: toFormValues(initial),
  });
  const [status, setStatus] = useState<{ kind: 'success' | 'error'; message: string } | null>(null);
  const saving = useRef(false);

  // Warn before closing or reloading the tab with unsaved changes.
  useEffect(() => {
    if (!isDirty) return;
    const onBeforeUnload = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [isDirty]);

  const save = async (values: SettingsFormValues) => {
    setStatus(null);

    const { password, ...settings } = values;
    const input: SaveSettingsInput = password.next
      ? { ...settings, currentPassword: password.current, newPassword: password.next }
      : settings;

    try {
      await saveSettings(input);
      reset(toFormValues(settings));
      setStatus({
        kind: 'success',
        message: password.next ? 'Settings saved. Your password has been changed.' : 'Settings saved.',
      });
    } catch (error) {
      if (error instanceof FieldError) {
        const path = serverFieldPath[error.field];
        if (path === 'password.current') setValue(path, '');
        setError(path, { type: 'server', message: error.message }, { shouldFocus: true });
        setStatus({ kind: 'error', message: 'Your settings were not saved. Fix the highlighted field and try again.' });
      } else {
        console.error('Failed to save settings', error);
        setStatus({
          kind: 'error',
          message: "We couldn't save your settings. Check your connection and try again. Your changes are still here.",
        });
      }
    }
  };

  // The button only looks disabled while saving (aria-disabled), so keyboard focus stays on it.
  // This guard is what makes a second click or Enter press do nothing.
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (saving.current) return;
    saving.current = true;
    handleSubmit(save)(event).finally(() => {
      saving.current = false;
    });
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-10">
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
        description="Optional. Leave these blank to keep your current password."
      >
        {/* Lets password managers tie the new password to this account. */}
        <input type="text" autoComplete="username" value={initial.email} readOnly hidden />
        <TextField
          label="Current password"
          type="password"
          autoComplete="current-password"
          error={errors.password?.current?.message}
          {...register('password.current')}
        />
        <TextField
          label="New password"
          type="password"
          autoComplete="new-password"
          hint={`At least ${PASSWORD_MIN} characters.`}
          error={errors.password?.next?.message}
          {...register('password.next')}
        />
        <TextField
          label="Confirm new password"
          type="password"
          autoComplete="new-password"
          error={errors.password?.confirm?.message}
          {...register('password.confirm')}
        />
      </Section>

      <fieldset className="border-t border-zinc-200 pt-6">
        <legend className="float-left w-full text-base font-semibold text-zinc-900">Notifications</legend>
        <p className="clear-both pt-1 text-sm text-zinc-600">Choose how we tell you about orders and account activity.</p>
        <div className="mt-4 space-y-3">
          <CheckboxField label="Email notifications" hint="Sent to your account email." {...register('notifyEmail')} />
          <CheckboxField label="SMS notifications" hint="Sent to the phone number on your account." {...register('notifySms')} />
        </div>
      </fieldset>

      <div className="flex flex-col-reverse gap-3 border-t border-zinc-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p
          aria-live="polite"
          className={`min-h-5 text-sm ${status?.kind === 'error' ? 'text-red-700' : 'text-emerald-700'}`}
        >
          {status?.message}
        </p>
        <button
          type="submit"
          aria-disabled={isSubmitting || undefined}
          className="inline-flex min-w-36 shrink-0 items-center justify-center rounded-md bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 aria-disabled:cursor-progress aria-disabled:bg-zinc-600"
        >
          {isSubmitting ? 'Saving…' : 'Save changes'}
        </button>
      </div>
    </form>
  );
}

function Section({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId} className="border-t border-zinc-200 pt-6 first:border-t-0 first:pt-0">
      <h2 id={headingId} className="text-base font-semibold text-zinc-900">{title}</h2>
      {description && <p className="mt-1 text-sm text-zinc-600">{description}</p>}
      <div className="mt-4 space-y-5">{children}</div>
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
    <div className="min-w-0">
      <label htmlFor={id} className="block text-sm font-medium text-zinc-900">{label}</label>
      {hint && <p id={hintId} className="mt-0.5 text-sm text-zinc-600">{hint}</p>}
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`mt-1.5 block w-full rounded-md border bg-white px-3 py-2 text-sm text-zinc-900 shadow-xs focus-visible:outline-2 focus-visible:outline-offset-0 ${
          error
            ? 'border-red-600 focus-visible:outline-red-600'
            : 'border-zinc-300 focus-visible:outline-zinc-900'
        } ${className ?? ''}`}
        {...inputProps}
      />
      {error && (
        <p id={errorId} className="mt-1.5 flex gap-1.5 text-sm text-red-700 [overflow-wrap:anywhere]">
          <span aria-hidden="true">⚠</span>
          {error}
        </p>
      )}
    </div>
  );
}

type CheckboxFieldProps = Omit<ComponentProps<'input'>, 'id' | 'type'> & { label: string; hint?: string };

function CheckboxField({ label, hint, ...inputProps }: CheckboxFieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  return (
    <label htmlFor={id} className="flex cursor-pointer gap-3">
      <input
        id={id}
        type="checkbox"
        aria-describedby={hintId}
        className="mt-0.5 size-4 shrink-0 cursor-pointer accent-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
        {...inputProps}
      />
      <span className="min-w-0">
        <span className="block text-sm font-medium text-zinc-900">{label}</span>
        {hint && <span id={hintId} className="block text-sm text-zinc-600">{hint}</span>}
      </span>
    </label>
  );
}
