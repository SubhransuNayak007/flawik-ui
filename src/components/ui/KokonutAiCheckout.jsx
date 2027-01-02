import React, { useState } from 'react';
import { BookOpen, Check, Minus, Plus } from 'lucide-react';

const DEFAULT_ITEMS = [
  { id: 'folio', title: 'Linen Cat Folio', subtitle: 'Hardcover · Wing A', unitPrice: 1800, quantity: 1 },
  { id: 'bookmark', title: 'Brass Whisker Bookmark', subtitle: 'Engraved edition', unitPrice: 600, quantity: 2 },
];

/**
 * KokonutAiCheckout — conversational cart & checkout card with quantity steppers and instant confirmation.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiCheckout({
  items: initial = DEFAULT_ITEMS,
  onPay,
  className = '',
}) {
  const [items, setItems] = useState(initial);
  const [paid, setPaid] = useState(false);

  const updateQty = (id, delta) => {
    setPaid(false);
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, quantity: Math.max(0, Math.min(9, it.quantity + delta)) } : it))
    );
  };

  const totalCents = items.reduce((s, it) => s + it.unitPrice * it.quantity, 0);

  return (
    <div className={`w-full max-w-[350px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <div className="mb-3 flex items-center gap-2 text-[13px] font-semibold text-[var(--text-primary)]">
        <BookOpen className="h-4 w-4 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
        <span>Library Bookshop Basket</span>
      </div>

      <div className="space-y-2.5">
        {items.map((it) => (
          <div key={it.id} className="flex items-center justify-between gap-2 rounded-xl bg-[var(--sunken)] p-2.5">
            <div className="min-w-0">
              <div className="truncate text-[12px] font-semibold text-[var(--text-primary)]">{it.title}</div>
              <div className="text-[11px] text-[var(--text-subtle)]">
                {it.subtitle} · ${(it.unitPrice / 100).toFixed(2)}
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label={`Decrease ${it.title}`}
                onClick={() => updateQty(it.id, -1)}
                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)]"
              >
                <Minus className="h-3 w-3" aria-hidden="true" />
              </button>
              <span className="w-4 text-center text-[12px] font-semibold tabular-nums">{it.quantity}</span>
              <button
                type="button"
                aria-label={`Increase ${it.title}`}
                onClick={() => updateQty(it.id, 1)}
                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)]"
              >
                <Plus className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[var(--border)] pt-3">
        <div>
          <div className="text-[11px] text-[var(--text-subtle)]">Total</div>
          <div className="text-[15px] font-semibold text-[var(--text-primary)] tabular-nums">
            ${(totalCents / 100).toFixed(2)}
          </div>
        </div>
        <button
          type="button"
          disabled={totalCents === 0}
          onClick={() => {
            setPaid(true);
            onPay?.(items, totalCents);
          }}
          className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-[var(--component-accent-fill,#0071eb)] px-4 text-[12px] font-semibold text-white disabled:opacity-40"
        >
          {paid && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
          {paid ? 'Order placed' : 'Complete order'}
        </button>
      </div>
    </div>
  );
}
