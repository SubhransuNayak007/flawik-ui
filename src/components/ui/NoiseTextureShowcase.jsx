import React from 'react';
import NoiseTexture from './NoiseTexture';

export default function NoiseTextureShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="relative flex h-52 w-full max-w-[360px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)] text-center">
        <NoiseTexture opacity={0.32} className="absolute inset-0" />
        <span className="relative z-10 text-[18px] font-semibold text-[var(--text-primary)]">Noise Texture</span>
        <span className="relative z-10 mt-1 text-[12px] text-[var(--text-secondary)]">Desaturated fractal film grain</span>
      </div>
    </div>
  );
}
