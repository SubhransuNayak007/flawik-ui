import React from 'react';

/**
 * DocsSteps — numbered vertical installation/walkthrough steps with crisp
 * connecting rail. Adapted from fuma-nama/fumadocs (MIT).
 */
export default function DocsSteps({ steps = [], className = '' }) {
  return (
    <ol className={`flex w-full max-w-[420px] flex-col gap-0 ${className}`}>
      {steps.map((step, i) => (
        <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
          {i < steps.length - 1 && (
            <span aria-hidden="true" className="absolute bottom-0 left-[13px] top-8 w-px bg-[var(--border-strong)]" />
          )}
          <span className="relative z-10 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] font-mono text-[12px] font-semibold text-[var(--text-primary)]">
            {i + 1}
          </span>
          <div className="min-w-0 pt-0.5">
            <h3 className="text-[14px] font-semibold text-[var(--text-primary)]">{step.title}</h3>
            <p className="mt-0.5 text-[13px] text-[var(--text-secondary)]">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
