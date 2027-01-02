// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React from 'react';
const EVENTS = [
  { year: '2024', title: 'Core tokens locked' },
  { year: '2025', title: 'Liquid glass & shaders' },
  { year: '2026', title: '951 React components' },
];
export function LwTimelineLayout() {
  return (
    <ol className="relative w-full max-w-[290px] space-y-3 border-l border-[var(--border-strong)] pl-4">
      {EVENTS.map((e, i) => (
        <li key={e.year} className="relative">
          <span className={`absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full ${i === EVENTS.length - 1 ? 'bg-[var(--component-accent)]' : 'bg-[var(--border-strong)]'}`} />
          <span className="font-mono text-[10px] text-[var(--text-subtle)]">{e.year}</span>
          <p className="text-[13px] font-semibold text-[var(--text-primary)]">{e.title}</p>
        </li>
      ))}
    </ol>
  );
}
export default LwTimelineLayout;
