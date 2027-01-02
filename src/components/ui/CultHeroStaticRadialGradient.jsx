import React from 'react';
import { StaticRadialGradient } from '@paper-design/shaders-react';

/**
 * CultHeroStaticRadialGradient — crisp WebGL radial spotlight in monochrome + blue.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultHeroStaticRadialGradient({
  variant = 'dark',
  className = '',
  children,
}) {
  const isDark = variant === 'dark';

  return (
    <div
      className={`relative h-full w-full overflow-hidden rounded-2xl border border-[var(--border)] ${
        isDark ? 'bg-[#0A0A0A]' : 'bg-[#FAFAFA]'
      } ${className}`}
    >
      <StaticRadialGradient
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        colorBack={isDark ? '#0A0A0A' : '#FAFAFA'}
        colors={
          isDark
            ? ['#4DA3FF', '#262626', '#0A0A0A']
            : ['#007AFF', '#E5E5E5', '#FAFAFA']
        }
        radius={0.9}
        focalDistance={0.6}
        focalAngle={45}
        falloff={0.35}
        mixing={0.45}
        distortion={0.2}
        distortionShift={0}
        distortionFreq={8}
        grainMixer={0.12}
        grainOverlay={0.08}
      />
      {children ? <div className="relative z-10 h-full w-full">{children}</div> : null}
    </div>
  );
}
