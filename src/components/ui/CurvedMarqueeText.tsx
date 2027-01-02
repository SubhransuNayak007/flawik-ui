import React, { useEffect, useId, useRef, useState } from 'react';

export interface CurvedMarqueeTextProps {
  text?: string;
  curveHeight?: number;
  speed?: number;
  interactive?: boolean;
  className?: string;
}

export default function CurvedMarqueeText({
  text = 'Flawik component craft for calm cats and clean interfaces',
  curveHeight = 72,
  speed = 42,
  interactive = true,
  className = '',
}: CurvedMarqueeTextProps) {
  const pathId = useId().replace(/:/g, '');
  const textRef = useRef<SVGTextPathElement>(null);
  const offsetRef = useRef(0);
  const velocityRef = useRef(-speed);
  const dragRef = useRef<{ active: boolean; lastX: number; lastT: number }>({
    active: false,
    lastX: 0,
    lastT: 0,
  });
  const [dragging, setDragging] = useState(false);

  const repeated = `${text}   ${text}   ${text}   ${text}   `;
  const pathD = `M -120 ${120 - curveHeight * 0.25} Q 400 ${120 + curveHeight} 920 ${120 - curveHeight * 0.25}`;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      if (textRef.current) textRef.current.setAttribute('startOffset', '0px');
      return;
    }

    let raf = 0;
    let last = performance.now();

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!dragRef.current.active) {
        velocityRef.current += (-speed - velocityRef.current) * Math.min(1, dt * 3);
        offsetRef.current += velocityRef.current * dt;
      }

      if (offsetRef.current < -900) offsetRef.current += 900;
      if (offsetRef.current > 0) offsetRef.current -= 900;

      if (textRef.current) {
        textRef.current.setAttribute('startOffset', `${offsetRef.current.toFixed(1)}px`);
      }
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [speed]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { active: true, lastX: e.clientX, lastT: performance.now() };
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const now = performance.now();
    const dx = e.clientX - dragRef.current.lastX;
    const dt = Math.max(0.008, (now - dragRef.current.lastT) / 1000);
    offsetRef.current += dx * 1.4;
    velocityRef.current = (dx * 1.4) / dt;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastT = now;
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
    setDragging(false);
  };

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      role="region"
      aria-label={text}
      className={`w-full overflow-x-clip select-none touch-none ${interactive ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : ''} ${className}`}
    >
      <svg viewBox="0 0 800 220" className="block h-auto w-full" aria-hidden="true">
        <defs>
          <path id={pathId} d={pathD} fill="none" />
        </defs>
        <path
          d={pathD}
          fill="none"
          stroke="var(--border)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <text
          fill="var(--text-primary)"
          fontSize="36"
          fontWeight="600"
          letterSpacing="-0.03em"
        >
          <textPath ref={textRef} href={`#${pathId}`} startOffset="0px">
            {repeated}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
