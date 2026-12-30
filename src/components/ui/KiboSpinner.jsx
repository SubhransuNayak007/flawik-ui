import React from 'react';
import { LoaderCircle } from 'lucide-react';

/**
 * KiboSpinner — minimalist trio of accessible loading spinners in monochrome and blue.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function KiboSpinner() {
  return (
    <div className="flex items-center justify-center gap-6" role="status" aria-label="Loading">
      <LoaderCircle className="h-5 w-5 animate-spin text-[var(--text-primary)]" aria-hidden="true" />
      <LoaderCircle className="h-7 w-7 animate-spin text-[var(--component-accent)]" aria-hidden="true" />
      <span className="inline-flex h-7 w-7 animate-spin rounded-full border-2 border-[var(--border)] border-t-[var(--text-primary)]" aria-hidden="true" />
    </div>
  );
}
