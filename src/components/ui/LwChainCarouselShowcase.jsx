import React from 'react';
import { LW_ITEMS } from './lw/demoData';
import ChainCarousel from './LwChainCarousel';
export default function LwChainCarouselShowcase() {
  return <div className="w-full max-w-[420px]"><ChainCarousel items={LW_ITEMS} /></div>;
}
