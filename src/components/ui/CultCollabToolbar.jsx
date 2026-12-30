import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Hand, MessageSquare, MousePointer2, PenTool, ZoomIn } from 'lucide-react';

const TOOLS = [
  { id: 'select', label: 'Select', icon: MousePointer2 },
  { id: 'pan', label: 'Pan', icon: Hand },
  { id: 'draw', label: 'Draw', icon: PenTool },
  { id: 'comment', label: 'Comment', icon: MessageSquare },
  { id: 'zoom', label: 'Zoom', icon: ZoomIn },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * CultCollabToolbar — floating collaborative canvas toolbar with shared
 * layoutId spring tool highlight, collaborator badges, and live tool readout.
 * Inspired by nolly-studio/cult-ui (MIT).
 */
export default function CultCollabToolbar({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [tool, setTool] = useState('select');
  const [comments, setComments] = useState(3);

  const handleSelect = (id) => {
    setTool(id);
    if (id === 'comment') setComments((c) => c + 1);
  };

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      <div className="flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] p-1.5 shadow-xl">
        {TOOLS.map(({ id, label, icon: Icon }) => {
          const active = tool === id;
          return (
            <button
              key={id}
              type="button"
              aria-label={label}
              aria-pressed={active}
              onClick={() => handleSelect(id)}
              className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
                active ? 'text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              } ${FOCUS}`}
            >
              {active && (
                <motion.span
                  layoutId="cultCollabPill"
                  transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 440, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full bg-[var(--component-accent-fill)]"
                />
              )}
              <Icon className="h-4 w-4" />
            </button>
          );
        })}

        <span aria-hidden="true" className="mx-1 h-6 w-px bg-[var(--border)]" />

        <div className="flex -space-x-2 pr-1">
          {['MI', 'CL', 'JU'].map((m, i) => (
            <span
              key={m}
              className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-[var(--surface)] font-mono text-[10px] font-semibold ${
                i === 0 ? 'bg-[#0A0A0A] text-white' : i === 1 ? 'bg-[#0071EB] text-white' : 'bg-[#E5E5E5] text-[#0A0A0A]'
              }`}
            >
              {m}
            </span>
          ))}
        </div>
      </div>

      <p className="font-mono text-[11px] tabular-nums text-[var(--text-secondary)]">
        Tool: {tool}, {comments} pinned notes
      </p>
    </div>
  );
}
