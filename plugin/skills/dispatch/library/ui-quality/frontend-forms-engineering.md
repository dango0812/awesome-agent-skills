# Frontend forms engineering

How to build forms in React and Next.js on one zod schema, pick between Server Actions with `useActionState` and react-hook-form, map server errors back to fields, and wire errors and pending state so the form is correct and accessible.

Keywords: react-hook-form, zod, zodresolver, useactionstate, useformstatus, server action form, login form, form validation, schema validation, z.infer, flattenerror, seterror, usefieldarray, controller, progressive enhancement, double submit, field errors, textfield, 폼 검증, 로그인 폼, 유효성 검사, 폼 라이브러리, 서버 액션, 에러 메시지, 계정 설정, 설정 폼, 회원 정보 수정

## When to open this

- You are about to build any form in React or Next.js, even a two field login form.
- You have to choose between a Server Action with `useActionState` and react-hook-form.
- Server validation errors need to show up next to the right field.
- A form submits twice, loses input on error, or never focuses the broken field.
- You are tempted to write a `TextField` or `Form` primitive before the first form exists.

What a form should ask for, how labels, autofill and error wording work, and when to validate are in [forms.md](forms.md). This file is the code that delivers that.

## Start from one schema

Write the zod schema first, in a file both client and server can import. Following [frontend-project-structure.md](frontend-project-structure.md), that is the route's `_lib` folder, such as `app/(auth)/login/_lib/login-schema.ts`, or `src/lib` once a second route uses it. Everything else comes from it.

```ts
// app/(auth)/login/_lib/login-schema.ts (no 'use client', no 'use server')
import * as z from 'zod';

export const loginSchema = z.object({
  email: z.email({ error: 'Enter an email address like name@example.com' }),
  password: z.string().min(1, { error: 'Enter your password' }),
});

export type LoginInput = z.infer<typeof loginSchema>;
```

- Derive the type with `z.infer`. Never write a second hand-made `LoginFormValues` interface that can drift from the schema.
- The server parses again on every request, always. Client validation is a convenience. A Server Action is a public POST endpoint, so anyone can call it without your form.
- Use `safeParse` in actions and return errors as data. `parse` throws, and a thrown error in an action goes to the error boundary instead of the field.
- Zod 4 notes, checked against zod.dev. Use top-level formats like `z.email()` (the `z.string().email()` form still works but is deprecated). Pass custom messages with `error` (the old `message` key is deprecated). `error.flatten()` and `error.format()` are deprecated; use `z.flattenError(error)` for flat forms and `z.treeifyError(error)` for nested objects and arrays.
- `z.object` strips unknown keys by default. That makes `Object.fromEntries(formData)` safe to parse, even though Next.js adds `$ACTION_` keys to the form data.
- Cross-field rules, like a password confirmation, go on the object with `.refine(fn, { error, path: ['confirm'] })` so the error lands on the field. Object refinements do not run while another field still has an error; zod's `when` option changes that if you need it.
- If the schema uses `.default()` or transforms, its input and output types differ. With react-hook-form, type the form as `useForm<z.input<typeof schema>, unknown, z.output<typeof schema>>`.

## Choose the approach

| Situation | Use | Why |
| --- | --- | --- |
| Next.js App Router, a handful of plain fields (login, contact, settings) | `useActionState` with a Server Action | Works before JavaScript loads, no extra dependency, pending state built in |
| Must submit without JavaScript | `useActionState` with a Server Action | Only a Server Function passed to `<form action>` is progressively enhanced |
| Many fields, or errors expected on blur while typing | react-hook-form with `zodResolver` | Validates per field with the same schema, without a round trip |
| Rows the user adds and removes (line items, phone numbers) | react-hook-form with `useFieldArray` | Stable row keys and names; hand-rolled arrays break focus and state |
| Third-party controlled inputs (date picker, select library, rich editor) | react-hook-form with `Controller` | Bridges `value` and `onChange` components into the form |
| Multi-step form that keeps values across steps | react-hook-form, one form instance across steps | One source of values; validate each step with `trigger` on its fields |
| No Next.js (Vite SPA) | react-hook-form, submit through your data layer | There are no Server Actions; post with your fetch or mutation hook |

Both paths use the same schema. When in doubt on Next.js, start with `useActionState`. Move to react-hook-form when one of the rows above appears, not because it is familiar.

