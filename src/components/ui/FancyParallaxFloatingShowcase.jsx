import React from 'react';
import FancyParallaxFloating, { FancyParallaxFloatingElement } from './FancyParallaxFloating';

export default function FancyParallaxFloatingShowcase() {
  return (
    <div className="flex w-full max-w-[520px] flex-col items-center px-4">
      <div className="relative h-[260px] w-full overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)]">
        <FancyParallaxFloating sensitivity={1.2}>
          <FancyParallaxFloatingElement depth={0.8} className="top-5 left-6">
            <img
              src="/images/cats/moon-cat.jpg"
              alt="Moon cat"
              className="h-20 w-20 rounded-2xl border border-[var(--border)] object-cover grayscale shadow-sm"
            />
          </FancyParallaxFloatingElement>

          <FancyParallaxFloatingElement depth={1.8} className="right-8 top-6">
            <img
              src="/images/arch/vase.jpg"
              alt="Ceramic vase"
              className="h-24 w-20 rounded-2xl border border-[var(--border)] object-cover grayscale shadow-sm"
            />
          </FancyParallaxFloatingElement>

          <FancyParallaxFloatingElement depth={2.4} className="bottom-5 left-12">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--elevated)] px-3 py-2 text-[12px] font-semibold text-[var(--text-primary)] shadow-sm">
              14 cats catalogued
            </div>
          </FancyParallaxFloatingElement>

          <FancyParallaxFloatingElement depth={1.3} className="right-10 bottom-6">
            <div className="rounded-xl border border-[var(--component-accent,#007aff)] bg-[var(--surface)] px-3 py-2 text-[12px] font-semibold text-[var(--component-accent,#007aff)] shadow-sm">
              Depth 1.3x
            </div>
          </FancyParallaxFloatingElement>
        </FancyParallaxFloating>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            Flawik Archive
          </p>
          <p className="mt-1 text-[12px] text-[var(--text-secondary)]">
            Move pointer to shift depth layers
          </p>
        </div>
      </div>
    </div>
  );
}
