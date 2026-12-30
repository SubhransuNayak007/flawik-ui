import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const SCRIPT = [
  '$ npm run styles',
  'Parsed 409 DESIGN.md guides',
  'Generated manifest.json (315 KB)',
  'Done.',
];

/**
 * CultTerminalAnim — animated dark CLI script playback with live blinking cursor.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultTerminalAnim() {
  const reduceMotion = useReducedMotion();
  const [shown, setShown] = useState(reduceMotion ? SCRIPT.length : 1);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const id = window.setInterval(() => {
      setShown((n) => (n >= SCRIPT.length ? 1 : n + 1));
    }, 950);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  return (
    <div className="w-full max-w-[330px] rounded-2xl border border-neutral-800 bg-neutral-950 p-4 font-mono text-[12px] text-neutral-100 shadow-lg">
      {SCRIPT.slice(0, shown).map((line, i) => (
        <div key={line} className={i === 3 ? 'text-[#4DA3FF]' : i === 0 ? 'text-white' : 'text-neutral-400'}>
          {line}
        </div>
      ))}
    </div>
  );
}