## Path A. Server Action with `useActionState`

How the pieces fit, per react.dev and the Next.js forms guide.

- `const [state, formAction, isPending] = useActionState(action, initialState)`. Pass `formAction` to `<form action>`. React runs it in a Transition, and the action receives `(previousState, formData)`.
- `useActionState` runs only in a Client Component. The action itself can live in a `'use server'` file.
- Return known errors as state. Throw only for the unexpected, which goes to the nearest error boundary.
- The return value must be serializable and must match the type of `initialState`. Return plain objects, never `Error` instances or database rows.
- React resets the form's uncontrolled fields after the action. To keep what the user typed on failure, return the safe values in state and render them with `defaultValue`. Never send the password back.
- `useFormStatus` (from `react-dom`) reads the pending state of the parent form. It only works in a component rendered inside the `<form>`, so the submit button is its own component.
- Calls to the same action are queued one after another, and Next.js sends Server Actions from a client one at a time. That does not stop a second submit from being queued, so still disable the button while pending.

## Path B. react-hook-form with `zodResolver`

Checked against react-hook-form v7 docs. A v8 is in beta; check the installed version before copying APIs.

- `useForm({ resolver: zodResolver(schema), defaultValues })`, with `zodResolver` from `@hookform/resolvers/zod`. Give every field a default value; avoid `undefined`.
- `mode` defaults to `'onSubmit'`, then re-validates on change. `mode: 'onTouched'` validates on first blur and then on every change. It is the closest built-in mode to the timing in [forms.md](forms.md), with one difference: once a field is touched, typing can show a new error, not only clear one.
- Trap with `onTouched` and `onBlur`. Pressing the submit button takes focus from the field, the field validates on that blur and its error line appears, and everything below moves down. The button is no longer under the pointer when the press ends, so the first click submits nothing and focus never reaches the field. Reserve the height of the error line under each field (an empty slot with a fixed minimum height), or keep the default `onSubmit` mode. Tested on 2026-12-13 with react-hook-form 7.93: the same form passed with `onSubmit` and failed with `onTouched`.
- `shouldFocusError` is on by default. On a failed submit it focuses the first field with an error, in `register` order, but only if the field's `ref` reaches a real DOM element. Custom inputs must pass `ref` through.
- `handleSubmit(onValid)` runs `onValid` only after validation passes. `formState.isSubmitting` stays true until the promise from `onValid` settles, so return or await your work.
- `handleSubmit` does not block a second submit by itself. Disable the button while submitting.
- An error thrown in `onValid` is rethrown and not put in `formState.errors`. Catch it and call `setError('root.serverError', { message })`.
- With `resolver`, built-in rules like `register('x', { required: true })` are not used. Keep all rules in the schema.
- `useFieldArray`. Key rows by `field.id`, never the index. Name inputs `items.${index}.name`. Pass complete objects to `append` and `insert`. Seed rows with `defaultValues` or `reset(data)` when data arrives later.
- `Controller` wraps third-party controlled inputs. Attach `field.ref` so focus on error works, and wire `field.onBlur` if you use `onTouched`. Plain native inputs do not need `Controller`; use `register`.

### Combining react-hook-form with a Server Action

Validate on the client with react-hook-form, then call the Server Action with the parsed values. Next.js says to call an action from an event handler inside `startTransition`.

- The action takes `unknown` and parses it with the same schema. The client check proves nothing to the server.
- Map returned field errors back with `setError`, and form-level errors to `root.serverError`.
- This path needs JavaScript. If the form must work without it, use Path A.
- `useForm` also has an `errors` option (v7.49 and later) for feeding server errors in as props. Keep that object stable, or it rerenders in a loop.

## Mapping server errors to fields

The server knows things the client cannot, such as "this email is already registered". Return them in the same shape as schema errors, so one rendering path handles both.

```ts
// A plain, serializable result shape for every form action
export type FormState<F extends string> = {
  fieldErrors?: Partial<Record<F, string[]>>;
  formError?: string;
  values?: Partial<Record<F, string>>;
};
```

