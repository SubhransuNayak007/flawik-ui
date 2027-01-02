import React, { useEffect, useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Cat, Layers, X } from 'lucide-react';

export interface GalleryEntry {
  id: string;
  title: string;
  subtitle: string;
  body: string;
  tag: string;
  icon: React.ElementType;
}

export interface ExpandableGalleryCardProps {
  entries?: GalleryEntry[];
  className?: string;
}

const DEFAULT_ENTRIES: GalleryEntry[] = [
  {
    id: 'tokens',
    title: 'Neutral Ramp',
    subtitle: 'Pure greyscale from 0 to 1000',
    body: 'Every Flawik component pulls from identical neutral tokens so surfaces invert cleanly across light and dark mode with zero tint drift.',
    tag: 'Tokens',
    icon: Layers,
  },
  {
    id: 'cats',
    title: 'Cat Copy Spec',
    subtitle: 'Sample copy without filler',
    body: 'All demonstrations draw from library craft and curious cats rather than generic billing dashboards or travel itineraries.',
    tag: 'Editorial',
    icon: Cat,
  },
  {
    id: 'recipes',
    title: 'Build Recipes',
    subtitle: 'Constructive prompts from scratch',
    body: 'Each entry documents its exact mechanics, easing curves, and edge cases so an agent or developer can rebuild it cleanly.',
    tag: 'Docs',
    icon: BookOpen,
  },
];

export default function ExpandableGalleryCard({
  entries = DEFAULT_ENTRIES,
  className = '',
}: ExpandableGalleryCardProps) {
  const scope = useId();
  const [selected, setSelected] = useState<GalleryEntry | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className={`relative w-full max-w-md ${className}`}>
      <div className="flex flex-col gap-2">
        {entries.map((entry) => {
          const Icon = entry.icon;
          return (
            <motion.button
              key={entry.id}
              type="button"
              layoutId={`eg-card-${scope}-${entry.id}`}
              onClick={() => setSelected(entry)}
              className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-left outline-none transition-colors hover:border-[var(--border-strong)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--sunken)] text-[var(--text-primary)]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-semibold text-[var(--text-primary)]">
                    {entry.title}
                  </p>
                  <p className="truncate text-[12px] text-[var(--text-secondary)]">
                    {entry.subtitle}
                  </p>
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-[var(--sunken)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-secondary)]">
                {entry.tag}
              </span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="absolute inset-0 z-30 flex items-center justify-center rounded-2xl bg-[var(--bg)]/80 p-3 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
              layoutId={`eg-card-${scope}-${selected.id}`}
              onClick={(e) => e.stopPropagation()}
              className="w-full rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-5 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-semibold text-[var(--component-accent,#007aff)]">
                    {selected.tag}
                  </span>
                  <h4 className="mt-0.5 text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                    {selected.title}
                  </h4>
                </div>
                <button
                  type="button"
                  aria-label="Close detail"
                  onClick={() => setSelected(null)}
                  className="rounded-lg p-1.5 text-[var(--text-secondary)] outline-none hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-3 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                {selected.body}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
