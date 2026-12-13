import { useId, type ComponentProps, type ReactNode } from 'react';
import clsx from 'clsx';

type TextFieldProps = Omit<ComponentProps<'input'>, 'id'> & {
  label: string;
  hint?: ReactNode;
  error?: string;
};

export function TextField({ label, hint, error, className, ...inputProps }: TextFieldProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = clsx(hint && hintId, error && errorId) || undefined;

  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium text-gray-900">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={clsx(
          'mt-1.5 block w-full rounded-md border bg-white px-3 py-2 text-sm text-gray-900 shadow-xs',
          'placeholder:text-gray-400 focus:outline-2 focus:outline-offset-0',
          'disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500',
          error
            ? 'border-red-500 focus:outline-red-500'
            : 'border-gray-300 focus:border-indigo-500 focus:outline-indigo-500',
        )}
        {...inputProps}
      />
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-sm text-gray-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

type CheckboxFieldProps = Omit<ComponentProps<'input'>, 'id' | 'type'> & {
  label: string;
  description?: ReactNode;
};

export function CheckboxField({ label, description, ...inputProps }: CheckboxFieldProps) {
  const id = useId();
  const descriptionId = `${id}-description`;

  return (
    <div className="flex gap-3">
      <div className="flex h-6 items-center">
        <input
          id={id}
          type="checkbox"
          aria-describedby={description ? descriptionId : undefined}
          className="size-4 rounded border-gray-300 accent-indigo-600 disabled:cursor-not-allowed"
          {...inputProps}
        />
      </div>
      <div className="text-sm leading-6">
        <label htmlFor={id} className="font-medium text-gray-900">
          {label}
        </label>
        {description && (
          <p id={descriptionId} className="text-gray-500">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
