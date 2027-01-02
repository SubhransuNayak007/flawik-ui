import React from 'react';

const cn = (...c) => c.filter(Boolean).join(' ');

/**
 * AnimataUnderlineHoverText — center-outward scaleX underline sweep on hover.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataUnderlineHoverText({
  text = 'Library Notes',
  textColor = 'text-[var(--text-primary)]',
  hoverTextColor = '',
  hoverColor = 'bg-[var(--component-accent)]',
  fontSize = 'text-2xl',
  fontWeight = 'font-semibold',
  className = '',
}) {
  return (
    <span
      className={cn(
        'group/underline relative inline-block cursor-pointer px-1 pb-1.5 tracking-tight',
        'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
        'hover:-translate-y-[2px] motion-reduce:hover:translate-y-0',
        fontSize,
        textColor,
        fontWeight,
        hoverTextColor,
        className,
      )}
    >
      <span className="relative z-10">{text}</span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-current opacity-25"
      />
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -bottom-px left-0 h-[3px] w-full origin-center scale-x-0 rounded-full',
          'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
          'group-hover/underline:scale-x-100',
          hoverColor,
        )}
      />
    </span>
  );
}
