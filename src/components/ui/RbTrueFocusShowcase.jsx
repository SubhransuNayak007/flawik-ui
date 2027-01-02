import React, { useState } from 'react';
import RbTrueFocus from './RbTrueFocus';

const STYLES = ['brackets', 'box', 'underline', 'highlight'];

export default function RbTrueFocusShowcase() {
  const [focusStyle, setFocusStyle] = useState('brackets');

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="flex w-full max-w-[560px] flex-col items-center gap-4">
        <div className="flex h-[200px] w-full items-center justify-center overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 text-[var(--text-primary)]">
          <RbTrueFocus
            sentence="Quiet Library Cats"
            focusStyle={focusStyle}
            blurAmount={4}
            borderColor="var(--component-accent, #007AFF)"
            animationDuration={0.45}
            pauseBetweenAnimations={1.1}
            easing="spring"
          />
        </div>

        <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
          {STYLES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFocusStyle(item)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] capitalize focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                focusStyle === item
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
  );
}
