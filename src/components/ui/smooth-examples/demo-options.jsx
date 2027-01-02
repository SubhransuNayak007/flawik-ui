import React, { useId, useState } from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";

const ROW =
  "flex min-h-9 w-full min-w-0 items-center gap-2 rounded-lg bg-[var(--sunken,#f5f5f5)] px-2.5 text-[12px] text-[var(--text-primary,#171717)]";

export function DemoOptionsPanel({ children, label = "Options" }) {
  const id = useId();
  const [open, setOpen] = useState(false);

  return (
    <div className="pointer-events-auto relative z-20 mt-3 flex w-full flex-col items-end" data-demo-options="">
      {open && (
        <fieldset
          id={id}
          className="mb-2 flex w-[min(19rem,100%)] flex-col gap-1.5 rounded-xl border border-[var(--border,#e5e5e5)] bg-[var(--surface,#ffffff)] p-2 shadow-lg"
        >
          <legend className="sr-only">Controls</legend>
          {children}
        </fieldset>
      )}
      <button
        type="button"
        aria-controls={id}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border,#e5e5e5)] bg-[var(--surface,#ffffff)] px-3 py-1.5 text-[12px] font-medium text-[var(--text-primary,#171717)] shadow-sm transition-colors hover:bg-[var(--sunken,#f5f5f5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        <SlidersHorizontal aria-hidden="true" className="h-3.5 w-3.5 text-[var(--text-secondary,#525252)]" />
        <span>{label}</span>
        <ChevronDown
          aria-hidden="true"
          className={`h-3.5 w-3.5 text-[var(--text-secondary,#525252)] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
    </div>
  );
}

export function DemoOptionSelect({ label, options = [], value, onValueChange, ...props }) {
  return (
    <label className="grid min-h-9 w-full grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] items-center gap-2 px-1 text-[12px]">
      <span className="truncate text-[var(--text-secondary,#525252)]">{label}</span>
      <select
        value={value}
        onChange={(e) => onValueChange?.(e.target.value)}
        className="h-8 w-full min-w-0 cursor-pointer rounded-md border border-[var(--border,#e5e5e5)] bg-[var(--sunken,#f5f5f5)] px-2 text-[12px] text-[var(--text-primary,#171717)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function DemoOptionRange({ label, max = 100, min = 0, step = 1, unit = "", value, onChange, onValueChange, ...props }) {
  return (
    <label className="flex min-h-9 w-full flex-col gap-1 px-1 py-1 text-[12px]">
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-[var(--text-secondary,#525252)]">{label}</span>
        <span className="shrink-0 font-mono text-[11px] tabular-nums text-[var(--text-primary,#171717)]">
          {value}{unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => {
          onChange?.(e);
          onValueChange?.(Number(e.target.value));
        }}
        className="h-1.5 w-full cursor-pointer accent-[var(--component-accent,#007aff)]"
        {...props}
      />
    </label>
  );
}

export function DemoOptionButton({ className = "", type = "button", ...props }) {
  return (
    <button
      type={type}
      className={`${ROW} cursor-pointer justify-center border border-[var(--border,#e5e5e5)] font-medium transition-colors hover:bg-[var(--elevated,#fafafa)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] aria-pressed:border-[var(--component-accent,#007aff)] aria-pressed:text-[var(--component-accent,#007aff)] ${className}`}
      {...props}
    />
  );
}
