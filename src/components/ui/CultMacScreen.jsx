import React from 'react';

/**
 * CultMacScreen — slim laptop display bezel and aluminum base framing a monochrome workspace.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultMacScreen({
  src = '/images/cats/moon-cat.jpg',
  alt = 'Moon cat desktop wallpaper',
  children,
  className = '',
}) {
  return (
    <div className={`w-full max-w-[440px] ${className}`}>
      <div className="relative overflow-hidden rounded-t-2xl border-[6px] border-[var(--text-primary)] bg-black">
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 z-10 h-2.5 w-16 -translate-x-1/2 rounded-b-md bg-[var(--text-primary)]"
        />
        <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--surface)]">
          {children || <img src={src} alt={alt} className="h-full w-full object-cover" />}
        </div>
      </div>
      <div className="mx-auto h-3 w-[106%] -ml-[3%] rounded-b-xl border border-t-0 border-[var(--border-strong)] bg-[var(--sunken)] shadow-sm">
        <div className="mx-auto h-1 w-14 rounded-b-full bg-[var(--border-strong)]" />
      </div>
    </div>
  );
}
