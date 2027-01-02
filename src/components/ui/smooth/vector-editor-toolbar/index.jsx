import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState
} from "react";
const LONG_PRESS_MS = 450;
const PILL_SPRING = { bounce: 0.1, duration: 0.25, type: "spring" };
const ENTER_TRANSITION = {
  duration: 0.22,
  ease: [0.23, 1, 0.32, 1]
};
const EXIT_TRANSITION = {
  duration: 0.14,
  ease: [0.23, 1, 0.32, 1]
};
const INSTANT = { duration: 0 };
const PANEL_SURFACE = "overlay-surface rounded-(--sui-panel-radius) border border-border bg-popover text-popover-foreground";
const EDITABLE_TAGS = /* @__PURE__ */ new Set(["INPUT", "TEXTAREA", "SELECT"]);
const isEditableTarget = (target) => {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  if (EDITABLE_TAGS.has(target.tagName)) {
    return true;
  }
  return target.isContentEditable;
};
const findOwnerTool = (tools, id) => {
  if (!id) {
    return;
  }
  for (const tool of tools) {
    if (tool.id === id || tool.items?.some((item) => item.id === id)) {
      return tool;
    }
  }
};
const CornerTriangle = () => <svg
  aria-hidden="true"
  className="size-1.5 fill-current"
  focusable="false"
  viewBox="0 0 6 6"
>
    <path d="M6 0v6H0z" />
  </svg>;
