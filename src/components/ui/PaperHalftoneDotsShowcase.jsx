import React from 'react';
import PaperHalftoneDots from './PaperHalftoneDots';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "image": "/images/cats/moon-cat.jpg",
    "colorBack": "#0A0A0A",
    "colorFront": "#E5E5E5",
    "size": 0.5,
    "radius": 1.25,
    "contrast": 0.4,
    "grid": "hex",
    "type": "gooey"
  },
  light: {
    "image": "/images/cats/moon-cat.jpg",
    "colorBack": "#FAFAFA",
    "colorFront": "#171717",
    "size": 0.5,
    "radius": 1.25,
    "contrast": 0.4,
    "grid": "hex",
    "type": "gooey"
  },
};

export default function PaperHalftoneDotsShowcase() {
  return (
    <PaperShaderFrame animated={false} defaultTheme="light">
      {({ theme }) => (
        <PaperHalftoneDots
          {...PRESETS[theme]}
          
        />
      )}
    </PaperShaderFrame>
  );
}
