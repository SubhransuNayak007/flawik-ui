import React from 'react';
import { ArrowRight } from 'lucide-react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

/**
 * AnimataGetStartedButton — pill CTA with sliding circular arrow badge.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataGetStartedButton({
  text = 'Get started',
  className,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'group/start flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--sunken)] pl-6 pr-3 text-sm font-semibold transition-colors duration-150 ease-in-out hover:bg-[var(--component-accent-fill)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]',
        className,
      )}
    >
      <span className="text-[var(--text-primary)] transition-colors duration-150 ease-in-out group-hover/start:text-[var(--text-inverse)]">
        {text}
      </span>
      <div className="relative flex h-6 w-6 items-center justify-center overflow-hidden rounded-full bg-[var(--component-accent-fill)] transition-colors duration-150 group-hover/start:bg-[var(--surface)]">
        <div className="absolute left-0 flex h-6 w-12 -translate-x-1/2 items-center justify-center transition-transform duration-200 ease-in-out group-hover/start:translate-x-0">
          <ArrowRight
            className="h-6 w-6 p-1 text-[var(--component-accent)] opacity-0 group-hover/start:opacity-100"
            aria-hidden="true"
          />
          <ArrowRight
            className="h-6 w-6 p-1 text-[var(--text-inverse)] opacity-100 transition-opacity duration-200 group-hover/start:opacity-0"
            aria-hidden="true"
          />
        </div>
      </div>
    </button>
  );
}
