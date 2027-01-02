import React, { useRef, useState } from 'react';

const SECTIONS = [
  { id: 'morning', title: 'Morning Sunbeams', body: 'Window benches on the east wall catch direct light from 08:00 to 11:30. Tabby residents claim the felt cushions early.' },
  { id: 'catalog', title: 'Folio Indexing', body: 'Each volume carries a linen spine tag and a brass shelf number. Quiet carts roll on soft rubber casters.' },
  { id: 'tea', title: 'Afternoon Quiet', body: 'Between 14:00 and 16:00, page turns are the loudest sound permitted in the main reading hall.' },
  { id: 'evening', title: 'Lantern Hours', body: 'Warm 2700K desk lamps dim automatically at dusk while the library cat patrols the mezzanine.' },
];

/**
 * KokonutScrollIndex — scrollable reading container with a synchronized interactive section tick rail.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutScrollIndex({ sections = SECTIONS, className = '' }) {
  const scrollRef = useRef(null);
  const [activeId, setActiveId] = useState(sections[0]?.id);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const top = el.scrollTop + 36;
    for (let i = sections.length - 1; i >= 0; i--) {
      const node = el.querySelector(`[data-section="${sections[i].id}"]`);
      if (node && node.offsetTop <= top) {
        setActiveId(sections[i].id);
        break;
      }
    }
  };

  const jumpTo = (id) => {
    const el = scrollRef.current;
    const node = el?.querySelector(`[data-section="${id}"]`);
    if (node && el) {
      el.scrollTo({ top: node.offsetTop - 12, behavior: 'smooth' });
      setActiveId(id);
    }
  };

  return (
    <div className={`relative flex h-[230px] w-full max-w-[380px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] ${className}`}>
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-1 space-y-5 overflow-y-auto p-4 pr-10"
      >
        {sections.map((s) => (
          <section key={s.id} data-section={s.id}>
            <h3 className="text-[13px] font-semibold text-[var(--text-primary)]">{s.title}</h3>
            <p className="mt-1 text-[12px] leading-relaxed text-[var(--text-secondary)]">{s.body}</p>
          </section>
        ))}
      </div>

      <nav
        aria-label="Section index"
        className="flex w-8 shrink-0 flex-col items-center justify-center gap-2 border-l border-[var(--border)] bg-[var(--sunken)] py-2"
      >
        {sections.map((s) => {
          const active = s.id === activeId;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => jumpTo(s.id)}
              title={s.title}
              aria-label={`Jump to ${s.title}`}
              className="group flex h-5 w-full cursor-pointer items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
            >
              <span
                className={`block h-1 rounded-full transition-[width,background-color] duration-150 ${
                  active
                    ? 'w-4 bg-[var(--component-accent,#007aff)]'
                    : 'w-2 bg-[var(--border-strong)] group-hover:w-3 group-hover:bg-[var(--text-secondary)]'
                }`}
              />
            </button>
          );
        })}
      </nav>
    </div>
  );
}
