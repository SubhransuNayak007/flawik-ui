import React, { useState } from 'react';

const DEFAULT_OBJECTS = [
  { id: 'cat', label: 'Moon Cat', box: [26, 20, 48, 58], note: 'Resting calmly in low moonlight.' },
  { id: 'ears', label: 'Alert Ears', box: [36, 14, 24, 16], note: 'Listening for quiet footsteps.' },
  { id: 'sill', label: 'Window Frame', box: [10, 68, 80, 24], note: 'Cool stone sill facing east.' },
];

/**
 * KokonutAiVision — image inspection card with interactive bounding-box overlays and linked captions.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiVision({
  src = '/images/cats/moon-cat.jpg',
  alt = 'Moon cat resting on a stone sill',
  objects = DEFAULT_OBJECTS,
  className = '',
}) {
  const [activeId, setActiveId] = useState(objects[0]?.id);
  const activeObj = objects.find((o) => o.id === activeId) || objects[0];

  return (
    <div className={`w-full max-w-[340px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] ${className}`}>
      <div className="relative aspect-[4/3] w-full bg-neutral-950">
        <img src={src} alt={alt} className="h-full w-full object-cover" />
        {objects.map((obj) => {
          const [x, y, w, h] = obj.box;
          const isHot = obj.id === activeId;
          return (
            <button
              key={obj.id}
              type="button"
              onClick={() => setActiveId(obj.id)}
              onMouseEnter={() => setActiveId(obj.id)}
              aria-label={`Inspect ${obj.label}`}
              style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }}
              className={`absolute cursor-pointer rounded-lg border-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                isHot
                  ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent,#007aff)]/15'
                  : 'border-white/45 hover:border-white/80'
              }`}
            >
              {isHot && (
                <span className="absolute -top-6 left-0 rounded bg-[var(--component-accent-fill,#0071eb)] px-1.5 py-0.5 text-[10px] font-semibold text-white whitespace-nowrap">
                  {obj.label}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="p-3.5">
        <div className="flex flex-wrap gap-1.5">
          {objects.map((obj) => (
            <button
              key={obj.id}
              type="button"
              onClick={() => setActiveId(obj.id)}
              className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                obj.id === activeId
                  ? 'bg-[var(--component-accent-fill,#0071eb)] text-white'
                  : 'bg-[var(--sunken)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {obj.label}
            </button>
          ))}
        </div>
        <p className="mt-2 text-[12px] text-[var(--text-secondary)]">{activeObj?.note}</p>
      </div>
    </div>
  );
}
