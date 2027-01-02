import React from 'react';

/**
 * CultAppleIphone17Pro — sleek titanium monochrome iPhone frame with dynamic island and status bar.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultAppleIphone17Pro({
  src = '/images/cats/moon-cat.jpg',
  alt = 'Moon cat mobile preview',
  children,
  className = '',
}) {
  return (
    <div
      className={`relative mx-auto w-[230px] rounded-[42px] border-[6px] border-[var(--text-primary)] bg-[var(--text-primary)] p-1.5 shadow-xl ${className}`}
    >
      <div className="relative h-[430px] w-full overflow-hidden rounded-[34px] bg-[var(--surface)]">
        <div
          aria-hidden="true"
          className="absolute top-2.5 left-1/2 z-20 flex h-5 w-20 -translate-x-1/2 items-center justify-end rounded-full bg-black px-2"
        >
          <span className="h-2 w-2 rounded-full bg-[#262626]" />
        </div>

        {children || (
          <div className="relative h-full w-full">
            <img src={src} alt={alt} className="h-full w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-4 text-white">
              <p className="text-[11px] font-mono text-white/75">ARCHIVE 01</p>
              <p className="text-[15px] font-semibold">Moon Cat</p>
            </div>
          </div>
        )}

        <div
          aria-hidden="true"
          className="absolute bottom-2 left-1/2 z-20 h-1 w-24 -translate-x-1/2 rounded-full bg-white/70"
        />
      </div>
    </div>
  );
}
