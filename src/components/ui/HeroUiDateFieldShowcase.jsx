import React, { useState } from 'react';
import HeroUiDateField from './HeroUiDateField';
import HeroUiDateInputGroup from './HeroUiDateInputGroup';

export default function HeroUiDateFieldShowcase() {
  const [date, setDate] = useState('2026-12-29');

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <HeroUiDateField value={date} onChange={setDate} isRequired>
        <span className="text-xs font-semibold text-[var(--text-primary)]">
          Vet checkup date
        </span>
        <HeroUiDateInputGroup>
          <HeroUiDateInputGroup.Input>
            <HeroUiDateInputGroup.Segment type="month" aria-label="Month" />
            <span className="text-[var(--text-subtle)]">/</span>
            <HeroUiDateInputGroup.Segment type="day" aria-label="Day" />
            <span className="text-[var(--text-subtle)]">/</span>
            <HeroUiDateInputGroup.Segment type="year" aria-label="Year" />
          </HeroUiDateInputGroup.Input>
        </HeroUiDateInputGroup>
        <span className="text-xs text-[var(--text-subtle)]">Selected: {date}</span>
      </HeroUiDateField>
    </div>
  );
}
