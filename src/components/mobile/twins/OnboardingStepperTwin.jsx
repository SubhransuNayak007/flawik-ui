import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import PhoneFrame from './PhoneFrame';

const STEPS = [
  {
    title: 'Shared tokens',
    body: 'Sync colors, spacing, and typography once across iOS, Android, React Native, and Flutter.',
    Icon: Layers,
  },
  {
    title: 'Native motion',
    body: 'Compare Liquid Glass spring detents with Material 3 Expressive corner morphs side by side.',
    Icon: Sparkles,
  },
  {
    title: 'Verified licenses',
    body: 'Every excerpt cites exact upstream repository, file path, and permissive SPDX license.',
    Icon: ShieldCheck,
  },
];

/**
 * Interactive onboarding stepper carousel twin.
 * Models `gskinnerteam/flutter-wonderous-app`, `infinitered/ignite`,
 * and `obytes/react-native-template-obytes`.
 */
export default function OnboardingStepperTwin({ platform = 'ios', dark = false }) {
  const [step, setStep] = useState(0);
  const current = STEPS[step];
  const Icon = current.Icon;
  const isIos = platform === 'ios';

  return (
    <PhoneFrame platform={platform} dark={dark}>
      <div className="flex h-full flex-col justify-between px-4 pb-5 pt-4">
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            {STEPS.map((s, i) => (
              <button
                key={s.title}
                type="button"
                aria-label={`Go to step ${i + 1}`}
                onClick={() => setStep(i)}
                className="h-1.5 rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
                style={{
                  width: i === step ? '22px' : '8px',
                  backgroundColor: i === step ? 'var(--m-accent-fill)' : dark ? 'var(--neutral-700)' : 'var(--neutral-300)',
                }}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setStep(STEPS.length - 1)}
            className="text-[11.5px] font-semibold text-[var(--m-muted)] focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
          >
            Skip
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="my-auto flex flex-col items-center text-center"
          >
            <div
              className={`mb-4 flex h-16 w-16 items-center justify-center border border-[var(--m-border)] bg-[var(--m-surface)] ${
                isIos ? 'rounded-[22px]' : 'rounded-2xl'
              }`}
            >
              <Icon className="h-7 w-7" style={{ color: 'var(--m-accent)' }} strokeWidth={1.8} aria-hidden="true" />
            </div>
            <h5 className="text-[19px] font-semibold tracking-tight">{current.title}</h5>
            <p className="mt-2 max-w-[210px] text-[12px] leading-relaxed text-[var(--m-muted)]">
              {current.body}
            </p>
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % STEPS.length)}
          className={`flex h-11 w-full items-center justify-center gap-1.5 text-[13px] font-semibold text-[var(--neutral-0)] active:scale-[0.98] transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--m-accent)] ${
            isIos ? 'rounded-2xl' : 'rounded-full'
          }`}
          style={{ backgroundColor: 'var(--m-accent-fill)' }}
        >
          {step === STEPS.length - 1 ? 'Start over' : 'Continue'}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </PhoneFrame>
  );
}
