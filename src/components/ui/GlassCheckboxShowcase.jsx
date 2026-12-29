import React, { useState } from 'react';
import GlassCheckbox from './GlassCheckbox';

export default function GlassCheckboxShowcase() {
  const [items, setItems] = useState([
    { id: 'bowl', label: 'Refill water fountain', description: 'Fresh cold water', checked: true },
    { id: 'brush', label: 'Brush winter coat', description: 'Evening grooming', checked: false },
    { id: 'toys', label: 'Swap feather wand', description: 'Rotate play shelf', checked: false },
  ]);

  const toggle = (id) =>
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, checked: !it.checked } : it)));

  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <div className="flex w-full max-w-[340px] flex-col gap-1 rounded-[26px] border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[0_12px_32px_-20px_rgba(0,0,0,0.2)]">
        {items.map((it) => (
          <GlassCheckbox
            key={it.id}
            checked={it.checked}
            onChange={() => toggle(it.id)}
            label={it.label}
            description={it.description}
          />
        ))}
      </div>
    </div>
  );
}
