import React, { useState } from 'react';
import { Layers, LayoutGrid } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const cn = (...c) => c.filter(Boolean).join(' ');

const DEFAULT_ALBUMS = [
  { id: 1, title: 'Moon Cat Nocturne', artist: 'East Sill', cover: '/images/cats/moon-cat.jpg' },
  { id: 2, title: 'Ceramic Echoes', artist: 'Archive Hall', cover: '/images/arch/vase.jpg' },
  { id: 3, title: 'Quiet Folios', artist: 'Reading Room', cover: '/images/cats/moon-cat.jpg' },
  { id: 4, title: 'Stillness Study', artist: 'West Alcove', cover: '/images/arch/vase.jpg' },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)]';

/**
 * AnimataMusicStackInteraction — interactive 2x2 grid and 3D perspective card-stack switcher.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataMusicStackInteraction({ albums = DEFAULT_ALBUMS, className = '' }) {
  const [isGridView, setIsGridView] = useState(true);
  const reduceMotion = useReducedMotion();

  return (
    <div
      className={cn(
        'relative mx-auto flex h-[340px] w-72 flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--text-primary)] shadow-md',
        className,
      )}
    >
      <div
        className="relative flex-1 overflow-hidden"
        style={isGridView ? undefined : { perspective: '800px' }}
      >
        <motion.div
          layout={!reduceMotion}
          className={cn(
            isGridView ? 'grid grid-cols-2 gap-3' : 'flex h-full items-center justify-center',
          )}
        >
          {albums.map((album, index) => (
            <motion.div
              key={album.id}
              layout={!reduceMotion}
              style={
                isGridView
                  ? undefined
                  : {
                      width: 140,
                      marginLeft: index === 0 ? 0 : -110,
                      transform: `rotateY(12deg) translateZ(${(albums.length - index) * 18}px)`,
                    }
              }
              className="relative aspect-square overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--sunken)] shadow-md"
            >
              <img src={album.cover} alt={album.title} className="size-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-2.5 py-2 text-white">
                <h3 className="truncate text-xs font-semibold leading-tight">{album.title}</h3>
                <p className="truncate text-[10px] text-white/80">{album.artist}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="mt-3 flex justify-center">
        <div className="flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--sunken)] p-1">
          <button
            type="button"
            aria-label="Grid view"
            aria-pressed={isGridView}
            onClick={() => setIsGridView(true)}
            className={cn(
              'flex h-8 w-12 cursor-pointer items-center justify-center rounded-full transition-colors',
              isGridView
                ? 'bg-[var(--component-accent-fill)] text-white'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
              FOCUS,
            )}
          >
            <LayoutGrid className="size-4" />
          </button>
          <button
            type="button"
            aria-label="Stack view"
            aria-pressed={!isGridView}
            onClick={() => setIsGridView(false)}
            className={cn(
              'flex h-8 w-12 cursor-pointer items-center justify-center rounded-full transition-colors',
              !isGridView
                ? 'bg-[var(--component-accent-fill)] text-white'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
              FOCUS,
            )}
          >
            <Layers className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
