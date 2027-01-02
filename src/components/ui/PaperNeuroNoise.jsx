import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { NeuroNoise } from '@paper-design/shaders-react';

export default function PaperNeuroNoise({
  colorFront = "#FFFFFF",
  colorMid = "#007AFF",
  colorBack = "#0A0A0A",
  brightness = 0.05,
  contrast = 0.3,
  speed = 1,
  style,
  ...props
}) {
  const reduceMotion = useReducedMotion();

  return (
    <NeuroNoise
      colorFront={colorFront}
      colorMid={colorMid}
      colorBack={colorBack}
      brightness={brightness}
      contrast={contrast}
      speed={reduceMotion ? 0 : speed}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
