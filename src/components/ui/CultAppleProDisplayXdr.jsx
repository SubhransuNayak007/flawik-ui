import React from 'react';

/**
 * CultAppleProDisplayXdr — edge-to-edge studio monitor frame with machined aluminum stand.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultAppleProDisplayXdr({
  src = '/images/arch/vase.jpg',
  alt = 'Studio still life on XDR display',
  children,
  className = '',
}) {
  return (
    <div className={`flex w-full max-w-[440px] flex-col items-center ${className}`}>
      <div className="w-full overflow-hidden rounded-xl border-[5px] border-[var(--text-primary)] bg-black shadow-lg">
        <div className="aspect-[16/9] w-full overflow-hidden bg-[var(--surface)]">
          {children || <img src={src} alt={alt} className="h-full w-full object-cover" />}
        </div>
      </div>
      <div aria-hidden="true" className="h-8 w-8 bg-[var(--border-strong)]" />
      <div aria-hidden="true" className="h-2 w-28 rounded-full bg-[var(--border-strong)] shadow-xs" />
    </div>
  );
}
