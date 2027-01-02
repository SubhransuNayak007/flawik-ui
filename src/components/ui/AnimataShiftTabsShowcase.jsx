import React from 'react';
import AnimataShiftTabs from './AnimataShiftTabs';

export default function AnimataShiftTabsShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AnimataShiftTabs defaultActiveIndex={0}>
        <AnimataShiftTabs.List aria-label="Library sections">
          <AnimataShiftTabs.Tab>
            <AnimataShiftTabs.Label>Miso</AnimataShiftTabs.Label>
          </AnimataShiftTabs.Tab>
          <AnimataShiftTabs.Tab>
            <AnimataShiftTabs.Label>Yuzu</AnimataShiftTabs.Label>
          </AnimataShiftTabs.Tab>
          <AnimataShiftTabs.Tab>
            <AnimataShiftTabs.Label>Kuro</AnimataShiftTabs.Label>
          </AnimataShiftTabs.Tab>
        </AnimataShiftTabs.List>
      </AnimataShiftTabs>
    </div>
  );
}
