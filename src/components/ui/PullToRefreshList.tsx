import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw } from 'lucide-react';

export default function PullToRefreshList() {
  const [pull, setPull] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [revision, setRevision] = useState(1);

  const items = [
    `Cat shelf sync v${revision}.4`,
    `Window perch telemetry v${revision}.2`,
    `Component index snapshot v${revision}.0`,
  ];

  const triggerRefresh = () => {
    if (refreshing) return;
    setRefreshing(true);
    setPull(48);
    window.setTimeout(() => {
      setRevision((r) => r + 1);
      setRefreshing(false);
      setPull(0);
    }, 850);
  };

  return (
    <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)]">
      <div className="flex h-12 items-center justify-center gap-2 text-[12px] font-semibold text-[var(--text-secondary)]">
        <RefreshCw
          className={`h-4 w-4 text-[var(--component-accent,#007aff)] ${refreshing ? 'animate-spin motion-reduce:animate-none' : ''}`}
          style={!refreshing ? { transform: `rotate(${pull * 4}deg)` } : undefined}
          aria-hidden="true"
        />
        <span>{refreshing ? 'Refreshing feed' : pull > 42 ? 'Release to refresh' : 'Drag list down or click sync'}</span>
      </div>

      <motion.div
        drag="y"
        dragConstraints={{ top: 0, bottom: 72 }}
        dragElastic={0.18}
        onDrag={(_, info) => setPull(Math.max(0, info.offset.y))}
        onDragEnd={(_, info) => {
          if (info.offset.y > 42) triggerRefresh();
          else setPull(0);
        }}
        animate={{ y: refreshing ? 6 : 0 }}
        className="divide-y divide-[var(--border)] rounded-t-2xl border-t border-[var(--border)] bg-[var(--surface)]"
      >
        {items.map((item) => (
          <div key={item} className="flex items-center justify-between px-4 py-3.5 text-[13px]">
            <span className="font-semibold text-[var(--text-primary)]">{item}</span>
            <span className="text-[11px] text-[var(--text-subtle)]">Just now</span>
          </div>
        ))}
        <div className="flex justify-center p-2.5">
          <button
            type="button"
            onClick={triggerRefresh}
            className="text-[12px] font-semibold text-[var(--component-accent,#007aff)] outline-none hover:underline focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            Trigger refresh
          </button>
        </div>
      </motion.div>
    </div>
  );
}
