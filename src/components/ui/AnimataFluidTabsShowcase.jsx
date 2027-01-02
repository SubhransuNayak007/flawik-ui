import React from 'react';
import { BookOpen, Cat, Sparkles } from 'lucide-react';
import AnimataFluidTabs from './AnimataFluidTabs';

export default function AnimataFluidTabsShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AnimataFluidTabs defaultActiveIndex={0}>
        <AnimataFluidTabs.List aria-label="Library sections">
          <AnimataFluidTabs.Tab>
            <AnimataFluidTabs.Icon>
              <Cat />
            </AnimataFluidTabs.Icon>
            <AnimataFluidTabs.Label>Specimens</AnimataFluidTabs.Label>
          </AnimataFluidTabs.Tab>
          <AnimataFluidTabs.Tab>
            <AnimataFluidTabs.Icon>
              <BookOpen />
            </AnimataFluidTabs.Icon>
            <AnimataFluidTabs.Label>Reading</AnimataFluidTabs.Label>
          </AnimataFluidTabs.Tab>
          <AnimataFluidTabs.Tab>
            <AnimataFluidTabs.Icon>
              <Sparkles />
            </AnimataFluidTabs.Icon>
            <AnimataFluidTabs.Label>Notes</AnimataFluidTabs.Label>
          </AnimataFluidTabs.Tab>
        </AnimataFluidTabs.List>
      </AnimataFluidTabs>
    </div>
  );
}
