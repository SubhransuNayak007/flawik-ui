import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

function RollingNumber({ value }) {
  const text = value.toLocaleString('en-US');
  return (
    <span aria-hidden="true" className="inline-flex tabular-nums">
      {text.split('').map((char, i) => {
        const key = text.length - i;
        if (char < '0' || char > '9') return <span key={key}>{char}</span>;
        const digit = Number(char);
        return (
          <span key={key} className="relative inline-block h-5 overflow-hidden">
            <span
              className="flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
              style={{ transform: `translateY(${-digit * 10}%)` }}
            >
              {'0123456789'.split('').map((d) => (
                <span key={d} className="h-5 leading-5">
                  {d}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}

/**
 * KokonutBellButton — notification bell button with swinging clapper physics and rolling subscriber count.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutBellButton({
  variant = 'default',
  subscribed: subscribedProp,
  defaultSubscribed = false,
  onSubscribedChange,
  count = 1284,
  label = 'Notify me',
  subscribedLabel = 'Subscribed',
  className = '',
  ...props
}) {
  const [internal, setInternal] = useState(defaultSubscribed);
  const [ringKey, setRingKey] = useState(0);
  const subscribed = subscribedProp ?? internal;
  const reduceMotion = useReducedMotion();

  const toggle = () => {
    const next = !subscribed;
    if (subscribedProp === undefined) setInternal(next);
    onSubscribedChange?.(next);
    setRingKey((k) => k + 1);
  };

  const displayCount = count + (subscribed ? 1 : 0);

  return (
    <button
      type="button"
      onClick={toggle}
      onMouseEnter={() => setRingKey((k) => k + 1)}
      aria-pressed={subscribed}
      aria-label={variant === 'icon' ? (subscribed ? subscribedLabel : label) : undefined}
      className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border px-4 text-[13px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
        subscribed
          ? 'border-[var(--component-accent-fill,#0071eb)] bg-[var(--component-accent-fill,#0071eb)] text-white'
          : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--sunken)]'
      } ${variant === 'icon' ? 'w-10 justify-center px-0' : ''} ${className}`}
      {...props}
    >
      <motion.svg
        key={ringKey}
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        animate={reduceMotion ? undefined : { rotate: [0, -14, 12, -8, 5, 0] }}
        transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
        style={{ transformOrigin: '12px 3px' }}
      >
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
        <motion.path
          d="M10.3 21a1.94 1.94 0 0 0 3.4 0"
          animate={reduceMotion ? undefined : { x: [0, 2, -2, 1.5, -1, 0] }}
          transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
        />
      </motion.svg>
      {variant !== 'icon' && <span>{subscribed ? subscribedLabel : label}</span>}
      {variant === 'default' && (
        <span
          className={`ml-0.5 rounded-full px-2 py-0.5 text-[11px] ${
            subscribed ? 'bg-white/20 text-white' : 'bg-[var(--sunken)] text-[var(--text-secondary)]'
          }`}
        >
          <RollingNumber value={displayCount} />
        </span>
      )}
    </button>
  );
}
