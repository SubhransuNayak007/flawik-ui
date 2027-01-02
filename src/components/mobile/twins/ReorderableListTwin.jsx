import React, { useState } from 'react';
import { Reorder } from 'framer-motion';
import { GripVertical, Check } from 'lucide-react';
import PhoneFrame from './PhoneFrame';

const INITIAL_ITEMS = [
  { id: '1', title: 'Sort cat bookmarks', detail: 'Reading list' },
  { id: '2', title: 'Export DTCG tokens', detail: 'iOS & M3' },
  { id: '3', title: 'Test spring detents', detail: 'Sheet physics' },
  { id: '4', title: 'Check contrast ratios', detail: 'WCAG AA' },
];

/**
 * Interactive drag-to-reorder mobile list twin.
 * Models `Calvin-LL/Reorderable` (Compose) and SwiftUI List `.onMove`.
 */
export default function ReorderableListTwin({ platform = 'android', dark = false }) {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [done, setDone] = useState({});
  const isIos = platform === 'ios';

  return (
    <PhoneFrame platform={platform} dark={dark} title="Queue">
      <div className="flex h-full flex-col px-3.5 pb-4 pt-1">
        <p className="mb-2.5 text-[11.5px] text-[var(--m-muted)]">
          Drag a handle to reorder the queue.
        </p>
        <Reorder.Group
          axis="y"
          values={items}
          onReorder={setItems}
          className="flex flex-col gap-2"
        >
          {items.map((item) => {
            const isDone = Boolean(done[item.id]);
            return (
              <Reorder.Item
                key={item.id}
                value={item}
                className={`flex cursor-grab items-center justify-between border border-[var(--m-border)] bg-[var(--m-surface)] px-3 py-2.5 active:cursor-grabbing active:shadow-[0_10px_24px_rgba(0,0,0,0.18)] ${
                  isIos ? 'rounded-2xl' : 'rounded-xl'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <button
                    type="button"
                    aria-label={isDone ? 'Mark incomplete' : 'Mark complete'}
                    onClick={() => setDone((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
                    style={{
                      backgroundColor: isDone ? 'var(--m-accent-fill)' : 'transparent',
                      borderColor: isDone ? 'var(--m-accent-fill)' : 'var(--m-muted)',
                    }}
                  >
                    {isDone ? <Check className="h-3 w-3 text-[#FFFFFF]" strokeWidth={2.5} aria-hidden="true" /> : null}
                  </button>
                  <div className="min-w-0">
                    <p className={`truncate text-[12.5px] font-semibold ${isDone ? 'line-through opacity-50' : ''}`}>
                      {item.title}
                    </p>
                    <p className="text-[10.5px] text-[var(--m-muted)]">{item.detail}</p>
                  </div>
                </div>
                <GripVertical className="h-4 w-4 shrink-0 text-[var(--m-muted)]" aria-hidden="true" />
              </Reorder.Item>
            );
          })}
        </Reorder.Group>
      </div>
    </PhoneFrame>
  );
}
