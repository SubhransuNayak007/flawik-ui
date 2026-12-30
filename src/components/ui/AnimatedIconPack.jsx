import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Bell, Heart, RefreshCw, Send, Bookmark, Search, Sparkles, Trash2, Copy, Check,
  Plus, Download, Upload, Edit3, Lock, Unlock, Star, ThumbsUp, Share2, Pin,
  Play, Pause, Volume2, VolumeX, Mic, Camera, Music, Radio, Headphones, SkipForward,
  ArrowRight, ArrowUp, ChevronDown, Compass, Home, Menu, ExternalLink, MapPin, Navigation, Globe,
  AlertCircle, ShieldCheck, Zap, Flame, Sun, Moon, Wifi, BatteryCharging,
} from 'lucide-react';

/**
 * AnimatedIconPack — 48 interactive animated Lucide React icons with category
 * tabs and Hover/Click trigger toggle. Inspired by pqoqubbw/icons (MIT) and
 * Avijit07x/animateicons (MIT).
 */
const CATS = ['All', 'Actions', 'Media', 'Navigation', 'Status'];

const WOBBLE = { rest: { rotate: 0 }, active: { rotate: [0, -14, 14, -8, 6, 0] } };
const BOUNCE = { rest: { scale: 1 }, active: { scale: [1, 1.24, 0.94, 1.1, 1] } };
const SPIN = { rest: { rotate: 0 }, active: { rotate: 360 } };
const NUDGE_R = { rest: { x: 0 }, active: { x: [0, 4, -1, 0] } };
const NUDGE_U = { rest: { y: 0 }, active: { y: [0, -4, 1, 0] } };
const NUDGE_D = { rest: { y: 0 }, active: { y: [0, 4, -1, 0] } };
const POP_TILT = { rest: { rotate: 0, scale: 1 }, active: { rotate: [0, 12, -10, 0], scale: [1, 1.18, 1] } };
const LIFT = { rest: { y: 0, scale: 1 }, active: { y: [0, -3, 0], scale: [1, 1.12, 1] } };

const ICONS = [
  // Actions (16)
  { id: 'bell', label: 'Bell', cat: 'Actions', Icon: Bell, variants: WOBBLE },
  { id: 'heart', label: 'Heart', cat: 'Actions', Icon: Heart, variants: BOUNCE },
  { id: 'refresh', label: 'Refresh', cat: 'Actions', Icon: RefreshCw, variants: SPIN },
  { id: 'send', label: 'Send', cat: 'Actions', Icon: Send, variants: NUDGE_R },
  { id: 'bookmark', label: 'Bookmark', cat: 'Actions', Icon: Bookmark, variants: LIFT },
  { id: 'search', label: 'Search', cat: 'Actions', Icon: Search, variants: POP_TILT },
  { id: 'sparkles', label: 'Sparkles', cat: 'Actions', Icon: Sparkles, variants: POP_TILT },
  { id: 'trash', label: 'Trash', cat: 'Actions', Icon: Trash2, variants: WOBBLE },
  { id: 'copy', label: 'Copy', cat: 'Actions', Icon: Copy, variants: LIFT },
  { id: 'check', label: 'Check', cat: 'Actions', Icon: Check, variants: BOUNCE },
  { id: 'plus', label: 'Plus', cat: 'Actions', Icon: Plus, variants: SPIN },
  { id: 'download', label: 'Download', cat: 'Actions', Icon: Download, variants: NUDGE_D },
  { id: 'upload', label: 'Upload', cat: 'Actions', Icon: Upload, variants: NUDGE_U },
  { id: 'edit', label: 'Edit', cat: 'Actions', Icon: Edit3, variants: WOBBLE },
  { id: 'lock', label: 'Lock', cat: 'Actions', Icon: Lock, variants: WOBBLE },
  { id: 'unlock', label: 'Unlock', cat: 'Actions', Icon: Unlock, variants: LIFT },
  // Media (10)
  { id: 'play', label: 'Play', cat: 'Media', Icon: Play, variants: NUDGE_R },
  { id: 'pause', label: 'Pause', cat: 'Media', Icon: Pause, variants: BOUNCE },
  { id: 'volume', label: 'Volume', cat: 'Media', Icon: Volume2, variants: BOUNCE },
  { id: 'mute', label: 'Mute', cat: 'Media', Icon: VolumeX, variants: WOBBLE },
  { id: 'mic', label: 'Mic', cat: 'Media', Icon: Mic, variants: LIFT },
  { id: 'camera', label: 'Camera', cat: 'Media', Icon: Camera, variants: BOUNCE },
  { id: 'music', label: 'Music', cat: 'Media', Icon: Music, variants: WOBBLE },
  { id: 'radio', label: 'Radio', cat: 'Media', Icon: Radio, variants: POP_TILT },
  { id: 'headphones', label: 'Audio', cat: 'Media', Icon: Headphones, variants: LIFT },
  { id: 'skip', label: 'Skip', cat: 'Media', Icon: SkipForward, variants: NUDGE_R },
  // Navigation (10)
  { id: 'right', label: 'Next', cat: 'Navigation', Icon: ArrowRight, variants: NUDGE_R },
  { id: 'up', label: 'Top', cat: 'Navigation', Icon: ArrowUp, variants: NUDGE_U },
  { id: 'chevron', label: 'Expand', cat: 'Navigation', Icon: ChevronDown, variants: NUDGE_D },
  { id: 'compass', label: 'Compass', cat: 'Navigation', Icon: Compass, variants: SPIN },
  { id: 'home', label: 'Home', cat: 'Navigation', Icon: Home, variants: LIFT },
  { id: 'menu', label: 'Menu', cat: 'Navigation', Icon: Menu, variants: BOUNCE },
  { id: 'external', label: 'Open', cat: 'Navigation', Icon: ExternalLink, variants: NUDGE_U },
  { id: 'pin', label: 'Map Pin', cat: 'Navigation', Icon: MapPin, variants: NUDGE_D },
  { id: 'nav', label: 'Route', cat: 'Navigation', Icon: Navigation, variants: POP_TILT },
  { id: 'globe', label: 'Globe', cat: 'Navigation', Icon: Globe, variants: SPIN },
  // Status (12)
  { id: 'star', label: 'Star', cat: 'Status', Icon: Star, variants: POP_TILT },
  { id: 'like', label: 'Like', cat: 'Status', Icon: ThumbsUp, variants: LIFT },
  { id: 'share', label: 'Share', cat: 'Status', Icon: Share2, variants: NUDGE_R },
  { id: 'thumbtack', label: 'Pin', cat: 'Status', Icon: Pin, variants: WOBBLE },
  { id: 'alert', label: 'Alert', cat: 'Status', Icon: AlertCircle, variants: WOBBLE },
  { id: 'shield', label: 'Verified', cat: 'Status', Icon: ShieldCheck, variants: BOUNCE },
  { id: 'zap', label: 'Bolt', cat: 'Status', Icon: Zap, variants: POP_TILT },
  { id: 'flame', label: 'Hot', cat: 'Status', Icon: Flame, variants: LIFT },
  { id: 'sun', label: 'Light', cat: 'Status', Icon: Sun, variants: SPIN },
  { id: 'moon', label: 'Dark', cat: 'Status', Icon: Moon, variants: WOBBLE },
  { id: 'wifi', label: 'Signal', cat: 'Status', Icon: Wifi, variants: BOUNCE },
  { id: 'battery', label: 'Charge', cat: 'Status', Icon: BatteryCharging, variants: LIFT },
];

