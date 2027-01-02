import React from 'react';
import { ArrowUpRight } from 'lucide-react';

/**
 * CultOrganicButton — contoured pill button with organic notched edge geometry and crisp press feedback.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultOrganicButton({
  label = 'Open Archive',
  variant = 'primary',
  size = 'md',
  onClick,
  className = '',
}) {
  const sizes = {
    sm: 'h-9 px-4 text-[12.5px] gap-1.5',
    md: 'h-11 px-5 text-[14px] gap-2',
    lg: 'h-13 px-6 text-[15px] gap-2.5',
  };

  const variants = {
    primary:
      'bg-[var(--text-primary)] text-[var(--text-inverse)] hover:opacity-90',
    accent:
      'bg-[var(--component-accent-fill,#0071EB)] text-white hover:opacity-90',
    secondary:
      'border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--elevated)]',
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group inline-flex items-center justify-center rounded-[18px_24px_18px_24px] font-semibold shadow-sm transition-transform duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
        sizes[size] || sizes.md
      } ${variants[variant] || variants.primary} ${className}`}
    >
      <span>{label}</span>
      <ArrowUpRight
        size={16}
        aria-hidden="true"
        className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </button>
  );
}
