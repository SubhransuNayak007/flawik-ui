import React from 'react';
import { HalftoneDots } from '@paper-design/shaders-react';

export default function PaperHalftoneDots({
  image = "/images/cats/moon-cat.jpg",
  colorBack = "#FAFAFA",
  colorFront = "#171717",
  size = 0.5,
  radius = 1.25,
  contrast = 0.4,
  grid = "hex",
  type = "gooey",
  style,
  ...props
}) {
  return (
    <HalftoneDots
      image={image}
      colorBack={colorBack}
      colorFront={colorFront}
      size={size}
      radius={radius}
      contrast={contrast}
      grid={grid}
      type={type}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
