// Adapted from Lightswind UI (https://github.com/codingstella/Lightswind-UI-Library, MIT)
import React, { useState } from 'react';
import { cn } from './lw/cn';

export function LiquidSurface({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  const [pos, setPos] = useState({ x: 50, y: 50 });

  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({
          x: ((e.clientX - r.left) / Math.max(1, r.width)) * 100,
          y: ((e.clientY - r.top) / Math.max(1, r.height)) * 100,
        });
      }}
      className={cn(
        'relative overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)]/75 p-6 backdrop-blur-xl',
        className
      )}
      style={{
        backgroundImage: `radial-gradient(circle at ${pos.x}% ${pos.y}%, rgba(0, 122, 255, 0.14), transparent 55%)`,
      }}
    >
      <div className="relative z-10">
        {children ?? (
          <div>
            <p className="text-[16px] font-semibold text-[var(--text-primary)]">Liquid Surface</p>
            <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
              Move the cursor across the pane to bend the specular sheen.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default LiquidSurface;
