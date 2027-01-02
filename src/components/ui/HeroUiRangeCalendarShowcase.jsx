import React, { useState } from "react";
import HeroUiRangeCalendar from "./HeroUiRangeCalendar";

function formatShort(d) {
  if (!d) return "—";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export default function HeroUiRangeCalendarShowcase() {
  const today = new Date();
  const [range, setRange] = useState({
    start: new Date(today.getFullYear(), today.getMonth(), 8),
    end: new Date(today.getFullYear(), today.getMonth(), 14),
  });

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-center gap-3">
        <HeroUiRangeCalendar
          value={range}
          onChange={setRange}
          aria-label="Cat-sitting dates"
        />
        <p className="text-xs text-[var(--text-subtle)] tabular-nums">
          Range: {formatShort(range.start)} to {formatShort(range.end)}
        </p>
      </div>
    </div>
  );
}
