import React from 'react';

const cn = (...args) => args.filter(Boolean).join(' ');

/**
 * SmoothEmpty — centered first-run or no-results state with icon, title,
 * supporting description, and optional action slot.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothEmpty({
  action,
  className = '',
  description,
  icon,
  title,
  ...props
}) {
  return (
    <div
      className={cn(
        'flex w-full flex-col items-center justify-center gap-3 px-6 py-12 text-center',
        className,
      )}
      data-slot="empty"
      {...props}
    >
      {icon ? (
        <div
          aria-hidden="true"
          className="mb-1 flex size-12 items-center justify-center rounded-full bg-[var(--sunken)] text-[var(--text-secondary)] [&_svg]:size-5"
          data-slot="empty-icon"
        >
          {icon}
        </div>
      ) : null}
      <div className="flex max-w-sm flex-col gap-1.5">
        <h3
          className="text-base font-semibold leading-snug text-[var(--text-primary)]"
          data-slot="empty-title"
        >
          {title}
        </h3>
        {description ? (
          <p
            className="text-sm leading-relaxed text-[var(--text-secondary)]"
            data-slot="empty-description"
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? (
        <div className="mt-1" data-slot="empty-action">
          {action}
        </div>
      ) : null}
    </div>
  );
}
