import React from 'react';
import { MessageCircle, Repeat2, Heart } from 'lucide-react';

/**
 * MagicTweetCard — crisp social post card styled strictly with Flawik monochrome tokens.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicTweetCard() {
  return (
    <div className="w-full max-w-[330px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--component-accent-fill)] text-[13px] font-semibold text-white">M</span>
        <div>
          <p className="text-[13px] font-semibold text-[var(--text-primary)]">Miso</p>
          <p className="text-[11px] text-[var(--text-secondary)]">@miso_naps</p>
        </div>
      </div>
      <p className="mt-3 text-[13px] leading-relaxed text-[var(--text-primary)]">
        Just tested every sunlit windowsill in the apartment. East sill remains undefeated.
      </p>
      <div className="mt-3 flex items-center gap-5 text-[11px] text-[var(--text-secondary)]">
        <span className="inline-flex items-center gap-1"><MessageCircle className="h-3.5 w-3.5" aria-hidden="true" /> 4</span>
        <span className="inline-flex items-center gap-1"><Repeat2 className="h-3.5 w-3.5" aria-hidden="true" /> 12</span>
        <span className="inline-flex items-center gap-1 text-[var(--component-accent)]"><Heart className="h-3.5 w-3.5" aria-hidden="true" /> 98</span>
      </div>
    </div>
  );
}
