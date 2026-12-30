"use client";
import * as React from "react";
import "./GlassStatus.css";

// Label, highlight, body, ink, eyes, mouth. Matching SVG commands allow expression changes.
const states = {
  draft: [
    "Draft",
    "#d6dde9",
    "#748095",
    "#354255",
    "M8 12Q9 13 10 12M14 12Q15 13 16 12",
    "M10 16Q12 17 14 16",
  ],
  todo: [
    "To do",
    "#d8baff",
    "#8456e8",
    "#4b288d",
    "M9 10Q9 11 9 12M15 10Q15 11 15 12",
    "M10 15Q12 16 14 15",
  ],
  progress: [
    "In progress",
    "#ffdc89",
    "#ef861c",
    "#844105",
    "M9 10Q9 11 9 12M15 10Q15 11 15 12",
    "M10 15Q12 18 14 15",
  ],
  review: [
    "In review",
    "#94d9ff",
    "#397df1",
    "#17448d",
    "M9 9Q9 10 9 11M15 9Q15 10 15 11",
    "M10 16Q12 16 14 15",
  ],
  completed: [
    "Completed",
    "#9cf2bf",
    "#12a472",
    "#075a3c",
    "M7.5 11Q9 8 10.5 11M13.5 11Q15 8 16.5 11",
    "M9 14Q12 19 15 14",
  ],
  shipped: [
    "Shipped",
    "#ffaddc",
    "#e44d9d",
    "#8c1c55",
    "M7 10Q9 10 10 11M14 11Q15 10 17 10",
    "M9 14Q12 20 15 14",
  ],
  canceled: [
    "Canceled",
    "#c6c7d2",
    "#777687",
    "#424254",
    "M8 10L10 12M14 10L16 12M10 10L8 12M16 10L14 12",
    "M10 15Q12 15 14 15",
  ],
  paused: [
    "Paused",
    "#fff294",
    "#daa612",
    "#785206",
    "M8 11Q9 12 10 11M14 11Q15 12 16 11",
    "M10 15Q12 16 14 15",
  ],
  blocked: [
    "Blocked",
    "#ffa497",
    "#e44048",
    "#951f29",
    "M9 10Q9 11 9 12M15 10Q15 11 15 12",
    "M9.5 16Q12 13 14.5 16",
  ],
} as const;
export type Status = keyof typeof states;
export const statuses = Object.keys(states) as Status[];
export interface GlassStatusProps {
  status: Status;
  /** Overall badge height in pixels. */
  size?: number;
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}
const useLayout =
  typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;
export function GlassStatus({
  status,
  size = 32,
  label,
  className = "",
  style,
}: GlassStatusProps) {
  const [name, shine, body, ink, eyes, mouth] = states[status];
  const text = label ?? name;
  const measure = React.useRef<HTMLSpanElement>(null);
  const [width, setWidth] = React.useState<number>();
  useLayout(() => {
    const node = measure.current!;
    const update = () => setWidth(node.offsetWidth + 1);
    update();
    if (typeof ResizeObserver === "undefined") return;
    const obs = new ResizeObserver(update);
    obs.observe(node);
    return () => obs.disconnect();
  }, [text, size]);
  const rectRef = React.useRef<DOMRect | null>(null);
  return (
    <span
      role="status"
      aria-atomic="true"
      className={"gs-badge " + className}
      data-state={status}
      style={
        {
          "--gs-light": shine,
          "--gs-color": body,
          "--gs-ink": ink,
          fontSize: size / 2,
          ...style,
        } as React.CSSProperties
      }
      onPointerEnter={(e) => {
        rectRef.current = e.currentTarget.getBoundingClientRect();
      }}
      onPointerMove={(e) => {
        const el = e.currentTarget;
        const r = rectRef.current || el.getBoundingClientRect();
        rectRef.current = r;
        el.style.setProperty(
          "--gs-x",
          (100 * (e.clientX - r.left)) / Math.max(1, r.width) + "%",
        );
      }}
      onPointerLeave={(e) => {
        rectRef.current = null;
        e.currentTarget.style.removeProperty("--gs-x");
      }}
    >
      <span className="gs-orb" aria-hidden>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <g className="gs-face">
            <path className="gs-eyes" d={eyes} />
            <path d={mouth} />
          </g>
        </svg>
        {status === "progress" && <i />}
      </span>
      <span className="gs-clip" style={{ width }}>
        <span ref={measure} key={text} className="gs-name">
          {text}
        </span>
      </span>
    </span>
  );
}
export default GlassStatus;
