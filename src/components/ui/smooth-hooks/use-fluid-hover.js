"use client";
import {
  useCallback,
  useEffect,
  useRef,
  useState
} from "react";
const pickNearest = ({
  axis,
  point,
  rects,
  containerRect,
  scroll,
  border,
  layoutSize,
  isDisabled
}) => {
  const scaleX = layoutSize.width > 0 ? containerRect.width / layoutSize.width : 1;
  const scaleY = layoutSize.height > 0 ? containerRect.height / layoutSize.height : 1;
  let closestIndex = null;
  let closestDistance = Number.POSITIVE_INFINITY;
  let containingIndex = null;
  for (let index = 0; index < rects.length; index++) {
    const r = rects[index];
    if (!r) {
      continue;
    }
    if (isDisabled?.(index)) {
      continue;
    }
    if (axis === "xy") {
      const left = containerRect.left + (border.x + r.left - scroll.x) * scaleX;
      const top = containerRect.top + (border.y + r.top - scroll.y) * scaleY;
      const width = r.width * scaleX;
      const height = r.height * scaleY;
      if (point.x >= left && point.x <= left + width && point.y >= top && point.y <= top + height) {
        containingIndex = index;
      }
      const distance2 = Math.hypot(
        point.x - (left + width / 2),
        point.y - (top + height / 2)
      );
      if (distance2 < closestDistance) {
        closestDistance = distance2;
        closestIndex = index;
      }
      continue;
    }
    const horizontal = axis === "x";
    const mousePos = horizontal ? point.x : point.y;
    const scale = horizontal ? scaleX : scaleY;
    const itemStart = (horizontal ? containerRect.left : containerRect.top) + ((horizontal ? border.x : border.y) + (horizontal ? r.left : r.top) - (horizontal ? scroll.x : scroll.y)) * scale;
    const itemSize = (horizontal ? r.width : r.height) * scale;
    if (mousePos >= itemStart && mousePos <= itemStart + itemSize) {
      containingIndex = index;
    }
    const distance = Math.abs(mousePos - (itemStart + itemSize / 2));
    if (distance < closestDistance) {
      closestDistance = distance;
      closestIndex = index;
    }
  }
  return containingIndex ?? closestIndex;
};
const ACTIVE_ATTR = "data-fluid-hover-active";
const ACTIVE_INDEX_ATTR = "data-fluid-hover-active-index";
const ACTIVATOR_SELECTOR = "a[href], button, [role='menuitem'], [role='menuitemradio'], [role='menuitemcheckbox'], [role='option'], [role='radio'], [role='checkbox'], [role='tab'], [role='link'], [role='button']";
const resolveActivator = (element) => {
  if (element.matches(ACTIVATOR_SELECTOR) || element.hasAttribute("tabindex")) {
    return element;
  }
  return element.querySelector(ACTIVATOR_SELECTOR) ?? element;
};
const MEASUREMENT_ATTEMPTS = 3;
const useFluidHover = (containerRef, options = {}) => {
  const { axis = "y", isItemDisabled, gapClick = true } = options;
  const gapClickMaxDistance = typeof gapClick === "object" ? gapClick.maxDistance ?? Number.POSITIVE_INFINITY : Number.POSITIVE_INFINITY;
  const itemsRef = useRef(/* @__PURE__ */ new Map());
  const [activeIndex, setActiveIndex] = useState(null);
  const activeIndexRef = useRef(null);
  activeIndexRef.current = activeIndex;
  useEffect(() => {
    const container = containerRef.current;
    if (activeIndex === null) {
      container?.removeAttribute(ACTIVE_INDEX_ATTR);
    } else {
      container?.setAttribute(ACTIVE_INDEX_ATTR, String(activeIndex));
    }
    const active = activeIndex === null ? void 0 : itemsRef.current.get(activeIndex);
    active?.setAttribute(ACTIVE_ATTR, "");
    return () => {
      active?.removeAttribute(ACTIVE_ATTR);
      if (activeIndex !== null) {
        itemsRef.current.get(activeIndex)?.removeAttribute(ACTIVE_ATTR);
      }
    };
  }, [activeIndex, containerRef]);
  const [itemRects, setItemRects] = useState([]);
  const [isMeasured, setIsMeasured] = useState(false);
  const itemRectsRef = useRef([]);
  const sessionRef = useRef(0);
  const rafIdRef = useRef(null);
  const remeasureRafIdRef = useRef(null);
  const runMeasurement = useCallback(() => {
    const container = containerRef.current;
    if (!container) {
      return false;
    }
    const rects = [];
    let everyItemHasLayout = true;
    for (const [index, element] of itemsRef.current) {
      const hasLayoutBox = element.offsetParent !== null || element.offsetWidth > 0 || element.offsetHeight > 0;
      if (!hasLayoutBox) {
        everyItemHasLayout = false;
        continue;
      }
      let top = element.offsetTop;
      let left = element.offsetLeft;
      let ancestor = element.offsetParent;
      while (ancestor && ancestor !== container && container.contains(ancestor)) {
        top += ancestor.offsetTop + ancestor.clientTop;
        left += ancestor.offsetLeft + ancestor.clientLeft;
        ancestor = ancestor.offsetParent;
      }
      rects[index] = {
        height: element.offsetHeight,
        left,
        top,
        width: element.offsetWidth
      };
    }
    if (!everyItemHasLayout) {
      return false;
    }
    const prev = itemRectsRef.current;
    let changed = prev.length !== rects.length;
    for (let i = 0; !changed && i < rects.length; i++) {
      const p = prev[i];
      const r = rects[i];
      if (p === r) {
        continue;
      }
      changed = !(p && r) || p.top !== r.top || p.left !== r.left || p.width !== r.width || p.height !== r.height;
    }
    if (changed) {
      itemRectsRef.current = rects;
      setItemRects(rects);
    }
    return true;
  }, [containerRef]);
  const measureItems = useCallback(() => {
    runMeasurement();
  }, [runMeasurement]);
  const scheduleMeasurement = useCallback(
    (attemptsLeft) => {
      if (remeasureRafIdRef.current !== null) {
        cancelAnimationFrame(remeasureRafIdRef.current);
      }
      remeasureRafIdRef.current = requestAnimationFrame(() => {
        remeasureRafIdRef.current = null;
        if (runMeasurement()) {
          setIsMeasured(true);
        } else if (attemptsLeft > 1) {
          scheduleMeasurement(attemptsLeft - 1);
        }
      });
    },
    [runMeasurement]
  );
  const remeasure = useCallback(() => {
    setIsMeasured(false);
    scheduleMeasurement(MEASUREMENT_ATTEMPTS);
  }, [scheduleMeasurement]);
  const itemRoRef = useRef(null);
  const getItemRo = useCallback(() => {
    if (itemRoRef.current === null && typeof ResizeObserver !== "undefined") {
      itemRoRef.current = new ResizeObserver(
        () => scheduleMeasurement(MEASUREMENT_ATTEMPTS)
      );
    }
    return itemRoRef.current;
  }, [scheduleMeasurement]);
  const registerItem = useCallback(
    (index, element) => {
      if (element) {
        itemsRef.current.set(index, element);
        getItemRo()?.observe(element);
        if (index === activeIndexRef.current) {
          element.setAttribute(ACTIVE_ATTR, "");
        }
      } else {
        const previous = itemsRef.current.get(index);
        if (previous) {
          itemRoRef.current?.unobserve(previous);
        }
        previous?.removeAttribute(ACTIVE_ATTR);
        itemsRef.current.delete(index);
        if (index === activeIndexRef.current) {
          setActiveIndex(
            (current) => current === index && !itemsRef.current.has(index) ? null : current
          );
        }
      }
      remeasure();
    },
    [remeasure, getItemRo]
  );
  const handleMouseMove = useCallback(
    (e) => {
      const mouseX = e.clientX;
      const mouseY = e.clientY;
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      rafIdRef.current = requestAnimationFrame(() => {
        rafIdRef.current = null;
        const container = containerRef.current;
        if (!container) {
          return;
        }
        setActiveIndex(
          pickNearest({
            axis,
            border: { x: container.clientLeft, y: container.clientTop },
            containerRect: container.getBoundingClientRect(),
            isDisabled: isItemDisabled ? (index) => {
              const el = itemsRef.current.get(index);
              return Boolean(el && isItemDisabled(el));
            } : void 0,
            layoutSize: {
              height: container.offsetHeight,
              width: container.offsetWidth
            },
            point: { x: mouseX, y: mouseY },
            rects: itemRectsRef.current,
            scroll: { x: container.scrollLeft, y: container.scrollTop }
          })
        );
      });
    },
    [axis, containerRef, isItemDisabled]
  );
  const handleMouseEnter = useCallback(() => {
    sessionRef.current += 1;
  }, []);
  const handleMouseLeave = useCallback(() => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    setActiveIndex(null);
  }, []);
  const handleClick = useCallback(
    (e) => {
      const target = e.target;
      if (!target) {
        return;
      }
      for (const element2 of itemsRef.current.values()) {
        if (element2.contains(target)) {
          return;
        }
      }
      if (!target.isConnected) {
        return;
      }
      const control = target.closest?.(
        "input, textarea, select, button, a, summary, [contenteditable], [role='textbox'], [role='searchbox'], [role='button']"
      );
      if (control) {
        return;
      }
      if (gapClick === false) {
        return;
      }
      const index = activeIndexRef.current;
      if (index === null) {
        return;
      }
      const element = itemsRef.current.get(index);
      if (!element || isItemDisabled?.(element)) {
        return;
      }
      if (gapClickMaxDistance !== Number.POSITIVE_INFINITY) {
        const r = element.getBoundingClientRect();
        const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right);
        const dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
        if (Math.hypot(dx, dy) > gapClickMaxDistance) {
          return;
        }
      }
      resolveActivator(element).click();
    },
    [isItemDisabled, gapClick, gapClickMaxDistance]
  );
  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === "undefined") {
      return;
    }
    const ro = new ResizeObserver(
      () => scheduleMeasurement(MEASUREMENT_ATTEMPTS)
    );
    ro.observe(container);
    return () => ro.disconnect();
  }, [containerRef, scheduleMeasurement]);
  useEffect(
    () => () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      if (remeasureRafIdRef.current !== null) {
        cancelAnimationFrame(remeasureRafIdRef.current);
      }
      itemRoRef.current?.disconnect();
      itemRoRef.current = null;
    },
    []
  );
  return {
    activeIndex,
    handlers: {
      onClick: handleClick,
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave,
      onMouseMove: handleMouseMove
    },
    isMeasured,
    itemRects,
    measureItems,
    registerItem,
    remeasure,
    sessionRef,
    setActiveIndex
  };
};
const useRegisterFluidHoverItem = (registerItem, index, ref) => {
  useEffect(() => {
    if (!registerItem || index === void 0) {
      return;
    }
    registerItem(index, ref.current);
    return () => registerItem(index, null);
  }, [index, registerItem, ref]);
};
export {
  ACTIVE_ATTR,
  ACTIVE_INDEX_ATTR,
  pickNearest,
  useFluidHover,
  useRegisterFluidHoverItem
};
