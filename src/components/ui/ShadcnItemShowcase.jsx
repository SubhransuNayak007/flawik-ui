import * as React from "react";
import { CatIcon, SparklesIcon } from "lucide-react";
import {
  ItemGroup,
  Item,
  ItemMedia,
  ItemContent,
  ItemTitle,
  ItemDescription,
  ItemActions,
  ItemSeparator,
} from "./ShadcnItem";

export default function ShadcnItemShowcase() {
  const [pinned, setPinned] = React.useState({ miso: true, mochi: false });

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <ItemGroup className="w-full max-w-md rounded-lg border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)]">
        <Item size="sm">
          <ItemMedia variant="icon">
            <CatIcon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Miso</ItemTitle>
            <ItemDescription>Prefers warm keyboards and crisp borders.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <button
              type="button"
              onClick={() => setPinned((p) => ({ ...p, miso: !p.miso }))}
              className="rounded-md border border-[var(--border-strong,#D4D4D4)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary,#0A0A0A)] hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
            >
              {pinned.miso ? "Pinned" : "Pin"}
            </button>
          </ItemActions>
        </Item>
        <ItemSeparator />
        <Item size="sm">
          <ItemMedia variant="icon">
            <SparklesIcon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Mochi</ItemTitle>
            <ItemDescription>Audits focus rings across the Flawik library.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <button
              type="button"
              onClick={() => setPinned((p) => ({ ...p, mochi: !p.mochi }))}
              className="rounded-md border border-[var(--border-strong,#D4D4D4)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary,#0A0A0A)] hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
            >
              {pinned.mochi ? "Pinned" : "Pin"}
            </button>
          </ItemActions>
        </Item>
      </ItemGroup>
    </div>
  );
}