- From zod, `z.flattenError(result.error).fieldErrors` already has this shape.
- In react-hook-form, call `setError(name, { type: 'server', message })` for each field and pass `{ shouldFocus: true }` on the first one.
- `setError` does not block the next submit, and the next validation pass clears it once the field is valid.
- Do not name fields `type`, `root`, `ref`, `types`, `message` or `form`. They clash with react-hook-form's error object.
- Keep the form-level message in a live region that is always in the page, such as `<p aria-live="polite">`, so it is announced when its text changes.

## Accessible error wiring

The rules are in [forms.md](forms.md). Here is the code contract every field must meet.

- `aria-invalid="true"` on the input only while it has an error.
- `aria-describedby` lists the hint id and the error id. Drop the error id when the error is gone.
- The error text sits next to the field, with an id from `useId`, not a hand-typed string that collides when the form renders twice.
- On a failed submit, focus moves to the first invalid field. react-hook-form does this through `shouldFocusError`. With `useActionState`, do it in an effect when new errors arrive, in field order.
- `<label htmlFor>` points at the input id. A placeholder is not a label.

## A reusable `TextField`, but only when earned

Write the first form with plain `<label>`, `<input>` and error markup. When a second form needs the same field wiring, extract it. Before that, you are guessing at an API nobody has used. Search the repo first; a design system field may already exist (see [frontend-component-boundaries.md](frontend-component-boundaries.md)).

```tsx
// components/ui/text-field.tsx
import { useId } from 'react';

type TextFieldProps = Omit<React.ComponentProps<'input'>, 'id'> & {
  label: string;
  hint?: string;
  error?: string;
};

export function TextField({ label, hint, error, ...inputProps }: TextFieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="grid gap-1">
      <label htmlFor={id}>{label}</label>
      {hint && <p id={hintId} className="text-sm text-muted-foreground">{hint}</p>}
      <input id={id} aria-invalid={error ? true : undefined} aria-describedby={describedBy} {...inputProps} />
      {error && <p id={errorId} className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
```

- In React 19, `ref` is a normal prop and `React.ComponentProps<'input'>` includes it, so `{...register('email')}` passes the ref through and focus on error works. On React 18, wrap it in `forwardRef`.
- It works with both paths. Path A passes `name`, `defaultValue` and `error`. Path B spreads `register(name)` and passes `errors.name?.message`.
- Use the project's own class names and tokens, not the ones above.

## Login form, Path A

The schema is the one above. The action stays generic about why a login failed.

```ts
// app/(auth)/login/actions.ts
'use server';

import { redirect } from 'next/navigation';
import * as z from 'zod';
import { loginSchema } from './_lib/login-schema';
import { rateLimit } from '@/lib/rate-limit';           // the project's limiter
import { verifyCredentials, createSession } from '@/lib/auth'; // the project's auth

type Field = 'email' | 'password';
export type LoginState = {
  fieldErrors?: Partial<Record<Field, string[]>>;
  formError?: string;
  values?: { email?: string };
};

function emailOf(input: unknown) {
  return typeof input === 'object' && input !== null && 'email' in input && typeof input.email === 'string'
    ? input.email
    : '';
}

async function authenticate(input: unknown): Promise<LoginState> {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors, values: { email: emailOf(input) } };
  }
  const { email, password } = parsed.data;

  const limit = await rateLimit(`login:${email.toLowerCase()}`);
  if (!limit.ok) {
    return { formError: 'Too many attempts. Wait a few minutes and try again.', values: { email } };
  }

  const user = await verifyCredentials(email, password);
  if (!user) {
    // Same message for unknown email and wrong password, so accounts cannot be probed
    return { formError: 'Email or password is incorrect.', values: { email } };
  }
  await createSession(user.id);
  redirect('/dashboard'); // throws to navigate, so keep it outside any try/catch
}

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  return authenticate(Object.fromEntries(formData));
}

export async function loginWithValues(input: unknown): Promise<LoginState> {
  return authenticate(input);
}
```

```tsx
// app/(auth)/login/_components/login-form.tsx
'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { login } from '../actions';
import { TextField } from '@/components/ui/text-field';

const fieldOrder = ['email', 'password'] as const;

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending}>{pending ? 'Signing in…' : 'Sign in'}</button>;
}

export function LoginForm() {
  const [state, formAction] = useActionState(login, {});
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const first = fieldOrder.find((name) => state.fieldErrors?.[name]);
    if (first) (formRef.current?.elements.namedItem(first) as HTMLInputElement | null)?.focus();
  }, [state]);

  return (
    <form ref={formRef} action={formAction} noValidate>
      <TextField label="Email" name="email" type="email" autoComplete="email"
        defaultValue={state.values?.email ?? ''} error={state.fieldErrors?.email?.[0]} />
      <TextField label="Password" name="password" type="password" autoComplete="current-password"
        error={state.fieldErrors?.password?.[0]} />
      <p aria-live="polite">{state.formError}</p>
      <SubmitButton />
    </form>
  );
}
```

