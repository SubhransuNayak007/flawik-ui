import React, { useState } from 'react';
import HeroUiDisclosure from './HeroUiDisclosure';
import HeroUiDisclosureGroup from './HeroUiDisclosureGroup';

const ITEMS = [
  {
    id: 'coats',
    title: 'Do all components support dark mode?',
    body: 'Yes. Every component reads the Flawik monochrome tokens and flips automatically between light and dark surfaces.',
  },
  {
    id: 'cats',
    title: 'Why are the demos about cats?',
    body: 'Cats keep sample copy focused on layout and state rather than distracting office or finance filler.',
  },
  {
    id: 'deps',
    title: 'Are external UI primitives required?',
    body: 'No. These components run on plain React, lucide-react icons, and CSS custom properties.',
  },
];

export default function HeroUiDisclosureGroupShowcase() {
  const [expandedKeys, setExpandedKeys] = useState(new Set(['coats']));

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-80">
        <HeroUiDisclosureGroup
          expandedKeys={expandedKeys}
          onExpandedChange={setExpandedKeys}
        >
          {ITEMS.map((item) => {
            const isExpanded = expandedKeys.has(item.id);
            return (
              <HeroUiDisclosure
                key={item.id}
                isExpanded={isExpanded}
                onExpandedChange={(next) => {
                  setExpandedKeys(next ? new Set([item.id]) : new Set());
                }}
              >
                <HeroUiDisclosure.Heading>
                  <HeroUiDisclosure.Trigger>
                    <span>{item.title}</span>
                    <HeroUiDisclosure.Indicator />
                  </HeroUiDisclosure.Trigger>
                </HeroUiDisclosure.Heading>
                <HeroUiDisclosure.Content>
                  <HeroUiDisclosure.Body>{item.body}</HeroUiDisclosure.Body>
                </HeroUiDisclosure.Content>
              </HeroUiDisclosure>
            );
          })}
        </HeroUiDisclosureGroup>
      </div>
    </div>
  );
}
