import React, { useId, useState } from 'react';
import { AlertCircle } from 'lucide-react';

/**
 * CossField — label, control, description, and live validation error wrapper.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossField() {
  const inputId = useId();
  const descId = useId();
  const errId = useId();
  const [value, setValue] = useState('Mochi');
  const error = value.trim().length < 2 ? 'Enter at least 2 characters for the cat name.' : '';

  return (
    <div data-slot="field" className="flex w-full max-w-[300px] flex-col items-start gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <label
        htmlFor={inputId}
        data-slot="field-label"
        className="text-[13px] font-semibold text-[var(--text-primary)]"
      >
        Cat name
      </label>
      <input
        id={inputId}
        type="text"
        value={value}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${descId} ${errId}` : descId}
        onChange={(e) => setValue(e.target.value)}
        placeholder="e.g. Biscuit"
        className={`h-9 w-full rounded-lg border bg-[var(--bg)] px-3 text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
          error ? 'border-[var(--text-primary)]' : 'border-[var(--border-strong)]'
        }`}
      />
      <p id={descId} data-slot="field-description" className="text-[12px] text-[var(--text-secondary)]">
        Shown on the library window roster.
      </p>
      {error && (
        <p id={errId} role="alert" data-slot="field-error" className="flex items-center gap-1.5 text-[12px] font-semibold text-[var(--text-primary)]">
          <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
