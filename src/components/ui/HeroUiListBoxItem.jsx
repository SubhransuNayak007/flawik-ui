import React, { createContext, useContext, useMemo } from "react";
import { Check } from "lucide-react";
import { useHeroUiListBox } from "./HeroUiListBox";

const ListBoxItemContext = createContext({ isSelected: false, isDisabled: false });

function ListBoxItemRoot({
  children,
  className = "",
  id,
  value,
  textValue,
  isDisabled = false,
  isSelected: forcedSelected,
  variant = "default",
  onPress,
  onClick,
  ...props
}) {
  const listBox = useHeroUiListBox();
  const itemKey = String(id ?? value ?? textValue ?? "");
  const isSelected =
    forcedSelected !== undefined ? forcedSelected : listBox.selectedKeys.has(itemKey);

  const handleSelect = (e) => {
    if (isDisabled) return;
    if (itemKey) {
      listBox.toggleKey(itemKey);
    }
    onPress?.(e);
    onClick?.(e);
  };

  const handleKeyDown = (e) => {
    if (isDisabled) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleSelect(e);
    }
  };

  const contextValue = useMemo(
    () => ({ isSelected, isDisabled, variant }),
    [isSelected, isDisabled, variant]
  );

  return (
    <ListBoxItemContext.Provider value={contextValue}>
      <div
        role="option"
        tabIndex={isDisabled ? -1 : 0}
        aria-selected={isSelected}
        aria-disabled={isDisabled ? "true" : undefined}
        data-slot="list-box-item"
        data-selected={isSelected ? "true" : undefined}
        data-disabled={isDisabled ? "true" : undefined}
        data-variant={variant}
        onClick={handleSelect}
        onKeyDown={handleKeyDown}
        className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm text-[var(--text-primary)] transition-colors select-none hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent,#007AFF)] ${
          isSelected ? "bg-[var(--sunken)] font-semibold" : "font-normal"
        } ${isDisabled ? "cursor-not-allowed opacity-45 hover:bg-transparent" : ""} ${className}`.trim()}
        {...props}
      >
        {typeof children === "function"
          ? children({ isSelected, isDisabled })
          : children}
      </div>
    </ListBoxItemContext.Provider>
  );
}

function ListBoxItemIndicator({ children, className = "", ...props }) {
  const { isSelected } = useContext(ListBoxItemContext);

  const content =
    typeof children === "function"
      ? children({ isSelected })
      : children ?? (
          <Check
            aria-hidden="true"
            data-slot="list-box-item-indicator--checkmark"
            className="h-4 w-4 text-[var(--component-accent,#007AFF)]"
            strokeWidth={2.25}
          />
        );

  return (
    <span
      aria-hidden="true"
      data-slot="list-box-item-indicator"
      data-visible={isSelected ? "true" : undefined}
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center transition-opacity ${
        isSelected ? "opacity-100" : "opacity-0"
      } ${className}`.trim()}
      {...props}
    >
      {content}
    </span>
  );
}

export const HeroUiListBoxItem = Object.assign(ListBoxItemRoot, {
  Indicator: ListBoxItemIndicator,
});

export default HeroUiListBoxItem;
