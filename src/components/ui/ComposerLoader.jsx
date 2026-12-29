import React, { useEffect, useId, useRef, useState } from 'react';

/**
 * Animated light band orbiting a rounded pill or composer surface.
 * Uses Flawik's monochrome + blue accent palette and SVG-native blur so
 * Safari and Chromium render the glow identically.
 */
export default function ComposerLoader({
  children,
  active = true,
  speed = 4.2,
  intensity = 0.85,
  bloom = 14,
  arc = 110,
  radius,
  line = 2.2,
  className = '',
}) {
  const gradientId = `fw-cl-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const clipRef = useRef(null);
  const [box, setBox] = useState({ w: 420, h: 56 });

  useEffect(() => {
    const el = clipRef.current;
    if (!el) return undefined;
    const observer = new ResizeObserver(() => {
      setBox({ w: Math.max(1, el.clientWidth), h: Math.max(1, el.clientHeight) });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const rx = radius ?? box.h / 2;
  const cornerRadius = radius ?? 9999;
  const band = (arc / 360) * 100;

  return (
    <div className={`relative ${className}`}>
      <style>{css}</style>
      <span
        aria-hidden="true"
        className="absolute inset-0 border border-[var(--border)] bg-[var(--surface)] shadow-[0_6px_24px_-14px_rgba(0,0,0,0.22)]"
        style={{ borderRadius: cornerRadius }}
      />
      <span
        ref={clipRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          borderRadius: cornerRadius,
          opacity: active ? 1 : 0,
          transition: 'opacity 420ms ease',
        }}
      >
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${box.w} ${box.h}`}
          preserveAspectRatio="none"
          style={{ opacity: intensity }}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--component-accent,#007aff)" stopOpacity="0.15" />
              <stop offset="45%" stopColor="var(--component-accent,#007aff)" />
              <stop offset="78%" stopColor="var(--text-primary)" stopOpacity="0.7" />
              <stop offset="100%" stopColor="var(--component-accent,#007aff)" stopOpacity="0.2" />
            </linearGradient>
            <filter id={`${gradientId}-wide`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="10" />
            </filter>
            <filter id={`${gradientId}-tight`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3.5" />
            </filter>
          </defs>
          {bloom > 0 && (
            <rect
              x="0"
              y="0"
              width={box.w}
              height={box.h}
              rx={rx}
              pathLength={100}
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeWidth={bloom * 1.4}
              strokeLinecap="round"
              strokeDasharray={`${band * 0.88} ${100 - band * 0.88}`}
              filter={`url(#${gradientId}-wide)`}
              className="fw-cl-dash"
              style={{ opacity: 0.35, animationDuration: `${speed}s` }}
            />
          )}
          <rect
            x="0"
            y="0"
            width={box.w}
            height={box.h}
            rx={rx}
            pathLength={100}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth={line * 2.8}
            strokeLinecap="round"
            strokeDasharray={`${band * 0.94} ${100 - band * 0.94}`}
            filter={`url(#${gradientId}-tight)`}
            className="fw-cl-dash"
            style={{ opacity: 0.65, animationDuration: `${speed}s` }}
          />
          <rect
            x="0"
            y="0"
            width={box.w}
            height={box.h}
            rx={rx}
            pathLength={100}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth={line}
            strokeLinecap="round"
            strokeDasharray={`${band} ${100 - band}`}
            className="fw-cl-dash"
            style={{ animationDuration: `${speed}s` }}
          />
        </svg>
      </span>
      <div className="relative">{children}</div>
    </div>
  );
}

const css = `
@keyframes fw-cl-orbit {
  from { stroke-dashoffset: 0; }
  to { stroke-dashoffset: -100; }
}
.fw-cl-dash { animation: fw-cl-orbit 4.2s linear infinite; }
@media (prefers-reduced-motion: reduce) {
  .fw-cl-dash { animation: none; }
}
`;
