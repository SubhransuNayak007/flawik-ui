import React, { useState } from 'react';
import { GlassLayer } from '../glass-layer';
import { GlassTabs } from '../index';
import { LiquidGlassGridBackdrop } from '../../ui/LiquidGlassGridBackdrop';

export function GlassLayerDemo() {
  const [surface, setSurface] = useState('liquid');
  return (
    <div className="relative isolate flex h-80 w-full max-w-xl flex-col items-center justify-center gap-6 px-4">
      <LiquidGlassGridBackdrop />
      <GlassTabs
        aria-label="Layer surface"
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
        data-glass-host
        className="relative isolate flex h-32 w-full max-w-sm items-center justify-center rounded-[32px]"
      >
        <GlassLayer surface={surface} material="clear" className="rounded-[32px]" />
        <div className="relative z-10 text-center">
          <p className="text-base font-semibold text-neutral-900 dark:text-white">GlassLayer</p>
          <p className="mt-0.5 text-xs text-neutral-600 dark:text-neutral-400">
            Raw WebGL2 refraction surface ({surface})
          </p>
        </div>
      </div>
    </div>
  );
}
