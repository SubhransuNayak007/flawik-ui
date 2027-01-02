import React, { useEffect, useMemo, useRef, useState } from 'react';

export default function RbNeonText({
  text = 'PURR CLUB',
  color = 'var(--component-accent, #4DA3FF)',
  fontSize = 'clamp(2rem, 7vw, 3.75rem)',
  fontWeight = 600,
  letterSpacing = '0.08em',
  on = true,
  flicker = 0.45,
  faultyLetters = 1,
  glow = 1,
  glass = true,
  interactive = true,
  tilt = 10,
  clickable = true,
  className = '',
  style,
}) {
  const rootRef = useRef(null);
  const [lit, setLit] = useState(on);
  const [zapped, setZapped] = useState(false);
  const [angles, setAngles] = useState({ rx: 0, ry: 0 });
  const [pulseMap, setPulseMap] = useState({});

  useEffect(() => {
    setLit(on);
  }, [on]);

  const chars = useMemo(() => Array.from(String(text || '')), [text]);
  const faultyIndices = useMemo(() => {
    const nonSpace = chars.map((c, i) => (c.trim() ? i : -1)).filter((i) => i >= 0);
    return new Set(nonSpace.slice(0, Math.max(0, Math.min(nonSpace.length, faultyLetters))).map((_, idx) => nonSpace[(idx * 3 + 1) % nonSpace.length]));
  }, [chars, faultyLetters]);

  useEffect(() => {
    if (!lit || flicker <= 0 || typeof window === 'undefined') return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

    let timer = 0;
    const step = () => {
      const next = {};
      faultyIndices.forEach((idx) => {
        if (Math.random() < flicker * 0.65) {
          next[idx] = Math.random() < 0.4 ? 0.25 : 0.65;
        }
      });
      setPulseMap(next);
      timer = window.setTimeout(step, 90 + Math.random() * 240);
    };
    timer = window.setTimeout(step, 300);
    return () => window.clearTimeout(timer);
  }, [lit, flicker, faultyIndices]);

  const handleMove = (event) => {
    if (!interactive || !rootRef.current) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const rect = rootRef.current.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
    setAngles({ rx: -ny * tilt, ry: nx * tilt });
  };

  const handleLeave = () => {
    setAngles({ rx: 0, ry: 0 });
  };

  const handleClick = () => {
    if (!clickable) return;
    setZapped(true);
    setLit((prev) => !prev);
    window.setTimeout(() => setZapped(false), 180);
  };

  const glowScale = Math.max(0, glow);

  return (
    <div
      ref={rootRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={handleClick}
      role={clickable ? 'button' : 'img'}
      tabIndex={clickable ? 0 : undefined}
      onKeyDown={clickable ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleClick(); } } : undefined}
      aria-label={text}
      className={`relative inline-flex items-center justify-center select-none rounded-[20px] px-7 py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
        clickable ? 'cursor-pointer' : ''
      } ${glass ? 'border border-[#262626] bg-[#0A0A0A]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]' : ''} ${className}`.trim()}
      style={{ perspective: '900px', ...style }}
    >
      <span
        className="inline-flex whitespace-pre leading-none transition-transform duration-150 ease-out"
        style={{
          fontSize,
          fontWeight,
          letterSpacing,
          transform: `rotateX(${angles.rx.toFixed(2)}deg) rotateY(${angles.ry.toFixed(2)}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {chars.map((char, index) => {
          const factor = lit ? (pulseMap[index] ?? 1) : 0.16;
          const active = lit && !zapped;
          return (
            <span
              key={`${char}-${index}`}
              className="inline-block transition-opacity duration-75"
              style={{
                opacity: factor,
                color: lit ? '#FFFFFF' : '#525252',
                textShadow: active
                  ? `0 0 ${(4 * glowScale).toFixed(1)}px rgba(255,255,255,0.9), 0 0 ${(12 * glowScale).toFixed(1)}px ${color}, 0 0 ${(28 * glowScale).toFixed(1)}px ${color}`
                  : 'none',
              }}
            >
              {char}
            </span>
          );
        })}
      </span>
    </div>
  );
}
