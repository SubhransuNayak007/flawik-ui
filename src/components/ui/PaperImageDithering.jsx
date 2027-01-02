import React from 'react';
import { ImageDithering } from '@paper-design/shaders-react';

export default function PaperImageDithering({
  image = "/images/cats/moon-cat.jpg",
  colorFront = "#4DA3FF",
  colorBack = "#0A0A0A",
  colorHighlight = "#FFFFFF",
  type = "8x8",
  size = 2,
  colorSteps = 2,
  style,
  ...props
}) {
  return (
    <ImageDithering
      image={image}
      colorFront={colorFront}
      colorBack={colorBack}
      colorHighlight={colorHighlight}
      type={type}
      size={size}
      colorSteps={colorSteps}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
