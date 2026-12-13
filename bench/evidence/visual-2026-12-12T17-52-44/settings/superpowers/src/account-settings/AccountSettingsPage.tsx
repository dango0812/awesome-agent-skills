import { useEffect, useState, type ReactNode } from 'react';
import { useForm, type FieldPath } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldError as ApiFieldError, getSettings, saveSettings, type Settings } from '../api';
import { CheckboxField, TextField } from './fields';
import {
  PASSWORD_MIN_LENGTH,
  emptyPasswordChange,
  settingsFormSchema,
  toFormValues,
  toSaveInput,
  type SettingsFormInput,
  type SettingsFormOutput,
} from './schema';

type LoadState = { status: 'loading' } | { status: 'error' } | { status: 'ready'; settings: Settings };

export function AccountSettingsPage() {
  const [loadState, setLoadState] = useState<LoadState>({ status: 'loading' });
  const [loadAttempt, setLoadAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    getSettings().then(
      (settings) => {
        if (!cancelled) setLoadState({ status: 'ready', settings });
      },
      (error: unknown) => {
        console.error('Failed to load account settings', error);
        if (!cancelled) setLoadState({ status: 'error' });
      },
    );
    return () => {
      cancelled = true;
    };
  }, [loadAttempt]);

  function retryLoad() {
    setLoadState({ status: 'loading' });
    setLoadAttempt((n) => n + 1);
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Account settings</h1>
        <p className="mt-1 text-sm text-gray-600">Manage your profile, password and notifications.</p>
      </header>

      {loadState.status === 'loading' && <SettingsSkeleton />}

      {loadState.status === 'error' && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <p className="font-medium">We couldn't load your settings.</p>
          <p className="mt-1">Check your connection and try again.</p>
          <button
            type="button"
            onClick={retryLoad}
            className="mt-3 rounded-md bg-white px-3 py-1.5 font-medium text-red-800 shadow-xs ring-1 ring-red-300 hover:bg-red-100"
          >
            Try again
          </button>
        </div>
      )}

      {/* The form only mounts once real values exist, so nothing the user types can be overwritten by a late load. */}
      {loadState.status === 'ready' && <SettingsForm initialSettings={loadState.settings} />}
    </main>
  );
}

const serverFieldToFormField = {
  name: 'name',
  email: 'email',
  currentPassword: 'password.currentPassword',
  newPassword: 'password.newPassword',
} as const satisfies Record<ApiFieldError['field'], FieldPath<SettingsFormInput>>;

const passwordFields = [
  'password.currentPassword',
  'password.newPassword',
  'password.confirmPassword',
] as const satisfies FieldPath<SettingsFormInput>[];

// Revalidate the sibling password fields whenever one changes, so errors like
// "Passwords don't match" appear and clear as the user types.
const otherPasswordFields = (field: (typeof passwordFields)[number]) => passwordFields.filter((f) => f !== field);

