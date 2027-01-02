import React from 'react';
import HeroUiDisclosure from './HeroUiDisclosure';

export default function HeroUiDisclosureShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-80">
        <HeroUiDisclosure defaultExpanded>
          <HeroUiDisclosure.Heading>
            <HeroUiDisclosure.Trigger>
              <span>How do I install a component?</span>
              <HeroUiDisclosure.Indicator />
            </HeroUiDisclosure.Trigger>
          </HeroUiDisclosure.Heading>
          <HeroUiDisclosure.Content>
            <HeroUiDisclosure.Body>
              Copy the source file directly into your project. Every component is standalone with monochrome tokens and one blue accent.
            </HeroUiDisclosure.Body>
          </HeroUiDisclosure.Content>
        </HeroUiDisclosure>
      </div>
    </div>
  );
}
