import React from 'react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

/**
 * AnimataGlowingCard — monochrome card framed by a subtle accent rim glow.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataGlowingCard({
  title = 'Quiet Edition',
  description = 'A monochrome frame with a single accent rim.',
  className,
  ...props
}) {
  const gradient =
    'linear-gradient(135deg, var(--border-strong), var(--component-accent), var(--border-strong))';

  return (
    <div
      className={cn(
        'aspect-[3/4] w-68 rounded-3xl p-0.5 shadow-lg transition-transform duration-300 ease-out hover:-translate-y-1',
        className,
      )}
      style={{ backgroundImage: gradient }}
      {...props}
    >
      <div className="relative h-full overflow-hidden rounded-[22px] bg-[var(--text-primary)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20 blur-xl"
          style={{ backgroundImage: gradient }}
        />
        <div className="relative flex h-full flex-col gap-2 p-6 text-[var(--text-inverse)]">
          <div className="text-lg font-semibold leading-tight">{title}</div>
          <div className="flex-1 text-sm opacity-80">{description}</div>
        </div>
      </div>
    </div>
  );
}
