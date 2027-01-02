import React, { useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function PaperShaderFrame({
  animated = true,
  defaultTheme = 'dark',
  children,
}) {
  const reduceMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [theme, setTheme] = useState(defaultTheme);

  const isPaused = reduceMotion || paused;

  return (
    <div
      className={`min-h-[260px] h-full w-full relative overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800 ${
        theme === 'light' ? 'bg-neutral-50' : 'bg-neutral-950'
      }`}
    >
      <div className="absolute inset-0 h-full w-full">
        {children({ isPaused, theme })}
      </div>

      <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1 rounded-full border border-neutral-200/80 dark:border-neutral-800/80 bg-white/85 dark:bg-neutral-950/85 backdrop-blur-md p-1 shadow-sm">
        <button
          type="button"
          onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          className="px-2.5 py-1 rounded-full text-[11px] font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
          aria-label={`Switch shader preset to ${theme === 'dark' ? 'light' : 'dark'}`}
        >
          {theme === 'dark' ? 'Dark' : 'Light'}
        </button>

        {animated && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            disabled={Boolean(reduceMotion)}
            className="px-2.5 py-1 rounded-full text-[11px] font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
            aria-label={isPaused ? 'Play shader animation' : 'Pause shader animation'}
          >
            {isPaused ? 'Paused' : 'Live'}
          </button>
        )}
      </div>
    </div>
  );
}
