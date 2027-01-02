import React from 'react';
import { Check, Info, Tag } from 'lucide-react';

const VARIANT_CLASSES = {
  default: 'border-transparent bg-[var(--accent)] text-[var(--accent-contrast)]',
  accent: 'border-transparent bg-[var(--component-accent-fill,#0071EB)] text-white',
  secondary: 'border-transparent bg-[var(--sunken)] text-[var(--text-primary)]',
  outline: 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)]',
  subtle: 'border-[var(--border)] bg-[var(--elevated)] text-[var(--text-secondary)]',
};

const SIZE_CLASSES = {
  sm: 'h-4.5 min-w-4.5 px-1.5 text-[11px]',
  default: 'h-5.5 min-w-5.5 px-2 text-[12px]',
  lg: 'h-6.5 min-w-6.5 px-2.5 text-[13px]',
};

export function Badge({
  variant = 'default',
  size = 'default',
  className = '',
  children,
  ...props
}) {
  return (
    <span
      data-slot="badge"
      className={`inline-flex shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-sm border font-semibold leading-none outline-none ${VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.default} ${SIZE_CLASSES[size] ?? SIZE_CLASSES.default} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}

/**
 * CossBadge — compact monochrome and accent status labels in three sizes.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossBadge() {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Badge variant="default">
          <Check className="size-3" aria-hidden="true" />
          Verified
        </Badge>
        <Badge variant="accent">New release</Badge>
        <Badge variant="secondary">Tabby</Badge>
        <Badge variant="outline">
          <Tag className="size-3" aria-hidden="true" />
          Library
        </Badge>
        <Badge variant="subtle">
          <Info className="size-3" aria-hidden="true" />
          Draft
        </Badge>
      </div>
      <div className="flex items-center gap-2">
        <Badge size="sm" variant="secondary">Small</Badge>
        <Badge size="default" variant="outline">Default</Badge>
        <Badge size="lg" variant="accent">Large</Badge>
      </div>
    </div>
  );
}
