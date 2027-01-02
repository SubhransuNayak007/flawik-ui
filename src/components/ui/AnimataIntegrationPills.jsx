import React from 'react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

const TAGS = [
  { name: 'Feline Lore', highlight: false },
  { name: 'RSS Feed', highlight: true },
  { name: 'Reading Log', highlight: false },
  { name: 'Bookmarks', highlight: false },
  { name: 'Archive', highlight: false },
  { name: 'Shelf Index', highlight: false },
  { name: 'Catalog', highlight: true },
  { name: 'Quiet Room', highlight: false },
  { name: 'Field Notes', highlight: false },
  { name: 'Tabby Guide', highlight: false },
  { name: 'Library API', highlight: true },
  { name: 'Essays', highlight: false },
];

/**
 * AnimataIntegrationPills — pill cloud that dims secondary tags and highlights active ones on hover.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataIntegrationPills({ tags = TAGS, className }) {
  return (
    <div
      className={cn(
        'group/pills flex w-[400px] max-w-full flex-wrap justify-center gap-2 rounded-3xl border border-[var(--border)] bg-[var(--sunken)] p-6 shadow-md transition-colors duration-300 ease-in-out hover:bg-[var(--surface)]',
        className,
      )}
    >
      {tags.map((tag) => (
        <div
          key={tag.name}
          className={cn(
            'cursor-pointer rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-sm font-medium text-[var(--text-primary)] transition-[transform,color,border-color,opacity] duration-300 ease-in-out',
            tag.highlight
              ? 'font-semibold group-hover/pills:border-[var(--component-accent)] group-hover/pills:text-[var(--component-accent)]'
              : 'group-hover/pills:scale-90 group-hover/pills:text-[var(--text-subtle)]',
          )}
        >
          {tag.name}
        </div>
      ))}
    </div>
  );
}
