import React, { useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import PhoneFrame from './PhoneFrame';

const CATALOG = [
  { title: 'Liquid Glass Bar', tag: 'iOS' },
  { title: 'Expressive FAB', tag: 'Android' },
  { title: 'Adaptive Sheet', tag: 'Cross' },
  { title: 'Tonal Switch', tag: 'Android' },
  { title: 'Spring Context Menu', tag: 'iOS' },
];

/**
 * Interactive mobile search & filter chips twin.
 * Models `skyscanner/backpack-android`, `leboncoin/spark-android`,
 * and `callstack/react-native-paper`.
 */
export default function SearchFilterSheetTwin({ platform = 'android', dark = false }) {
  const [query, setQuery] = useState('');
  const [tag, setTag] = useState('All');
  const isIos = platform === 'ios';

  const matches = CATALOG.filter(
    (c) =>
      (tag === 'All' || c.tag === tag) &&
      c.title.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <PhoneFrame platform={platform} dark={dark} title="Search">
      <div className="flex h-full flex-col gap-2.5 px-3.5 pb-4 pt-1">
        <div className={`flex items-center gap-2 border border-[var(--m-border)] bg-[var(--m-surface)] px-3 py-2 ${isIos ? 'rounded-xl' : 'rounded-full'}`}>
          <Search className="h-3.5 w-3.5 shrink-0 text-[var(--m-muted)]" aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter components…"
            aria-label="Search mobile components"
            className="min-w-0 flex-1 bg-transparent text-[12px] outline-none placeholder:text-[var(--m-muted)]"
          />
          {query ? (
            <button type="button" onClick={() => setQuery('')} aria-label="Clear search">
              <X className="h-3.5 w-3.5 text-[var(--m-muted)]" aria-hidden="true" />
            </button>
          ) : (
            <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--m-muted)]" aria-hidden="true" />
          )}
        </div>

        <div className="flex gap-1.5">
          {['All', 'iOS', 'Android', 'Cross'].map((t) => {
            const active = tag === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTag(t)}
                className={`rounded-full border px-2.5 py-1 text-[10.5px] font-semibold focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]`}
                style={{
                  backgroundColor: active ? 'var(--m-accent-fill)' : 'var(--m-surface)',
                  borderColor: active ? 'var(--m-accent-fill)' : 'var(--m-border)',
                  color: active ? '#FFFFFF' : 'var(--m-text)',
                }}
              >
                {t}
              </button>
            );
          })}
        </div>

        <div className="flex flex-1 flex-col gap-1.5 overflow-y-auto">
          {matches.map((item) => (
            <div
              key={item.title}
              className={`flex items-center justify-between border border-[var(--m-border)] bg-[var(--m-surface)] px-3 py-2 text-[12px] ${
                isIos ? 'rounded-xl' : 'rounded-lg'
              }`}
            >
              <span className="font-semibold">{item.title}</span>
              <span className="text-[10.5px] text-[var(--m-muted)]">{item.tag}</span>
            </div>
          ))}
          {matches.length === 0 ? (
            <p className="py-6 text-center text-[11.5px] text-[var(--m-muted)]">No matching items.</p>
          ) : null}
        </div>
      </div>
    </PhoneFrame>
  );
}
