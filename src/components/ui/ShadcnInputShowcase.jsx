import * as React from "react";
import { Input } from "./ShadcnInput";

export default function ShadcnInputShowcase() {
  const [value, setValue] = React.useState("");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-2">
        <label
          htmlFor="shadcn-input-demo"
          className="text-sm font-semibold text-[var(--text-primary,#0A0A0A)]"
        >
          Cat nickname
        </label>
        <Input
          id="shadcn-input-demo"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Type a cat nickname..."
        />
        <p className="text-xs text-[var(--text-subtle,#737373)]">
          {value ? `Preview label: ${value}` : "Used on demo cards in the Flawik library."}
        </p>
      </div>
    </div>
  );
}
