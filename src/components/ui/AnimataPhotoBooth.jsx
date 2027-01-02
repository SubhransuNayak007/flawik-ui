import React from 'react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

const DEFAULT_COLLECTIONS = [
  '/images/cats/moon-cat.jpg',
  '/images/arch/vase.jpg',
  '/images/cats/moon-cat.jpg',
  '/images/arch/vase.jpg',
];

/**
 * AnimataPhotoBooth — responsive grid of square thumbnails that zoom cleanly on hover.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataPhotoBooth({
  collections = DEFAULT_COLLECTIONS,
  className,
  ...props
}) {
  return (
    <div
      className={cn(
        'group/booth flex w-full max-w-2xl justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm',
        className,
      )}
      {...props}
    >
      <div className="grid min-w-full grid-cols-2 place-content-center place-items-center gap-4 sm:grid-cols-4">
        {collections.map((image, index) => (
          <div
            key={`booth_${index}`}
            className="relative h-28 w-28 overflow-hidden rounded-lg border border-[var(--border)]"
          >
            <img
              src={image}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-125"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
