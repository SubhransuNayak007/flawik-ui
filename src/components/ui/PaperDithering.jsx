import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { Dithering } from '@paper-design/shaders-react';

export default function PaperDithering({
  colorBack = "#0A0A0A",
  colorFront = "#007AFF",
  shape = "sphere",
  type = "4x4",
  size = 2,
  speed = 1,
  style,
  ...props
}) {
  const reduceMotion = useReducedMotion();

  return (
    <Dithering
      colorBack={colorBack}
      colorFront={colorFront}
      shape={shape}
      type={type}
      size={size}
      speed={reduceMotion ? 0 : speed}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
