import React, { useState } from 'react';

/**
 * MetalButton — brushed monochrome metallic tactile button with pressed depth state.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function MetalButton({ children, onClick, className = '' }) {
  const [pressed, setPressed] = useState(false);
  return (
    <button
      type="button"
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      onClick={onClick}
      className={`rounded-xl border border-neutral-400/70 bg-gradient-to-b from-neutral-100 via-neutral-200 to-neutral-300 px-5 py-2.5 text-[14px] font-semibold text-neutral-900 shadow-sm transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)] dark:border-neutral-600 dark:from-neutral-600 dark:via-neutral-700 dark:to-neutral-800 dark:text-white ${
        pressed ? 'scale-[0.97]' : 'hover:brightness-105'
      } ${className}`}
    >
      {children}
    </button>
  );
}
