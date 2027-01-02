import React, { useState } from 'react';
import { Loader2, Plus } from 'lucide-react';

const VARIANT_CLASSES = {
  default:
    'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)] hover:opacity-90',
  accent:
    'border-[var(--component-accent-fill,#0071EB)] bg-[var(--component-accent-fill,#0071EB)] text-white hover:opacity-92',
  secondary:
    'border-transparent bg-[var(--sunken)] text-[var(--text-primary)] hover:bg-[var(--border)]',
  outline:
    'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--elevated)]',
  ghost:
    'border-transparent bg-transparent text-[var(--text-primary)] hover:bg-[var(--sunken)]',
  link: 'border-transparent bg-transparent text-[var(--text-primary)] underline-offset-4 hover:underline',
};

const SIZE_CLASSES = {
  xs: 'h-6 gap-1 rounded-md px-2 text-[12px]',
  sm: 'h-7.5 gap-1.5 rounded-lg px-2.5 text-[13px]',
  default: 'h-8.5 gap-2 rounded-lg px-3.5 text-[13px]',
  lg: 'h-10 gap-2 rounded-lg px-4 text-[14px]',
  icon: 'size-8.5 rounded-lg',
};

export function Button({
  variant = 'default',
  size = 'default',
  loading = false,
  disabled = false,
  type = 'button',
  className = '',
  children,
  ...props
}) {
  const isDisabled = Boolean(loading || disabled);
  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-disabled={loading || undefined}
      data-slot="button"
      data-loading={loading ? '' : undefined}
      className={`relative inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap border font-semibold outline-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:pointer-events-none disabled:opacity-50 ${VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.default} ${SIZE_CLASSES[size] ?? SIZE_CLASSES.default} ${className}`}
      {...props}
    >
      <span className={loading ? 'opacity-0' : 'inline-flex items-center gap-1.5'}>
        {children}
      </span>
      {loading && (
        <Loader2
          aria-hidden="true"
          data-slot="button-loading-indicator"
          className="pointer-events-none absolute size-4 animate-spin motion-reduce:animate-none"
        />
      )}
    </button>
  );
}

/**
 * CossButton — variant button set with loading spinner state and instant focus rings.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossButton() {
  const [saving, setSaving] = useState(false);
  const [count, setCount] = useState(0);

  const handleSave = () => {
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setCount((c) => c + 1);
    }, 800);
  };

  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button variant="default" onClick={() => setCount((c) => c + 1)}>
          Primary
        </Button>
        <Button variant="accent" loading={saving} onClick={handleSave}>
          Save cat log
        </Button>
        <Button variant="outline">Outline</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">Link</Button>
        <Button variant="outline" size="icon" aria-label="Add cat note" onClick={() => setCount((c) => c + 1)}>
          <Plus className="size-4" aria-hidden="true" />
        </Button>
      </div>
      <p className="text-[12px] text-[var(--text-secondary)]">
        {count === 0 ? 'Try Save cat log to preview the loading state.' : `Saved ${count} time${count === 1 ? '' : 's'}.`}
      </p>
    </div>
  );
}
