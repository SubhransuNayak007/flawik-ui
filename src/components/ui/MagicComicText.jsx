import React from 'react';

/**
 * MagicComicText — bold offset-shadow display word rendered cleanly in monochrome and blue.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicComicText({ text = 'SNAP!' }) {
  return (
    <span
      className="inline-block -rotate-3 select-none text-[46px] font-semibold tracking-tight text-white sm:text-[56px]"
      style={{
        WebkitTextStroke: '2px #0A0A0A',
        textShadow: '4px 4px 0 #007AFF, 7px 7px 0 #0A0A0A',
      }}
    >
      {text}
    </span>
  );
}
