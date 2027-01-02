import React from 'react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

/**
 * AnimataTiltedCover — perspective-tilted book cover that slides away on hover to reveal the inner page.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataTiltedCover({
  children,
  direction = 'left',
  tiltCover = true,
  cover,
  image = { src: '/images/cats/moon-cat.jpg', alt: 'Moonlit cat cover' },
}) {
  const tiltLeft = direction === 'left';
  const factor = tiltLeft ? 1 : -1;

  return (
    <div className="flex h-64 w-52 items-center justify-center overflow-hidden">
      <div className="group/tilt relative h-52 w-40">
        <div
          className="pointer-events-none relative h-full w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] transition-transform duration-500 ease-out group-hover/tilt:transform-none!"
          style={{
            transform: `perspective(400px) rotateY(${factor * 20}deg) scale(0.85) translateX(${-factor * 20}%)`,
          }}
        >
          {children ?? (
            <div className="flex h-full w-full flex-col justify-between p-4 text-[var(--text-primary)]">
              <span className="text-xs font-semibold text-[var(--component-accent)]">
                Archive Folio
              </span>
              <p className="text-sm font-semibold">Quiet Reading Notes</p>
            </div>
          )}
          <div className="absolute inset-0 h-full w-full bg-[var(--text-primary)]/5 transition-colors duration-300 group-hover/tilt:bg-transparent" />
        </div>

        <div
          className={cn(
            'pointer-events-none absolute inset-0 h-full w-full rounded-xl border-4 border-[var(--surface)] bg-[var(--surface)] shadow-md transition-[transform,opacity] delay-75 duration-500 ease-out group-hover/tilt:opacity-0',
            tiltLeft
              ? 'group-hover/tilt:translate-x-[150%]'
              : 'group-hover/tilt:-translate-x-[150%]',
          )}
          style={{
            transform: tiltCover ? `perspective(400px) rotateY(${factor * 20}deg)` : undefined,
          }}
        >
          <div className="h-full w-full overflow-hidden rounded-lg">
            {image ? (
              <img
                src={image.src}
                alt={image.alt ?? ''}
                className={cn('h-full w-full rounded-lg object-cover', image?.className)}
              />
            ) : (
              cover
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
