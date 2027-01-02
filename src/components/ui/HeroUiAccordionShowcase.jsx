import React, { useState } from "react";
import HeroUiAccordion from "./HeroUiAccordion";

const ITEMS = [
  {
    id: "care",
    title: "How often should I brush a long-haired cat?",
    body: "Brush long-haired cats daily with a wide-tooth comb to keep tangles and loose fur out of the sofa and library books.",
  },
  {
    id: "tokens",
    title: "How does Flawik handle theme colors?",
    body: "Every component reads monochrome CSS tokens from the root ramp and uses a single blue accent for active focus and selection states.",
  },
  {
    id: "keys",
    title: "Can multiple accordion rows stay open?",
    body: "Pass allowsMultipleExpanded to the root component so readers can compare several cat care notes side by side.",
  },
];

export default function HeroUiAccordionShowcase() {
  const [multiple, setMultiple] = useState(false);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-md space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs text-[var(--text-subtle)]">Cat library FAQ</span>
          <button
            type="button"
            onClick={() => setMultiple((m) => !m)}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            {multiple ? "Multiple open" : "Single open"}
          </button>
        </div>

        <HeroUiAccordion
          key={String(multiple)}
          variant="surface"
          allowsMultipleExpanded={multiple}
          defaultExpandedKeys={["care"]}
        >
          {ITEMS.map((item) => (
            <HeroUiAccordion.Item key={item.id} id={item.id}>
              <HeroUiAccordion.Heading>
                <HeroUiAccordion.Trigger>
                  <span>{item.title}</span>
                  <HeroUiAccordion.Indicator />
                </HeroUiAccordion.Trigger>
              </HeroUiAccordion.Heading>
              <HeroUiAccordion.Panel>
                <HeroUiAccordion.Body>{item.body}</HeroUiAccordion.Body>
              </HeroUiAccordion.Panel>
            </HeroUiAccordion.Item>
          ))}
        </HeroUiAccordion>
      </div>
    </div>
  );
}
