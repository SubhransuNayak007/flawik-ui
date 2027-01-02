import React from 'react';
import { Waves } from '@paper-design/shaders-react';

export default function PaperWaves({
  colorFront = "#007AFF",
  colorBack = "#0A0A0A",
  frequency = 0.5,
  amplitude = 0.5,
  spacing = 1.2,
  style,
  ...props
}) {
  return (
    <Waves
      colorFront={colorFront}
      colorBack={colorBack}
      frequency={frequency}
      amplitude={amplitude}
      spacing={spacing}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
