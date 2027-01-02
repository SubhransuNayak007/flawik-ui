import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { useReducedMotion } from "framer-motion";
import {
  cloneElement,
  useEffect,
  useRef
} from "react";
function GlowHover({
  items,
  className = "",
  maskSize = 400,
  glowIntensity = 0.15
}) {
  const containerRef = useRef(null);
  const overlayRef = useRef(null);
  const originals = useRef(/* @__PURE__ */ new Map());
  const outlines = useRef(/* @__PURE__ */ new Map());
  const shouldReduceMotion = useReducedMotion();
  useEffect(() => {
    const container = containerRef.current;
    const overlay = overlayRef.current;
    if (!(container && overlay) || shouldReduceMotion) {
      return;
    }
    const hover = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => {
      const area = overlay.getBoundingClientRect();
      const bounds = Array.from(originals.current, ([id, node]) => ({
        corner: getComputedStyle(node).borderRadius,
        id,
        rect: node.getBoundingClientRect()
      }));
      for (const { id, corner, rect } of bounds) {
        const ink = outlines.current.get(id);
        if (!ink) {
          continue;
        }
        ink.style.borderRadius = corner;
        ink.style.width = `${rect.width}px`;
        ink.style.height = `${rect.height}px`;
        ink.style.transform = `translate(${rect.left - area.left}px, ${rect.top - area.top}px)`;
      }
    };
    const observer = new ResizeObserver(sync);
    observer.observe(container);
    for (const { id } of items) {
      const node = originals.current.get(id);
      if (node) {
        observer.observe(node);
      }
    }
    sync();
    let frame = null;
    let pointer = null;
    const fade = () => {
      pointer = null;
      if (frame !== null) {
        cancelAnimationFrame(frame);
        frame = null;
      }
      overlay.style.opacity = "0";
    };
    const paint = () => {
      frame = null;
      if (!pointer) {
        return;
      }
      const area = overlay.getBoundingClientRect();
      overlay.style.setProperty("--glow-x", `${pointer.x - area.left}px`);
      overlay.style.setProperty("--glow-y", `${pointer.y - area.top}px`);
      overlay.style.opacity = "1";
    };
    const move = (event) => {
      if (!hover.matches || event.pointerType === "touch") {
        return;
      }
      pointer = { x: event.clientX, y: event.clientY };
      frame ??= requestAnimationFrame(paint);
    };
    container.addEventListener("pointermove", move);
    container.addEventListener("pointerleave", fade);
    container.addEventListener("pointercancel", fade);
    hover.addEventListener("change", fade);
    return () => {
      observer.disconnect();
      fade();
      container.removeEventListener("pointermove", move);
      container.removeEventListener("pointerleave", fade);
      container.removeEventListener("pointercancel", fade);
      hover.removeEventListener("change", fade);
    };
  }, [items, shouldReduceMotion]);
  return <div className={cn("relative", className)} ref={containerRef}>
      {items.map(({ id, element }) => {
    const child = element;
    const childRef = child.props.ref;
    return cloneElement(child, {
      key: id,
      ref: (node) => {
        if (node) {
          originals.current.set(id, node);
        } else {
          originals.current.delete(id);
        }
        if (typeof childRef === "function") {
          const cleanup = childRef(node);
          if (cleanup) {
            return () => {
              originals.current.delete(id);
              cleanup();
            };
          }
        } else if (childRef) {
          childRef.current = node;
        }
      }
    });
  })}
      <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 select-none opacity-0 transition-opacity motion-reduce:hidden"
    ref={overlayRef}
    style={{
      maskImage: `radial-gradient(circle ${Math.max(maskSize / 2, 1)}px at var(--glow-x, 0px) var(--glow-y, 0px), black, transparent)`
    }}
  >
        {items.map(({ id, theme }) => {
    const color = theme ? `hsl(${theme.hue} ${theme.saturation}% ${theme.lightness}%)` : "var(--color-brand)";
    const fill = `color-mix(in oklch, ${color} ${Math.min(1, Math.max(0, glowIntensity)) * 100}%, transparent)`;
    return <div
      className="absolute top-0 left-0"
      key={id}
      ref={(node) => {
        if (node) {
          outlines.current.set(id, node);
        } else {
          outlines.current.delete(id);
        }
      }}
      style={{
        background: fill,
        boxShadow: `inset 0 0 0 1px ${color}, 0 0 20px ${fill}`
      }}
    />;
  })}
      </div>
    </div>;
}
function GlowHoverCards(props) {
  return <GlowHover {...props} />;
}
export {
  GlowHoverCards,
  GlowHover as default
};
