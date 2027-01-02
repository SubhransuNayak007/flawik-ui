import React from "react";
"use client";
import BloodProgress from "./smooth/blood-progress";
import { useHydrationSafeReducedMotion } from "./smooth-lib/hydration-motion";
import { useEffect, useState } from "react";
import { DemoOptionRange, DemoOptionsPanel } from "./smooth-examples/demo-options";
const fullCanvas = true;
function BloodProgressDemo() {
  const [value, setValue] = useState(0);
  const [taken, setTaken] = useState(false);
  const reduced = useHydrationSafeReducedMotion();
  const shown = reduced && !taken ? 70 : value;
  useEffect(() => {
    if (reduced || taken || value >= 100) {
      return;
    }
    const timer = window.setTimeout(
      () => setValue((current) => Math.min(100, current + 14)),
      value === 0 ? 300 : 1100
    );
    return () => window.clearTimeout(timer);
  }, [reduced, taken, value]);
  return <>
      <div className="grid h-dvh in-[#poster-root]:h-[24rem] w-full place-items-center overflow-hidden px-8">
        <BloodProgress className="max-w-md" label="Compiling" value={shown} />
      </div>
      <DemoOptionsPanel>
        <DemoOptionRange
    label="Value"
    max={100}
    min={0}
    onChange={(event) => {
      setTaken(true);
      setValue(event.target.valueAsNumber);
    }}
    unit="%"
    value={shown}
  />
      </DemoOptionsPanel>
    </>;
}
export {
  BloodProgressDemo as default,
  fullCanvas
};
