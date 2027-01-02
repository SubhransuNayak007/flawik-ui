import React from "react";
"use client";
import HoldRingButton from "./smooth/hold-ring-button";
import { Play, SkipForward } from "lucide-react";
import { useState } from "react";
function HoldRingButtonDemo() {
  const [message, setMessage] = useState("");
  return <div className="flex flex-wrap items-center justify-center gap-2">
      <HoldRingButton
    countDown
    icon={<Play fill="currentColor" />}
    onHoldComplete={() => setMessage("Next episode selected")}
  >
        Next episode
      </HoldRingButton>
      <HoldRingButton
    icon={<SkipForward fill="currentColor" />}
    onHoldComplete={() => setMessage("Episode skipped")}
    tone="secondary"
  >
        Skip
      </HoldRingButton>
      <span className="sr-only" role="status">
        {message}
      </span>
    </div>;
}
export {
  HoldRingButtonDemo as default
};
