import React from 'react';
import { Loader2 } from 'lucide-react';

/**
 * CultHaloButton — halo-rimmed primary action button with optional loading spinner.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultHaloButton({
  children = 'Save Specimen',
  isLoading = false,
  loadingText = 'Saving…',
  variant = 'accent',
  onClick,
  disabled = false,
  className = '',
}) {
  const isAccent = variant === 'accent';

  return (
    <button
      type="button"
      disabled={disabled || isLoading}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold transition-transform active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
        isAccent
          ? 'bg-[var(--component-accent-fill,#0071EB)] text-white shadow-[0_0_0_3px_color-mix(in_srgb,var(--component-accent,#007AFF)_18%,transparent)]'
          : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] shadow-[0_0_0_3px_color-mix(in_srgb,var(--text-primary)_6%,transparent)] hover:bg-[var(--elevated)]'
      } ${className}`}
    >
      {isLoading && <Loader2 size={14} aria-hidden="true" className="animate-spin" />}
      <span>{isLoading ? loadingText : children}</span>
    </button>
  );
}
