import React from 'react';

const MEMBERS = [
  { name: 'Miso', role: 'Window patrol' },
  { name: 'Nori', role: 'Blanket tester' },
  { name: 'Oat', role: 'Treat inspector' },
  { name: 'Biscuit', role: 'Sunbeam scout' },
];

/**
 * AvatarStack — overlapping monochrome member avatars revealing names on hover/focus.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function AvatarStack({ extra = 5 }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex items-center -space-x-2.5">
        {MEMBERS.map((m, i) => (
          <div
            key={m.name}
            title={`${m.name} (${m.role})`}
            className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[var(--surface)] text-[13px] font-semibold transition-transform hover:-translate-y-1 hover:z-20"
            style={{
              backgroundColor: i === 0 ? 'var(--component-accent-fill)' : 'var(--sunken)',
              color: i === 0 ? '#FFFFFF' : 'var(--text-primary)',
            }}
          >
            {m.name[0]}
          </div>
        ))}
        <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[var(--surface)] bg-neutral-900 text-[12px] font-semibold text-white dark:bg-neutral-100 dark:text-neutral-900">
          +{extra}
        </div>
      </div>
      <p className="text-[12px] text-[var(--text-secondary)]">Hover avatars for roles</p>
    </div>
  );
}
