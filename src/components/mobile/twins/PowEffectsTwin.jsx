import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowUp, Bell, Heart, Zap, Radio, ShieldCheck, Vibrate } from 'lucide-react';
import PhoneFrame from './PhoneFrame';

const EFFECTS = [
  { id: 'jump', label: 'Jump', Icon: ArrowUp },
  { id: 'shake', label: 'Shake', Icon: Vibrate },
  { id: 'pulse', label: 'Pulse', Icon: Radio },
  { id: 'glow', label: 'Glow', Icon: Sparkles },
  { id: 'spray', label: 'Spray', Icon: Heart },
  { id: 'ping', label: 'Ping', Icon: Bell },
];

const PARTICLE_ANGLES = [0, 40, 80, 120, 160, 200, 240, 280, 320];

/**
 * Interactive twin for EmergeTools/Pow (SwiftUI):
 * spring, particle, glow, ping, shake, push-down, and haptic change effects.
 */
export default function PowEffectsTwin({ platform = 'ios', dark = false }) {
  const [activeEffect, setActiveEffect] = useState('jump');
  const [trigger, setTrigger] = useState(0);
  const [hapticLabel, setHapticLabel] = useState('Tap target');
  const isIos = platform === 'ios';

  const fire = (id = activeEffect) => {
    setActiveEffect(id);
    setTrigger((t) => t + 1);
    setHapticLabel(`${id} triggered`);
  };

  const animateFor = () => {
    if (trigger === 0) return { x: 0, y: 0, scale: 1 };
    if (activeEffect === 'jump') return { y: [0, -24, 0, -8, 0] };
    if (activeEffect === 'shake') return { x: [0, -9, 9, -6, 6, -3, 3, 0] };
    if (activeEffect === 'pulse') return { scale: [1, 1.18, 0.96, 1.08, 1] };
    if (activeEffect === 'glow') return { scale: [1, 1.06, 1] };
    return { scale: [1, 0.9, 1.12, 1] };
  };

  return (
    <PhoneFrame platform={platform} dark={dark} title="Pow">
      <div className="flex h-full flex-col justify-between px-3.5 pb-4 pt-1">
        {/* Interactive stage */}
        <div className="relative flex flex-1 flex-col items-center justify-center">
          <AnimatePresence>
            {trigger > 0 && activeEffect === 'spray' && (
              <div key={`spray-${trigger}`} className="pointer-events-none absolute inset-0 flex items-center justify-center">
                {PARTICLE_ANGLES.map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <motion.span
                      key={deg}
                      initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                      animate={{
                        x: Math.cos(rad) * 58,
                        y: Math.sin(rad) * 58 - 10,
                        scale: 0,
                        opacity: 0,
                      }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute h-2 w-2 rounded-full"
                      style={{ backgroundColor: 'var(--m-accent)' }}
                    />
                  );
                })}
              </div>
            )}
            {trigger > 0 && (activeEffect === 'ping' || activeEffect === 'pulse') && (
              <motion.span
                key={`ring-${trigger}`}
                initial={{ scale: 0.85, opacity: 0.7 }}
                animate={{ scale: 2.1, opacity: 0 }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className="pointer-events-none absolute h-20 w-20 rounded-full border-2"
                style={{ borderColor: 'var(--m-accent)' }}
              />
            )}
            {trigger > 0 && activeEffect === 'glow' && (
              <motion.span
                key={`glow-${trigger}`}
                initial={{ scale: 0.9, opacity: 0.65 }}
                animate={{ scale: 1.55, opacity: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="pointer-events-none absolute h-24 w-24 rounded-full blur-xl"
                style={{ backgroundColor: 'var(--m-accent)' }}
              />
            )}
          </AnimatePresence>

          <motion.button
            key={trigger}
            type="button"
            onClick={() => fire()}
            initial={false}
            animate={animateFor()}
            whileTap={{ scale: 0.92 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            aria-label={`Trigger ${activeEffect} effect`}
            className={`relative z-10 flex h-20 w-20 cursor-pointer flex-col items-center justify-center gap-1 border shadow-[var(--shadow-md)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--m-accent)] ${
              isIos ? 'rounded-[26px]' : 'rounded-full'
            }`}
            style={{
              backgroundColor: 'var(--m-accent-fill)',
              borderColor: 'var(--m-accent-fill)',
              color: 'var(--neutral-0)',
            }}
          >
            <Zap className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
          </motion.button>

          <p className="mt-4 flex items-center gap-1.5 text-[11px] font-semibold text-[var(--m-muted)]">
            <ShieldCheck className="h-3.5 w-3.5" style={{ color: 'var(--m-accent)' }} aria-hidden="true" />
            {hapticLabel}
          </p>
        </div>

        {/* Effect picker */}
        <div className="grid grid-cols-3 gap-1.5">
          {EFFECTS.map(({ id, label, Icon }) => {
            const selected = activeEffect === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => fire(id)}
                className={`flex cursor-pointer flex-col items-center gap-1 border py-2 text-[10.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[var(--m-accent)] ${
                  isIos ? 'rounded-2xl' : 'rounded-xl'
                }`}
                style={{
                  backgroundColor: selected ? 'var(--m-bg)' : 'var(--m-surface)',
                  borderColor: selected ? 'var(--m-accent)' : 'var(--m-border)',
                  color: selected ? 'var(--m-accent)' : 'var(--m-text)',
                }}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </PhoneFrame>
  );
}
