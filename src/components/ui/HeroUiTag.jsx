import React, { createContext, useContext } from "react";
import { X } from "lucide-react";

export const TagGroupContext = createContext({
  size: "md",
  variant: "default",
  selectedKeys: new Set(),
  onToggleKey: null,
  onRemoveKey: null,
});

const SIZE_CLASSES = {
  sm: "h-6 px-2 text-xs gap-1",
  md: "h-7 px-2.5 text-xs gap-1.5",
  lg: "h-8 px-3 text-sm gap-1.5",
};

const VARIANT_CLASSES = {
  default:
    "border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--sunken)]",
  surface:
    "border border-transparent bg-[var(--sunken)] text-[var(--text-primary)] hover:border-[var(--border)]",
};

function TagRoot({
  children,
  id,
  size: sizeProp,
  variant: variantProp,
  isSelected: selectedProp,
  isDisabled = false,
  allowsRemoving,
  onRemove,
  onClick,
  className = "",
  ...restProps
}) {
  const group = useContext(TagGroupContext);
  const size = sizeProp ?? group.size ?? "md";
  const variant = variantProp ?? group.variant ?? "default";
  const isSelected =
    selectedProp !== undefined ? selectedProp : id != null ? group.selectedKeys?.has(id) : false;
  const canRemove = allowsRemoving ?? Boolean(onRemove || group.onRemoveKey);

  const handleSelect = (e) => {
    if (isDisabled) return;
    if (group.onToggleKey && id != null) {
      group.onToggleKey(id);
    }
    onClick?.(e);
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    if (isDisabled) return;
    if (onRemove) onRemove(id);
    else if (group.onRemoveKey && id != null) group.onRemoveKey(id);
  };

  const sizeClass = SIZE_CLASSES[size] ?? SIZE_CLASSES.md;
  const variantClass = isSelected
    ? "border border-[var(--component-accent-fill,#0071EB)] bg-[var(--component-accent-fill,#0071EB)] text-[var(--text-inverse)]"
    : (VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.default);

  return (
    <span
      role="option"
      aria-selected={isSelected}
      aria-disabled={isDisabled || undefined}
      tabIndex={isDisabled ? -1 : 0}
      data-slot="tag"
      data-selected={isSelected || undefined}
      data-disabled={isDisabled || undefined}
      onClick={handleSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleSelect(e);
        } else if ((e.key === "Backspace" || e.key === "Delete") && canRemove) {
          e.preventDefault();
          handleRemove(e);
        }
      }}
      className={`inline-flex cursor-pointer items-center rounded-full font-semibold select-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
        isDisabled ? "cursor-not-allowed opacity-50" : ""
      } ${sizeClass} ${variantClass} ${className}`.trim()}
      {...restProps}
    >
      <span className="truncate">{children}</span>
      {canRemove && (
        <button
          type="button"
          aria-label="Remove tag"
          data-slot="tag-remove-button"
          disabled={isDisabled}
          onClick={handleRemove}
          className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          <X className="h-3 w-3" aria-hidden="true" />
        </button>
      )}
    </span>
  );
}

export const HeroUiTag = Object.assign(TagRoot, {
  RemoveButton: function TagRemoveButton({ onClick, className = "", ...props }) {
    return (
      <button
        type="button"
        aria-label="Remove tag"
        data-slot="tag-remove-button"
        onClick={onClick}
        className={`inline-flex h-4 w-4 items-center justify-center rounded-full opacity-70 hover:opacity-100 ${className}`.trim()}
        {...props}
      >
        <X className="h-3 w-3" aria-hidden="true" />
      </button>
    );
  },
});

export default HeroUiTag;
