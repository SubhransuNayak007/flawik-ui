import React, { useId, useState } from 'react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

/**
 * AnimataToggleSwitch — accessible pill toggle switch with smooth thumb translation.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataToggleSwitch({ onChange, defaultChecked = false }) {
  const id = useId();
  const [isChecked, setIsChecked] = useState(Boolean(defaultChecked));

  const handleCheckboxChange = () => {
    const next = !isChecked;
    setIsChecked(next);
    onChange?.(next);
  };

  return (
    <label htmlFor={id} className="inline-flex cursor-pointer select-none items-center">
      <div className="relative">
        <input
          id={id}
          type="checkbox"
          checked={isChecked}
          onChange={handleCheckboxChange}
          aria-label="Toggle switch"
          className="peer sr-only"
        />
        <div
          className={cn(
            'block h-8 w-14 rounded-full transition-colors duration-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--component-accent)]',
            isChecked ? 'bg-[var(--component-accent-fill)]' : 'bg-[var(--border-strong)]',
          )}
        />
        <div
          className={cn(
            'absolute left-1 top-1 h-6 w-6 rounded-full bg-[var(--surface)] shadow-sm transition-transform duration-200',
            isChecked && 'translate-x-6',
          )}
        />
      </div>
    </label>
  );
}
