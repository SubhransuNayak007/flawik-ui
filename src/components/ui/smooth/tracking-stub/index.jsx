import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { useReducedMotion } from "framer-motion";
import {
  useEffect,
  useRef,
  useState
} from "react";
import { outline, peel } from "./peel";
import {
  releaseVelocity,
  sheetRelease
} from "./release";
import { StubArt } from "./stub-art";
const REST = { x: 0, y: 0 };
const THRESHOLD = 0.5;
const DEFAULT_PULL = { x: -4, y: -5 };
const INITIAL = { delta: REST, opacity: 1, removed: false };
function TrackingStub({
  brand = "SmoothUI",
  className,
  destination = ["SMOOTHUI STUDIO", "DESIGN DISTRICT", "MADRID, ES"],
  message = "See you at the studio.",
  onDetach,
  ...props
}) {
  const svg = useRef(null);
  const input = useRef(null);
  const raf = useRef(0);
  const reduce = useReducedMotion();
  const [view, setView] = useState(INITIAL);
  const [pulling, setPulling] = useState(false);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const geometry = peel(view.delta);
  const stuck = view.removed || view.loose ? "" : outline(geometry.stuck);
  const { loose: looseView } = view;
  const attachedFlap = view.removed ? [] : geometry.flap;
  const flap = looseView ? looseView.paper.map((p) => ({
    x: p.x + view.delta.x - looseView.anchor.x,
    y: p.y + view.delta.y - looseView.anchor.y
  })) : attachedFlap;
  const flapPath = outline(flap);
  function local(event) {
    const m = svg.current?.getScreenCTM();
    return m ? new DOMPoint(event.clientX, event.clientY).matrixTransform(m.inverse()) : null;
  }
  function animate(ms, draw, done) {
    cancelAnimationFrame(raf.current);
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / ms);
      draw(t);
      if (t < 1) {
        raf.current = requestAnimationFrame(tick);
      } else {
        raf.current = 0;
        done();
      }
    };
    raf.current = requestAnimationFrame(tick);
  }
  function detached() {
    setView({ ...INITIAL, removed: true });
    onDetach?.();
  }
  function release(delta, loose, commit = false, velocity = REST) {
    setPulling(false);
    if (reduce) {
      if (commit) {
        detached();
      } else {
        setView(INITIAL);
      }
      return;
    }
    if (!commit) {
      animate(
        320,
        (t) => {
          const k = (1 - t) ** 3;
          setView({ ...INITIAL, delta: { x: delta.x * k, y: delta.y * k } });
        },
        () => setView(INITIAL)
      );
      return;
    }
    const exit = sheetRelease(delta, velocity, loose);
    animate(
      exit.duration,
      (t) => setView({ ...exit.frame(t), removed: false }),
      detached
    );
  }
  function down(event) {
    if (input.current || raf.current || view.removed || event.button !== 0) {
      return;
    }
    const p = local(event);
    if (p) {
      input.current = {
        delta: REST,
        id: event.pointerId,
        origin: p,
        samples: []
      };
      event.currentTarget.setPointerCapture(event.pointerId);
      setPulling(true);
    }
  }
  function move(event) {
    const g = input.current;
    const p = local(event);
    if (!g || g.id !== event.pointerId || !p) {
      return;
    }
    const delta = { x: p.x - g.origin.x, y: p.y - g.origin.y };
    g.delta = delta;
    const now = performance.now();
    g.samples = g.samples.filter(({ time }) => now - time <= 100);
    g.samples.push({ point: delta, time: now });
    const frame = peel(delta);
    if (!g.loose && frame.progress > 0.999) {
      g.loose = { anchor: delta, paper: frame.flap };
    }
    if (!reduce) {
      setView({ ...INITIAL, delta, loose: g.loose });
    }
  }
  function end(event, cancelled = false) {
    const g = input.current;
    if (g?.id !== event.pointerId) {
      return;
    }
    input.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    release(
      g.delta,
      g.loose,
      !cancelled && Boolean(g.loose || peel(g.delta).progress >= THRESHOLD),
      cancelled ? REST : releaseVelocity(g.samples, performance.now())
    );
  }
  let state = pulling ? "pulling" : "rest";
  if (view.removed) {
    state = "removed";
  } else if (looseView) {
    state = "detached";
  }
  return <div
    {...props}
    className={cn(
      "relative isolate mx-auto aspect-[4/3] w-full max-w-[43rem]",
      className
    )}
    data-stub={state}
    data-stub-progress={geometry.progress.toFixed(3)}
  >
      <StubArt
    brand={brand}
    delta={view.delta}
    destination={destination}
    flapPath={flapPath}
    loose={Boolean(looseView)}
    message={message}
    opacity={view.opacity}
    progress={geometry.progress}
    removed={view.removed}
    stuck={stuck}
    svgRef={svg}
  />
      {!view.removed && <button
    aria-label="Peel off the tracking stub"
    className="focus-ring absolute size-[13%] min-h-10 min-w-10 -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none rounded-sm outline-none active:cursor-grabbing"
    onClick={(event) => {
      if (event.detail === 0 && !(raf.current || input.current)) {
        release(DEFAULT_PULL, void 0, true);
      }
    }}
    onLostPointerCapture={(event) => end(event, true)}
    onPointerCancel={(event) => end(event, true)}
    onPointerDown={down}
    onPointerMove={move}
    onPointerUp={end}
    style={{ left: "45.2%", top: "87.8%" }}
    type="button"
  />}
      <span className="sr-only" role="status">
        {view.removed ? message : ""}
      </span>
    </div>;
}
export {
  TrackingStub as default
};
