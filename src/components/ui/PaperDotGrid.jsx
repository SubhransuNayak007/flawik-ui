import React from 'react';
import { DotGrid } from '@paper-design/shaders-react';

export default function PaperDotGrid({
  colorBack = "#0A0A0A",
  colorFill = "#FFFFFF",
  colorStroke = "#007AFF",
  size = 2,
  gapX = 32,
  gapY = 32,
  shape = "circle",
  style,
  ...props
}) {
  return (
    <DotGrid
      colorBack={colorBack}
      colorFill={colorFill}
      colorStroke={colorStroke}
      size={size}
      gapX={gapX}
      gapY={gapY}
      shape={shape}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
