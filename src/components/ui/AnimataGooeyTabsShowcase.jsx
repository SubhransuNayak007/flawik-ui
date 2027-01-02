import React from 'react';
import { BookOpen, Cat, Compass } from 'lucide-react';
import AnimataGooeyTabs from './AnimataGooeyTabs';

export default function AnimataGooeyTabsShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AnimataGooeyTabs defaultActiveIndex={0}>
        <AnimataGooeyTabs.List aria-label="Archive filter">
          <AnimataGooeyTabs.Tab color="bg-[var(--component-accent-fill)]">
            <AnimataGooeyTabs.Icon>
              <Cat />
            </AnimataGooeyTabs.Icon>
            <AnimataGooeyTabs.Label>Cats</AnimataGooeyTabs.Label>
          </AnimataGooeyTabs.Tab>
          <AnimataGooeyTabs.Tab color="bg-neutral-800">
            <AnimataGooeyTabs.Icon>
              <BookOpen />
            </AnimataGooeyTabs.Icon>
            <AnimataGooeyTabs.Label>Folios</AnimataGooeyTabs.Label>
          </AnimataGooeyTabs.Tab>
          <AnimataGooeyTabs.Tab color="bg-neutral-600">
            <AnimataGooeyTabs.Icon>
              <Compass />
            </AnimataGooeyTabs.Icon>
            <AnimataGooeyTabs.Label>Index</AnimataGooeyTabs.Label>
          </AnimataGooeyTabs.Tab>
        </AnimataGooeyTabs.List>
      </AnimataGooeyTabs>
    </div>
  );
}