function VectorEditorToolbar({
  activeTool,
  className,
  floating = false,
  onToolChange,
  orientation = "horizontal",
  properties,
  shortcutsEnabled = true,
  tools
}) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const pillId = useId();
  const isHorizontal = orientation === "horizontal";
  const [internalActiveTool, setInternalActiveTool] = useState(activeTool ?? tools[0]?.id);
  const resolvedActiveTool = activeTool ?? internalActiveTool;
  const activeOwner = findOwnerTool(tools, resolvedActiveTool) ?? tools[0];
  const activeOwnerId = activeOwner?.id;
  const [focusedToolId, setFocusedToolId] = useState(activeOwnerId ?? "");
  const [openFlyoutId, setOpenFlyoutId] = useState(null);
  const [flyoutFocusedIndex, setFlyoutFocusedIndex] = useState(0);
  const boundsRef = useRef(null);
  const flyoutPanelRef = useRef(null);
  const toolButtonRefs = useRef(/* @__PURE__ */ new Map());
  const flyoutItemRefs = useRef(/* @__PURE__ */ new Map());
  const longPressTimerRef = useRef(null);
  const longPressTriggeredRef = useRef(false);
  const selectTool = useCallback(
    (id) => {
      if (activeTool === void 0) {
        setInternalActiveTool(id);
      }
      onToolChange?.(id);
      setOpenFlyoutId(null);
    },
    [activeTool, onToolChange]
  );
  useEffect(() => {
    setFocusedToolId(activeOwnerId ?? "");
  }, [activeOwnerId]);
  useEffect(() => {
    if (!openFlyoutId) {
      return;
    }
    const handlePointerDown = (event) => {
      const panel = flyoutPanelRef.current;
      const trigger = toolButtonRefs.current.get(openFlyoutId);
      const target = event.target;
      if (panel?.contains(target) || trigger?.contains(target)) {
        return;
      }
      setOpenFlyoutId(null);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [openFlyoutId]);
  useEffect(() => {
    if (!openFlyoutId) {
      return;
    }
    const tool = tools.find((candidate) => candidate.id === openFlyoutId);
    const item = tool?.items?.[flyoutFocusedIndex];
    if (item) {
      flyoutItemRefs.current.get(item.id)?.focus();
    }
  }, [openFlyoutId, flyoutFocusedIndex, tools]);
  useEffect(() => {
    if (!shortcutsEnabled) {
      return;
    }
    const handleKeyDown = (event) => {
      if (isEditableTarget(event.target)) {
        return;
      }
      if (event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      const key = event.key.toLowerCase();
      for (const tool of tools) {
        if (tool.shortcut?.toLowerCase() === key) {
          selectTool(tool.id);
          return;
        }
        for (const item of tool.items ?? []) {
          if (item.shortcut?.toLowerCase() === key) {
            selectTool(item.id);
            return;
          }
        }
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [shortcutsEnabled, tools, selectTool]);
  useEffect(
    () => () => {
      if (longPressTimerRef.current !== null) {
        window.clearTimeout(longPressTimerRef.current);
      }
    },
    []
  );
  const clearLongPressTimer = () => {
    if (longPressTimerRef.current !== null) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  };
  const openFlyout = (toolId) => {
    setOpenFlyoutId(toolId);
    setFlyoutFocusedIndex(0);
  };
  const handleToolPointerDown = (tool) => {
    longPressTriggeredRef.current = false;
    if (!tool.items?.length) {
      return;
    }
    longPressTimerRef.current = window.setTimeout(() => {
      longPressTriggeredRef.current = true;
      openFlyout(tool.id);
    }, LONG_PRESS_MS);
  };
  const handleToolClick = (tool) => {
    if (longPressTriggeredRef.current) {
      longPressTriggeredRef.current = false;
      return;
    }
    if (tool.items?.length && tool.id === activeOwnerId) {
      openFlyout(tool.id);
      return;
    }
    selectTool(tool.id);
  };
  const handleCornerClick = (tool, event) => {
    event.stopPropagation();
    clearLongPressTimer();
    setOpenFlyoutId((previous) => previous === tool.id ? null : tool.id);
    setFlyoutFocusedIndex(0);
  };
  const handleToolbarKeyDown = (event) => {
    if (openFlyoutId) {
      return;
    }
    const nextKey = isHorizontal ? "ArrowRight" : "ArrowDown";
    const prevKey = isHorizontal ? "ArrowLeft" : "ArrowUp";
    const openKey = isHorizontal ? "ArrowDown" : "ArrowRight";
    if (event.key === openKey) {
      const tool = tools.find((candidate) => candidate.id === focusedToolId);
      if (tool?.items?.length) {
        event.preventDefault();
        openFlyout(tool.id);
      }
      return;
    }
    if (event.key !== nextKey && event.key !== prevKey) {
      return;
    }
    event.preventDefault();
    const currentIndex = tools.findIndex(
      (candidate) => candidate.id === focusedToolId
    );
    const delta = event.key === nextKey ? 1 : -1;
    const nextIndex = (currentIndex + delta + tools.length) % tools.length;
    const nextTool = tools[nextIndex];
    if (!nextTool) {
      return;
    }
    setFocusedToolId(nextTool.id);
    toolButtonRefs.current.get(nextTool.id)?.focus();
  };
  const handleFlyoutKeyDown = (event, tool) => {
    const items = tool.items ?? [];
    if (event.key === "Escape") {
      event.preventDefault();
      setOpenFlyoutId(null);
      toolButtonRefs.current.get(tool.id)?.focus();
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const delta = event.key === "ArrowDown" ? 1 : -1;
      setFlyoutFocusedIndex(
        (previous) => (previous + delta + items.length) % items.length
      );
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      const item = items[flyoutFocusedIndex];
      if (item) {
        selectTool(item.id);
        toolButtonRefs.current.get(tool.id)?.focus();
      }
    }
  };
  const renderFlyout = (tool) => <div
    className={cn(
      "absolute z-30",
      isHorizontal ? "top-full left-1/2 mt-2 -translate-x-1/2" : "top-0 left-full ml-2"
    )}
  >
      <AnimatePresence>
        {openFlyoutId === tool.id ? <motion.div
    animate={{ opacity: 1, scale: 1 }}
    aria-label={`${tool.label} options`}
    className={cn(
      "relative flex min-w-44 flex-col gap-0.5 p-1.5",
      PANEL_SURFACE
    )}
    exit={shouldReduceMotion ? { opacity: 0, transition: INSTANT } : { opacity: 0, scale: 0.98, transition: EXIT_TRANSITION }}
    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
    onKeyDown={(event) => handleFlyoutKeyDown(event, tool)}
    ref={flyoutPanelRef}
    role="group"
    style={{
      transformOrigin: isHorizontal ? "top center" : "left center"
    }}
    transition={shouldReduceMotion ? INSTANT : ENTER_TRANSITION}
  >
            <span
    aria-hidden="true"
    className={cn(
      "absolute size-2 rotate-45 border-border bg-popover",
      isHorizontal ? "-top-1 left-1/2 -translate-x-1/2 border-t border-l" : "top-4 -left-1 border-b border-l"
    )}
  />
            {tool.items?.map((item, index) => {
    const ItemIcon = item.icon;
    const isItemActive = resolvedActiveTool === item.id;
    return <button
      aria-label={item.label}
      aria-pressed={isItemActive}
      className={cn(
        "focus-ring state-transition flex pointer-coarse:min-h-(--sui-control) cursor-pointer items-center gap-2.5 rounded-sm px-2 py-1.5 text-left text-popover-foreground text-sm outline-none hover:bg-muted",
        isItemActive && "bg-foreground/10 text-foreground",
        flyoutFocusedIndex === index && "bg-foreground/5"
      )}
      key={item.id}
      onClick={() => {
        selectTool(item.id);
        toolButtonRefs.current.get(tool.id)?.focus();
      }}
      ref={(el) => {
        if (el) {
          flyoutItemRefs.current.set(item.id, el);
        } else {
          flyoutItemRefs.current.delete(item.id);
        }
      }}
      tabIndex={-1}
      type="button"
    >
                  <ItemIcon className="size-4 shrink-0" />
                  <span className="flex-1">{item.label}</span>
                  {item.shortcut ? <span className="font-medium text-[10px] text-muted-foreground uppercase tabular-nums">
                      {item.shortcut}
                    </span> : null}
                </button>;
  })}
          </motion.div> : null}
      </AnimatePresence>
    </div>;
  const toolbarPanel = <div className="relative">
      <div
    aria-label="Vector editor tools"
    aria-orientation={orientation}
    className={cn(
      "flex items-center gap-1 rounded-(--sui-panel-radius) border border-border bg-card p-1 shadow-xs",
      isHorizontal ? "flex-row" : "flex-col"
    )}
    onKeyDown={handleToolbarKeyDown}
    role="toolbar"
  >
        {tools.map((tool) => {
    const isActive = tool.id === activeOwnerId;
    const activeItem = tool.items?.find(
      (item) => item.id === resolvedActiveTool
    );
    const Icon = isActive && activeItem?.icon || tool.icon;
    const isFocusable = tool.id === focusedToolId;
    const hasItems = Boolean(tool.items?.length);
    const isFlyoutOpen = openFlyoutId === tool.id;
    const label = isActive && activeItem?.label || tool.label;
    return <div
      className="relative pointer-coarse:size-(--sui-control) size-[calc(var(--sui-control)-0.5rem-2px)] shrink-0"
      key={tool.id}
    >
              {isActive ? <motion.span
      className="absolute inset-0 rounded-md bg-primary"
      layoutId={`vector-editor-toolbar-pill-${pillId}`}
      transition={shouldReduceMotion ? INSTANT : PILL_SPRING}
    /> : null}
              <button
      aria-expanded={hasItems ? isFlyoutOpen : void 0}
      aria-haspopup={hasItems ? "menu" : void 0}
      aria-label={label}
      aria-pressed={isActive}
      className={cn(
        "absolute inset-0 flex cursor-pointer items-center justify-center rounded-md text-muted-foreground",
        "transition-[color,transform] duration-150 ease-out active:scale-[0.97]",
        "hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2",
        "motion-reduce:transition-none motion-reduce:active:scale-100",
        isActive && "text-foreground"
      )}
      onClick={() => handleToolClick(tool)}
      onPointerCancel={clearLongPressTimer}
      onPointerDown={() => handleToolPointerDown(tool)}
      onPointerLeave={clearLongPressTimer}
      onPointerUp={clearLongPressTimer}
      ref={(el) => {
        if (el) {
          toolButtonRefs.current.set(tool.id, el);
        } else {
          toolButtonRefs.current.delete(tool.id);
        }
      }}
      tabIndex={isFocusable ? 0 : -1}
      title={tool.shortcut ? `${label} (${tool.shortcut.toUpperCase()})` : label}
      type="button"
    >
                <Icon className="size-4" />
              </button>
              {hasItems ? <button
      aria-label={`${tool.label} options`}
      className={cn(
        "pointer-coarse:pointer-events-none absolute right-0 bottom-0 flex size-3.5 cursor-pointer items-end justify-end rounded-br-md pr-[3px] pb-[3px]",
        "text-muted-foreground transition-colors ease-out hover:text-foreground/70",
        isActive && "text-foreground/45"
      )}
      onClick={(event) => handleCornerClick(tool, event)}
      tabIndex={-1}
      type="button"
    >
                  <CornerTriangle />
                </button> : null}
              {hasItems ? renderFlyout(tool) : null}
            </div>;
  })}
      </div>

      <div
    className={cn(
      "absolute z-20",
      // Vertical flyouts already own the right-hand side, so the properties
      // panel goes below the toolbar in both orientations.
      isHorizontal ? "top-full left-1/2 mt-1.5 -translate-x-1/2" : "top-full left-0 mt-1.5"
    )}
  >
        <AnimatePresence>
          {properties ? <motion.div
    animate={{ opacity: 1, scale: 1, y: 0 }}
    className={cn("w-max p-2", PANEL_SURFACE)}
    exit={shouldReduceMotion ? { opacity: 0, transition: INSTANT } : {
      opacity: 0,
      scale: 0.98,
      transition: EXIT_TRANSITION,
      y: -4
    }}
    initial={shouldReduceMotion ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.98, y: -4 }}
    style={{
      transformOrigin: isHorizontal ? "top center" : "top left"
    }}
    transition={shouldReduceMotion ? INSTANT : ENTER_TRANSITION}
  >
              {properties}
            </motion.div> : null}
        </AnimatePresence>
      </div>
    </div>;
  if (!floating) {
    return <div className={cn("relative", className)} ref={boundsRef}>
        {toolbarPanel}
      </div>;
  }
  return <div
    className={cn("pointer-events-none absolute inset-0", className)}
    ref={boundsRef}
  >
      <div className="absolute inset-x-0 top-4 flex justify-center">
        <motion.div
    className="pointer-events-auto"
    drag
    dragConstraints={boundsRef}
    dragElastic={0}
    dragMomentum={false}
    style={{ touchAction: "none" }}
  >
          {toolbarPanel}
        </motion.div>
      </div>
    </div>;
}
export {
  VectorEditorToolbar as default
};
