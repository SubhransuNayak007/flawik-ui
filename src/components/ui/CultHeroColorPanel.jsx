import React from 'react';
import { ColorPanels } from '@paper-design/shaders-react';
import { useReducedMotion } from 'framer-motion';

/**
 * CultHeroColorPanel — layered refractive shader panels in monochrome + blue.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultHeroColorPanel({
  variant = 'dark',
  speed = 0.45,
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
      <ColorPanels
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        colorBack={isDark ? '#0A0A0A' : '#FAFAFA'}
        colors={
          isDark
            ? ['#171717', '#404040', '#007AFF', '#4DA3FF']
            : ['#FFFFFF', '#E5E5E5', '#007AFF', '#0071EB']
        }
        speed={reduced ? 0 : speed}
      />
      {children ? <div className="relative z-10 h-full w-full">{children}</div> : null}
    </div>
  );
}
