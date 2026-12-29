import React from 'react';
import GlassSearch from './GlassSearch';

const CATS = [
  'Miso — Tabby',
  'Nori — Tuxedo',
  'Mochi — Calico',
  'Biscuit — Ginger',
  'Shadow — Bombay',
  'Clover — Ragdoll',
];

export default function GlassSearchShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <GlassSearch items={CATS} placeholder="Search library cats…" />
    </div>
  );
}
