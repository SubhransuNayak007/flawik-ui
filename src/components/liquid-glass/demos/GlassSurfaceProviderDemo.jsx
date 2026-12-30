import React, { useState } from 'react';
import { GlassButton, GlassCard, GlassSurfaceProvider, GlassTabs } from '../index';

export function GlassSurfaceProviderDemo() {
  const [surface, setSurface] = useState('liquid');
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-5 px-4">
      <GlassTabs
        aria-label="Glass material"
        size="sm"
        value={surface}
        onValueChange={setSurface}
        options={[
          { value: 'liquid', label: 'Liquid' },
          { value: 'frosted', label: 'Frosted' },
          { value: 'hybrid', label: 'Hybrid' },
        ]}
      />
      <div
        className="relative flex w-full items-center justify-center overflow-hidden rounded-3xl p-8"
        style={{
          background:
            'repeating-linear-gradient(125deg, #0a84ff 0px, #0a84ff 18px, #111827 18px, #111827 36px, #30d158 36px, #30d158 50px)',
        }}
      >
        <GlassSurfaceProvider surface={surface}>
          <GlassCard live={false} className="flex w-full max-w-xs flex-col gap-3 p-5">
            <p className="text-xs font-semibold capitalize opacity-75">{surface} surface</p>
            <p className="text-lg font-semibold tracking-tight">Real WebGL2 optics</p>
            <p className="text-xs leading-relaxed opacity-80">
              Every nested button, tab, and card inherits this context material automatically.
            </p>
            <div className="mt-1 flex items-center gap-2">
              <GlassButton size="sm">Clear</GlassButton>
              <GlassButton size="sm" material="tinted" className="bg-[#0a6cff] text-white">
                Save
              </GlassButton>
            </div>
          </GlassCard>
        </GlassSurfaceProvider>
      </div>
    </div>
  );
}
