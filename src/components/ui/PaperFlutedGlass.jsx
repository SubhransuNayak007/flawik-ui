import React from 'react';
import { FlutedGlass } from '@paper-design/shaders-react';

export default function PaperFlutedGlass({
  image = "/images/arch/vase.jpg",
  colorBack = "#0A0A0A",
  colorShadow = "#000000",
  colorHighlight = "#FFFFFF",
  size = 0.5,
  distortion = 0.5,
  distortionShape = "prism",
  shape = "lines",
  style,
  ...props
}) {
  return (
    <FlutedGlass
      image={image}
      colorBack={colorBack}
      colorShadow={colorShadow}
      colorHighlight={colorHighlight}
      size={size}
      distortion={distortion}
      distortionShape={distortionShape}
      shape={shape}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
