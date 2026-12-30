import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { Home, Search, Sparkles, Layers, Bookmark, Terminal, Settings } from 'lucide-react';

const APPS = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'search', label: 'Search', Icon: Search },
  { id: 'styles', label: 'Styles', Icon: Sparkles, badge: 3 },
  { id: 'elements', label: 'Elements', Icon: Layers },
  { id: 'saved', label: 'Saved', Icon: Bookmark, badge: 1 },
  { id: 'cli', label: 'Console', Icon: Terminal },
  { id: 'prefs', label: 'Settings', Icon: Settings },
];

function DockIcon({ app, mouseX, active, onLaunch, reduceMotion }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return 150;
    return val - rect.left - rect.width / 2;
  });

  const scaleRaw = useTransform(distance, [-110, 0, 110], [1, 1.52, 1]);
  const liftRaw = useTransform(distance, [-110, 0, 110], [0, -14, 0]);
  const scale = useSpring(scaleRaw, { stiffness: 360, damping: 24, mass: 0.35 });
  const y = useSpring(liftRaw, { stiffness: 360, damping: 24, mass: 0.35 });

  return (
    <div className="relative flex flex-col items-center">
      {hovered && (
        <motion.span
          initial={reduceMotion ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="pointer-events-none absolute -top-10 whitespace-nowrap rounded-lg border border-[var(--border)] bg-neutral-950 px-2.5 py-1 text-[11px] font-semibold text-white shadow-lg"
        >
          {app.label}
        </motion.span>
      )}
      <motion.button
        ref={ref}
        type="button"
        aria-label={app.label}
        aria-pressed={active}
        style={reduceMotion ? undefined : { scale, y }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        onClick={() => onLaunch(app.id)}
        className={`relative flex h-11 w-11 items-center justify-center rounded-2xl border shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)] ${
          active
            ? 'border-[var(--component-accent)] bg-[var(--component-accent-fill)] text-white'
            : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)]'
        }`}
      >
        <app.Icon className="h-5 w-5" aria-hidden="true" />
        {app.badge && !active && (
          <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--component-accent-fill)] px-1 font-mono text-[9px] font-semibold text-white">
            {app.badge}
          </span>
        )}
      </motion.button>
      <span
        aria-hidden="true"
        className={`mt-1.5 h-1 w-1 rounded-full transition-opacity ${
          active ? 'bg-[var(--component-accent)] opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

/**
 * LiquidGlassDockPro — macOS-grade parabolic magnifying dock with spring-tracked
 * pointer distance scaling, floating tooltips, notification badges, and active indicators.
 */
export default function LiquidGlassDockPro({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const mouseX = useMotionValue(Infinity);
  const [active, setActive] = useState('elements');

  return (
    <div className={`flex flex-col items-center gap-4 ${className}`}>
      <div
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="flex items-end gap-2.5 rounded-3xl border border-[var(--border)] bg-[var(--surface)]/75 px-3.5 pb-2 pt-3 shadow-2xl backdrop-blur-xl"
      >
        {APPS.map((app) => (
          <DockIcon
            key={app.id}
            app={app}
            mouseX={mouseX}
            active={active === app.id}
            onLaunch={setActive}
            reduceMotion={reduceMotion}
          />
        ))}
      </div>
      <p className="text-[12px] text-[var(--text-secondary)]">
        Active app: <span className="font-semibold text-[var(--text-primary)]">{APPS.find((a) => a.id === active)?.label}</span>
      </p>
    </div>
  );
}
