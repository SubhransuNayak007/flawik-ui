import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { useReducedMotion } from "framer-motion";
import {
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";
import {
  DEFAULT_CARTON,
  DEFAULT_ROWS,
  normalizeRows,
  SMOOTHUI_MARK
} from "./parcel-config";
import { ParcelStill } from "./parcel-still";
const CONTROL = "focus-ring state-transition min-h-10 rounded-md border border-border bg-card px-3 text-foreground text-sm outline-none hover:bg-muted";
function ParcelStack({
  cartonColor = DEFAULT_CARTON,
  className,
  controls,
  label = "Stack of cardboard parcels",
  mark = SMOOTHUI_MARK,
  rows = DEFAULT_ROWS,
  ...props
}) {
  const stage = useRef(null);
  const target = useRef(null);
  const reduced = useReducedMotion();
  const layout = useMemo(() => normalizeRows(rows), [rows]);
  const runtime = useRef(null);
  const [ready, setReady] = useState(false);
  const actions = {
    nudge: () => runtime.current?.nudge(),
    reset: () => runtime.current?.reset()
  };
  useEffect(() => {
    if (reduced || !layout.length) {
      setReady(false);
      return;
    }
    let disposed = false;
    const start = async () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }
      const { loadParcels, mountParcels: mount } = await import("./parcel-scene");
      await loadParcels();
      if (disposed || !(stage.current && target.current)) {
        return;
      }
      const unavailable = () => {
        runtime.current?.destroy();
        runtime.current = null;
        setReady(false);
      };
      runtime.current = mount(
        stage.current,
        target.current,
        { cartonColor, mark, rows: layout },
        unavailable
      );
      setReady(true);
    };
    start().catch(() => {
      if (!disposed) {
        setReady(false);
      }
    });
    return () => {
      disposed = true;
      runtime.current?.destroy();
      runtime.current = null;
    };
  }, [cartonColor, layout, mark, reduced]);
  const live = ready && !reduced && layout.length > 0;
  return <div
    {...props}
    className={cn("relative isolate h-96 w-full", className)}
    data-parcel-stack={live ? "physics" : "static"}
  >
      <div className="absolute inset-0 overflow-hidden" ref={stage}>
        {!live && <ParcelStill
    carton={cartonColor}
    label={label}
    mark={mark}
    rows={layout}
  />}
        <canvas
    aria-label={label}
    className="absolute inset-0 size-full cursor-default touch-none"
    hidden={!live}
    ref={target}
    role="img"
  />
      </div>
      {!!live && (controls ? controls(actions) : <div className="absolute right-3 bottom-3 flex flex-wrap justify-end gap-2">
            <button className={CONTROL} onClick={actions.nudge} type="button">
              Nudge parcel
            </button>
            <button className={CONTROL} onClick={actions.reset} type="button">
              Rebuild stack
            </button>
          </div>)}
    </div>;
}
export {
  ParcelStack as default
};
