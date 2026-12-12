import { useEffect, useId, useState, type ComponentPropsWithRef, type ReactNode } from 'react';
import { useForm, type FieldError as FormFieldError } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldError, getSettings, saveSettings, type SaveSettingsInput, type Settings } from '../api';
import {
  emptyPassword,
  PASSWORD_MIN,
  settingsSchema,
  type SettingsFormInput,
  type SettingsFormOutput,
} from './schema';

type LoadState = { status: 'loading' } | { status: 'error' } | { status: 'ready'; settings: Settings };

export default function AccountSettingsPage() {
  const [load, setLoad] = useState<LoadState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoad({ status: 'loading' });
    getSettings().then(
      (settings) => !cancelled && setLoad({ status: 'ready', settings }),
      () => !cancelled && setLoad({ status: 'error' }),
    );
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  return (
    <main className="mx-auto max-w-2xl px-4 py-10 text-slate-900">
      <h1 className="text-2xl font-semibold">Account settings</h1>
      <p className="mt-1 text-sm text-slate-600">Update your profile, password and notification preferences.</p>

      <div className="mt-8">
        {load.status === 'loading' && <LoadingSkeleton />}
        {load.status === 'error' && (
          <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            <p>We couldn’t load your settings. Check your connection and try again.</p>
            <button
              type="button"
              onClick={() => setAttempt((n) => n + 1)}
              className="mt-3 rounded-md border border-red-300 bg-white px-3 py-1.5 font-medium hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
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

function toFormValues(settings: Settings): SettingsFormInput {
  return {
    name: settings.name,
    email: settings.email,
    notifyEmail: settings.notifyEmail,
    notifySms: settings.notifySms,
    password: emptyPassword,
  };
}

// Maps the server's field names onto the form's field paths.
const serverFieldPath = {
  name: 'name',
  email: 'email',
  currentPassword: 'password.current',
  newPassword: 'password.next',
} as const satisfies Record<FieldError['field'], string>;

function SettingsForm({ initial }: { initial: Settings }) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<SettingsFormInput, unknown, SettingsFormOutput>({
    resolver: zodResolver(settingsSchema),
    defaultValues: toFormValues(initial),
  });
  const [result, setResult] = useState<'saved' | 'failed' | null>(null);

  useUnsavedChangesWarning(isDirty);

  // Clear the "saved" banner as soon as the user starts editing again.
  useEffect(() => {
    if (isDirty) setResult((r) => (r === 'saved' ? null : r));
  }, [isDirty]);

  const onSubmit = async ({ password, ...profile }: SettingsFormOutput) => {
    setResult(null);
    const changingPassword = password.next !== '';
    const input: SaveSettingsInput = changingPassword
      ? { ...profile, currentPassword: password.current, newPassword: password.next }
      : profile;

    try {
      await saveSettings(input);
    } catch (err) {
      if (err instanceof FieldError) {
        setError(serverFieldPath[err.field], { type: 'server', message: err.message }, { shouldFocus: true });
      } else {
        console.error('saveSettings failed', err);
        setResult('failed');
      }
      return;
    }

    // What was saved becomes the new baseline; password fields are never kept around.
    reset({ ...profile, password: emptyPassword });
    setResult('saved');
  };


  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8">
      <Section title="Profile">
        <TextField label="Name" error={errors.name} autoComplete="name" maxLength={100} {...register('name')} />
        <TextField
          label="Email"
          type="email"
          error={errors.email}
          autoComplete="email"
          inputMode="email"
          spellCheck={false}
          {...register('email')}
        />
      </Section>

      <Section
        title="Change password"
        description="Leave these fields empty to keep your current password."
      >
        <TextField
          label="Current password"
          type="password"
          autoComplete="current-password"
          error={errors.password?.current}
          {...register('password.current')}
        />
        <TextField
          label="New password"
          type="password"
          autoComplete="new-password"
          hint={`At least ${PASSWORD_MIN} characters.`}
          error={errors.password?.next}
          {...register('password.next', { deps: ['password.confirm'] })}
        />
        <TextField
          label="Confirm new password"
          type="password"
          autoComplete="new-password"
          error={errors.password?.confirm}
          {...register('password.confirm')}
        />
      </Section>

      <Section title="Notifications" description="Choose how we contact you about orders and account activity.">
        <Checkbox label="Email notifications" description="Sent to the email address above." {...register('notifyEmail')} />
        <Checkbox label="SMS notifications" description="Sent as text messages to your phone." {...register('notifySms')} />
      </Section>

      <div className="flex flex-wrap items-center gap-4 border-t border-slate-200 pt-6">
        <button
          type="submit"
          disabled={isSubmitting || !isDirty}
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? 'Saving…' : 'Save changes'}
        </button>
        <button
          type="button"
          onClick={() => {
            reset();
            setResult(null);
          }}
          disabled={isSubmitting || !isDirty}
          className="rounded-md px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Discard changes
        </button>

        <div aria-live="polite" className="text-sm">
          {result === 'saved' && <p className="text-green-700">Your settings were saved.</p>}
        </div>
      </div>

      {result === 'failed' && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          We couldn’t save your settings. Nothing was changed — please try again.
        </p>
      )}
    </form>
  );
}

/** Asks the browser to confirm before closing or reloading the tab with unsaved edits. */
function useUnsavedChangesWarning(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [enabled]);
}

function Section({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 id={id} className="text-base font-semibold">
        {title}
      </h2>
      {description && <p className="mt-1 text-sm text-slate-600">{description}</p>}
      <div className="mt-5 space-y-5">{children}</div>
    </section>
  );
}

type TextFieldProps = ComponentPropsWithRef<'input'> & {
  label: string;
  hint?: string;
  error?: FormFieldError;
};

function TextField({ label, hint, error, id: idProp, className, ...inputProps }: TextFieldProps) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium text-slate-800">
        {label}
      </label>
      {hint && (
        <p id={hintId} className="mt-0.5 text-xs text-slate-500">
          {hint}
        </p>
      )}
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={
          'mt-1.5 block w-full rounded-md border bg-white px-3 py-2 text-sm shadow-xs outline-none focus:ring-2 ' +
          (error
            ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
            : 'border-slate-300 focus:border-slate-500 focus:ring-slate-200')
        }
        {...inputProps}
      />
      {error?.message && (
        <p id={errorId} className="mt-1.5 text-sm text-red-700">
          {error.message}
        </p>
      )}
    </div>
  );
}

type CheckboxProps = Omit<ComponentPropsWithRef<'input'>, 'type'> & {
  label: string;
  description?: string;
};

function Checkbox({ label, description, ...inputProps }: CheckboxProps) {
  const id = useId();
  const descId = description ? `${id}-desc` : undefined;
  return (
    <div className="flex items-start gap-3">
      <input
        id={id}
        type="checkbox"
        aria-describedby={descId}
        className="mt-0.5 size-4 rounded border-slate-300 accent-slate-900"
        {...inputProps}
      />
      <div className="text-sm">
        <label htmlFor={id} className="font-medium text-slate-800">
          {label}
        </label>
        {description && (
          <p id={descId} className="text-slate-600">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div role="status" aria-live="polite" className="space-y-8">
      <span className="sr-only">Loading your settings…</span>
      {[2, 3, 2].map((rows, i) => (
        <div key={i} aria-hidden="true" className="animate-pulse rounded-xl border border-slate-200 bg-white p-6">
          <div className="h-4 w-32 rounded bg-slate-200" />
          <div className="mt-5 space-y-5">
            {Array.from({ length: rows }, (_, j) => (
              <div key={j} className="h-9 rounded bg-slate-100" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
