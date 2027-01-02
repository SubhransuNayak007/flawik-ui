import * as React from "react";
import { RadioGroup, RadioGroupItem } from "./ShadcnRadioGroup";

const OPTIONS = [
  { id: "spot-window", value: "window", label: "Sunny windowsill" },
  { id: "spot-box", value: "box", label: "Cardboard box" },
  { id: "spot-keyboard", value: "keyboard", label: "Warm keyboard" },
];

export default function ShadcnRadioGroupShowcase() {
  const [spot, setSpot] = React.useState("window");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-xs rounded-xl border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-5">
        <p className="mb-3 text-sm font-semibold text-[var(--text-primary,#0A0A0A)]">
          Preferred nap spot
        </p>
        <RadioGroup value={spot} onValueChange={setSpot}>
          {OPTIONS.map((opt) => (
            <div key={opt.id} className="flex items-center gap-2.5">
              <RadioGroupItem id={opt.id} value={opt.value} />
              <label
                htmlFor={opt.id}
                className="cursor-pointer text-sm text-[var(--text-primary,#0A0A0A)]"
              >
                {opt.label}
              </label>
            </div>
          ))}
        </RadioGroup>
      </div>
    </div>
  );
}
