import React from "react";
"use client";
import ShaderTint from "./smooth/shader-tint";
import { useTheme } from "./smooth-lib/next-themes";
import { useSyncExternalStore } from "react";
const ITEMS = [
  {
    id: "smoothui",
    label: "SmoothUI",
    palette: ["#949494", "#7a7a7a", "#717171"]
  },
  {
    id: "sparkbites",
    label: "Sparkbites",
    palette: ["#b6b6b6", "#7a7a7a", "#606060"]
  },
  {
    id: "wingtics",
    label: "Wingtics",
    palette: ["#5f5f5f", "#3fb6ff", "#6f6f6f"]
  },
  {
    id: "diorama",
    label: "Diorama",
    palette: ["#aeaeae", "#c9c9c9", "#3aa0ff"]
  }
].map(({ id, label, palette }) => ({
  id,
  label,
  mark: (
    // biome-ignore lint/performance/noImgElement: Unoptimized local SVG marks.
    <img
      alt=""
      className={id === "smoothui" ? "size-5 object-contain dark:invert" : "size-6 object-contain dark:invert"}
      draggable={false}
      height={32}
      src={`/shader-tint/${id}.svg`}
      width={32}
    />
  ),
  palette
}));
const subscribeToMount = () => () => void 0;
const isMounted = () => true;
const isServer = () => false;
function ShaderTintDemo() {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribeToMount, isMounted, isServer);
  return <div className="grid min-h-64 place-items-center px-4">
      <ShaderTint dark={mounted && resolvedTheme === "dark"} items={ITEMS} />
    </div>;
}
export {
  ShaderTintDemo as default
};
