import React, { useState } from 'react';
import { Reorder } from 'framer-motion';
import { GripVertical, LayoutGrid, List } from 'lucide-react';
import PhoneFrame from './PhoneFrame';

const INITIAL = [
  { id: 'a', title: 'Alpha', detail: 'Item 01' },
  { id: 'b', title: 'Bravo', detail: 'Item 02' },
  { id: 'c', title: 'Charlie', detail: 'Item 03' },
  { id: 'd', title: 'Delta', detail: 'Item 04' },
];

/**
 * Interactive twin for Calvin-LL/Reorderable (Jetpack Compose / KMP):
 * smooth drag-and-drop reordering for LazyColumn lists & LazyVerticalGrid views.
 */
export default function ReorderableGridListTwin({ platform = 'android', dark = false }) {
  const [items, setItems] = useState(INITIAL);
  const [mode, setMode] = useState('list');
  const isIos = platform === 'ios';

  return (
    <PhoneFrame platform={platform} dark={dark} title="Reorderable">
      <div className="flex h-full flex-col gap-2.5 px-3.5 pb-4 pt-1">
        <div className="flex items-center justify-between">
          <span className="text-[11px] text-[var(--m-muted)]">Drag to reorder</span>
          <div className="inline-flex rounded-full border border-[var(--m-border)] bg-[var(--m-surface)] p-0.5">
            {[
              { id: 'list', Icon: List, label: 'List view' },
              { id: 'grid', Icon: LayoutGrid, label: 'Grid view' },
            ].map(({ id, Icon, label }) => (
              <button
                key={id}
                type="button"
                aria-label={label}
                onClick={() => setMode(id)}
                className="flex h-6 w-7 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
                style={{
                  backgroundColor: mode === id ? 'var(--m-accent-fill)' : 'transparent',
                  color: mode === id ? 'var(--neutral-0)' : 'var(--m-muted)',
                }}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>

        <Reorder.Group
          axis="y"
          values={items}
          onReorder={setItems}
          className={mode === 'grid' ? 'grid grid-cols-2 gap-2' : 'flex flex-col gap-2'}
        >
          {items.map((item) => (
            <Reorder.Item
              key={item.id}
              value={item}
              className={`flex cursor-grab items-center justify-between border border-[var(--m-border)] bg-[var(--m-surface)] px-3 py-2.5 active:cursor-grabbing active:shadow-[var(--shadow-lg)] ${
                isIos ? 'rounded-2xl' : 'rounded-xl'
              } ${mode === 'grid' ? 'h-24 flex-col items-start justify-between' : ''}`}
            >
              <div className="min-w-0">
                <p className="truncate text-[12.5px] font-semibold">{item.title}</p>
                <p className="text-[10.5px] text-[var(--m-muted)]">{item.detail}</p>
              </div>
              <GripVertical className="h-4 w-4 shrink-0 text-[var(--m-muted)]" aria-hidden="true" />
            </Reorder.Item>
          ))}
        </Reorder.Group>
      </div>
    </PhoneFrame>
  );
}
