import React, { useState } from "react";
import { Calendar } from "./ShadcnCalendar";

export default function ShadcnCalendarShowcase() {
  const [date, setDate] = useState(new Date());

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-center gap-3">
        <Calendar selected={date} onSelect={setDate} />
        <p className="text-xs text-[var(--text-subtle,#737373)]">
          Vet checkup:{" "}
          {date.toLocaleDateString(undefined, {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </p>
      </div>
    </div>
  );
}
