import { useCallback, useEffect, useId, useRef, useState, type ComponentPropsWithRef, type FormEvent, type ReactNode } from 'react';
import { useForm, type FieldPath } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldError, getSettings, saveSettings, type Settings } from './api';
import {
  PASSWORD_MIN,
  settingsSchema,
  toFormValues,
  toSaveInput,
  type SettingsFormInput,
  type SettingsFormOutput,
} from './settingsSchema';

type LoadState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; settings: Settings };

export default function AccountSettings() {
  const [state, setState] = useState<LoadState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setState({ status: 'loading' });
    getSettings().then(
      (settings) => active && setState({ status: 'ready', settings }),
      () => active && setState({ status: 'error' }),
    );
    return () => {
      active = false;
    };
  }, [attempt]);

  return (
    <main className="mx-auto w-full max-w-xl px-4 py-8 sm:py-12">
      <h1 className="text-2xl font-semibold tracking-tight text-gray-900">Account settings</h1>
      <div className="mt-6">
        {state.status === 'loading' && (
          <p role="status" className="text-sm text-gray-600">
            Loading your settings…
          </p>
        )}
        {state.status === 'error' && (
          <div role="alert" className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800">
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
        {state.status === 'ready' && <SettingsForm initial={state.settings} />}
      </div>
    </main>
  );
}

type SaveStatus = 'idle' | 'saved' | 'failed';
const passwordKeys = ['currentPassword', 'newPassword', 'confirmPassword'] as const;
type PasswordKey = (typeof passwordKeys)[number];

function SettingsForm({ initial }: { initial: Settings }) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    setValue,
    getValues,
    getFieldState,
    trigger,
    formState: { errors, isDirty, isSubmitting, isSubmitted },
  } = useForm<SettingsFormInput, unknown, SettingsFormOutput>({
    resolver: zodResolver(settingsSchema),
    defaultValues: toFormValues(initial),
    mode: 'onTouched',
  });
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
  const saving = useRef(false);

  // Warn before the tab closes or reloads with unsaved edits.
  useEffect(() => {
    if (!isDirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [isDirty]);

  // The password fields are checked against each other, so editing one re-checks the others
  // the user has already been shown.
  const recheckPasswords = useCallback(
    (changed: PasswordKey) => {
      const others = passwordKeys.filter((key) => key !== changed && (isSubmitted || getFieldState(key).isTouched));
      if (others.length) void trigger(others);
    },
    [getFieldState, isSubmitted, trigger],
  );

  const save = async (values: SettingsFormOutput) => {
    const submitted = getValues();
    setSaveStatus('idle');
    try {
      await saveSettings(toSaveInput(values));
    } catch (error) {
      if (error instanceof FieldError) {
        setError(error.field, { type: 'server', message: error.message }, { shouldFocus: true });
      } else {
        setSaveStatus('failed');
      }
      return;
    }
    // Saved values become the new baseline and the password fields empty out. Anything the user
    // typed while the request was in flight is kept as an unsaved change.
    const current = getValues();
    reset({ ...toFormValues(values) });
    for (const key of Object.keys(current) as FieldPath<SettingsFormInput>[]) {
      if (current[key] !== submitted[key]) setValue(key, current[key], { shouldDirty: true });
    }
    setSaveStatus('saved');
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    if (saving.current) {
      event.preventDefault();
      return;
    }
    saving.current = true;
    try {
      await handleSubmit(save)(event);
    } finally {
      saving.current = false;
    }
  };

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      // An edit after the save finished makes the "saved" message out of date.
      onChange={() => saveStatus === 'saved' && !isSubmitting && setSaveStatus('idle')}
      aria-busy={isSubmitting}
      className="space-y-8"
    >
      <Section title="Profile">
        <Field label="Name" error={errors.name?.message}>
          {(aria) => (
            <TextInput type="text" autoComplete="name" {...aria} {...register('name')} />
          )}
        </Field>
        <Field label="Email" error={errors.email?.message}>
          {(aria) => (
            <TextInput
              type="email"
              autoComplete="email"
              spellCheck={false}
              autoCapitalize="off"
              {...aria}
              {...register('email')}
            />
          )}
        </Field>
      </Section>

      <Section title="Change password" description="Leave these blank to keep your current password.">
        <Field label="Current password" error={errors.currentPassword?.message}>
          {(aria) => (
            <PasswordInput
              label="current password"
              autoComplete="current-password"
              {...aria}
              {...register('currentPassword', { onChange: () => recheckPasswords('currentPassword') })}
            />
          )}
        </Field>
        <Field label="New password" hint={`At least ${PASSWORD_MIN} characters.`} error={errors.newPassword?.message}>
          {(aria) => (
            <PasswordInput
              label="new password"
              autoComplete="new-password"
              {...aria}
              {...register('newPassword', { onChange: () => recheckPasswords('newPassword') })}
            />
          )}
        </Field>
        <Field label="Confirm new password" error={errors.confirmPassword?.message}>
          {(aria) => (
            <PasswordInput
              label="new password confirmation"
              autoComplete="new-password"
              {...aria}
              {...register('confirmPassword', { onChange: () => recheckPasswords('confirmPassword') })}
            />
          )}
        </Field>
      </Section>

      <Section title="Notifications" as="fieldset">
        <Checkbox label="Email notifications" {...register('notifyEmail')} />
        <Checkbox label="SMS notifications" {...register('notifySms')} />
      </Section>

      <div className="flex flex-col gap-3 border-t border-gray-200 pt-6 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-10 items-center justify-center rounded-md bg-gray-900 px-4 text-sm font-medium text-white hover:bg-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 disabled:cursor-progress disabled:opacity-70"
        >
          {isSubmitting ? 'Saving…' : 'Save changes'}
        </button>
        <div role="status" className="text-sm">
          {saveStatus === 'saved' && <p className="text-green-800">Your settings were saved.</p>}
        </div>
      </div>
      <div role="alert" className="empty:hidden">
        {saveStatus === 'failed' && (
          <p className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800">
            We couldn't save your settings. Your changes are still here. Check your connection and try again.
          </p>
        )}
      </div>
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
  const headingId = useId();
  const body = (
    <>
      {description && <p className="mt-1 text-sm text-gray-600">{description}</p>}
      <div className="mt-4 space-y-5">{children}</div>
    </>
  );
  if (as === 'fieldset') {
    return (
      <fieldset>
        <legend className="text-base font-semibold text-gray-900">{title}</legend>
        {body}
      </fieldset>
    );
  }
  return (
    <section aria-labelledby={headingId}>
      <h2 id={headingId} className="text-base font-semibold text-gray-900">
        {title}
      </h2>
      {body}
    </section>
  );
}

type FieldAria = { id: string; 'aria-invalid'?: true; 'aria-describedby'?: string };

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: (aria: FieldAria) => ReactNode;
}) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(' ');
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-900">
        {label}
      </label>
      {hint && (
        <p id={hintId} className="mt-0.5 text-sm text-gray-600">
          {hint}
        </p>
      )}
      <div className="mt-1.5">
        {children({ id, 'aria-invalid': error ? true : undefined, 'aria-describedby': describedBy || undefined })}
      </div>
      {error && (
        <p id={errorId} className="mt-1.5 flex items-start gap-1.5 text-sm text-red-700">
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="mt-0.5 size-4 shrink-0">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5A.75.75 0 0 1 10 5Zm0 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
              clipRule="evenodd"
            />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass =
  'block w-full min-w-0 rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 shadow-xs sm:text-sm ' +
  'focus:border-gray-900 focus:outline-2 focus:outline-offset-0 focus:outline-gray-900/20 ' +
  'aria-invalid:border-red-600 aria-invalid:focus:outline-red-600/20';

function TextInput(props: ComponentPropsWithRef<'input'>) {
  return <input {...props} className={inputClass} />;
}

function PasswordInput({ id, label, ...props }: { label: string } & Omit<ComponentPropsWithRef<'input'>, 'type'>) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="flex gap-2">
      <input {...props} id={id} type={visible ? 'text' : 'password'} spellCheck={false} autoCapitalize="off" className={inputClass} />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={`${visible ? 'Hide' : 'Show'} ${label}`}
        aria-controls={id}
        className="shrink-0 rounded-md border border-gray-300 bg-white px-3 text-sm font-medium text-gray-700 hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
      >
        {visible ? 'Hide' : 'Show'}
      </button>
    </div>
  );
}

function Checkbox({ label, ...props }: { label: string } & Omit<ComponentPropsWithRef<'input'>, 'type'>) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm text-gray-900">
      <input {...props} type="checkbox" className="size-4 accent-gray-900" />
      {label}
    </label>
  );
}
