"use client";
import {
  createContext,
  useContext,
  useLayoutEffect,
  useState
} from "react";
const ACTIVE_TAB_SELECTOR = '[data-slot="tabs-tab"][aria-selected="true"], [data-slot="tabs-tab"][data-active], [data-slot="tabs-tab"][data-state="active"]';
const UNDERLINE_THICKNESS_PX = 2;
const TabsMeasureValueContext = createContext(void 0);
const boxesEqual = (a, b) => {
  if (a === b) {
    return true;
  }
  if (!(a && b)) {
    return false;
  }
  return a.left === b.left && a.top === b.top && a.width === b.width && a.height === b.height;
};
const readActiveTabBox = (list) => {
  const tab = list.querySelector(ACTIVE_TAB_SELECTOR);
  if (!tab) {
    return null;
  }
  return {
    height: tab.offsetHeight,
    left: tab.offsetLeft,
    top: tab.offsetTop,
    width: tab.offsetWidth
  };
};
const useActiveTabIndicatorBox = () => {
  const value = useContext(TabsMeasureValueContext);
  const [node, setNode] = useState(null);
  const [box, setBox] = useState(null);
  useLayoutEffect(() => {
    if (!node) {
      setBox((prev) => prev === null ? prev : null);
      return;
    }
    const list = node.closest('[role="tablist"]');
    if (!list) {
      return;
    }
    const measure = () => {
      const next = readActiveTabBox(list);
      setBox((prev) => {
        if ((value === null || value === void 0) && next === null) {
          return prev === null ? prev : null;
        }
        return boxesEqual(prev, next) ? prev : next;
      });
    };
    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(list);
    for (const tab of list.querySelectorAll("[data-slot='tabs-tab']")) {
      resizeObserver.observe(tab);
    }
    const mutationObserver = new MutationObserver(measure);
    mutationObserver.observe(list, {
      attributeFilter: ["aria-selected", "data-active", "data-state"],
      attributes: true,
      subtree: true
    });
    list.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      list.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [node, value]);
  return { box, ref: setNode };
};
const activeTabIndicatorStyle = (variant, box) => {
  if (!box) {
    return { opacity: 0 };
  }
  const isUnderline = variant === "underline";
  const y = isUnderline ? box.top + box.height - UNDERLINE_THICKNESS_PX : box.top;
  return {
    height: isUnderline ? UNDERLINE_THICKNESS_PX : box.height,
    opacity: 1,
    transform: `translate(${box.left}px, ${y}px)`,
    width: box.width
  };
};
const composeIndicatorStyle = (measured, style) => {
  if (typeof style === "function") {
    return (state) => ({ ...measured, ...style(state) });
  }
  return { ...measured, ...style };
};
export {
  TabsMeasureValueContext,
  activeTabIndicatorStyle,
  composeIndicatorStyle,
  useActiveTabIndicatorBox
};
