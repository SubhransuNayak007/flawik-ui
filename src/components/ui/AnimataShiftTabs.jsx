import React, {
  Children,
  createContext,
  isValidElement,
  use,
  useCallback,
  useMemo,
  useState,
} from 'react';

const cn = (...c) => c.filter(Boolean).join(' ');

function tabFocusClass(radiusClass) {
  return cn(
    radiusClass,
    'outline-none focus-visible:z-10',
    'focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]',
  );
}

function useTabSelection({ defaultActiveIndex = 0, activeIndex: activeIndexProp, onActiveIndexChange }) {
  const [uncontrolledIndex, setUncontrolledIndex] = useState(defaultActiveIndex);
  const [keyboardFocusIndex, setKeyboardFocusIndex] = useState(null);
  const activeIndex = activeIndexProp ?? uncontrolledIndex;
  const focusedIndex = keyboardFocusIndex ?? (activeIndex >= 0 ? activeIndex : 0);

  const setActiveIndex = useCallback(
    (index) => {
      onActiveIndexChange?.(index);
      if (activeIndexProp === undefined) setUncontrolledIndex(index);
      setKeyboardFocusIndex(null);
    },
    [activeIndexProp, onActiveIndexChange],
  );

  const setFocusedIndex = useCallback((index) => setKeyboardFocusIndex(index), []);
  return { activeIndex, setActiveIndex, focusedIndex, setFocusedIndex };
}

function focusTabInList(tablist, index) {
  queueMicrotask(() => {
    tablist.querySelectorAll('[role="tab"]')[index]?.focus();
  });
}

function handleTabListFocusCapture(event, activeIndex, setFocusedIndex) {
  const related = event.relatedTarget;
  if (related && event.currentTarget.contains(related)) return;
  const index = activeIndex >= 0 ? activeIndex : 0;
  setFocusedIndex(index);
  focusTabInList(event.currentTarget, index);
}

function handleTabListKeyDown(event, count, setActiveIndex, setFocusedIndex) {
  if (count < 1) return;
  const tablist = event.currentTarget;
  const tabs = tablist.querySelectorAll('[role="tab"]');
  const currentTab = event.target.closest('[role="tab"]');
  if (!currentTab || !tablist.contains(currentTab)) return;

  const currentIndex = Array.from(tabs).indexOf(currentTab);
  if (currentIndex === -1) return;

  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    setActiveIndex(currentIndex);
    setFocusedIndex(currentIndex);
    return;
  }

  if (count < 2) return;
  let next = null;
  switch (event.key) {
    case 'ArrowRight':
    case 'ArrowDown':
      next = (currentIndex + 1) % count;
      break;
    case 'ArrowLeft':
    case 'ArrowUp':
      next = (currentIndex - 1 + count) % count;
      break;
    case 'Home':
      next = 0;
      break;
    case 'End':
      next = count - 1;
      break;
    default:
      return;
  }

  event.preventDefault();
  setFocusedIndex(next);
  focusTabInList(tablist, next);
}

const ShiftTabsContext = createContext(null);
const ShiftTabSlotContext = createContext(null);

function useShiftTabs() {
  const context = use(ShiftTabsContext);
  if (!context) throw new Error('ShiftTabs primitives must be used within <AnimataShiftTabs>.');
  return context;
}

function ShiftTabSlot({ index, children }) {
  const value = useMemo(() => ({ index }), [index]);
  return <ShiftTabSlotContext.Provider value={value}>{children}</ShiftTabSlotContext.Provider>;
}

function useShiftTabSlot() {
  const context = use(ShiftTabSlotContext);
  if (!context) throw new Error('ShiftTabs.Tab must be a direct child of <ShiftTabs.List>.');
  return context;
}

function ShiftTabsRoot({
  children,
  defaultActiveIndex = 0,
  activeIndex: activeIndexProp,
  onActiveIndexChange,
  className = '',
}) {
  const { activeIndex, setActiveIndex, focusedIndex, setFocusedIndex } = useTabSelection({
    defaultActiveIndex,
    activeIndex: activeIndexProp,
    onActiveIndexChange,
  });

  const rootContext = useMemo(
    () => ({ activeIndex, setActiveIndex, focusedIndex, setFocusedIndex }),
    [activeIndex, setActiveIndex, focusedIndex, setFocusedIndex],
  );

  return (
    <ShiftTabsContext.Provider value={rootContext}>
      <div className={className}>{children}</div>
    </ShiftTabsContext.Provider>
  );
}

function ShiftTabsList({
  className = '',
  children,
  'aria-label': ariaLabel = 'Tabs',
  onKeyDown,
  onFocusCapture,
  ...props
}) {
  const { activeIndex, setActiveIndex, setFocusedIndex } = useShiftTabs();
  const tabs = Children.toArray(children).filter(isValidElement);
  const count = tabs.length;

  return (
    <nav aria-label={ariaLabel} className={cn('w-fit overflow-visible rounded-lg bg-[var(--sunken)] p-1', className)} {...props}>
      <div
        role="tablist"
        tabIndex={0}
        onFocusCapture={(event) => {
          onFocusCapture?.(event);
          handleTabListFocusCapture(event, activeIndex, setFocusedIndex);
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (!event.defaultPrevented) handleTabListKeyDown(event, count, setActiveIndex, setFocusedIndex);
        }}
        className="flex min-h-9 flex-wrap items-center justify-center gap-1"
      >
        {tabs.map((tab, index) => (
          <ShiftTabSlot key={tab.key ?? index} index={index}>
            {tab}
          </ShiftTabSlot>
        ))}
      </div>
    </nav>
  );
}

function ShiftTabsLabel({ className = '', ...props }) {
  return <span className={cn('select-none text-center text-sm font-semibold', className)} {...props} />;
}

function ShiftTabsTab({ className = '', children, label, onClick, onFocus, ...props }) {
  const { activeIndex, setActiveIndex, setFocusedIndex } = useShiftTabs();
  const { index } = useShiftTabSlot();
  const isSelected = activeIndex === index;

  return (
    <button
      type="button"
      role="tab"
      aria-selected={isSelected}
      {...(label ? { 'aria-label': label } : {})}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) setActiveIndex(index);
      }}
      onFocus={(event) => {
        onFocus?.(event);
        if (!event.defaultPrevented) setFocusedIndex(index);
      }}
      className={cn(
        tabFocusClass('rounded-md'),
        'transition-colors duration-200',
        'active:scale-[0.97] motion-reduce:active:scale-100',
        isSelected ? 'bg-transparent' : 'bg-transparent hover:bg-[var(--text-primary)]',
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          'flex h-9 items-center justify-center rounded-md border-2 bg-[var(--surface)] px-4',
          'transition-transform duration-200 ease-out motion-reduce:transition-none motion-reduce:hover:rotate-0',
          isSelected
            ? 'rotate-0 border-[var(--component-accent)] text-[var(--component-accent)]'
            : 'origin-top-right border-[var(--border-strong)] text-[var(--text-primary)] hover:rotate-6',
        )}
      >
        {children}
      </span>
    </button>
  );
}

/**
 * AnimataShiftTabs — tactile offset-tilt tabs that snap flat and highlight with the blue accent on selection.
 * Adapted from codse/animata (MIT).
 */
const AnimataShiftTabs = Object.assign(ShiftTabsRoot, {
  List: ShiftTabsList,
  Tab: ShiftTabsTab,
  Label: ShiftTabsLabel,
});

export default AnimataShiftTabs;
export { ShiftTabsLabel, ShiftTabsList, ShiftTabsRoot, ShiftTabsTab };
