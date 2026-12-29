import React, { useLayoutEffect, useRef, useState } from 'react';

const DEFAULT_OPTIONS = [
  { id: 'nap', label: 'Nap' },
  { id: 'zoomies', label: 'Zoomies' },
  { id: 'treats', label: 'Treats' },
  { id: 'purr', label: 'Purr' },
];

export default function SegmentedControl({
  options = DEFAULT_OPTIONS,
  value,
  onChange,
  variant = 'solid',
  className = '',
}) {
  const [internal, setInternal] = useState(options[0]?.id);
  const current = value ?? internal;
  const groupRef = useRef(null);
  const [thumb, setThumb] = useState({ x: 0, width: 0, ready: false });

  const select = (id) => {
    setInternal(id);
    onChange?.(id);
  };

  useLayoutEffect(() => {
    const group = groupRef.current;
    if (!group) return undefined;

    const measure = () => {
      const active = group.querySelector('[aria-checked="true"]');
      if (active) {
        setThumb({ x: active.offsetLeft, width: active.offsetWidth, ready: true });
      }
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(group);
    return () => observer.disconnect();
  }, [current, options.length]);

  const handleKeyDown = (e, index) => {
    const last = options.length - 1;
    let next = -1;
    if (e.key === 'ArrowRight') next = index === last ? 0 : index + 1;
    else if (e.key === 'ArrowLeft') next = index === 0 ? last : index - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    if (next < 0) return;
    e.preventDefault();
    select(options[next].id);
    const buttons = groupRef.current?.querySelectorAll('[role="radio"]');
    buttons?.[next]?.focus();
  };

  return (
    <div
      ref={groupRef}
      role="radiogroup"
      className={`relative inline-flex items-center gap-0.5 rounded-[12px] p-1 ${
        variant === 'solid'
          ? 'border border-[var(--border)] bg-[var(--sunken)]'
          : 'bg-transparent'
      } ${className}`}
    >
      {variant === 'solid' && thumb.ready && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-1 left-0 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] shadow-[0_1px_3px_rgba(0,0,0,0.08)] transition-[transform,width] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ width: thumb.width, transform: `translate3d(${thumb.x}px, 0, 0)` }}
        />
      )}
      {options.map((option, i) => {
        const checked = option.id === current;
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            onClick={() => select(option.id)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            className={`relative z-10 cursor-pointer rounded-[8px] px-3.5 py-1.5 text-[13px] leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
              checked
                ? 'font-semibold text-[var(--text-primary)]'
                : 'font-normal text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
