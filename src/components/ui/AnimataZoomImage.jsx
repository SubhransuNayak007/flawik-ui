import React from 'react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

/**
 * AnimataZoomImage — smooth hover scale-in or scale-out image frame.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataZoomImage({
  className,
  zoom = 'zoomIn',
  src = '/images/arch/vase.jpg',
  alt = 'Ceramic archive vase',
  ...props
}) {
  const zoomClass = cn(
    zoom === 'zoomIn' && 'hover:scale-110',
    zoom === 'zoomOut' && 'hover:scale-90',
    !zoom && 'scale-110',
  );

  return (
    <div className="flex h-52 w-52 items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--sunken)]">
      <img
        src={src}
        alt={alt}
        {...props}
        className={cn(
          'h-full w-full object-cover transition-transform delay-75 duration-300',
          zoomClass,
          className,
        )}
      />
    </div>
  );
}
