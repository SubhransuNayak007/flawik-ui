import React from 'react';

const cn = (...c) => c.filter(Boolean).join(' ');

/**
 * AnimataDoubleUnderline — inline label with a resting bottom rule and an upper rule that lifts into place on hover.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataDoubleUnderline({
  className = '',
  children = 'East Sill Notes',
  ...props
}) {
  return (
    <span
      {...props}
      className={cn(
        'group/underline relative inline-block cursor-pointer text-xl font-semibold tracking-tight text-[var(--text-primary)]',
        'transition-[letter-spacing,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
        'hover:tracking-[-0.01em]',
        className,
      )}
    >
      {children}
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -bottom-[3px] left-0 h-px w-full',
          'bg-gradient-to-r from-transparent via-current to-transparent opacity-60',
          'transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
          'group-hover/underline:opacity-40',
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute left-0 top-0 h-px w-full',
          'bg-gradient-to-r from-transparent via-[var(--component-accent)] to-transparent',
          'translate-y-[1.35em] opacity-0',
          'transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
          'group-hover/underline:translate-y-0 group-hover/underline:opacity-100',
        )}
      />
    </span>
  );
}
