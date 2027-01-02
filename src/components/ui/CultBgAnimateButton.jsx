import React from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * CultBgAnimateButton — button framed by a rotating monochrome/blue conic border beam.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultBgAnimateButton({
  children = 'Explore Library',
  size = 'default',
  rounded = 'xl',
  variant = 'accent',
  onClick,
  className = '',
  disabled = false,
}) {
  const reduced = useReducedMotion();

  const sizeMap = {
    sm: 'px-4 py-1.5 text-[12px]',
    default: 'px-6 py-2.5 text-[13px]',
    lg: 'px-8 py-3 text-[15px]',
  };

  const radiusMap = {
    full: 'rounded-full',
    xl: 'rounded-xl',
    '2xl': 'rounded-2xl',
    sm: 'rounded-sm',
  };

  const conicGradient =
    variant === 'accent'
      ? 'conic-gradient(from 90deg at 50% 50%, #007AFF 0%, #E5E5E5 50%, #007AFF 100%)'
      : 'conic-gradient(from 90deg at 50% 50%, #0A0A0A 0%, #D4D4D4 50%, #0A0A0A 100%)';

  const rClass = radiusMap[rounded] || radiusMap.xl;
  const sClass = sizeMap[size] || sizeMap.default;

  return (
    <div className={`relative inline-block overflow-hidden p-[1.5px] ${rClass} ${className}`}>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-[-1000%] m-auto block ${
          reduced ? '' : 'animate-[spin_4s_linear_infinite]'
        }`}
        style={{ background: conicGradient }}
      />
      <button
        type="button"
        disabled={disabled}
        onClick={onClick}
        className={`relative inline-flex w-full items-center justify-center font-semibold bg-[var(--surface)] text-[var(--text-primary)] ${rClass} ${sClass} transition-colors hover:bg-[var(--elevated)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]`}
      >
        {children}
      </button>
    </div>
  );
}
