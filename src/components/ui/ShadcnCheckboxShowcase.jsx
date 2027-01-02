import React, { useState } from "react";
import { Checkbox } from "./ShadcnCheckbox";

export default function ShadcnCheckboxShowcase() {
  const [items, setItems] = useState([
    { id: "water", label: "Refresh water bowl", done: true },
    { id: "brush", label: "Brush Miso after nap", done: false },
    { id: "litter", label: "Scoop litter box", done: false },
  ]);

  const toggle = (id) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex w-full max-w-xs flex-col gap-3 rounded-xl border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-4">
        {items.map((item) => (
          <label
            key={item.id}
            htmlFor={`cb-${item.id}`}
            className="flex cursor-pointer items-center gap-2.5 text-sm text-[var(--text-primary,#0A0A0A)] select-none"
          >
            <Checkbox
              id={`cb-${item.id}`}
              checked={item.done}
              onCheckedChange={() => toggle(item.id)}
            />
            <span className={item.done ? "text-[var(--text-subtle,#737373)] line-through" : ""}>
              {item.label}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
