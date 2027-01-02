import React, { useId, useState } from 'react';
import { motion } from 'framer-motion';
import { Monitor, Moon, Sun } from 'lucide-react';

export type AppearanceMode = 'light' | 'auto' | 'dark';

export interface GooeyModeSwitchProps {
  value?: AppearanceMode;
  onChange?: (mode: AppearanceMode) => void;
  className?: string;
}

const MODES: { id: AppearanceMode; label: string; icon: React.ElementType }[] = [
  { id: 'light', label: 'Light', icon: Sun },
  { id: 'auto', label: 'Auto', icon: Monitor },
  { id: 'dark', label: 'Dark', icon: Moon },
];

export default function GooeyModeSwitch({
  value,
  onChange,
  className = '',
}: GooeyModeSwitchProps) {
  const [internal, setInternal] = useState<AppearanceMode>('auto');
  const active = value ?? internal;
  const activeIdx = Math.max(
    0,
    MODES.findIndex((m) => m.id === active)
  );
  const filterId = `goo-${useId().replace(/:/g, '')}`;

  const select = (mode: AppearanceMode) => {
    setInternal(mode);
    onChange?.(mode);
  };

  return (
    <div className={`inline-flex flex-col items-center gap-3 ${className}`}>
      <div
        role="radiogroup"
        aria-label="Appearance mode"
        className="relative inline-grid grid-cols-3 rounded-full border border-[var(--border)] bg-[var(--sunken)] p-1.5"
      >
        <svg className="absolute h-0 w-0" aria-hidden="true">
          <defs>
            <filter id={filterId}>
              <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
              <feColorMatrix
                in="blur"
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"
                result="goo"
              />
              <feComposite in="SourceGraphic" in2="goo" operator="atop" />
            </filter>
          </defs>
        </svg>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-1.5 grid grid-cols-3"
          style={{ filter: `url(#${filterId})` }}
        >
          <motion.span
            className="rounded-full bg-[var(--accent)]"
            animate={{ x: `${activeIdx * 100}%` }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
          />
          <motion.span
            className="col-start-1 row-start-1 rounded-full bg-[var(--accent)] opacity-85"
            animate={{ x: `${activeIdx * 100}%`, scale: [1, 0.88, 1] }}
            transition={{ type: 'spring', stiffness: 210, damping: 20 }}
          />
        </div>

        {MODES.map(({ id, label, icon: Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={isActive}
              onClick={() => select(id)}
              className="relative z-10 inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
              style={{
                color: isActive ? 'var(--accent-contrast)' : 'var(--text-secondary)',
              }}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
      <p className="text-[12px] text-[var(--text-secondary)]">
        Selected mode: <span className="font-semibold capitalize text-[var(--text-primary)]">{active}</span>
      </p>
    </div>
  );
}
