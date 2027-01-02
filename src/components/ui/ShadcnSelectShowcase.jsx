import * as React from "react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectLabel,
  SelectItem,
  SelectSeparator,
} from "./ShadcnSelect";

export default function ShadcnSelectShowcase() {
  const [cat, setCat] = React.useState("miso");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-center gap-3">
        <Select value={cat} onValueChange={setCat}>
          <SelectTrigger className="w-52" aria-label="Choose a cat">
            <SelectValue placeholder="Pick a cat" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Tabby</SelectLabel>
              <SelectItem value="miso">Miso</SelectItem>
              <SelectItem value="pebble">Pebble</SelectItem>
              <SelectItem value="biscuit">Biscuit</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>Calico</SelectLabel>
              <SelectItem value="clover">Clover</SelectItem>
              <SelectItem value="marmalade">Marmalade</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <p className="text-xs text-[var(--text-secondary,#525252)]">
          Selected: <span className="font-semibold text-[var(--text-primary,#0A0A0A)]">{cat}</span>
        </p>
      </div>
    </div>
  );
}
