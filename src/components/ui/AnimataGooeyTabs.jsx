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
import { motion } from 'framer-motion';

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

const GooeyTabsContext = createContext(null);
const GooeyTabSlotContext = createContext(null);

function useGooeyTabs() {
  const context = use(GooeyTabsContext);
  if (!context) throw new Error('GooeyTabs primitives must be used within <AnimataGooeyTabs>.');
  return context;
}

function GooeyTabSlot({ index, count, children }) {
  const value = useMemo(() => ({ index, count }), [index, count]);
  return <GooeyTabSlotContext.Provider value={value}>{children}</GooeyTabSlotContext.Provider>;
}

function useGooeyTabSlot() {
  const context = use(GooeyTabSlotContext);
  if (!context) throw new Error('GooeyTabs.Tab must be a direct child of <GooeyTabs.List>.');
  return context;
}

function textFromNode(node) {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textFromNode).join('');
  if (isValidElement(node)) return textFromNode(node.props?.children);
  return '';
}

function GooeyFilter({ filterId, intensity, contrast, lightness, className, children }) {
  return (
    <div style={{ filter: `url(#${filterId})`, isolation: 'isolate' }} className={cn('relative flex flex-wrap rounded-md', className)}>
      <svg aria-hidden="true" className="absolute size-0" xmlns="http://www.w3.org/2000/svg">
        <title>Gooey filter</title>
        <defs>
          <filter id={filterId}>
            <feGaussianBlur in="SourceGraphic" stdDeviation={intensity} result="blur" />
            <feColorMatrix
              in="blur"
              type="matrix"
              values={`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${contrast} ${lightness}`}
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>
      {children}
    </div>
  );
}

function GooeyTabsRoot({
  children,
  defaultActiveIndex = 0,
  activeIndex: activeIndexProp,
  onActiveIndexChange,
  intensity = 6,
  contrast = 18,
  lightness = -7,
  className = '',
}) {
  const { activeIndex, setActiveIndex, focusedIndex, setFocusedIndex } = useTabSelection({
    defaultActiveIndex,
    activeIndex: activeIndexProp,
    onActiveIndexChange,
  });
  const filterId = `gooey-tabs-${useId().replace(/:/g, '')}`;

  const rootContext = useMemo(
    () => ({ activeIndex, setActiveIndex, focusedIndex, setFocusedIndex, filterId, intensity, contrast, lightness }),
    [activeIndex, setActiveIndex, focusedIndex, setFocusedIndex, filterId, intensity, contrast, lightness],
  );

  return (
    <GooeyTabsContext.Provider value={rootContext}>
      <div className={className}>{children}</div>
    </GooeyTabsContext.Provider>
  );
}

function GooeyTabsList({
  className = '',
  children,
  'aria-label': ariaLabel = 'Tabs',
  onKeyDown,
  onFocusCapture,
  ...props
}) {
  const { activeIndex, setActiveIndex, setFocusedIndex, filterId, intensity, contrast, lightness } =
    useGooeyTabs();
  const tabs = Children.toArray(children).filter(isValidElement);
  const count = tabs.length;

  return (
    <div className={cn('inline-flex min-h-11 items-center rounded-lg bg-[var(--sunken)] p-1', className)}>
      <GooeyFilter filterId={filterId} intensity={intensity} contrast={contrast} lightness={lightness}>
        <nav aria-label={ariaLabel} className="overflow-visible" {...props}>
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
            className="flex flex-wrap"
          >
            {tabs.map((tab, index) => (
              <GooeyTabSlot key={tab.key ?? index} index={index} count={count}>
                {tab}
              </GooeyTabSlot>
            ))}
          </div>
        </nav>
      </GooeyFilter>
    </div>
  );
}

function GooeyTabsIcon({ className = '', ...props }) {
  return (
    <span
      aria-hidden="true"
      className={cn('inline-flex shrink-0 empty:hidden [&_svg]:size-4', className)}
      {...props}
    />
  );
}

function GooeyTabsLabel({ className = '', ...props }) {
  return (
    <span
      className={cn('min-w-0 overflow-hidden select-none whitespace-nowrap text-sm font-semibold', className)}
      {...props}
    />
  );
}

function getGooeyTabParts(children, Icon, Label) {
  let hasIcon = false;
  let visibleLabel = '';
  Children.forEach(children, (child) => {
    if (!isValidElement(child)) return;
    if (child.type === Icon) hasIcon = true;
    if (child.type === Label) visibleLabel += textFromNode(child.props?.children);
  });
  return { hasIcon, visibleLabel: visibleLabel.trim() };
}

function gooeyTabGridClass(isSelected, hasIcon, hasLabel) {
  if (hasIcon && hasLabel) {
    return isSelected ? 'grid-cols-[auto_1fr] gap-2 px-4' : 'grid-cols-[auto_0fr] gap-0 px-2';
  }
  if (hasIcon) return 'grid-cols-[auto] px-3';
  if (hasLabel) {
    return isSelected ? 'grid-cols-[1fr] gap-0 px-4' : 'grid-cols-[0fr] gap-0 px-2';
  }
  return isSelected ? 'px-4' : 'px-2';
}

function GooeyTabsTab({
  color = 'bg-[var(--component-accent-fill)]',
  label,
  className = '',
  children,
  onClick,
  onFocus,
  ...props
}) {
  const { activeIndex, setActiveIndex, setFocusedIndex } = useGooeyTabs();
  const { index, count } = useGooeyTabSlot();
  const isSelected = activeIndex === index;

  const { hasIcon, visibleLabel } = getGooeyTabParts(children, GooeyTabsIcon, GooeyTabsLabel);
  const hasVisibleLabel = Boolean(visibleLabel);
  const ariaLabel = label ?? (hasVisibleLabel ? undefined : `Tab ${index + 1}`);

  return (
    <motion.button
      type="button"
      role="tab"
      aria-selected={isSelected}
      {...(ariaLabel ? { 'aria-label': ariaLabel } : {})}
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
        'relative grid h-9 cursor-pointer items-center overflow-visible text-white',
        'transition-[grid-template-columns,gap,padding,margin,border-radius] duration-200 ease-in-out motion-reduce:transition-none',
        gooeyTabGridClass(isSelected, hasIcon, hasVisibleLabel),
        color,
        isSelected && activeIndex !== 0 && activeIndex !== count - 1 && 'mx-4',
        isSelected && activeIndex === 0 && 'mr-4',
        isSelected && activeIndex === count - 1 && 'ml-4',
        className,
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}

/**
 * AnimataGooeyTabs — SVG-filtered metaball tab bar where the active tab separates cleanly from its neighbors.
 * Adapted from codse/animata (MIT).
 */
const AnimataGooeyTabs = Object.assign(GooeyTabsRoot, {
  List: GooeyTabsList,
  Tab: GooeyTabsTab,
  Icon: GooeyTabsIcon,
  Label: GooeyTabsLabel,
});

export default AnimataGooeyTabs;
export { GooeyTabsIcon, GooeyTabsLabel, GooeyTabsList, GooeyTabsRoot, GooeyTabsTab };
