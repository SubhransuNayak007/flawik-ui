import React, { useState } from 'react';
import RbTechText from './RbTechText';

export default function RbTechTextShowcase() {
  const [guides, setGuides] = useState(true);
  const [intro, setIntro] = useState('none');
  const [runKey, setRunKey] = useState(0);

  const playIntro = (kind) => {
    setIntro(kind);
    setRunKey((k) => k + 1);
  };

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="flex w-full max-w-[560px] flex-col items-center gap-4">
        <div className="relative h-[220px] w-full overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)]">
          <RbTechText
            key={runKey}
            text="Flawik"
            fontSize={120}
            accentColor="#007AFF"
            guides={guides}
            intro={intro}
            draggable
            clickKick
            reveal="letter"
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
            {[
              { label: 'Guides on', value: true },
              { label: 'Guides off', value: false },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setGuides(item.value)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                  guides === item.value
                    ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
            {['assemble', 'metrics', 'type'].map((kind) => (
              <button
                key={kind}
                type="button"
                onClick={() => playIntro(kind)}
                className="cursor-pointer rounded-lg px-3 py-1.5 text-[12px] capitalize text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
              >
                {kind}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
