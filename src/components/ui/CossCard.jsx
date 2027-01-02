import React, { useState } from 'react';

export function Card({ className = '', children, ...props }) {
  return (
    <div
      data-slot="card"
      className={`relative flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ className = '', children, ...props }) {
  return (
    <div data-slot="card-header" className={`flex flex-col gap-1 p-5 pb-3 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ className = '', children, ...props }) {
  return (
    <h3 data-slot="card-title" className={`text-[16px] font-semibold leading-snug text-[var(--text-primary)] ${className}`} {...props}>
      {children}
    </h3>
  );
}

export function CardDescription({ className = '', children, ...props }) {
  return (
    <p data-slot="card-description" className={`text-[13px] text-[var(--text-secondary)] ${className}`} {...props}>
      {children}
    </p>
  );
}

export function CardPanel({ className = '', children, ...props }) {
  return (
    <div data-slot="card-panel" className={`px-5 py-2 text-[13px] leading-relaxed text-[var(--text-secondary)] ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ className = '', children, ...props }) {
  return (
    <div data-slot="card-footer" className={`flex items-center justify-between gap-2 p-5 pt-4 ${className}`} {...props}>
      {children}
    </div>
  );
}

/**
 * CossCard — structured surface with header, title, description, panel, and footer actions.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossCard() {
  const [saved, setSaved] = useState(false);

  return (
    <Card className="w-full max-w-[340px]">
      <CardHeader>
        <CardTitle>Mochi’s afternoon watch</CardTitle>
        <CardDescription>Window ledge checklist for the library.</CardDescription>
      </CardHeader>
      <CardPanel>
        Fresh water bowl refilled, sunny cushion rotated toward the east sill, and cardboard box inspected for structural integrity.
      </CardPanel>
      <CardFooter>
        <span className="text-[12px] text-[var(--text-subtle)]">
          {saved ? 'Logged to library shelf' : 'Ready to log'}
        </span>
        <button
          type="button"
          onClick={() => setSaved((s) => !s)}
          aria-pressed={saved}
          className={`cursor-pointer rounded-lg border px-3 py-1.5 text-[13px] font-semibold outline-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
            saved
              ? 'border-[var(--border-strong)] bg-[var(--sunken)] text-[var(--text-primary)]'
              : 'border-[var(--component-accent-fill,#0071EB)] bg-[var(--component-accent-fill,#0071EB)] text-white hover:opacity-92'
          }`}
        >
          {saved ? 'Saved' : 'Save entry'}
        </button>
      </CardFooter>
    </Card>
  );
}
