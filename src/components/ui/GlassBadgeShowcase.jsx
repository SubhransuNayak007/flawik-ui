import React, { useState } from 'react';
import GlassBadge from './GlassBadge';
import GlassButton from './GlassButton';

const INITIAL = ['Tabby', 'Tuxedo', 'Calico', 'Nap pro', 'Sunbeam'];

export default function GlassBadgeShowcase() {
  const [tags, setTags] = useState(INITIAL);
  const [selected, setSelected] = useState('Tabby');

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-4">
      <div className="flex max-w-[380px] flex-wrap items-center justify-center gap-2 rounded-[26px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_12px_32px_-20px_rgba(0,0,0,0.2)]">
        {tags.map((tag) => (
          <GlassBadge
            key={tag}
            label={tag}
            active={selected === tag}
            onClick={() => setSelected(tag)}
            onRemove={() => setTags((prev) => prev.filter((t) => t !== tag))}
          />
        ))}
      </div>
      {tags.length < INITIAL.length && (
        <GlassButton variant="subtle" size="sm" onClick={() => setTags(INITIAL)}>
          Restore chips
        </GlassButton>
      )}
    </div>
  );
}
