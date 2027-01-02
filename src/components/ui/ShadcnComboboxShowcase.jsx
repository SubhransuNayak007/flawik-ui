import React, { useState } from "react";
import { Combobox } from "./ShadcnCombobox";

const breeds = [
  { value: "british-shorthair", label: "British Shorthair" },
  { value: "scottish-fold", label: "Scottish Fold" },
  { value: "siamese", label: "Siamese" },
  { value: "ragdoll", label: "Ragdoll" },
  { value: "russian-blue", label: "Russian Blue" },
];

export default function ShadcnComboboxShowcase() {
  const [breed, setBreed] = useState("british-shorthair");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex w-full max-w-xs flex-col items-center gap-3">
        <Combobox
          options={breeds}
          value={breed}
          onValueChange={setBreed}
          placeholder="Select cat breed..."
        />
        <p className="text-xs text-[var(--text-subtle,#737373)]">
          Selected: {breed || "none"}
        </p>
      </div>
    </div>
  );
}
