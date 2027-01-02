import React, { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * CultGlowButton — pointer-tracking radial spotlight pill button.
 * Adapted from nolly-studio/cult-ui (MIT) into Flawik's monochrome + blue token system.
 */
export default function CultGlowButton({
  text = 'Browse library',
  href,
  onClick,
  className = '',
}) {
  const [isHovering, setIsHovering] = useState(false);
  const [glowX, setGlowX] = useState(50);
  const btnRef = useRef(null);

  const handleMove = (e) => {
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width) return;
    setGlowX(((e.clientX - rect.left) / rect.width) * 100);
  };

  const inner = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 -z-0 flex w-[180px] items-center justify-center transition-opacity duration-200"
        style={{
          transform: `translateX(calc(${glowX}% - 90px))`,
          opacity: isHovering ? 1 : 0,
        }}
      >
        <span
          className="h-[110px] w-[140px] rounded-full blur-[12px]"
          style={{
            background:
              'radial-gradient(50% 50% at 50% 50%, color-mix(in srgb, var(--component-accent, #007AFF) 38%, transparent) 0%, transparent 72%)',
          }}
        />
      </span>
      <span className="relative z-10">{text}</span>
      <ArrowRight
        className="relative z-10 h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </>
  );

  const cls = `group relative inline-flex h-10 items-center justify-center gap-2 overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-6 text-[13px] font-semibold tracking-tight text-[var(--text-primary)] shadow-sm transition-colors duration-200 hover:border-[var(--component-accent,#007AFF)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${className}`;

  if (href) {
    return (
      <a
        ref={btnRef}
        href={href}
        onClick={onClick}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        onMouseMove={handleMove}
        className={cls}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={onClick}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onMouseMove={handleMove}
      className={cls}
    >
      {inner}
    </button>
  );
}
