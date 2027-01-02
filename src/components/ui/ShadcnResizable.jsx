import * as React from "react";
import { GripVerticalIcon } from "lucide-react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const ResizableContext = React.createContext(null);

export function ResizablePanelGroup({
  direction = "horizontal",
  orientation,
  className,
  children,
  ...props
}) {
  const resolvedOrientation = orientation || direction;
  const isVertical = resolvedOrientation === "vertical";
  const groupRef = React.useRef(null);

  const panels = React.Children.toArray(children).filter(
    (child) => React.isValidElement(child) && child.type === ResizablePanel
  );

  const [sizes, setSizes] = React.useState(() => {
    if (panels.length === 0) return [];
    const defaults = panels.map((p) => p.props.defaultSize);
    const totalSpecified = defaults.reduce((sum, v) => sum + (v ?? 0), 0);
    const unspecifiedCount = defaults.filter((v) => v == null).length;
    const remainder = Math.max(0, 100 - totalSpecified);
    return defaults.map((v) =>
      v != null ? v : unspecifiedCount > 0 ? remainder / unspecifiedCount : 100 / panels.length
    );
  });

  const resize = React.useCallback((handleIndex, deltaPercent, minA = 15, minB = 15) => {
    setSizes((prev) => {
      if (handleIndex < 0 || handleIndex >= prev.length - 1) return prev;
      const next = [...prev];
      const totalPair = next[handleIndex] + next[handleIndex + 1];
      let a = next[handleIndex] + deltaPercent;
      a = Math.max(minA, Math.min(totalPair - minB, a));
      next[handleIndex] = a;
      next[handleIndex + 1] = totalPair - a;
      return next;
    });
  }, []);

  let panelIdx = 0;
  let handleIdx = 0;
  const mappedChildren = React.Children.map(children, (child) => {
    if (!React.isValidElement(child)) return child;
    if (child.type === ResizablePanel) {
      const idx = panelIdx++;
      return React.cloneElement(child, {
        _size: sizes[idx] ?? 50,
        _isVertical: isVertical,
      });
    }
    if (child.type === ResizableHandle) {
      const idx = handleIdx++;
      return React.cloneElement(child, {
        _handleIndex: idx,
        _isVertical: isVertical,
      });
    }
    return child;
  });

  return (
    <ResizableContext.Provider value={{ groupRef, isVertical, resize, sizes }}>
      <div
        ref={groupRef}
        data-slot="resizable-panel-group"
        aria-orientation={resolvedOrientation}
        className={cn(
          "flex h-full w-full",
          isVertical ? "flex-col" : "flex-row",
          className
        )}
        {...props}
      >
        {mappedChildren}
      </div>
    </ResizableContext.Provider>
  );
}

export function ResizablePanel({
  className,
  style,
  defaultSize,
  minSize = 15,
  _size = 50,
  _isVertical = false,
  children,
  ...props
}) {
  return (
    <div
      data-slot="resizable-panel"
      style={{
        flexBasis: `${_size}%`,
        flexGrow: 0,
        flexShrink: 0,
        minWidth: _isVertical ? undefined : `${minSize}%`,
        minHeight: _isVertical ? `${minSize}%` : undefined,
        ...style,
      }}
      className={cn("overflow-hidden", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function ResizableHandle({
  withHandle = false,
  className,
  _handleIndex = 0,
  _isVertical = false,
  ...props
}) {
  const ctx = React.useContext(ResizableContext);
  const draggingRef = React.useRef(false);
  const lastPosRef = React.useRef(0);

  const onPointerDown = (e) => {
    if (!ctx?.groupRef.current) return;
    draggingRef.current = true;
    lastPosRef.current = _isVertical ? e.clientY : e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!draggingRef.current || !ctx?.groupRef.current) return;
    const rect = ctx.groupRef.current.getBoundingClientRect();
    const total = _isVertical ? rect.height : rect.width;
    if (total <= 0) return;
    const current = _isVertical ? e.clientY : e.clientX;
    const deltaPx = current - lastPosRef.current;
    lastPosRef.current = current;
    ctx.resize(_handleIndex, (deltaPx / total) * 100);
  };

  const onPointerUp = (e) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const onKeyDown = (e) => {
    if (!ctx) return;
    if (
      (!_isVertical && e.key === "ArrowLeft") ||
      (_isVertical && e.key === "ArrowUp")
    ) {
      e.preventDefault();
      ctx.resize(_handleIndex, -4);
    } else if (
      (!_isVertical && e.key === "ArrowRight") ||
      (_isVertical && e.key === "ArrowDown")
    ) {
      e.preventDefault();
      ctx.resize(_handleIndex, 4);
    }
  };

  const valueNow = Math.round(ctx?.sizes?.[_handleIndex] ?? 50);

  return (
    <div
      role="separator"
      tabIndex={0}
      aria-orientation={_isVertical ? "horizontal" : "vertical"}
      aria-valuemin={15}
      aria-valuemax={85}
      aria-valuenow={valueNow}
      data-slot="resizable-handle"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
      className={cn(
        "relative flex shrink-0 touch-none items-center justify-center bg-[var(--border,#E5E5E5)] select-none focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--component-accent,#007AFF)]",
        _isVertical
          ? "h-px w-full cursor-row-resize after:absolute after:inset-x-0 after:top-1/2 after:h-2 after:-translate-y-1/2"
          : "h-full w-px cursor-col-resize after:absolute after:inset-y-0 after:left-1/2 after:w-2 after:-translate-x-1/2",
        className
      )}
      {...props}
    >
      {withHandle && (
        <div
          className={cn(
            "z-10 flex h-5 w-3 items-center justify-center rounded-xs border border-[var(--border-strong,#D4D4D4)] bg-[var(--surface,#FFFFFF)] text-[var(--text-subtle,#737373)]",
            _isVertical && "rotate-90"
          )}
        >
          <GripVerticalIcon className="size-2.5" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}

export default ResizablePanelGroup;
