import * as React from "react";
import { ArrowDownIcon } from "lucide-react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const ScrollerContext = React.createContext(null);

export function MessageScrollerProvider({ children }) {
  const viewportRef = React.useRef(null);
  const [atEnd, setAtEnd] = React.useState(true);
  const [atStart, setAtStart] = React.useState(true);

  const sync = React.useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    setAtStart(el.scrollTop <= 8);
    setAtEnd(el.scrollHeight - el.scrollTop - el.clientHeight <= 8);
  }, []);

  const scrollToEnd = React.useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, []);

  const scrollToStart = React.useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    el.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <ScrollerContext.Provider
      value={{ viewportRef, atStart, atEnd, sync, scrollToEnd, scrollToStart }}
    >
      {children}
    </ScrollerContext.Provider>
  );
}

export function useMessageScroller() {
  return React.useContext(ScrollerContext);
}

export function MessageScroller({ className, children, ...props }) {
  const existing = React.useContext(ScrollerContext);
  const inner = (
    <div
      data-slot="message-scroller"
      className={cn("group/message-scroller relative flex size-full min-h-0 flex-col overflow-hidden", className)}
      {...props}
    >
      {children}
    </div>
  );
  if (existing) return inner;
  return <MessageScrollerProvider>{inner}</MessageScrollerProvider>;
}

export function MessageScrollerViewport({ className, onScroll, ...props }) {
  const ctx = useMessageScroller();

  React.useEffect(() => {
    ctx?.sync();
  }, [ctx]);

  return (
    <div
      ref={ctx?.viewportRef}
      data-slot="message-scroller-viewport"
      onScroll={(e) => {
        onScroll?.(e);
        ctx?.sync();
      }}
      className={cn("size-full min-h-0 min-w-0 overflow-y-auto overscroll-contain", className)}
      {...props}
    />
  );
}

export function MessageScrollerContent({ className, ...props }) {
  return (
    <div
      data-slot="message-scroller-content"
      className={cn("flex h-max min-h-full flex-col gap-4 p-4", className)}
      {...props}
    />
  );
}

export function MessageScrollerItem({ className, ...props }) {
  return (
    <div
      data-slot="message-scroller-item"
      className={cn("min-w-0 shrink-0", className)}
      {...props}
    />
  );
}

export function MessageScrollerButton({
  direction = "end",
  className,
  children,
  onClick,
  ...props
}) {
  const ctx = useMessageScroller();
  const active = direction === "end" ? !ctx?.atEnd : !ctx?.atStart;

  return (
    <button
      type="button"
      data-slot="message-scroller-button"
      data-direction={direction}
      data-active={active}
      aria-label={direction === "end" ? "Scroll to end" : "Scroll to start"}
      onClick={(e) => {
        onClick?.(e);
        if (direction === "end") ctx?.scrollToEnd();
        else ctx?.scrollToStart();
      }}
      className={cn(
        "absolute left-1/2 z-10 inline-flex size-8 -translate-x-1/2 items-center justify-center rounded-full border border-[var(--border-strong,#D4D4D4)] bg-[var(--surface,#FFFFFF)] text-[var(--text-primary,#0A0A0A)] shadow-sm transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]",
        direction === "end" ? "bottom-3" : "top-3",
        direction === "start" && "[&_svg]:rotate-180",
        active ? "opacity-100" : "pointer-events-none opacity-0",
        className
      )}
      {...props}
    >
      {children ?? <ArrowDownIcon className="size-4" />}
    </button>
  );
}

export default MessageScroller;
