import React from "react";
function Orb({ pose, size }) {
  const motion = pose === "thinking" || pose === "speaking" ? pose : "idle";
  return <span
    className="sui-agent-orb"
    data-motion={motion}
    style={{
      "--sui-agent-orb-size": typeof size === "number" ? `${size}px` : size
    }}
  >
      {
    /* Clipped with clip-path: WebKit ignores overflow + border-radius on
       blurred, animated children, which leaked the layers as a square. */
  }
      <span className="sui-agent-orb-body" data-siri-orb-clip="">
        <span className="sui-agent-orb-layer sui-agent-orb-layer-1" />
        <span className="sui-agent-orb-layer sui-agent-orb-layer-2" />
        <span className="sui-agent-orb-layer sui-agent-orb-layer-3" />
        <span className="sui-agent-orb-sheen" />
      </span>
    </span>;
}
export {
  Orb
};
