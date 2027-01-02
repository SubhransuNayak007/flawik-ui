import React, { createContext, useContext, useMemo, useRef, useState } from "react";

const ColorAreaContext = createContext({
  x: 0.5,
  y: 0.5,
  setXY: () => {},
  isDisabled: false,
  tone: "blue",
});

function ColorAreaRoot({
  children,
  className = "",
  value,
  defaultValue = { x: 0.65, y: 0.3 },
  onChange,
  showDots = false,
  isDisabled = false,
  tone = "blue",
  ...props
}) {
  const [internal, setInternal] = useState(defaultValue);
  const areaRef = useRef(null);
  const pos = value ?? internal;

  const setXY = (nx, ny) => {
    const clamped = {
      x: Math.max(0, Math.min(1, nx)),
      y: Math.max(0, Math.min(1, ny)),
    };
    if (!value) setInternal(clamped);
    onChange?.(clamped);
  };

  const updateFromPointer = (e) => {
    if (isDisabled || !areaRef.current) return;
    const rect = areaRef.current.getBoundingClientRect();
    setXY((e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height);
  };

  const ctx = useMemo(
    () => ({ x: pos.x, y: pos.y, setXY, isDisabled, tone }),
    [pos.x, pos.y, isDisabled, tone]
  );

  // Pure monochrome + Flawik blue accent ramp only (zero unrelated hues)
  const bgStyle =
    tone === "grey"
      ? {
          backgroundImage:
            "linear-gradient(to top, rgba(0,0,0,1), transparent), linear-gradient(to right, rgba(255,255,255,1), rgba(115,115,115,1))",
        }
      : {
          backgroundImage:
            "linear-gradient(to top, rgba(0,0,0,1), transparent), linear-gradient(to right, rgba(255,255,255,1), var(--component-accent, #007AFF))",
        };

  return (
    <ColorAreaContext.Provider value={ctx}>
      <div
        ref={areaRef}
        role="group"
        aria-label="Color area picker"
        data-slot="color-area"
        data-disabled={isDisabled ? "true" : undefined}
        onPointerDown={(e) => {
          if (isDisabled) return;
          e.currentTarget.setPointerCapture?.(e.pointerId);
          updateFromPointer(e);
        }}
        onPointerMove={(e) => {
          if (e.buttons !== 1) return;
          updateFromPointer(e);
        }}
        style={bgStyle}
        className={`relative h-44 w-56 cursor-crosshair select-none touch-none overflow-hidden rounded-2xl border border-[var(--border)] shadow-[var(--shadow-sm)] ${
          isDisabled ? "cursor-not-allowed opacity-50" : ""
        } ${className}`.trim()}
        {...props}
      >
        {showDots && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage: "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)",
              backgroundSize: "14px 14px",
            }}
          />
        )}
        {children}
      </div>
    </ColorAreaContext.Provider>
  );
}

function ColorAreaThumb({ className = "", ...props }) {
  const { x, y, setXY, isDisabled } = useContext(ColorAreaContext);

  const onKeyDown = (e) => {
    if (isDisabled) return;
    const step = e.shiftKey ? 0.1 : 0.02;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setXY(x + step, y);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setXY(x - step, y);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setXY(x, y - step);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setXY(x, y + step);
    }
  };

  return (
    <div
      role="slider"
      tabIndex={isDisabled ? -1 : 0}
      aria-label="Color area thumb"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(x * 100)}
      data-slot="color-area-thumb"
      onKeyDown={onKeyDown}
      style={{
        left: `${x * 100}%`,
        top: `${y * 100}%`,
        transform: "translate(-50%, -50%)",
      }}
      className={`absolute h-5 w-5 rounded-full border-2 border-white bg-black/20 shadow-[var(--shadow-md)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${className}`.trim()}
      {...props}
    />
  );
}

export const HeroUiColorArea = Object.assign(ColorAreaRoot, {
  Thumb: ColorAreaThumb,
});

export default HeroUiColorArea;
