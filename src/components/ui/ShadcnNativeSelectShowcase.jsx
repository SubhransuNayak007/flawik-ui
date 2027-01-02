import * as React from "react";
import {
  NativeSelect,
  NativeSelectOption,
  NativeSelectOptGroup,
} from "./ShadcnNativeSelect";

export default function ShadcnNativeSelectShowcase() {
  const [cat, setCat] = React.useState("miso");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-center gap-2">
        <NativeSelect
          aria-label="Choose a library cat"
          value={cat}
          onChange={(e) => setCat(e.target.value)}
        >
          <NativeSelectOptGroup label="Resident cats">
            <NativeSelectOption value="miso">Miso</NativeSelectOption>
            <NativeSelectOption value="mochi">Mochi</NativeSelectOption>
            <NativeSelectOption value="biscuit">Biscuit</NativeSelectOption>
          </NativeSelectOptGroup>
          <NativeSelectOptGroup label="Visiting cats">
            <NativeSelectOption value="sesame">Sesame</NativeSelectOption>
            <NativeSelectOption value="yuzu">Yuzu</NativeSelectOption>
          </NativeSelectOptGroup>
        </NativeSelect>
        <p className="text-xs text-[var(--text-subtle,#737373)]">Selected: {cat}</p>
      </div>
    </div>
  );
}
