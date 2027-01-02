import React, { useState } from 'react';
import HeroUiDrawer from './HeroUiDrawer';

export default function HeroUiDrawerShowcase() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <HeroUiDrawer isOpen={isOpen} onOpenChange={setIsOpen}>
        <HeroUiDrawer.Trigger>Open drawer</HeroUiDrawer.Trigger>
        <HeroUiDrawer.Backdrop variant="blur">
          <HeroUiDrawer.Content placement="right">
            <HeroUiDrawer.Dialog>
              <HeroUiDrawer.Header>
                <HeroUiDrawer.Heading>Cat library notes</HeroUiDrawer.Heading>
                <HeroUiDrawer.CloseTrigger />
              </HeroUiDrawer.Header>
              <HeroUiDrawer.Body>
                Every component in Flawik uses the pure grey ramp and a single blue accent. Edit tokens once and the entire library updates together.
              </HeroUiDrawer.Body>
              <HeroUiDrawer.Footer>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg bg-[var(--component-accent-fill,#0071EB)] px-3.5 py-2 text-xs font-semibold text-[var(--text-inverse)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
                >
                  Done
                </button>
              </HeroUiDrawer.Footer>
            </HeroUiDrawer.Dialog>
          </HeroUiDrawer.Content>
        </HeroUiDrawer.Backdrop>
      </HeroUiDrawer>
    </div>
  );
}
