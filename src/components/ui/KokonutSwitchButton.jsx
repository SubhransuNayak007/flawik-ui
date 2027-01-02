import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const SIZES = {
  sm: { button: 'h-8 gap-1.5 px-2.5 text-[12px]', square: 'w-8 px-0 justify-center', icon: 14 },
  default: { button: 'h-9 gap-2 px-3 text-[13px]', square: 'w-9 px-0 justify-center', icon: 16 },
  lg: { button: 'h-10 gap-2 px-3.5 text-[14px]', square: 'w-10 px-0 justify-center', icon: 18 },
};

const RAY_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

/**
 * KokonutSwitchButton — animated sun/moon theme toggle button.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutSwitchButton({
  size = 'default',
  showLabel = true,
  theme: themeProp,
  onThemeChange,
  className = '',
  ...props
}) {
  const [internalTheme, setInternalTheme] = useState('light');
  const theme = themeProp ?? internalTheme;
  const isDark = theme === 'dark';
  const reduceMotion = useReducedMotion();
  const sz = SIZES[size] || SIZES.default;

  const toggle = () => {
    const next = isDark ? 'light' : 'dark';
    if (themeProp === undefined) setInternalTheme(next);
    onThemeChange?.(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      aria-pressed={isDark}
      className={`inline-flex cursor-pointer items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
        showLabel ? sz.button : sz.square
      } ${className}`}
      {...props}
    >
      <svg
        width={sz.icon}
        height={sz.icon}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <mask id="kokonut-switch-moon">
          <rect x="0" y="0" width="24" height="24" fill="white" />
          <motion.circle
            cx={isDark ? 17 : 26}
            cy={isDark ? 7 : 2}
            r="6"
            fill="black"
            animate={reduceMotion ? undefined : { cx: isDark ? 17 : 26, cy: isDark ? 7 : 2 }}
            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
          />
        </mask>
        <motion.circle
          cx="12"
          cy="12"
          r={isDark ? 7 : 4.5}
          fill="currentColor"
          stroke="none"
          mask="url(#kokonut-switch-moon)"
          animate={reduceMotion ? undefined : { r: isDark ? 7 : 4.5 }}
          transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
        />
        {RAY_ANGLES.map((deg, idx) => {
          const rad = (deg * Math.PI) / 180;
          const x1 = 12 + 7.5 * Math.cos(rad);
          const y1 = 12 + 7.5 * Math.sin(rad);
          const x2 = 12 + 10 * Math.cos(rad);
          const y2 = 12 + 10 * Math.sin(rad);
          return (
            <motion.line
              key={deg}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              animate={
                reduceMotion
                  ? { opacity: isDark ? 0 : 1 }
                  : { opacity: isDark ? 0 : 1, scale: isDark ? 0.4 : 1 }
              }
              transition={{ duration: 0.22, delay: isDark ? idx * 0.015 : 0.08 + idx * 0.015 }}
              style={{ transformOrigin: '12px 12px' }}
            />
          );
        })}
      </svg>
      {showLabel && <span>{isDark ? 'Dark' : 'Light'}</span>}
    </button>
  );
}
