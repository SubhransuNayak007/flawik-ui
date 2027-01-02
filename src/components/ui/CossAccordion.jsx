import React, { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const ITEMS = [
  {
    id: 'monochrome',
    trigger: 'Why is the library monochrome?',
    panel:
      'Chrome stays black, white, and pure grey so the components on show remain the focal point, with a single blue accent for active states and focus rings.',
  },
  {
    id: 'cats',
    trigger: 'How should sample copy be written?',
    panel:
      'Demo copy stays about the library or about cats—short, plain, and free of office, finance, or travel filler.',
  },
  {
    id: 'focus',
    trigger: 'How does keyboard navigation work?',
    panel:
      'Use Tab to move between triggers, Enter or Space to toggle a panel, and Arrow Up or Arrow Down to jump directly between headers.',
  },
];

/**
 * CossAccordion — expandable disclosure list with ARIA headers, panels, and arrow-key navigation.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossAccordion({
  items = ITEMS,
  defaultValue = 'monochrome',
  multiple = false,
}) {
  const baseId = useId();
  const [openIds, setOpenIds] = useState(() =>
    defaultValue ? (Array.isArray(defaultValue) ? defaultValue : [defaultValue]) : []
  );

  const toggle = (id) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (multiple) {
        return isOpen ? prev.filter((item) => item !== id) : [...prev, id];
      }
      return isOpen ? [] : [id];
    });
  };

  const handleKeyDown = (event, index) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp' && event.key !== 'Home' && event.key !== 'End') {
      return;
    }
    event.preventDefault();
    const buttons = event.currentTarget.closest('[data-slot="accordion"]')?.querySelectorAll('[data-slot="accordion-trigger"]');
    if (!buttons || buttons.length === 0) return;

    let nextIndex = index;
    if (event.key === 'ArrowDown') nextIndex = (index + 1) % buttons.length;
    if (event.key === 'ArrowUp') nextIndex = (index - 1 + buttons.length) % buttons.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = buttons.length - 1;
    buttons[nextIndex]?.focus();
  };

  return (
    <div
      data-slot="accordion"
      className="w-full max-w-[360px] divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4"
    >
      {items.map((item, index) => {
        const isOpen = openIds.includes(item.id);
        const triggerId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;
        return (
          <div key={item.id} data-slot="accordion-item" data-open={isOpen ? '' : undefined}>
            <h3 className="flex">
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                data-slot="accordion-trigger"
                data-panel-open={isOpen ? '' : undefined}
                onClick={() => toggle(item.id)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className="flex flex-1 cursor-pointer items-start justify-between gap-4 rounded-md py-3.5 text-left text-[14px] font-semibold text-[var(--text-primary)] outline-none transition-colors hover:text-[var(--text-secondary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
              >
                <span>{item.trigger}</span>
                <ChevronDown
                  aria-hidden="true"
                  data-slot="accordion-indicator"
                  className={`mt-0.5 size-4 shrink-0 text-[var(--text-secondary)] transition-transform duration-200 motion-reduce:transition-none ${isOpen ? 'rotate-180 text-[var(--component-accent,#007AFF)]' : ''}`}
                />
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                data-slot="accordion-panel"
                className="pb-3.5 text-[13px] leading-relaxed text-[var(--text-secondary)]"
              >
                {item.panel}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
