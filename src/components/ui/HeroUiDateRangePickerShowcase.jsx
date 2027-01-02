import React, { useState } from 'react';
import HeroUiDateRangePicker from './HeroUiDateRangePicker';

export default function HeroUiDateRangePickerShowcase() {
  const [range, setRange] = useState({ start: '2026-12-10', end: '2026-12-16' });

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <HeroUiDateRangePicker value={range} onChange={setRange}>
        <span className="text-xs font-semibold text-[var(--text-primary)]">
          Boarding stay dates
        </span>
        <HeroUiDateRangePicker.Trigger>
          <span className="flex items-center tabular-nums">
            <span>{range.start || 'Start'}</span>
            <HeroUiDateRangePicker.RangeSeparator />
            <span>{range.end || 'End'}</span>
          </span>
          <HeroUiDateRangePicker.TriggerIndicator />
        </HeroUiDateRangePicker.Trigger>
        <HeroUiDateRangePicker.Popover />
      </HeroUiDateRangePicker>
    </div>
  );
}
