import React, { useId, useState } from 'react';
import { Check, Minus } from 'lucide-react';

export function Checkbox({
  checked = false,
  indeterminate = false,
  onCheckedChange,
  disabled = false,
  id,
  className = '',
  ...props
}) {
  return (
    <button
      id={id}
      type="button"
      role="checkbox"
      aria-checked={indeterminate ? 'mixed' : checked}
      disabled={disabled}
      data-slot="checkbox"
      data-checked={checked ? '' : undefined}
      data-indeterminate={indeterminate ? '' : undefined}
      onClick={() => onCheckedChange?.(!checked)}
      className={`relative inline-flex size-4.5 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border outline-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:pointer-events-none disabled:opacity-50 ${
        checked || indeterminate
          ? 'border-[var(--component-accent-fill,#0071EB)] bg-[var(--component-accent-fill,#0071EB)] text-white'
          : 'border-[var(--border-strong)] bg-[var(--surface)] text-transparent hover:bg-[var(--sunken)]'
      } ${className}`}
      {...props}
    >
      {indeterminate ? (
        <Minus className="size-3 stroke-[3]" aria-hidden="true" />
      ) : checked ? (
        <Check className="size-3 stroke-[3]" aria-hidden="true" />
      ) : null}
    </button>
  );
}

/**
 * CossCheckbox — accessible checkbox with checked and indeterminate states.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossCheckbox() {
  const baseId = useId();
  const [items, setItems] = useState([
    { id: 'water', label: 'Refill water fountain', checked: true },
    { id: 'brush', label: 'Brush Biscuit before noon', checked: false },
    { id: 'treat', label: 'Restock library treats', checked: true },
  ]);

  const allChecked = items.every((item) => item.checked);
  const someChecked = items.some((item) => item.checked) && !allChecked;

  const toggleAll = () => {
    setItems((prev) => prev.map((item) => ({ ...item, checked: !allChecked })));
  };

  const toggleOne = (id) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  return (
    <div className="w-full max-w-[300px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="flex items-center gap-2.5 border-b border-[var(--border)] pb-3">
        <Checkbox
          id={`${baseId}-all`}
          checked={allChecked}
          indeterminate={someChecked}
          onCheckedChange={toggleAll}
        />
        <label
          htmlFor={`${baseId}-all`}
          className="cursor-pointer text-[13px] font-semibold text-[var(--text-primary)]"
        >
          Cat chores
        </label>
      </div>
      <div className="mt-3 flex flex-col gap-2.5">
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-2.5">
            <Checkbox
              id={`${baseId}-${item.id}`}
              checked={item.checked}
              onCheckedChange={() => toggleOne(item.id)}
            />
            <label
              htmlFor={`${baseId}-${item.id}`}
              className="cursor-pointer text-[13px] text-[var(--text-secondary)]"
            >
              {item.label}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}
