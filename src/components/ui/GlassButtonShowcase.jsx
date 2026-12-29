import React, { useState } from 'react';
import { Heart, Share2, Sparkles } from 'lucide-react';
import GlassButton from './GlassButton';

export default function GlassButtonShowcase() {
  const [likes, setLikes] = useState(12);

  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <div
        className="flex flex-wrap items-center justify-center gap-3 rounded-[28px] border border-[var(--border)] bg-[var(--surface)] px-8 py-10 shadow-[0_12px_32px_-20px_rgba(0,0,0,0.2)]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, color-mix(in srgb, var(--component-accent,#007aff) 18%, transparent), transparent 55%), linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
          backgroundSize: 'auto, 28px 28px, 28px 28px',
        }}
      >
        <GlassButton variant="accent" onClick={() => setLikes((n) => n + 1)}>
          <Heart className="h-4 w-4" aria-hidden="true" />
          Pet cat ({likes})
        </GlassButton>
        <GlassButton variant="glass">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          Glass pill
        </GlassButton>
        <GlassButton variant="subtle">Subtle</GlassButton>
        <GlassButton variant="glass" size="icon" aria-label="Share">
          <Share2 className="h-4 w-4" aria-hidden="true" />
        </GlassButton>
      </div>
    </div>
  );
}
