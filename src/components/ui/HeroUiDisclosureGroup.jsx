import React, { createContext, useContext, useMemo, useState } from 'react';

const DisclosureGroupContext = createContext({
  expandedKeys: [],
  toggleKey: () => {},
  allowsMultipleExpanded: false,
  isDisabled: false,
});

export function HeroUiDisclosureGroup({
  expandedKeys: controlledKeys,
  defaultExpandedKeys = [],
  onExpandedChange,
  allowsMultipleExpanded = false,
  isDisabled = false,
  className = '',
  children,
  ...props
}) {
  const [internalKeys, setInternalKeys] = useState(
    Array.from(defaultExpandedKeys),
  );
  const expandedKeys =
    controlledKeys !== undefined ? Array.from(controlledKeys) : internalKeys;

  const toggleKey = (key) => {
    if (isDisabled) return;
    const isCurrentlyExpanded = expandedKeys.includes(key);
    let next;
    if (isCurrentlyExpanded) {
      next = expandedKeys.filter((k) => k !== key);
    } else {
      next = allowsMultipleExpanded ? [...expandedKeys, key] : [key];
    }
    if (controlledKeys === undefined) setInternalKeys(next);
    onExpandedChange?.(new Set(next));
  };

  const contextValue = useMemo(
    () => ({ expandedKeys, toggleKey, allowsMultipleExpanded, isDisabled }),
    [expandedKeys, allowsMultipleExpanded, isDisabled],
  );

  return (
    <DisclosureGroupContext.Provider value={contextValue}>
      <div
        role="region"
        data-slot="disclosure-group"
        className={`flex w-full flex-col gap-2 ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </DisclosureGroupContext.Provider>
  );
}

HeroUiDisclosureGroup.displayName = 'HeroUI.DisclosureGroup';

export function useDisclosureGroupContext() {
  return useContext(DisclosureGroupContext);
}

export default HeroUiDisclosureGroup;
