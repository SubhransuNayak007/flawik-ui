import * as React from "react";
import { CatIcon } from "lucide-react";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
} from "./ShadcnEmpty";

export default function ShadcnEmptyShowcase() {
  const [count, setCount] = React.useState(0);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <Empty className="max-w-md bg-[var(--surface,#FFFFFF)]">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <CatIcon />
          </EmptyMedia>
          <EmptyTitle>No saved cats yet</EmptyTitle>
          <EmptyDescription>
            {count === 0
              ? "Pin a component example from the library to keep your favorite cats handy."
              : `You pinned ${count} cat example${count === 1 ? "" : "s"} in this session.`}
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <button
            type="button"
            onClick={() => setCount((c) => c + 1)}
            className="inline-flex h-9 items-center justify-center rounded-md bg-[var(--component-accent-fill,#0071EB)] px-4 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            Pin a cat
          </button>
        </EmptyContent>
      </Empty>
    </div>
  );
}
