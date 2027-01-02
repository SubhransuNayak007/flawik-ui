import React, { useCallback, useEffect, useRef, useState } from "react";

export function HeroUiScrollShadow({
  children,
  className = "",
  orientation = "vertical",
  size = 36,
  offset = 0,
  hideScrollBar = false,
  isEnabled = true,
  visibility = "auto",
  onVisibilityChange,
  style: styleProp,
  ...props
}) {
  const containerRef = useRef(null);
  const [edges, setEdges] = useState({ start: false, end: false });

  const updateEdges = useCallback(() => {
    const el = containerRef.current;
    if (!el || !isEnabled || visibility !== "auto") return;

    if (orientation === "horizontal") {
      const start = el.scrollLeft > offset;
      const end = el.scrollLeft + el.clientWidth < el.scrollWidth - offset - 1;
      setEdges((prev) =>
        prev.start === start && prev.end === end ? prev : { start, end }
      );
      if (onVisibilityChange) {
        onVisibilityChange(
          start && end ? "both" : start ? "left" : end ? "right" : "none"
        );
      }
    } else {
      const start = el.scrollTop > offset;
      const end = el.scrollTop + el.clientHeight < el.scrollHeight - offset - 1;
      setEdges((prev) =>
        prev.start === start && prev.end === end ? prev : { start, end }
      );
      if (onVisibilityChange) {
        onVisibilityChange(
          start && end ? "both" : start ? "top" : end ? "bottom" : "none"
        );
      }
    }
  }, [isEnabled, visibility, orientation, offset, onVisibilityChange]);

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [updateEdges, children]);

  const showStart =
    visibility === "auto"
      ? edges.start
      : visibility === "both" || visibility === "top" || visibility === "left";
  const showEnd =
    visibility === "auto"
      ? edges.end
      : visibility === "both" || visibility === "bottom" || visibility === "right";

  const maskDirection = orientation === "horizontal" ? "to right" : "to bottom";
  const startStop = showStart ? `transparent, black ${size}px` : "black, black 0px";
  const endStop = showEnd
    ? `black calc(100% - ${size}px), transparent`
    : "black 100%, black 100%";
  const maskImage =
    isEnabled && (showStart || showEnd)
      ? `linear-gradient(${maskDirection}, ${startStop}, ${endStop})`
      : undefined;

  return (
    <div
      ref={containerRef}
      onScroll={updateEdges}
      data-slot="scroll-shadow"
      data-orientation={orientation}
      data-scroll-shadow-size={size}
      className={`${
        orientation === "horizontal" ? "overflow-x-auto overflow-y-hidden" : "overflow-y-auto overflow-x-hidden"
      } ${hideScrollBar ? "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden" : ""} ${className}`.trim()}
      style={{
        ...styleProp,
        WebkitMaskImage: maskImage,
        maskImage,
      }}
      {...props}
    >
      {children}
    </div>
  );
}

export default HeroUiScrollShadow;
