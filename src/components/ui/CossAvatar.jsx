import React, { useState } from 'react';

const DEFAULT_CATS = [
  { id: 'mochi', initials: 'MC', name: 'Mochi' },
  { id: 'biscuit', initials: 'BS', name: 'Biscuit' },
  { id: 'nori', initials: 'NR', name: 'Nori' },
  { id: 'clover', initials: 'CL', name: 'Clover' },
];

export function Avatar({ src, alt = '', fallback = 'CT', size = 36, className = '' }) {
  const [imgState, setImgState] = useState(src ? 'loading' : 'error');

  return (
    <span
      data-slot="avatar"
      style={{ '--avatar-size': `${size}px` }}
      className={`relative isolate inline-flex size-[var(--avatar-size)] shrink-0 select-none items-center justify-center overflow-hidden rounded-full border-2 border-[var(--surface)] bg-[var(--sunken)] align-middle text-[calc(var(--avatar-size)*0.36)] font-semibold text-[var(--text-primary)] ${className}`}
    >
      {src && imgState !== 'error' && (
        <img
          src={src}
          alt={alt}
          data-slot="avatar-image"
          onLoad={() => setImgState('loaded')}
          onError={() => setImgState('error')}
          className={`absolute inset-0 z-10 size-full rounded-[inherit] object-cover ${imgState === 'loaded' ? 'visible' : 'invisible'}`}
        />
      )}
      <span
        aria-hidden={Boolean(alt && imgState === 'loaded')}
        data-slot="avatar-fallback"
        className="flex size-full items-center justify-center rounded-[inherit] bg-[var(--sunken)] text-[var(--text-primary)]"
      >
        {fallback}
      </span>
    </span>
  );
}

export function AvatarGroup({ children, topmost = 'first', className = '' }) {
  return (
    <div
      data-slot="avatar-group"
      data-topmost={topmost}
      className={`flex w-fit items-center [&>*:not(:first-child)]:-ms-2.5 ${topmost === 'first' ? '[&>*:nth-child(1)]:z-40 [&>*:nth-child(2)]:z-30 [&>*:nth-child(3)]:z-20 [&>*:nth-child(4)]:z-10' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * CossAvatar — circular user/cat avatars with graceful fallback and stacked AvatarGroup.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossAvatar({ items = DEFAULT_CATS }) {
  const [selected, setSelected] = useState(items[0]?.id ?? null);
  const activeCat = items.find((c) => c.id === selected);

  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 py-5">
      <AvatarGroup topmost="first">
        {items.map((cat) => {
          const isActive = cat.id === selected;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelected(cat.id)}
              aria-pressed={isActive}
              aria-label={`Select ${cat.name}`}
              className={`rounded-full outline-none transition-transform duration-150 motion-reduce:transition-none focus-visible:z-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${isActive ? 'z-50 -translate-y-0.5' : ''}`}
            >
              <Avatar
                fallback={cat.initials}
                size={40}
                className={isActive ? 'ring-2 ring-[var(--component-accent,#007AFF)]' : ''}
              />
            </button>
          );
        })}
        <span
          data-slot="avatar-group-count"
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-[var(--surface)] bg-[var(--elevated)] text-[12px] font-semibold text-[var(--text-secondary)]"
        >
          +2
        </span>
      </AvatarGroup>
      <div className="text-center">
        <p className="text-[13px] font-semibold text-[var(--text-primary)]">
          {activeCat ? `${activeCat.name} is on window watch` : 'Library regulars'}
        </p>
        <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
          Click an avatar to highlight a cat.
        </p>
      </div>
    </div>
  );
}
