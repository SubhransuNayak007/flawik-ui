import React, { createContext, useContext, useState } from "react";
import { Search } from "lucide-react";

const cx = (...classes) => classes.filter(Boolean).join(" ");

const CommandContext = createContext(null);

export function Command({ className, children, ...props }) {
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();

  return (
    <CommandContext.Provider value={{ query, setQuery, normalized }}>
      <div
        data-slot="command"
        className={cx(
          "flex h-full w-full flex-col overflow-hidden rounded-xl border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] text-[var(--text-primary,#0A0A0A)] shadow-[var(--shadow-sm)]",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </CommandContext.Provider>
  );
}

export function CommandInput({ placeholder = "Type a command or search...", className, ...props }) {
  const ctx = useContext(CommandContext);
  if (!ctx) throw new Error("CommandInput must be used within Command");

  return (
    <div
      data-slot="command-input-wrapper"
      className="flex h-10 items-center gap-2 border-b border-[var(--border,#E5E5E5)] px-3"
    >
      <Search className="size-4 shrink-0 text-[var(--text-subtle,#737373)]" aria-hidden="true" />
      <input
        type="text"
        data-slot="command-input"
        value={ctx.query}
        onChange={(e) => ctx.setQuery(e.target.value)}
        placeholder={placeholder}
        className={cx(
          "h-full w-full bg-transparent text-sm text-[var(--text-primary,#0A0A0A)] outline-none placeholder:text-[var(--text-subtle,#737373)]",
          className
        )}
        {...props}
      />
    </div>
  );
}

export function CommandList({ className, children, ...props }) {
  return (
    <div
      role="listbox"
      data-slot="command-list"
      className={cx("max-h-72 overflow-y-auto p-1", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function CommandGroup({ heading, className, children, ...props }) {
  const ctx = useContext(CommandContext);
  const arr = React.Children.toArray(children);
  const normalized = ctx?.normalized || "";
  const visibleChildren = normalized
    ? arr.filter((child) => {
        if (!React.isValidElement(child)) return false;
        const text = String(child.props.value ?? child.props.children ?? "").toLowerCase();
        return text.includes(normalized);
      })
    : arr;

  if (visibleChildren.length === 0) return null;

  return (
    <div data-slot="command-group" className={cx("py-1", className)} {...props}>
      {heading && (
        <div className="px-2 py-1.5 text-xs font-semibold text-[var(--text-subtle,#737373)]">
          {heading}
        </div>
      )}
      {visibleChildren}
    </div>
  );
}

export function CommandItem({ onSelect, disabled = false, className, children, ...props }) {
  return (
    <button
      type="button"
      role="option"
      aria-selected="false"
      disabled={disabled}
      data-slot="command-item"
      onClick={() => !disabled && onSelect?.()}
      className={cx(
        "relative flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm text-[var(--text-primary,#0A0A0A)] transition-colors hover:bg-[var(--sunken,#F5F5F5)] focus-visible:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent,#007AFF)] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-[var(--text-subtle,#737373)]",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function CommandShortcut({ className, ...props }) {
  return (
    <span
      data-slot="command-shortcut"
      className={cx("ml-auto text-xs text-[var(--text-subtle,#737373)]", className)}
      {...props}
    />
  );
}

export function CommandSeparator({ className, ...props }) {
  return (
    <div
      role="separator"
      data-slot="command-separator"
      className={cx("-mx-1 my-1 h-px bg-[var(--border,#E5E5E5)]", className)}
      {...props}
    />
  );
}

export default Command;
