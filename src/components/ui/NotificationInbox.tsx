import React, { useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';

interface InboxItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  unread: boolean;
}

const INITIAL_ITEMS: InboxItem[] = [
  { id: '1', title: 'Mochi passed contrast check', detail: 'Light and dark ramps verified.', time: '2m', unread: true },
  { id: '2', title: 'Registry manifest rebuilt', detail: '50 new component entries ready.', time: '18m', unread: true },
  { id: '3', title: 'Monochrome guard passed', detail: 'Zero stray hues detected.', time: '1h', unread: false },
];

export default function NotificationInbox() {
  const [tab, setTab] = useState<'all' | 'unread'>('all');
  const [items, setItems] = useState<InboxItem[]>(INITIAL_ITEMS);

  const visible = tab === 'unread' ? items.filter((i) => i.unread) : items;
  const unreadCount = items.filter((i) => i.unread).length;

  return (
    <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-[var(--text-primary)]" aria-hidden="true" />
          <span className="text-[14px] font-semibold text-[var(--text-primary)]">Inbox</span>
          {unreadCount > 0 && (
            <span className="rounded-full bg-[var(--component-accent-fill,#0071eb)] px-2 py-0.5 text-[11px] font-semibold text-white" style={{ fontVariantNumeric: 'tabular-nums' }}>
              {unreadCount}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => setItems((prev) => prev.map((i) => ({ ...i, unread: false })))}
          className="inline-flex items-center gap-1 text-[12px] font-semibold text-[var(--text-secondary)] outline-none hover:text-[var(--text-primary)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Mark all read</span>
        </button>
      </div>

      <div className="flex gap-1 border-b border-[var(--border)] bg-[var(--elevated)] p-1.5">
        {(['all', 'unread'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`flex-1 rounded-lg py-1 text-[12px] font-semibold capitalize outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
              tab === t
                ? 'bg-[var(--surface)] text-[var(--text-primary)] shadow-sm'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="divide-y divide-[var(--border)]">
        {visible.length === 0 ? (
          <p className="py-10 text-center text-[13px] text-[var(--text-secondary)]">
            All caught up.
          </p>
        ) : (
          visible.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                setItems((prev) => prev.map((x) => (x.id === item.id ? { ...x, unread: false } : x)))
              }
              className="flex w-full items-start justify-between gap-3 px-4 py-3 text-left outline-none transition-colors hover:bg-[var(--sunken)] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--component-accent,#007aff)]"
            >
              <div>
                <p className={`text-[13px] ${item.unread ? 'font-semibold text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}`}>
                  {item.title}
                </p>
                <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">{item.detail}</p>
              </div>
              <span className="shrink-0 text-[11px] text-[var(--text-subtle)]">{item.time}</span>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
