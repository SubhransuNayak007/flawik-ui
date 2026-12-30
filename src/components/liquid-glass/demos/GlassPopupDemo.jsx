import React, { useState } from 'react';
import { ChevronDown, Copy, Layers, Sparkles } from 'lucide-react';
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '../glass-dropdown-menu';
import { GlassTabs } from '../index';
import { LiquidGlassGridBackdrop } from '../../ui/LiquidGlassGridBackdrop';

export function GlassPopupDemo() {
  const [opening, setOpening] = useState('stretch');
  return (
    <div className="relative isolate flex h-96 w-full max-w-xl flex-col items-center justify-center gap-8 px-4">
      <LiquidGlassGridBackdrop topClass="top-[calc(50%+36px)]" />
      <GlassTabs
        aria-label="Opening mode"
        size="sm"
        value={opening}
        onValueChange={setOpening}
        options={[
          { value: 'stretch', label: 'Stretch' },
          { value: 'morph', label: 'Morph' },
          { value: 'grow', label: 'Grow' },
        ]}
      />
      <GlassDropdownMenu over={opening === 'morph' ? 'center' : undefined}>
        <GlassDropdownMenuTrigger className="h-12 px-6 text-[15px]">
          Open ({opening})
          <ChevronDown className="size-4 opacity-60" aria-hidden="true" />
        </GlassDropdownMenuTrigger>
        <GlassDropdownMenuContent>
          <GlassDropdownMenuItem>
            <Sparkles className="size-4" aria-hidden="true" />
            Refract surface
          </GlassDropdownMenuItem>
          <GlassDropdownMenuItem>
            <Layers className="size-4" aria-hidden="true" />
            Stack optics
          </GlassDropdownMenuItem>
          <GlassDropdownMenuItem>
            <Copy className="size-4" aria-hidden="true" />
            Duplicate layer
          </GlassDropdownMenuItem>
        </GlassDropdownMenuContent>
      </GlassDropdownMenu>
    </div>
  );
}
