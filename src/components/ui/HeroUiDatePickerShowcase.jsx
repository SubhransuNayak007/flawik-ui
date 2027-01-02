import React, { useState } from 'react';
import HeroUiDatePicker from './HeroUiDatePicker';

export default function HeroUiDatePickerShowcase() {
  const [date, setDate] = useState('2026-12-29');

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <HeroUiDatePicker value={date} onChange={setDate}>
        <span className="text-xs font-semibold text-[var(--text-primary)]">
          Cat café booking
        </span>
        <HeroUiDatePicker.Trigger>
          <span className="tabular-nums">{date}</span>
          <HeroUiDatePicker.TriggerIndicator />
        </HeroUiDatePicker.Trigger>
        <HeroUiDatePicker.Popover />
      </HeroUiDatePicker>
    </div>
  );
}
