import React, {
  Children,
  createContext,
  isValidElement,
  use,
  useCallback,
  useId,
  useMemo,
  useState,
} from 'react';
import { motion, useReducedMotion } from 'framer-motion';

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
      if (activeIndexProp === undefined) {
        setUncontrolledIndex(index);
      }
      setKeyboardFocusIndex(null);
    },
    [activeIndexProp, onActiveIndexChange],
  );

  const setFocusedIndex = useCallback((index) => {
    setKeyboardFocusIndex(index);
  }, []);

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

const INDICATOR_SPRING = { type: 'spring', stiffness: 380, damping: 34, mass: 0.75 };
const LABEL_TRANSITION = { duration: 0.28, ease: [0.32, 0.72, 0, 1] };

const FluidTabsContext = createContext(null);
const FluidTabSlotContext = createContext(null);

function useFluidTabs() {
  const context = use(FluidTabsContext);
  if (!context) throw new Error('FluidTabs primitives must be used within <AnimataFluidTabs>.');
  return context;
}

function FluidTabSlot({ index, children }) {
  const value = useMemo(() => ({ index }), [index]);
  return <FluidTabSlotContext.Provider value={value}>{children}</FluidTabSlotContext.Provider>;
}

function useFluidTabSlot() {
  const context = use(FluidTabSlotContext);
  if (!context) throw new Error('FluidTabs.Tab must be a direct child of <FluidTabs.List>.');
  return context;
}

function FluidTabsRoot({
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
  const indicatorLayoutId = `fluid-tab-indicator-${useId().replace(/:/g, '')}`;

  const rootContext = useMemo(
    () => ({ activeIndex, setActiveIndex, focusedIndex, setFocusedIndex, indicatorLayoutId }),
    [activeIndex, setActiveIndex, focusedIndex, setFocusedIndex, indicatorLayoutId],
  );

  return (
    <FluidTabsContext.Provider value={rootContext}>
      <div className={cn('flex w-full max-w-md items-center justify-center', className)}>
        {children}
      </div>
    </FluidTabsContext.Provider>
  );
}

function FluidTabsList({
  className = '',
  children,
  'aria-label': ariaLabel = 'Tabs',
  onKeyDown,
  onFocusCapture,
  ...props
}) {
  const { activeIndex, setActiveIndex, setFocusedIndex } = useFluidTabs();
  const tabs = Children.toArray(children).filter(isValidElement);
  const count = tabs.length;

  return (
    <nav
      aria-label={ariaLabel}
      className={cn('relative flex h-11 items-center overflow-visible rounded-full bg-[var(--sunken)] p-1', className)}
      {...props}
    >
      <div
        role="tablist"
        tabIndex={0}
        onFocusCapture={(event) => {
          onFocusCapture?.(event);
          handleTabListFocusCapture(event, activeIndex, setFocusedIndex);
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (!event.defaultPrevented) {
            handleTabListKeyDown(event, count, setActiveIndex, setFocusedIndex);
          }
        }}
        className="flex w-full gap-1"
      >
        {tabs.map((tab, index) => (
          <FluidTabSlot key={tab.key ?? index} index={index}>
            {tab}
          </FluidTabSlot>
        ))}
      </div>
    </nav>
  );
}

function FluidTabsIcon({ className = '', ...props }) {
  return (
    <span
      aria-hidden="true"
      className={cn('inline-flex shrink-0 empty:hidden [&_svg]:size-4', className)}
      {...props}
    />
  );
}

function FluidTabsLabel({ className = '', ...props }) {
  return <span className={cn('whitespace-nowrap', className)} {...props} />;
}

function FluidTabsTab({ className = '', children, label, onClick, onFocus, ...props }) {
  const { activeIndex, setActiveIndex, setFocusedIndex, indicatorLayoutId } = useFluidTabs();
  const { index } = useFluidTabSlot();
  const reduceMotion = useReducedMotion();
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
        tabFocusClass('rounded-full'),
        'relative z-10 flex h-9 flex-1 items-center justify-center px-4 text-sm font-semibold text-[var(--text-primary)]',
        'motion-reduce:transition-none',
        className,
      )}
      {...props}
    >
      {isSelected ? (
        <motion.span
          layoutId={indicatorLayoutId}
          className="absolute inset-0 block rounded-full bg-[var(--surface)] shadow-sm"
          transition={reduceMotion ? { duration: 0 } : INDICATOR_SPRING}
          aria-hidden="true"
        />
      ) : null}
      <motion.span
        className="relative z-10 inline-flex items-center justify-center gap-2"
        animate={{ scale: reduceMotion ? 1 : isSelected ? 1 : 0.98 }}
        transition={reduceMotion ? { duration: 0 } : LABEL_TRANSITION}
      >
        {children}
      </motion.span>
    </button>
  );
}

/**
 * AnimataFluidTabs — compound segmented tab bar with a spring-animated shared-layout pill indicator.
 * Adapted from codse/animata (MIT).
 */
const AnimataFluidTabs = Object.assign(FluidTabsRoot, {
  List: FluidTabsList,
  Tab: FluidTabsTab,
  Icon: FluidTabsIcon,
  Label: FluidTabsLabel,
});

export default AnimataFluidTabs;
export { FluidTabsIcon, FluidTabsLabel, FluidTabsList, FluidTabsRoot, FluidTabsTab };
