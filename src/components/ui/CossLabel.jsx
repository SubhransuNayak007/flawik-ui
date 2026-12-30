import React, { useId, useState } from 'react';

/**
 * CossLabel — accessible field label primitive supporting required marks,
 * helper descriptions, disabled states, and validation feedback.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossLabel({ className = '' }) {
  const id = useId();
  const [name, setName] = useState('Biscuit');
  const [required, setRequired] = useState(true);
  const [disabled, setDisabled] = useState(false);

  const invalid = required && !disabled && name.trim().length === 0;

  return (
    <div className={`w-full max-w-[300px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 ${className}`}>
      <div className="mb-4 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setRequired((v) => !v)}
          aria-pressed={required}
          className={`cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
            required ? 'border-transparent bg-[var(--component-accent-fill,#0071eb)] text-white' : 'border-[var(--border)] text-[var(--text-secondary)]'
          }`}
        >
          Required
        </button>
        <button
          type="button"
          onClick={() => setDisabled((v) => !v)}
          aria-pressed={disabled}
          className={`cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
            disabled ? 'border-transparent bg-[var(--accent)] text-[var(--accent-contrast)]' : 'border-[var(--border)] text-[var(--text-secondary)]'
          }`}
        >
          Disabled
        </button>
      </div>

      <label
        htmlFor={id}
        className={`flex items-center gap-1 text-[13px] font-semibold select-none ${
          disabled ? 'cursor-not-allowed text-[var(--text-subtle)]' : 'cursor-pointer text-[var(--text-primary)]'
        }`}
      >
        <span>Cat name</span>
        {required && (
          <span className="text-[var(--component-accent,#007aff)]" aria-hidden="true">*</span>
        )}
      </label>
      <input
        id={id}
        value={name}
        disabled={disabled}
        required={required}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter a cat name"
        aria-invalid={invalid}
        className={`mt-1.5 h-9 w-full rounded-xl border bg-[var(--sunken)] px-3 text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] disabled:cursor-not-allowed disabled:opacity-55 ${
          invalid ? 'border-[var(--text-primary)]' : 'border-[var(--border)]'
        }`}
      />
      <p className={`mt-1.5 text-[11.5px] ${invalid ? 'font-semibold text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}`}>
        {invalid ? 'Please enter a name before saving.' : 'Displayed on the library reading card.'}
      </p>
    </div>
  );
}
