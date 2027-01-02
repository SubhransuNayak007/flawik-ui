import React, { useMemo, useState } from "react";
import { TagGroupContext } from "./HeroUiTag";

function TagGroupRoot({
  children,
  size = "md",
  variant = "default",
  selectionMode = "none",
  selectedKeys: controlledSelected,
  defaultSelectedKeys = [],
  onSelectionChange,
  onRemove,
  className = "",
  ...restProps
}) {
  const [internalKeys, setInternalKeys] = useState(() => new Set(defaultSelectedKeys));
  const selectedKeys = useMemo(
    () => (controlledSelected !== undefined ? new Set(controlledSelected) : internalKeys),
    [controlledSelected, internalKeys],
  );

  const onToggleKey =
    selectionMode === "none"
      ? null
      : (key) => {
          const next = new Set(selectionMode === "single" ? [] : selectedKeys);
          if (selectedKeys.has(key)) next.delete(key);
          else next.add(key);
          if (controlledSelected === undefined) setInternalKeys(next);
          onSelectionChange?.(next);
        };

  const ctx = useMemo(
    () => ({ size, variant, selectedKeys, onToggleKey, onRemoveKey: onRemove ?? null }),
    [size, variant, selectedKeys, onToggleKey, onRemove],
  );

  return (
    <TagGroupContext.Provider value={ctx}>
      <div
        data-slot="tag-group"
        className={`flex flex-col gap-2 ${className}`.trim()}
        {...restProps}
      >
        {children}
      </div>
    </TagGroupContext.Provider>
  );
}

function TagGroupList({ children, className = "", ...restProps }) {
  return (
    <div
      role="listbox"
      data-slot="tag-group-list"
      className={`flex flex-wrap gap-2 ${className}`.trim()}
      {...restProps}
    >
      {children}
    </div>
  );
}

export const HeroUiTagGroup = Object.assign(TagGroupRoot, {
  List: TagGroupList,
});

export default HeroUiTagGroup;
