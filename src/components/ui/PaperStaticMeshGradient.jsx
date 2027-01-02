import React from 'react';
import { StaticMeshGradient } from '@paper-design/shaders-react';

export default function PaperStaticMeshGradient({
  colors = ["#0A0A0A","#262626","#007AFF","#FFFFFF"],
  positions = 2,
  mixing = 0.69,
  style,
  ...props
}) {
  return (
    <StaticMeshGradient
      colors={colors}
      positions={positions}
      mixing={mixing}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