function SettingsForm({ initialSettings }: { initialSettings: Settings }) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<SettingsFormInput, unknown, SettingsFormOutput>({
    resolver: zodResolver(settingsFormSchema),
    defaultValues: toFormValues(initialSettings),
    mode: 'onTouched',
  });
  const [justSaved, setJustSaved] = useState(false);

  useEffect(() => {
    if (!isDirty) return;
    const warnBeforeLeaving = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', warnBeforeLeaving);
    return () => window.removeEventListener('beforeunload', warnBeforeLeaving);
  }, [isDirty]);

  const onSubmit = async (values: SettingsFormOutput) => {
    setJustSaved(false);
    try {
      await saveSettings(toSaveInput(values));
    } catch (error) {
      if (error instanceof ApiFieldError) {
        setError(serverFieldToFormField[error.field], { type: 'server', message: error.message }, { shouldFocus: true });
      } else {
        console.error('Failed to save account settings', error);
        setError('root.server', {
          type: 'server',
          message: "We couldn't save your changes. Check your connection and try again.",
        });
      }
      return;
    }
    // Make the saved (trimmed) values the new baseline and never keep passwords in memory after use.
    reset({ ...values, password: emptyPasswordChange });
    setJustSaved(true);
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} aria-busy={isSubmitting}>
      {/* A disabled fieldset blocks edits mid-save; RHF still reads the values it already has. */}
      <fieldset disabled={isSubmitting} className="space-y-6">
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
            inputMode="email"
            spellCheck={false}
            error={errors.email?.message}
            {...register('email')}
          />
        </Section>

        <Section title="Change password" description="Leave these fields blank to keep your current password.">
          <TextField
            label="Current password"
            type="password"
            autoComplete="current-password"
            error={errors.password?.currentPassword?.message}
            {...register('password.currentPassword', { deps: otherPasswordFields('password.currentPassword') })}
          />
          <TextField
            label="New password"
            type="password"
            autoComplete="new-password"
            hint={`At least ${PASSWORD_MIN_LENGTH} characters.`}
            error={errors.password?.newPassword?.message}
            {...register('password.newPassword', { deps: otherPasswordFields('password.newPassword') })}
          />
          <TextField
            label="Confirm new password"
            type="password"
            autoComplete="new-password"
            error={errors.password?.confirmPassword?.message}
            {...register('password.confirmPassword', { deps: otherPasswordFields('password.confirmPassword') })}
          />
        </Section>

        <Section title="Notifications" as="fieldset">
          <CheckboxField
            label="Email notifications"
            description="Order updates and account activity sent to your email."
            {...register('notifyEmail')}
          />
          <CheckboxField
            label="SMS notifications"
            description="Time-sensitive alerts sent by text message."
            {...register('notifySms')}
          />
        </Section>

        {errors.root?.server && (
          <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {errors.root.server.message}
          </p>
        )}

        <div className="flex items-center justify-end gap-3">
          <p role="status" className="mr-auto text-sm text-green-700">
            {justSaved && !isDirty ? 'Your settings have been saved.' : ''}
          </p>
          <button
            type="button"
            onClick={() => reset()}
            disabled={!isDirty || isSubmitting}
            className="rounded-md px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Discard changes
          </button>
          <button
            type="submit"
            disabled={!isDirty || isSubmitting}
            className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? 'Saving…' : 'Save changes'}
          </button>
        </div>
      </fieldset>
    </form>
  );
}

function Section({
  title,
  description,
  as = 'section',
  children,
}: {
  title: string;
  description?: string;
  as?: 'section' | 'fieldset';
  children: ReactNode;
}) {
  const className = 'rounded-lg border border-gray-200 bg-white p-6 shadow-xs';
  const body = <div className="mt-4 space-y-4">{children}</div>;

  if (as === 'fieldset') {
    return (
      <fieldset className={className}>
        <legend className="float-left w-full text-base font-semibold text-gray-900">{title}</legend>
        {description && <p className="clear-left pt-1 text-sm text-gray-600">{description}</p>}
        <div className="clear-left">{body}</div>
      </fieldset>
    );
  }

  return (
    <section className={className}>
      <h2 className="text-base font-semibold text-gray-900">{title}</h2>
      {description && <p className="mt-1 text-sm text-gray-600">{description}</p>}
      {body}
    </section>
  );
}

function SettingsSkeleton() {
  return (
    <div role="status" aria-label="Loading settings" className="space-y-6">
      {[2, 3, 2].map((rows, i) => (
        <div key={i} className="animate-pulse rounded-lg border border-gray-200 bg-white p-6">
          <div className="h-4 w-32 rounded bg-gray-200" />
          <div className="mt-6 space-y-5">
            {Array.from({ length: rows }, (_, j) => (
              <div key={j} className="space-y-2">
                <div className="h-3 w-24 rounded bg-gray-200" />
                <div className="h-9 rounded bg-gray-100" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