- `noValidate` makes the schema the only source of messages. Without it, the browser's own bubbles appear first and say different words. Pick one per project.
- The rate limit key here is the email. Also limit by client address in the limiter, or one attacker can try many accounts.
- Rate limiting, session cookies and auth checks are server work. See [../code-review/security-react.md](../code-review/security-react.md).

## Login form, Path B

Same schema, same action file. The client validates on blur and maps server results.

```tsx
// app/(auth)/login/_components/login-form.tsx, Path B version
'use client';

import { useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, type LoginInput } from '../_lib/login-schema';
import { loginWithValues } from '../actions';
import { TextField } from '@/components/ui/text-field';

export function LoginForm() {
  const [isPending, startTransition] = useTransition();
  const { register, handleSubmit, setError, formState: { errors } } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
    mode: 'onTouched',
  });

  const onSubmit = handleSubmit((values) => {
    startTransition(async () => {
      const result = await loginWithValues(values); // redirects on success
      if (!result) return;
      const fields = Object.entries(result.fieldErrors ?? {}) as [keyof LoginInput, string[]][];
      fields.forEach(([name, messages], i) =>
        setError(name, { type: 'server', message: messages[0] }, { shouldFocus: i === 0 }),
      );
      if (result.formError) setError('root.serverError', { type: 'server', message: result.formError });
    });
  });

  return (
    <form onSubmit={onSubmit} noValidate>
      <TextField label="Email" type="email" autoComplete="email" {...register('email')} error={errors.email?.message} />
      <TextField label="Password" type="password" autoComplete="current-password" {...register('password')} error={errors.password?.message} />
      <p aria-live="polite">{errors.root?.serverError?.message}</p>
      <button type="submit" disabled={isPending}>{isPending ? 'Signing in…' : 'Sign in'}</button>
    </form>
  );
}
```

- `isPending` from `useTransition` covers the whole server call, including the redirect.
- For a login form this is more machinery than Path A needs. It is shown so the mapping pattern is clear for bigger forms.

## Pending and double submit

- Disable the submit button while pending and change its label ("Signing in…"). Keep its width stable.
- Path A reads pending from `useFormStatus` in the button, or from the third value of `useActionState`. Path B uses `isSubmitting` or the transition's `isPending`.
- Guard on the server too. Make creates idempotent where a repeat costs money or sends messages, for example with a client generated request id in a hidden field.
- Never clear the form on a failed submit.

## Check

1. One zod schema per form, imported by client and server, with the type from `z.infer`.
2. The Server Action or API handler parses with `safeParse` on every request and checks auth itself.
3. The approach matches the decision table, and the choice is stated in the plan.
4. Errors from the server show on the right field, and form-level errors in a live region.
5. Every errored input has `aria-invalid` and `aria-describedby` pointing at visible error text.
6. A failed submit focuses the first invalid field on the first click, even when that click is what took focus from the field. With `onTouched` or `onBlur`, the error line has reserved space so the button does not move.
7. The submit button is disabled while pending, and a double click submits once.
8. A failed submit keeps every value except the password.
9. Login errors do not reveal whether the account exists, and attempts are rate limited.
10. No shared field component was built before a second form needed it.

## Related

- [forms.md](forms.md), form ux, what to ask, labels, autofill, validation timing and error wording.
- [frontend-component-boundaries.md](frontend-component-boundaries.md), reusable component, when a `TextField` earns its own file and where it lives.
- [accessibility-screen-readers-and-aria.md](accessibility-screen-readers-and-aria.md), aria-describedby, live regions and error announcements.
- [components-and-states.md](components-and-states.md), submitting state, busy, error and success states around the form.
- [react-patterns-and-composition.md](react-patterns-and-composition.md), react 19, form actions and component APIs.
- [../code-review/security-react.md](../code-review/security-react.md), server action security, auth, validation and secrets on the server side.
