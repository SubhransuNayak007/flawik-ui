import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

/**
 * AcVanishInput — Prompt input with cycling placeholders that rasterizes
 * typed text onto a canvas and scatters the pixels on submit.
 */
export default function AcVanishInput({
  placeholders = [
    'Search Mochi component tokens...',
    'Find Biscuit card layouts...',
    'Filter SF Pro typography rules...',
  ],
  onSubmit,
  className = '',
}) {
  const [value, setValue] = useState('');
  const [phIndex, setPhIndex] = useState(0);
  const [animating, setAnimating] = useState(false);
  const canvasRef = useRef(null);
  const inputRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const iv = setInterval(() => {
      setPhIndex((i) => (i + 1) % placeholders.length);
    }, 3200);
    return () => clearInterval(iv);
  }, [placeholders.length]);

  const scatterAndClear = (submittedText) => {
    const canvas = canvasRef.current;
    const input = inputRef.current;
    if (!canvas || !input || reduceMotion) {
      setValue('');
      onSubmit?.(submittedText);
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setValue('');
      onSubmit?.(submittedText);
      return;
    }

    const w = input.clientWidth || 300;
    const h = input.clientHeight || 40;
    canvas.width = w;
    canvas.height = h;
    ctx.clearRect(0, 0, w, h);

    const style = getComputedStyle(input);
    ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    ctx.fillStyle = style.color;
    ctx.textBaseline = 'middle';
    ctx.fillText(submittedText, 16, h / 2);

    const imgData = ctx.getImageData(0, 0, w, h).data;
    const particles = [];
    for (let y = 0; y < h; y += 2) {
      for (let x = 0; x < w; x += 2) {
        const alpha = imgData[(y * w + x) * 4 + 3];
        if (alpha > 80) {
          particles.push({
            x,
            y,
            vx: (Math.random() - 0.2) * 2.4,
            vy: (Math.random() - 0.6) * 1.8,
            size: 1.5,
            life: 1,
          });
        }
      }
    }

    setAnimating(true);
    setValue('');
    onSubmit?.(submittedText);

    const accent =
      getComputedStyle(canvas).getPropertyValue('--component-accent').trim() || '#007aff';

    let frame = 0;
    const step = () => {
      ctx.clearRect(0, 0, w, h);
      let alive = 0;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.045;
        if (p.life > 0) {
          alive++;
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.fillStyle = frame % 3 === 0 ? accent : style.color;
          ctx.fillRect(p.x, p.y, p.size, p.size);
        }
      }
      ctx.globalAlpha = 1;
      frame++;
      if (alive > 0 && frame < 32) {
        requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, w, h);
        setAnimating(false);
      }
    };
    requestAnimationFrame(step);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim() || animating) return;
    scatterAndClear(value.trim());
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`relative flex w-full max-w-md items-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] shadow-sm focus-within:border-[var(--component-accent,#007aff)] ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full rounded-full"
      />

      <div className="relative flex-1">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-label="Search library"
          className={`w-full rounded-full bg-transparent py-2.5 pl-4 pr-3 text-xs text-[var(--text-primary)] outline-none ${
            animating ? 'text-transparent' : ''
          }`}
        />

        {!value && !animating && (
          <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={phIndex}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="truncate text-xs text-[var(--text-subtle)]"
              >
                {placeholders[phIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
        )}
      </div>

      <button
        type="submit"
        aria-label="Submit query"
        disabled={!value.trim() || animating}
        className="mr-1.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--component-accent-fill,#0071eb)] text-white transition-opacity disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </form>
  );
}
