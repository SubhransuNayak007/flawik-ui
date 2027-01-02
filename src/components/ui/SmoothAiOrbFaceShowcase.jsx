import React from "react";
"use client";
import AIOrbFace, {
  useOrbFaceTurn
} from "./smooth/ai-orb-face";
function AIOrbFaceDemo() {
  const turn = useOrbFaceTurn();
  const pose = turn.pose ?? "idle";
  return <div className="grid min-h-56 w-full place-items-center">
      <button
    aria-label={turn.playing ? "Stop agent turn" : "Play agent turn"}
    className="focus-ring grid cursor-pointer place-items-center rounded-full outline-none"
    onClick={turn.playing ? turn.stop : turn.play}
    type="button"
  >
        <AIOrbFace gaze pose={pose} />
      </button>
      <span className="sr-only" role="status">
        Agent is {pose}
      </span>
    </div>;
}
export {
  AIOrbFaceDemo as default
};
