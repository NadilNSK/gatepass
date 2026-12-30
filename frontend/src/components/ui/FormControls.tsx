import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';

interface FieldWrapperProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}

export function FormField({ id, label, hint, error, required, children }: FieldWrapperProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-label text-label-lg text-on-surface">
        {label}
        {required && (
          <span className="text-danger ml-0.5" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error ? (
        <p role="alert" className="font-body text-body-sm text-danger">
          {error}
        </p>
      ) : hint ? (
        <p className="font-body text-body-sm text-on-surface-variant">{hint}</p>
      ) : null}
    </div>
  );
}

const INPUT_BASE =
  'w-full rounded border bg-surface px-3 py-2 font-body text-body-md text-on-surface placeholder:text-muted-grey transition-colors duration-state-change focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary disabled:bg-surface-container-low disabled:text-on-surface-variant';

export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export function TextInput({ hasError = false, className = '', ...props }: TextInputProps) {
  return (
    <input
      aria-invalid={hasError || undefined}
      className={`${INPUT_BASE} ${
        hasError ? 'border-danger focus:ring-danger focus:border-danger' : 'border-outline-variant'
      } ${className}`.trim()}
      {...props}
    />
  );
}

export interface SelectInputProps extends SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean;
}

export function SelectInput({ hasError = false, className = '', children, ...props }: SelectInputProps) {
  return (
    <select
      aria-invalid={hasError || undefined}
      className={`${INPUT_BASE} ${
        hasError ? 'border-danger focus:ring-danger focus:border-danger' : 'border-outline-variant'
      } ${className}`.trim()}
      {...props}
    >
      {children}
    </select>
  );
}

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export function TextArea({ hasError = false, className = '', ...props }: TextAreaProps) {
  return (
    <textarea
      aria-invalid={hasError || undefined}
      className={`${INPUT_BASE} ${
        hasError ? 'border-danger focus:ring-danger focus:border-danger' : 'border-outline-variant'
      } ${className}`.trim()}
      {...props}
    />
  );
}

export interface ToggleSwitchProps {
  id: string;
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

export function ToggleSwitch({
  id,
  label,
  description,
  checked,
  onChange,
  disabled = false,
}: ToggleSwitchProps) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <label htmlFor={id} className="font-label text-label-lg text-on-surface cursor-pointer">
          {label}
        </label>
        {description && (
          <p className="font-body text-body-sm text-on-surface-variant mt-0.5">{description}</p>
        )}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
          checked ? 'bg-primary border-primary' : 'bg-surface-container-high border-outline-variant'
        } ${disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
      >
        <span
          className={`inline-block h-4 w-4 rounded-full bg-surface transition-transform duration-state-change ${
            checked ? 'translate-x-5' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}
