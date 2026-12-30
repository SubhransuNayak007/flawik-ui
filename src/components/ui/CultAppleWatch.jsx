import React from 'react';

/**
 * CultAppleWatch — minimalist monochrome wearable face bezel preview.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultAppleWatch() {
  return (
    <div className="flex h-44 w-36 flex-col justify-between rounded-[36px] border-[6px] border-neutral-800 bg-neutral-950 p-4 text-white shadow-xl">
      <div className="flex justify-between font-mono text-[10px] text-[#4DA3FF]">
        <span>MON</span>
        <span>30</span>
      </div>
      <div className="text-center font-mono text-[32px] font-semibold leading-none tabular-nums">
        09:12
      </div>
      <p className="text-center text-[10px] text-neutral-400">Nap cycle OK</p>
    </div>
  );
}
