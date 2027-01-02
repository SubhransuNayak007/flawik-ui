import React from 'react';
import { Sparkles } from 'lucide-react';
import AcBackgroundGradient from './AcBackgroundGradient';

export default function AcBackgroundGradientShowcase() {
  return (
    <div className="flex min-h-[260px] w-full items-center justify-center p-6">
      <AcBackgroundGradient className="w-full max-w-xs">
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[var(--text-primary)]">
              Luna Edition
            </span>
            <Sparkles className="h-4 w-4 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
          </div>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            A calm monochrome card framed by a breathing single-blue halo.
          </p>
          <div className="mt-1 flex items-center justify-between border-t border-[var(--border)] pt-2.5 text-xs">
            <span className="text-[var(--text-subtle)]">Flawik Kit</span>
            <span className="font-semibold text-[var(--component-accent,#007aff)]">Included</span>
          </div>
        </div>
      </AcBackgroundGradient>
    </div>
  );
}
