import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, ChevronUp, Pause, Play } from 'lucide-react';

const SLIDES = [
  { id: 's1', title: 'East Windowsill', meta: 'Morning light', grad: 'from-[#0071EB] to-[#0A0A0A]' },
  { id: 's2', title: 'Paper Box Tray', meta: 'Cardboard comfort', grad: 'from-[#404040] to-[#0A0A0A]' },
  { id: 's3', title: 'Oak Bookshelf', meta: 'Top vantage', grad: 'from-[#4DA3FF] to-[#171717]' },
  { id: 's4', title: 'Folded Throw', meta: 'Evening purr', grad: 'from-[#737373] to-[#171717]' },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * GlassCarouselVertical — standing vertical glass carousel with optical focus
 * blur on neighbouring slides, play/pause auto-advance, dots, and up/down controls.
 * Adapted from bilalgursen/liquid-glass (MIT).
 */
export default function GlassCarouselVertical({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(1);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return undefined;
    const id = setInterval(() => setActive((a) => (a + 1) % SLIDES.length), 2600);
    return () => clearInterval(id);
  }, [playing]);

  const step = (delta) => setActive((a) => (a + delta + SLIDES.length) % SLIDES.length);

  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      <div className="flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause carousel' : 'Play carousel'}
          className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/80 text-[var(--text-primary)] backdrop-blur-xl shadow-sm ${FOCUS}`}
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>
        <div className="flex flex-col items-center gap-1.5 py-1">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Go to ${s.title}`}
              onClick={() => setActive(i)}
              className={`cursor-pointer rounded-full transition-colors ${
                i === active ? 'h-5 w-1.5 bg-[var(--component-accent,#007aff)]' : 'h-1.5 w-1.5 bg-[var(--border-strong)]'
              } ${FOCUS}`}
            />
          ))}
        </div>
      </div>

      <div className="relative flex h-[250px] w-[236px] flex-col items-center justify-center overflow-hidden">
        {SLIDES.map((slide, i) => {
          const offset = i - active;
          const abs = Math.abs(offset);
          return (
            <motion.button
              key={slide.id}
              type="button"
              onClick={() => setActive(i)}
              animate={{
                y: offset * 76,
                scale: abs === 0 ? 1 : 0.86,
                opacity: abs === 0 ? 1 : abs === 1 ? 0.52 : 0,
                filter: reduceMotion ? 'none' : abs === 0 ? 'blur(0px)' : 'blur(2px)',
              }}
              transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 28 }}
              style={{ zIndex: 20 - abs }}
              className={`absolute flex h-[142px] w-[212px] cursor-pointer flex-col justify-between overflow-hidden rounded-[24px] border border-[var(--border-strong)] bg-gradient-to-br p-4 text-left text-white shadow-xl ${slide.grad} ${FOCUS}`}
            >
              <span className="font-mono text-[10px] font-semibold text-white/75">0{i + 1}</span>
              <div>
                <p className="text-[15px] font-semibold">{slide.title}</p>
                <p className="text-[11px] text-white/80">{slide.meta}</p>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous slide"
          className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/80 text-[var(--text-primary)] backdrop-blur-xl shadow-sm ${FOCUS}`}
        >
          <ChevronUp className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next slide"
          className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/80 text-[var(--text-primary)] backdrop-blur-xl shadow-sm ${FOCUS}`}
        >
          <ChevronDown className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
