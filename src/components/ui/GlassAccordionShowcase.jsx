import React from 'react';
import GlassAccordion from './GlassAccordion';

const ITEMS = [
  { title: 'Why do cats knead blankets?', body: 'It is a lingering kitten reflex linked to comfort and calm, usually accompanied by steady purring.' },
  { title: 'Best nap temperature', body: 'Most house cats gravitate toward sunny patches around 26°C where they curl loosely instead of tucking tight.' },
  { title: 'Slow blink meaning', body: 'A relaxed slow blink across the room is a quiet signal of trust. Blink slowly back to answer.' },
];

export default function GlassAccordionShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <GlassAccordion items={ITEMS} />
    </div>
  );
}
