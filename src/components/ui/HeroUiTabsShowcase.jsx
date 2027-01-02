import React, { useState } from "react";
import HeroUiTabs from "./HeroUiTabs";

export default function HeroUiTabsShowcase() {
  const [tab, setTab] = useState("overview");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-sm rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <HeroUiTabs selectedKey={tab} onSelectionChange={setTab}>
          <HeroUiTabs.List aria-label="Library sections">
            <HeroUiTabs.Tab id="overview">Overview</HeroUiTabs.Tab>
            <HeroUiTabs.Tab id="cats">Cats</HeroUiTabs.Tab>
            <HeroUiTabs.Tab id="notes">Notes</HeroUiTabs.Tab>
          </HeroUiTabs.List>
          <HeroUiTabs.Panel id="overview" className="pt-1">
            Flawik components are built with pure neutral tokens and one blue accent.
          </HeroUiTabs.Panel>
          <HeroUiTabs.Panel id="cats" className="pt-1">
            Mittens prefers the west shelf; Whiskers owns the sunny window ledge.
          </HeroUiTabs.Panel>
          <HeroUiTabs.Panel id="notes" className="pt-1">
            All recipes include plain React implementations and keyboard focus styles.
          </HeroUiTabs.Panel>
        </HeroUiTabs>
      </div>
    </div>
  );
}
