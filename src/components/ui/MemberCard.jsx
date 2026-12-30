import React from 'react';

/**
 * MemberCard — monochrome library membership card styled with clean tabular numbers.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function MemberCard({ holder = 'Miso Tabby', id = '0426 8810 1904', since = '2026' }) {
  return (
    <div className="flex h-[176px] w-[300px] flex-col justify-between rounded-2xl border border-neutral-800 bg-neutral-950 p-5 text-white shadow-xl">
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-semibold">Flawik Pass</span>
        <span className="h-3 w-3 rounded-full bg-[#4DA3FF]" aria-hidden="true" />
      </div>
      <div className="font-mono text-[15px] tracking-widest text-neutral-300 tabular-nums">{id}</div>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[10px] text-neutral-500">Member</p>
          <p className="text-[14px] font-semibold">{holder}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-neutral-500">Since</p>
          <p className="font-mono text-[13px] tabular-nums">{since}</p>
        </div>
      </div>
    </div>
  );
}
