import React from "react";
"use client";
import RollingText from "./smooth/rolling-text";
import { useState } from "react";
import { DemoOptionButton, DemoOptionsPanel } from "./smooth-examples/demo-options";
function RollingTextDemo() {
  const [runId, setRunId] = useState(0);
  return <div className="grid min-h-56 w-full place-items-center">
      <div className="flex items-center gap-5 rounded-2xl border border-border bg-card px-5 py-3">
        <span className="font-medium text-muted-foreground text-sm">Gate</span>
        <RollingText
    className="font-medium font-mono text-4xl text-foreground tabular-nums tracking-tight"
    glyphs="ABCDEFGHIJKLMNOP0123456789"
    key={runId}
    rampLength={5}
    text="B07"
  />
      </div>
      <DemoOptionsPanel>
        <DemoOptionButton onClick={() => setRunId((id) => id + 1)}>
          Replay
        </DemoOptionButton>
      </DemoOptionsPanel>
    </div>;
}
export {
  RollingTextDemo as default
};
