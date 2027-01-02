import React from 'react';
import { StaticRadialGradient } from '@paper-design/shaders-react';

export default function PaperStaticRadialGradient({
  colorBack = "#0A0A0A",
  colors = ["#007AFF","#4DA3FF","#FFFFFF"],
  radius = 0.8,
  focalDistance = 0.99,
  falloff = 0.24,
  style,
  ...props
}) {
  return (
    <StaticRadialGradient
      colorBack={colorBack}
      colors={colors}
      radius={radius}
      focalDistance={focalDistance}
      falloff={falloff}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
