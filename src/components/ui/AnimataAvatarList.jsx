import React from 'react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

const DEFAULT_AVATARS = [
  { name: 'Miso', position: 'Head Archivist', image: '/images/cats/moon-cat.jpg' },
  { name: 'Soba', position: 'Shelf Curator', image: '/images/arch/vase.jpg' },
  { name: 'Nori', position: 'Quiet Monitor', image: '/images/cats/moon-cat.jpg' },
  { name: 'Yuzu', position: 'Catalog Keeper', image: '/images/arch/vase.jpg' },
];

const SIZES = {
  lg: 'h-16 w-16',
  md: 'h-12 w-12',
  sm: 'h-8 w-8',
};

/**
 * AnimataAvatarList — overlapping avatar stack with pop-up name and role tooltips on hover.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataAvatarList({ size = 'md', className, items = DEFAULT_AVATARS }) {
  return (
    <div className={cn('flex items-center py-12', className)}>
      {items.map((item, index) => (
        <div
          key={`${item.name}-${index}`}
          className={cn(
            'group/avatar relative z-0 flex items-center transition-transform duration-200 ease-in-out hover:z-10 hover:scale-110',
            index > 0 && '-ml-3',
          )}
        >
          <div className="relative overflow-hidden rounded-full border-2 border-[var(--surface)] bg-[var(--surface)] shadow-sm">
            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
              decoding="async"
              className={cn('rounded-full object-cover', SIZES[size] ?? SIZES.md)}
            />
          </div>
          <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 translate-y-2 whitespace-nowrap rounded-lg bg-[var(--text-primary)] px-3 py-1.5 text-[var(--text-inverse)] opacity-0 shadow-lg transition-[transform,opacity] duration-200 ease-in-out group-hover/avatar:-translate-y-2 group-hover/avatar:opacity-100">
            <div className="text-xs font-semibold leading-tight">{item.name}</div>
            <div className="text-[11px] leading-tight opacity-75">{item.position}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
