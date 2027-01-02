import React from 'react';
import { AlertTriangle } from 'lucide-react';
import HeroUiFieldError from './HeroUiFieldError';

export default function HeroUiFieldErrorShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex w-72 flex-col gap-1.5">
        <label htmlFor="cat-handle-fe" className="text-sm font-semibold text-[var(--text-primary)]">
          Cat collar tag
        </label>
        <input
          id="cat-handle-fe"
          type="text"
          aria-invalid="true"
          defaultValue=""
          placeholder="e.g. MISO-04"
          className="rounded-xl border border-[var(--text-primary)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        />
        <HeroUiFieldError className="flex items-center gap-1.5">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>A collar tag is required before saving.</span>
        </HeroUiFieldError>
      </div>
    </div>
  );
}
