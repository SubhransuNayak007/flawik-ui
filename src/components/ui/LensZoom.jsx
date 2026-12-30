import React, { useState } from 'react';

/**
 * LensZoom — circular optical loupe magnifying content directly beneath the pointer.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function LensZoom({ zoom = 1.6, size = 108, children, className = '' }) {
  const [state, setState] = useState({ x: 0, y: 0, w: 330, h: 160, active: false });

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setState({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      w: rect.width,
      h: rect.height,
      active: true,
    });
  };

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={() => setState((s) => ({ ...s, active: false }))}
      className={`relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] select-none ${className}`}
    >
      {children}
      {state.active && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute overflow-hidden rounded-full border-2 border-[var(--component-accent)] bg-[var(--surface)] shadow-xl"
          style={{
            width: size,
            height: size,
            left: state.x - size / 2,
            top: state.y - size / 2,
          }}
        >
          <div
            style={{
              width: state.w,
              height: state.h,
              transform: `scale(${zoom})`,
              transformOrigin: `${state.x}px ${state.y}px`,
              marginLeft: -(state.x - size / 2),
              marginTop: -(state.y - size / 2),
            }}
          >
            {children}
          </div>
        </div>
      )}
    </div>
  );
}
