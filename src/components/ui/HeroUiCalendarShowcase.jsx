import React, { useState } from "react";
import HeroUiCalendar from "./HeroUiCalendar";

export default function HeroUiCalendarShowcase() {
  const [date, setDate] = useState(() => new Date());

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-center gap-3">
        <HeroUiCalendar value={date} onChange={setDate}>
          <HeroUiCalendar.Header>
            <HeroUiCalendar.NavButton slot="previous" />
            <HeroUiCalendar.Heading />
            <HeroUiCalendar.NavButton slot="next" />
          </HeroUiCalendar.Header>
          <HeroUiCalendar.Grid />
        </HeroUiCalendar>
        <span className="text-xs text-[var(--text-subtle)]">
          Vet checkup: {date ? date.toLocaleDateString() : "Pick a day"}
        </span>
      </div>
    </div>
  );
}
