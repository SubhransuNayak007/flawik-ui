import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, ChevronRight, Lock, Palette, Smartphone } from 'lucide-react';
import PhoneFrame from './PhoneFrame';

/**
 * Interactive native grouped settings screen template.
 * Models `Orange-OpenSource/ouds-ios`, `microsoft/fluentui-apple`,
 * `skyscanner/backpack-ios`, and `SchweizerischeBundesbahnen/mobile-ios-design-swiftui`.
 */
export default function SettingsScreenTwin({ platform = 'ios', dark = false }) {
  const [pushOn, setPushOn] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [activeRow, setActiveRow] = useState('Appearance');
  const isIos = platform === 'ios';

  const navRows = [
    { label: 'Appearance', value: dark ? 'Dark' : 'Light', Icon: Palette },
    { label: 'Device frame', value: isIos ? 'iOS' : 'Android', Icon: Smartphone },
    { label: 'Privacy', value: 'Strict', Icon: Lock },
  ];

  return (
    <PhoneFrame platform={platform} dark={dark} title="Settings">
      <div className="flex h-full flex-col gap-3 px-3.5 pb-4 pt-1">
        <div
          className={`divide-y divide-[var(--m-border)] border border-[var(--m-border)] bg-[var(--m-surface)] ${
            isIos ? 'rounded-2xl' : 'rounded-xl'
          }`}
        >
          {navRows.map(({ label, value, Icon }) => (
            <button
              key={label}
              type="button"
              onClick={() => setActiveRow(label)}
              className="flex w-full items-center justify-between px-3 py-2.5 text-left text-[12px] focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
            >
              <span className="flex items-center gap-2.5">
                <Icon className="h-3.5 w-3.5 text-[var(--m-muted)]" aria-hidden="true" />
                <span className={activeRow === label ? 'font-semibold' : ''}>{label}</span>
              </span>
              <span className="flex items-center gap-1 text-[11px] text-[var(--m-muted)]">
                {value}
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>

        <div
          className={`divide-y divide-[var(--m-border)] border border-[var(--m-border)] bg-[var(--m-surface)] ${
            isIos ? 'rounded-2xl' : 'rounded-xl'
          }`}
        >
          {[
            { label: 'Alerts', on: pushOn, toggle: () => setPushOn((v) => !v) },
            { label: 'Reduce motion', on: reduceMotion, toggle: () => setReduceMotion((v) => !v) },
          ].map((row) => (
            <div key={row.label} className="flex items-center justify-between px-3 py-2.5 text-[12px]">
              <span className="flex items-center gap-2.5">
                <Bell className="h-3.5 w-3.5 text-[var(--m-muted)]" aria-hidden="true" />
                <span>{row.label}</span>
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={row.on}
                onClick={row.toggle}
                className="relative h-5 w-9 shrink-0 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
                style={{ backgroundColor: row.on ? 'var(--m-accent-fill)' : dark ? 'var(--neutral-700)' : 'var(--neutral-300)' }}
              >
                <motion.span
                  animate={{ x: row.on ? 18 : 2 }}
                  transition={{ type: 'spring', stiffness: 520, damping: 32 }}
                  className="absolute left-0 top-[2px] h-4 w-4 rounded-full bg-[var(--neutral-0)]"
                />
              </button>
            </div>
          ))}
        </div>

        <p className="mt-auto text-center text-[10.5px] text-[var(--m-muted)]">
          Flawik Mobile: {activeRow} focused
        </p>
      </div>
    </PhoneFrame>
  );
}
