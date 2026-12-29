import React from 'react';
import { Layers, Sparkles, Zap } from 'lucide-react';
import SpotlightCard from './SpotlightCards';

const CARDS = [
  {
    title: 'Pointer glow',
    body: 'A soft radial spotlight tracks the cursor across every sibling card.',
    Icon: Sparkles,
  },
  {
    title: 'Zero jitter',
    body: 'Pure opacity and transform layers keep hover motion silky at 60fps.',
    Icon: Zap,
  },
  {
    title: 'Theme aware',
    body: 'Reads Flawik monochrome tokens and one blue accent automatically.',
    Icon: Layers,
  },
];

export default function SpotlightCardsShowcase() {
  return (
    <div className="grid w-full max-w-[640px] gap-3 px-4 sm:grid-cols-3">
      {CARDS.map(({ title, body, Icon }) => (
        <SpotlightCard key={title}>
          <div className="mb-3 grid h-9 w-9 place-items-center rounded-xl border border-[var(--border)] bg-[var(--elevated)] text-[var(--component-accent,#007aff)]">
            <Icon className="h-4 w-4" aria-hidden="true" />
          </div>
          <h3 className="text-[14.5px] font-semibold text-[var(--text-primary)]">{title}</h3>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">{body}</p>
        </SpotlightCard>
      ))}
    </div>
  );
}
