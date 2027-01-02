import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, X } from "lucide-react";

const cx = (...classes) => classes.filter(Boolean).join(" ");

export function Combobox({
  options = [],
  value: controlledValue,
  defaultValue = "",
  onValueChange,
  placeholder = "Select an option...",
  emptyMessage = "No matches found.",
  disabled = false,
  className,
}) {
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const value = controlledValue !== undefined ? controlledValue : uncontrolled;
  const selectedOption = options.find((o) => o.value === value);

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);
  const listId = useId();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => o.label.toLowerCase().includes(q));
  }, [options, query]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (!containerRef.current?.contains(e.target)) {
        setOpen(false);
        setQuery("");
      }
    };
    window.addEventListener("pointerdown", onPointerDown);
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const selectValue = (nextVal) => {
    if (controlledValue === undefined) setUncontrolled(nextVal);
    onValueChange?.(nextVal);
    setOpen(false);
    setQuery("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }
      setActiveIndex((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" && open && filtered[activeIndex]) {
      e.preventDefault();
      selectValue(filtered[activeIndex].value);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      setQuery("");
    }
  };

  return (
    <div ref={containerRef} data-slot="combobox" className={cx("relative w-full max-w-xs", className)}>
      <div className="flex h-9 items-center rounded-md border border-[var(--border-strong,#D4D4D4)] bg-[var(--surface,#FFFFFF)] px-2.5 text-sm text-[var(--text-primary,#0A0A0A)] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--component-accent,#007AFF)]">
        <input
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          disabled={disabled}
          value={open ? query : selectedOption?.label ?? ""}
          placeholder={selectedOption ? selectedOption.label : placeholder}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
            if (!open) setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--text-subtle,#737373)] disabled:opacity-50"
        />
        {value && !disabled ? (
          <button
            type="button"
            aria-label="Clear selection"
            onClick={() => selectValue("")}
            className="inline-flex size-5 items-center justify-center rounded-sm text-[var(--text-subtle,#737373)] hover:bg-[var(--sunken,#F5F5F5)] hover:text-[var(--text-primary,#0A0A0A)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            aria-label="Toggle options"
            disabled={disabled}
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex size-5 items-center justify-center rounded-sm text-[var(--text-subtle,#737373)] hover:text-[var(--text-primary,#0A0A0A)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            <ChevronDown className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {open && (
        <ul
          id={listId}
          role="listbox"
          data-slot="combobox-content"
          className="absolute z-50 mt-1.5 max-h-56 w-full overflow-y-auto rounded-lg border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-1 text-sm shadow-[var(--shadow-md)]"
        >
          {filtered.length === 0 ? (
            <li className="py-3 text-center text-xs text-[var(--text-subtle,#737373)]">
              {emptyMessage}
            </li>
          ) : (
            filtered.map((opt, idx) => {
              const selected = opt.value === value;
              const active = idx === activeIndex;
              return (
                <li
                  key={opt.value}
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    selectValue(opt.value);
                  }}
                  className={cx(
                    "relative flex cursor-pointer items-center justify-between rounded-md px-2.5 py-1.5 select-none",
                    active
                      ? "bg-[var(--sunken,#F5F5F5)] text-[var(--text-primary,#0A0A0A)]"
                      : "text-[var(--text-secondary,#525252)]"
                  )}
                >
                  <span className={selected ? "font-semibold text-[var(--text-primary,#0A0A0A)]" : ""}>
                    {opt.label}
                  </span>
                  {selected && (
                    <Check
                      className="size-4 text-[var(--component-accent,#007AFF)]"
                      aria-hidden="true"
                    />
                  )}
                </li>
              );
            })
          )}
        </ul>
      )}
    </div>
  );
}

export default Combobox;
