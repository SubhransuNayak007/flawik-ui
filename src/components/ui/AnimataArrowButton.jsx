import React from 'react';
import { MoveRight } from 'lucide-react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

/**
 * AnimataArrowButton — pill button that slides an arrow overlay in on hover.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataArrowButton({
  text = 'Open',
  textColor = 'var(--text-primary)',
  buttonOverlayColor = 'var(--component-accent-fill)',
  borderColor = 'var(--border-strong)',
  iconColor = 'var(--text-inverse)',
  className,
  ...props
}) {
  return (
    <button
      type="button"
      style={{ borderColor }}
      {...props}
      className={cn(
        'group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full border-2 bg-[var(--surface)] px-6 text-sm font-semibold shadow-sm transition-transform duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]',
        className,
      )}
    >
      <span
        style={{ background: buttonOverlayColor }}
        className="absolute inset-0 flex h-full w-full -translate-x-full items-center justify-center transition-transform duration-300 ease-out group-hover:translate-x-0"
      >
        <MoveRight className="h-4 w-4" style={{ color: iconColor }} aria-hidden="true" />
      </span>
      <span
        style={{ color: textColor }}
        className="absolute flex h-full w-full items-center justify-center transition-transform duration-300 ease-in-out group-hover:translate-x-full"
      >
        {text}
      </span>
      <span className="invisible relative">{text}</span>
    </button>
  );
}
