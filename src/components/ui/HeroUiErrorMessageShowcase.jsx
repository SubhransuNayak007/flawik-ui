import React from 'react';
import { AlertCircle } from 'lucide-react';
import HeroUiErrorMessage from './HeroUiErrorMessage';

export default function HeroUiErrorMessageShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex w-72 flex-col gap-1.5">
        <label htmlFor="cat-email-err" className="text-sm font-semibold text-[var(--text-primary)]">
          Library card ID
        </label>
        <input
          id="cat-email-err"
          type="text"
          aria-invalid="true"
          defaultValue="CAT-?"
          className="rounded-xl border border-[var(--text-primary)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        />
        <HeroUiErrorMessage className="flex items-center gap-1.5">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Enter a valid 6-character library ID.</span>
        </HeroUiErrorMessage>
      </div>
    </div>
  );
}
