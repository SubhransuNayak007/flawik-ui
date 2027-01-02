import React, { useId } from 'react';

export interface ElectricBorderButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export default function ElectricBorderButton({
  children,
  className = '',
  ...props
}: ElectricBorderButtonProps) {
  const filterId = `eb-${useId().replace(/:/g, '')}`;

  return (
    <button
      type="button"
      className={`group relative inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--surface)] px-6 py-3 text-[14px] font-semibold text-[var(--text-primary)] outline-none transition-transform active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] ${className}`}
      {...props}
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[2px] h-[calc(100%+4px)] w-[calc(100%+4px)] overflow-visible"
      >
        <defs>
          <filter id={filterId} x="-15%" y="-15%" width="130%" height="130%">
            <feTurbulence
              type="turbulence"
              baseFrequency="0.035"
              numOctaves="2"
              seed="4"
              result="noise"
            >
              <animate
                attributeName="baseFrequency"
                values="0.035;0.055;0.035"
                dur="3.6s"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.6" />
          </filter>
        </defs>
        <rect
          x="1.5"
          y="1.5"
          width="calc(100% - 3px)"
          height="calc(100% - 3px)"
          rx="16"
          fill="none"
          stroke="var(--border-strong)"
          strokeWidth="1.2"
        />
        <rect
          x="1.5"
          y="1.5"
          width="calc(100% - 3px)"
          height="calc(100% - 3px)"
          rx="16"
          fill="none"
          stroke="var(--component-accent, #007aff)"
          strokeWidth="1.8"
          strokeOpacity="0.9"
          filter={`url(#${filterId})`}
          className="opacity-70 transition-opacity duration-200 group-hover:opacity-100"
        />
      </svg>
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
