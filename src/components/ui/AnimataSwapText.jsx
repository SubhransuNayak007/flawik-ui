import React, { useState } from 'react';

const cn = (...c) => c.filter(Boolean).join(' ');

/**
 * AnimataSwapText — two-state vertical text swap button triggered by hover or click.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataSwapText({
  initialText = 'Miso',
  finalText = 'Sleeping',
  className = '',
  supportsHover = true,
  textClassName = '',
  initialTextClassName = '',
  finalTextClassName = '',
  disableClick = false,
  ...props
}) {
  const [active, setActive] = useState(false);
  const common =
    'block transition-transform duration-500 ease-out motion-reduce:transition-none';

  const longWord = finalText.length > initialText.length ? finalText : null;

  return (
    <div {...props} className={cn('relative overflow-hidden text-[var(--text-primary)]', className)}>
      <button
        type="button"
        disabled={disableClick}
        aria-pressed={active}
        className={cn(
          'group/swap w-full cursor-pointer select-none border-0 bg-transparent p-0 text-left text-2xl font-semibold text-inherit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:rounded-sm',
          textClassName,
        )}
        onClick={() => !disableClick && setActive((current) => !current)}
      >
        <span
          className={cn(
            common,
            'flex flex-col',
            initialTextClassName,
            active && '-translate-y-full',
            supportsHover && 'group-hover/swap:-translate-y-full',
          )}
        >
          {initialText}
          {Boolean(longWord?.length) && <span className="invisible h-0">{longWord}</span>}
        </span>
        <span
          className={cn(
            common,
            'absolute top-full text-[var(--component-accent)]',
            finalTextClassName,
            active && '-translate-y-full',
            supportsHover && 'group-hover/swap:-translate-y-full',
          )}
        >
          {finalText}
        </span>
      </button>
    </div>
  );
}
