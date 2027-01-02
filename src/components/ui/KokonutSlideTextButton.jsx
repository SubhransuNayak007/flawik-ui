import React from 'react';

/**
 * KokonutSlideTextButton — link button with vertical grid-cell text slide on hover and focus.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutSlideTextButton({
  text = 'Browse Cat Index',
  hoverText = 'Open Library',
  href = '#library',
  variant = 'default',
  className = '',
  onClick,
  ...props
}) {
  const slideText = hoverText ?? text;
  const variantStyles =
    variant === 'ghost'
      ? 'border border-[var(--border-strong)] bg-transparent text-[var(--text-primary)] hover:bg-[var(--sunken)]'
      : 'bg-[var(--accent)] text-[var(--accent-contrast)] hover:opacity-90';

  return (
    <a
      href={href}
      onClick={(e) => {
        if (href.startsWith('#')) e.preventDefault();
        onClick?.(e);
      }}
      className={`group relative inline-flex h-10 items-center justify-center overflow-hidden rounded-lg px-6 text-[14px] font-semibold tracking-tight transition-[background-color,opacity,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${variantStyles} ${className}`}
      {...props}
    >
      <span className="grid justify-items-center transition-transform duration-200 ease-[cubic-bezier(0.77,0,0.175,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full motion-reduce:transition-none">
        <span className="col-start-1 row-start-1 flex items-center gap-2 opacity-100 transition-opacity duration-200 group-hover:opacity-0 group-focus-visible:opacity-0">
          {text}
        </span>
        <span
          aria-hidden="true"
          className="col-start-1 row-start-1 flex translate-y-full items-center gap-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          {slideText}
        </span>
      </span>
    </a>
  );
}
