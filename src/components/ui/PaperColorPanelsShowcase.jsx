import React from 'react';
import PaperColorPanels from './PaperColorPanels';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "colorBack": "#0A0A0A",
    "colors": [
      "#FFFFFF",
      "#A3A3A3",
      "#007AFF",
      "#4DA3FF",
      "#262626"
    ],
    "density": 3,
    "fadeIn": 1,
    "fadeOut": 0.3
  },
  light: {
    "colorBack": "#FAFAFA",
    "colors": [
      "#0A0A0A",
      "#525252",
      "#007AFF",
      "#4DA3FF",
      "#E5E5E5"
    ],
    "density": 3,
    "fadeIn": 1,
    "fadeOut": 0.3
  },
};

export default function PaperColorPanelsShowcase() {
  return (
    <PaperShaderFrame animated={true}>
      {({ isPaused, theme }) => (
        <PaperColorPanels
          {...PRESETS[theme]}
          speed={isPaused ? 0 : 0.5} 
        />
      )}
    </PaperShaderFrame>
  );
}
