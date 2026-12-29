import React from 'react';
import GlassButton from './GlassButton';
import GlassTooltip from './GlassTooltip';

export default function GlassTooltipShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center gap-4 px-4">
      <GlassTooltip label="Miso’s sunny chair" side="top">
        <GlassButton variant="glass">Hover above</GlassButton>
      </GlassTooltip>
      <GlassTooltip label="Fresh water bowl" side="bottom">
        <GlassButton variant="accent">Hover below</GlassButton>
      </GlassTooltip>
    </div>
  );
}