export default function AnimatedIconPack({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [cat, setCat] = useState('All');
  const [mode, setMode] = useState('hover');
  const [activeId, setActiveId] = useState(null);

  const visible = useMemo(
    () => (cat === 'All' ? ICONS : ICONS.filter((item) => item.cat === cat)),
    [cat]
  );

  const triggerClick = (id) => {
    setActiveId(id);
    if (mode === 'click') {
      window.setTimeout(() => setActiveId((cur) => (cur === id ? null : cur)), 600);
    }
  };

  return (
    <div className={`w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          {CATS.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] ${
                cat === c
                  ? 'bg-[var(--component-accent-fill)] text-white'
                  : 'bg-[var(--sunken)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1 rounded-lg bg-[var(--sunken)] p-0.5">
          {['hover', 'click'].map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
              className={`rounded-md px-2 py-0.5 text-[11px] font-semibold capitalize focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] ${
                mode === m ? 'bg-[var(--surface)] text-[var(--text-primary)] shadow-xs' : 'text-[var(--text-secondary)]'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="grid max-h-[260px] grid-cols-6 gap-2 overflow-y-auto pr-1 sm:grid-cols-8">
        {visible.map(({ id, label, Icon, variants }) => {
          const isAct = activeId === id;
          return (
            <button
              key={id}
              type="button"
              aria-label={label}
              title={label}
              onMouseEnter={() => mode === 'hover' && setActiveId(id)}
              onMouseLeave={() => mode === 'hover' && setActiveId(null)}
              onClick={() => triggerClick(id)}
              className={`flex h-11 items-center justify-center rounded-xl border transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent)] ${
                isAct
                  ? 'border-[var(--component-accent)] bg-[var(--component-accent)]/10 text-[var(--component-accent)]'
                  : 'border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
              }`}
            >
              <motion.span
                variants={variants}
                initial="rest"
                animate={reduceMotion ? 'rest' : isAct ? 'active' : 'rest'}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </motion.span>
            </button>
          );
        })}
      </div>
      <p className="mt-2.5 text-center text-[11px] text-[var(--text-secondary)]">
        Showing {visible.length} of {ICONS.length} animated icons
      </p>
    </div>
  );
}
