import React from 'react';
import { Calendar, Clock } from 'lucide-react';
import HeroUiDateInputGroup from './HeroUiDateInputGroup';

export default function HeroUiDateInputGroupShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col gap-3">
        <HeroUiDateInputGroup>
          <HeroUiDateInputGroup.Prefix>
            <Calendar className="h-4 w-4" aria-hidden="true" />
          </HeroUiDateInputGroup.Prefix>
          <HeroUiDateInputGroup.InputContainer>
            <HeroUiDateInputGroup.Input>
              <HeroUiDateInputGroup.Segment type="month" defaultValue="12" />
              <span className="text-[var(--text-subtle)]">/</span>
              <HeroUiDateInputGroup.Segment type="day" defaultValue="29" />
              <span className="text-[var(--text-subtle)]">/</span>
              <HeroUiDateInputGroup.Segment type="year" defaultValue="2026" />
            </HeroUiDateInputGroup.Input>
          </HeroUiDateInputGroup.InputContainer>
        </HeroUiDateInputGroup>

        <HeroUiDateInputGroup variant="secondary">
          <HeroUiDateInputGroup.Prefix>
            <Clock className="h-4 w-4" aria-hidden="true" />
          </HeroUiDateInputGroup.Prefix>
          <HeroUiDateInputGroup.Input>
            <HeroUiDateInputGroup.Segment type="hour" defaultValue="08" />
            <span className="text-[var(--text-subtle)]">:</span>
            <HeroUiDateInputGroup.Segment type="minute" defaultValue="30" />
          </HeroUiDateInputGroup.Input>
          <HeroUiDateInputGroup.Suffix>
            <span className="text-xs font-semibold">AM</span>
          </HeroUiDateInputGroup.Suffix>
        </HeroUiDateInputGroup>
      </div>
    </div>
  );
}
