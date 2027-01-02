import React, { useState } from 'react';
import RbSplitFlapText from './RbSplitFlapText';

const ORDERS = ['left', 'center', 'random'];

export default function RbSplitFlapTextShowcase() {
  const [tileStyle, setTileStyle] = useState('board');
  const [order, setOrder] = useState('left');

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="flex w-full max-w-[560px] flex-col items-center gap-4">
        <div
          className={`flex h-[200px] w-full items-center justify-center overflow-hidden rounded-[24px] border border-[var(--border)] px-4 ${
            tileStyle === 'minimal' ? 'bg-[var(--surface)] text-[var(--text-primary)]' : 'bg-[#0A0A0A]'
          }`}
        >
          <RbSplitFlapText
            words={['NAP IN SUN', 'PURR LOUD', 'BOOK SHELF']}
            tileStyle={tileStyle}
            order={order}
            fontSize={36}
            padTo={10}
            align="center"
            tileColor="#171717"
            textColor={tileStyle === 'minimal' ? 'currentColor' : '#FAFAFA'}
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
            {['board', 'minimal'].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTileStyle(item)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] capitalize focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                  tileStyle === item
                    ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
            {ORDERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setOrder(item)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] capitalize focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                  order === item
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
