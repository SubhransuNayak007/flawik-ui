import React from 'react';
import { Dithering } from '@paper-design/shaders-react';
import { useReducedMotion } from 'framer-motion';

/**
 * CultHeroDithering — WebGL Bayer dithering hero backdrop powered by @paper-design/shaders-react.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultHeroDithering({
  variant = 'dark',
  speed = 0.35,
  className = '',
  children,
}) {
  const reduced = useReducedMotion();
  const isDark = variant === 'dark';

  return (
    <div
      className={`relative h-full w-full overflow-hidden rounded-2xl border border-[var(--border)] ${
        isDark ? 'bg-[#0A0A0A]' : 'bg-[#FAFAFA]'
      } ${className}`}
    >
      <Dithering
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        colorBack={isDark ? '#0A0A0A' : '#FAFAFA'}
        colorFront={isDark ? '#4DA3FF' : '#007AFF'}
        shape="warp"
        type="4x4"
        size={2.5}
        speed={reduced ? 0 : speed}
      />
      {children ? <div className="relative z-10 h-full w-full">{children}</div> : null}
    </div>
  );
}
