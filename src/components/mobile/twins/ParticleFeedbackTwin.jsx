import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Star } from 'lucide-react';
import PhoneFrame from './PhoneFrame';

const ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

/**
 * Interactive particle / spring change-effect twin.
 * Models `EmergeTools/Pow`, `twostraws/Vortex`, `rive-app/rive-flutter`,
 * and `mkuczera/react-native-haptic-feedback`.
 */
export default function ParticleFeedbackTwin({ platform = 'ios', dark = false }) {
  const [liked, setLiked] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [starred, setStarred] = useState(false);
  const [count, setCount] = useState(128);
  const isIos = platform === 'ios';

  const triggerLike = () => {
    const next = !liked;
    setLiked(next);
    setCount((c) => c + (next ? 1 : -1));
    if (next) setBurstKey((k) => k + 1);
  };

  return (
    <PhoneFrame platform={platform} dark={dark} title="Effects">
      <div className="flex h-full flex-col items-center justify-center gap-5 px-4 pb-6">
        <div className="relative flex items-center justify-center">
          <AnimatePresence>
            {burstKey > 0 ? (
              <div key={burstKey} className="pointer-events-none absolute inset-0 flex items-center justify-center">
                {ANGLES.map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  const dist = 48;
                  return (
                    <motion.span
                      key={deg}
                      initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                      animate={{
                        x: Math.cos(rad) * dist,
                        y: Math.sin(rad) * dist,
                        scale: 0,
                        opacity: 0,
                      }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute h-2 w-2 rounded-full"
                      style={{ backgroundColor: 'var(--m-accent)' }}
                    />
                  );
                })}
              </div>
            ) : null}
          </AnimatePresence>

          <motion.button
            type="button"
            onClick={triggerLike}
            whileTap={{ scale: 0.88 }}
            animate={{ scale: liked ? [1, 1.18, 1] : 1 }}
            transition={{ type: 'spring', stiffness: 520, damping: 24 }}
            className={`relative z-10 flex h-20 w-20 items-center justify-center border shadow-[0_12px_28px_rgba(0,0,0,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--m-accent)] ${
              isIos ? 'rounded-[26px]' : 'rounded-full'
            }`}
            style={{
              backgroundColor: liked ? 'var(--m-accent-fill)' : 'var(--m-surface)',
              borderColor: liked ? 'var(--m-accent-fill)' : 'var(--m-border)',
              color: liked ? '#FFFFFF' : 'var(--m-text)',
            }}
            aria-label={liked ? 'Remove appreciation' : 'Appreciate note'}
          >
            <Heart className="h-8 w-8" fill={liked ? 'currentColor' : 'none'} strokeWidth={2} aria-hidden="true" />
          </motion.button>
        </div>

        <div className="text-center">
          <p className="text-[24px] font-semibold tabular-nums leading-none">{count}</p>
          <p className="mt-1 text-[11.5px] text-[var(--m-muted)]">Tap to trigger spring burst</p>
        </div>

        <div className="flex w-full gap-2">
          <button
            type="button"
            onClick={() => setStarred((s) => !s)}
            className={`flex flex-1 items-center justify-center gap-1.5 border py-2 text-[12px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[var(--m-accent)] ${
              isIos ? 'rounded-xl' : 'rounded-full'
            }`}
            style={{
              borderColor: starred ? 'var(--m-accent)' : 'var(--m-border)',
              color: starred ? 'var(--m-accent)' : 'var(--m-text)',
              backgroundColor: 'var(--m-surface)',
            }}
          >
            <Star className="h-3.5 w-3.5" fill={starred ? 'currentColor' : 'none'} aria-hidden="true" />
            {starred ? 'Starred' : 'Star'}
          </button>
          <button
            type="button"
            onClick={() => { setLiked(true); setBurstKey((k) => k + 1); }}
            className={`flex flex-1 items-center justify-center gap-1.5 border border-[var(--m-border)] bg-[var(--m-surface)] py-2 text-[12px] font-semibold focus-visible:outline-2 focus-visible:outline-[var(--m-accent)] ${
              isIos ? 'rounded-xl' : 'rounded-full'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Pulse
          </button>
        </div>
      </div>
    </PhoneFrame>
  );
}
