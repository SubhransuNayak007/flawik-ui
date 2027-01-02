import React from 'react';
import AnimataBarChart from './AnimataBarChart';

export default function AnimataBarChartShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-sm rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
        <p className="mb-3 text-sm font-semibold text-[var(--text-primary)]">
          Weekly Reading Chapters
        </p>
        <AnimataBarChart />
      </div>
    </div>
  );
}
