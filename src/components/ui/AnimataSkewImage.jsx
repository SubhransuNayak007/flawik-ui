import React from 'react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

/**
 * AnimataSkewImage — image frame that clips into a subtle angled polygon and zooms on hover.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataSkewImage({
  className,
  src = '/images/cats/moon-cat.jpg',
  alt = 'Moonlit library cat',
  ...props
}) {
  return (
    <div
      className={cn(
        'h-52 w-40 overflow-hidden rounded-xl border border-[var(--border)] transition-[transform,clip-path] duration-300 ease-in-out [clip-path:polygon(0_0,100%_0,100%_100%,0_100%)]',
        'hover:scale-95 hover:[clip-path:polygon(0_5%,100%_0,100%_95%,0%_100%)] hover:[&>img]:scale-125',
      )}
    >
      <img
        src={src}
        alt={alt}
        {...props}
        className={cn(
          'h-full w-full object-cover transition-transform delay-100 duration-300 ease-in-out',
          className,
        )}
      />
    </div>
  );
}
