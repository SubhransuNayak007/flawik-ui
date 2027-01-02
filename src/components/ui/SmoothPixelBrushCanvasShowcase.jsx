import React from "react";
"use client";
import PixelBrushCanvas from "./smooth/pixel-brush-canvas";
import SmoothButton from "./smooth/smooth-button";
import { useRef } from "react";
function PixelBrushCanvasDemo() {
  const canvasRef = useRef(null);
  return <div className="flex w-full max-w-md flex-col items-center gap-4 p-4">
      <PixelBrushCanvas
    grid
    height={16}
    pixelSize={20}
    ref={canvasRef}
    width={16}
  />
      <div className="flex gap-2">
        <SmoothButton
    variant="outline"
    onClick={() => canvasRef.current?.undo()}
    type="button"
  >
          Undo
        </SmoothButton>
        <SmoothButton
    variant="outline"
    onClick={() => canvasRef.current?.clear()}
    type="button"
  >
          Clear
        </SmoothButton>
      </div>
    </div>;
}
export {
  PixelBrushCanvasDemo as default
};
