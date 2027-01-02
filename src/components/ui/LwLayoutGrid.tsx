// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
const TILES = [
  { id: 1, title: 'Grid System', span: 'col-span-2', body: 'Fluid bento layout with expandable card inspection.' },
  { id: 2, title: 'Tokens', span: 'col-span-1', body: 'Pure neutral ramp + single blue.' },
  { id: 3, title: 'Icons', span: 'col-span-1', body: '55k crisp SVG glyphs.' },
];
export function LwLayoutGrid() {
  const [selected, setSelected] = useState<number | null>(null);
  return (
    <div className="grid w-full max-w-[360px] grid-cols-2 gap-2.5">
      {TILES.map((t) => {
        const open = selected === t.id;
        return (
          <button key={t.id} type="button" onClick={() => setSelected(open ? null : t.id)}
            className={`rounded-2xl border p-3.5 text-left transition-all ${open ? 'col-span-2 border-[var(--component-accent)] bg-[var(--surface)] shadow-lg' : `${t.span} border-[var(--border)] bg-[var(--sunken)]`}`}>
            <p className="text-[13px] font-semibold text-[var(--text-primary)]">{t.title}</p>
            {open && <p className="mt-1 text-[12px] text-[var(--text-secondary)]">{t.body}</p>}
          </button>
        );
      })}
    </div>
  );
}
export default LwLayoutGrid;
