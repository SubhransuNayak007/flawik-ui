import React from 'react';
import PaperHalftoneCmyk from './PaperHalftoneCmyk';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "image": "/images/cats/moon-cat.jpg",
    "colorBack": "#0A0A0A",
    "colorC": "#4DA3FF",
    "colorM": "#A3A3A3",
    "colorY": "#525252",
    "colorK": "#FFFFFF",
    "size": 0.2,
    "contrast": 1,
    "type": "ink"
  },
  light: {
    "image": "/images/cats/moon-cat.jpg",
    "colorBack": "#FAFAFA",
    "colorC": "#007AFF",
    "colorM": "#737373",
    "colorY": "#D4D4D4",
    "colorK": "#0A0A0A",
    "size": 0.2,
    "contrast": 1,
    "type": "ink"
  },
};

export default function PaperHalftoneCmykShowcase() {
  return (
    <PaperShaderFrame animated={false} defaultTheme="light">
      {({ theme }) => (
        <PaperHalftoneCmyk
          {...PRESETS[theme]}
          
        />
      )}
    </PaperShaderFrame>
  );
}
