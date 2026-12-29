import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';

/**
 * MagneticDock — proximity-magnified floating dock with smooth spring
 * scaling, tooltip labels, and active accent indicator.
 * Adapted from ibelick/motion-primitives (MIT) and magicuidesign/magicui (MIT).
 */
function DockItem({ item, mouseX, active, onSelect, reduceMotion }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const targetSize = useTransform(distance, [-120, 0, 120], [44, 68, 44]);
  const size = useSpring(targetSize, reduceMotion ? { stiffness: 900, damping: 90 } : { mass: 0.12, stiffness: 220, damping: 16 });
  const Icon = item.icon;

  return (
    <div className="relative flex flex-col items-center">
      {hovered && (
        <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11.5px] font-semibold text-[var(--text-primary)] shadow-md">
          {item.label}
        </span>
      )}
      <motion.button
        ref={ref}
        type="button"
        onClick={() => onSelect(item.id)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-label={item.label}
        aria-pressed={active}
        style={{ width: size, height: size }}
        className={`grid cursor-pointer place-items-center rounded-2xl border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
          active
            ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] text-white'
            : 'border-[var(--border)] bg-[var(--elevated)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
        }`}
      >
        <Icon className="h-[46%] w-[46%]" aria-hidden="true" />
      </motion.button>
      <span
        aria-hidden="true"
        className={`mt-1 h-1 w-1 rounded-full transition-opacity ${
          active ? 'bg-[var(--component-accent,#007aff)] opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

export default function MagneticDock({ items = [], activeId, onSelect, className = '' }) {
  const mouseX = useMotionValue(Infinity);
  const reduceMotion = useReducedMotion();

  return (
    <nav
      aria-label="Dock"
      onMouseMove={(e) => {
        if (!reduceMotion) mouseX.set(e.clientX);
      }}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={`inline-flex items-end gap-2.5 rounded-[26px] border border-[var(--border)] bg-[var(--surface)]/90 px-3.5 pb-2 pt-3 backdrop-blur-xl shadow-[0_18px_40px_-20px_rgba(0,0,0,0.35)] ${className}`}
    >
      {items.map((item) => (
        <DockItem
          key={item.id}
          item={item}
          mouseX={mouseX}
          active={activeId === item.id}
          onSelect={onSelect}
          reduceMotion={reduceMotion}
        />
      ))}
    </nav>
  );
}
