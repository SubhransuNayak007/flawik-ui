import React, { useState } from 'react';
import RbASCIIText from './RbASCIIText';

const WORDS = ['PURR', 'MEOW', 'NAP'];

export default function RbASCIITextShowcase() {
  const [word, setWord] = useState(WORDS[0]);

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="flex w-full max-w-[560px] flex-col items-center gap-4">
        <div className="relative h-[220px] w-full overflow-hidden rounded-[24px] border border-[var(--border)] bg-[#0A0A0A]">
          <RbASCIIText
            text={word}
            asciiFontSize={7}
            textScale={1.15}
            theme="dark"
            colors={['#FFFFFF', '#4DA3FF', '#737373']}
          />
        </div>
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
            {WORDS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setWord(item)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                  word === item
                    ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
