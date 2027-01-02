import React from 'react';

const cn = (...c) => c.filter(Boolean).join(' ');

/**
 * AnimataMirrorText — stacked cropped-slice echo typography that slides smoothly on hover.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataMirrorText({
  text = 'MOON CAT',
  className = '',
  direction = 'up',
  containerClassName = '',
}) {
  const animation = cn(
    'transition-transform duration-500 ease-out motion-reduce:transition-none motion-reduce:group-hover/mirror:translate-x-0 motion-reduce:group-hover/mirror:translate-y-0',
    direction === 'up' && 'group-hover/mirror:-translate-y-4',
    direction === 'down' && 'group-hover/mirror:translate-y-4',
    direction === 'left' && 'group-hover/mirror:-translate-x-4',
    direction === 'right' && 'group-hover/mirror:translate-x-4',
  );

  const content = (
    <div className={cn('inline-block text-4xl font-semibold uppercase leading-none', className)}>
      {text}
    </div>
  );

  return (
    <div
      className={cn(
        'group/mirror relative w-fit cursor-pointer justify-end overflow-hidden p-6 text-[var(--text-primary)]',
        containerClassName,
      )}
    >
      <div className={cn('h-3 overflow-hidden delay-200', animation)}>{content}</div>
      <div className={cn('h-3 overflow-hidden delay-100', animation)}>{content}</div>
      <div className={cn('h-3 overflow-hidden delay-75', animation)}>{content}</div>
      <div className={animation}>{content}</div>
    </div>
  );
}
