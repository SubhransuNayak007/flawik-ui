import React from 'react';

const cn = (...c) => c.filter(Boolean).join(' ');

const sizePresets = {
  sm: {
    title: 'text-sm md:text-lg',
    background: 'text-2xl md:text-3xl',
  },
  md: {
    title: 'text-base md:text-xl',
    background: 'text-3xl md:text-5xl',
  },
  xl: {
    title: 'text-xl md:text-3xl',
    background: 'text-5xl md:text-7xl',
  },
};

/**
 * AnimataBoldCopy — layered display headline that scales up from a ghosted watermark on hover.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataBoldCopy({
  text = 'Flawik',
  size = 'xl',
  className = '',
  textClassName = '',
  backgroundTextClassName = '',
}) {
  if (!text?.length) return null;

  const preset = size && size in sizePresets ? sizePresets[size] : sizePresets.xl;

  return (
    <div
      className={cn(
        'group/bold relative flex items-center justify-center bg-[var(--surface)] px-4 py-4 md:px-8 md:py-6',
        className,
      )}
    >
      <div
        className={cn(
          'select-none font-semibold uppercase tracking-tight text-[var(--text-primary)]/12 transition-opacity duration-300 group-hover/bold:opacity-40',
          preset.background,
          backgroundTextClassName,
        )}
      >
        {text}
      </div>
      <div
        className={cn(
          'absolute font-semibold uppercase tracking-tight text-[var(--text-primary)] transition-transform duration-300 group-hover/bold:scale-150 motion-reduce:transition-none motion-reduce:group-hover/bold:scale-100',
          preset.title,
          textClassName,
        )}
      >
        {text}
      </div>
    </div>
  );
}
