import React, { useState } from "react";
import HeroUiCalendar from "./HeroUiCalendar";
import HeroUiCalendarYearPicker from "./HeroUiCalendarYearPicker";

export default function HeroUiCalendarYearPickerShowcase() {
  const [date, setDate] = useState(() => new Date());
  const [open, setOpen] = useState(true);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <HeroUiCalendar value={date} onChange={setDate} isYearPickerOpen={open} onYearPickerOpenChange={setOpen}>
        <HeroUiCalendar.Header>
          <HeroUiCalendarYearPicker.Trigger />
          <div className="flex items-center gap-0.5">
            <HeroUiCalendar.NavButton slot="previous" />
            <HeroUiCalendar.NavButton slot="next" />
          </div>
        </HeroUiCalendar.Header>
        <HeroUiCalendarYearPicker.Grid minYear={2018} maxYear={2035} />
        <HeroUiCalendar.Grid />
      </HeroUiCalendar>
    </div>
  );
}
