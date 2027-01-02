import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

export interface SpecularMetalButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export default function SpecularMetalButton({
  children,
  className = '',
  ...props
}: SpecularMetalButtonProps) {
  const [pos, setPos] = useState({ x: 50, y: 20 });

  return (
    <button
      type="button"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({
          x: ((e.clientX - r.left) / r.width) * 100,
          y: ((e.clientY - r.top) / r.height) * 100,
        });
      }}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--neutral-950,#0a0a0a)] px-6 py-3 text-[14px] font-semibold text-white shadow-lg outline-none transition-transform active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] ${className}`}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(95px circle at ${pos.x}% ${pos.y}%, rgba(255,255,255,0.34), transparent 62%), linear-gradient(180deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 48%)`,
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[1px] rounded-full border border-white/15"
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-[var(--component-accent,#4da3ff)]" aria-hidden="true" />
        {children}
      </span>
    </button>
  );
}
