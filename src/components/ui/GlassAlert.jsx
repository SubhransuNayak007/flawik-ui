import React from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

/**
 * GlassAlert — frosted liquid glass inline alert banner with icon hierarchy
 * and optional dismiss control. Monochrome + single blue accent.
 * Adapted from liquefy-ui (MIT).
 */
const VARIANT_META = {
  info: { Icon: Info, tone: 'text-[var(--component-accent,#007aff)]' },
  success: { Icon: CheckCircle2, tone: 'text-[var(--text-primary)]' },
  warning: { Icon: AlertCircle, tone: 'text-[var(--text-primary)]' },
};

export default function GlassAlert({
  variant = 'info',
  title = 'Update ready',
  description = 'Your cat schedule synced cleanly.',
  onClose,
  className = '',
}) {
  const { Icon, tone } = VARIANT_META[variant] || VARIANT_META.info;
  return (
    <div
      role={variant === 'warning' ? 'alert' : 'status'}
      className={`flex w-full max-w-[400px] items-start gap-3 rounded-[22px] border border-[var(--border-strong)] bg-[var(--surface)]/80 px-4 py-3.5 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.42),0_14px_32px_-18px_rgba(0,0,0,0.4)] ${className}`}
    >
      <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${tone}`} aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className="text-[13.5px] font-semibold text-[var(--text-primary)]">{title}</p>
        {description && (
          <p className="mt-0.5 text-[12.5px] leading-[1.45] text-[var(--text-secondary)]">{description}</p>
        )}
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss alert"
          className="grid h-6 w-6 shrink-0 cursor-pointer place-items-center rounded-full text-[var(--text-subtle)] hover:bg-[var(--elevated)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
