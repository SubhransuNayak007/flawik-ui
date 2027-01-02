import React, { useRef } from "react";

export function ExperimentCanvas({ children, controls }) {
  const boundsRef = useRef(null);
  return (
    <div ref={boundsRef} className="relative flex h-full min-h-[300px] w-full flex-col items-center justify-center overflow-hidden p-4">
      <div className="flex flex-1 w-full items-center justify-center">
        {/* eslint-disable-next-line react-hooks/refs -- render-prop forwards RefObject for child effects/handlers */}
        {typeof children === "function" ? children(boundsRef) : children}
      </div>
      {controls ? <div className="relative z-20 mt-2 flex w-full justify-end">{controls}</div> : null}
    </div>
  );
}
export default ExperimentCanvas;
