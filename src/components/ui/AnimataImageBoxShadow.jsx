import React from 'react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

/**
 * AnimataImageBoxShadow — image card that lifts a soft monochrome drop shadow on hover.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataImageBoxShadow({
  className,
  src = '/images/cats/moon-cat.jpg',
  alt = 'Moonlit library cat',
  ...props
}) {
  return (
    <div className="flex h-52 w-52 items-center justify-center">
      <img
        src={src}
        alt={alt}
        {...props}
        className={cn(
          'h-full w-full cursor-pointer rounded-xl border border-[var(--border)] object-cover shadow-none transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-10px_rgba(0,0,0,0.35)]',
          className,
        )}
      />
    </div>
  );
}
