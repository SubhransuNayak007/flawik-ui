import React from 'react';

export interface StarOrbitButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  speedSec?: number;
}

export default function StarOrbitButton({
  children,
  speedSec = 4.2,
  className = '',
  ...props
}: StarOrbitButtonProps) {
  return (
    <button
      type="button"
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-full p-[1.5px] outline-none transition-transform active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] ${className}`}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[100%] animate-[spin_var(--orbit-speed)_linear_infinite] motion-reduce:animate-none"
        style={
          {
            '--orbit-speed': `${speedSec}s`,
            background:
              'conic-gradient(from 0deg, transparent 0deg, transparent 250deg, var(--component-accent, #007aff) 300deg, var(--text-primary) 340deg, transparent 360deg)',
          } as React.CSSProperties
        }
      />
      <span className="relative z-10 inline-flex items-center gap-2 rounded-full bg-[var(--surface)] px-6 py-2.5 text-[14px] font-semibold text-[var(--text-primary)] ring-1 ring-inset ring-[var(--border)]">
        {children}
      </span>
    </button>
  );
}
