import React from 'react';
import { ArrowRight } from 'lucide-react';

export interface ChromePillCtaProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
}

export default function ChromePillCta({
  label = 'Explore Flawik',
  className = '',
  ...props
}: ChromePillCtaProps) {
  return (
    <button
      type="button"
      className={`group relative inline-flex items-center gap-3 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] p-1.5 pl-5 pr-1.5 text-[14px] font-semibold text-[var(--text-primary)] shadow-sm outline-none transition-transform active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${className}`}
      {...props}
    >
      <span>{label}</span>
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--component-accent-fill,#0071eb)] text-white transition-transform duration-200 group-hover:translate-x-0.5">
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </span>
    </button>
  );
}
