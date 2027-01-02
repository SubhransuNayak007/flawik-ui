import React from 'react';
import { LiquidMetal } from '@paper-design/shaders-react';
import { useReducedMotion } from 'framer-motion';

/**
 * CultHeroLiquidMetal — specular monochrome liquid metal shader with blue rim tint.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultHeroLiquidMetal({
  variant = 'dark',
  speed = 0.6,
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
      <LiquidMetal
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        colorBack={isDark ? '#0A0A0A' : '#FAFAFA'}
        colorTint={isDark ? '#4DA3FF' : '#007AFF'}
        repetition={2}
        softness={0.15}
        shiftRed={0}
        shiftBlue={0.3}
        distortion={0.12}
        contour={0.4}
        shape="diamond"
        speed={reduced ? 0 : speed}
      />
      {children ? <div className="relative z-10 h-full w-full">{children}</div> : null}
    </div>
  );
}
