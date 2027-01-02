import React, { useState } from "react";
import HeroUiCard from "./HeroUiCard";
import HeroUiButton from "./HeroUiButton";

export default function HeroUiCardShowcase() {
  const [saved, setSaved] = useState(false);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <HeroUiCard className="w-full max-w-sm">
        <HeroUiCard.Header>
          <HeroUiCard.Title>Afternoon sunbeam</HeroUiCard.Title>
          <HeroUiCard.Description>Mittens claimed the warmest shelf.</HeroUiCard.Description>
        </HeroUiCard.Header>
        <HeroUiCard.Content>
          A compact card built with neutral surface tokens, clear hierarchy, and one blue action.
        </HeroUiCard.Content>
        <HeroUiCard.Footer>
          <HeroUiButton variant="primary" size="sm" onPress={() => setSaved((s) => !s)}>
            {saved ? "Bookmarked" : "Bookmark"}
          </HeroUiButton>
          <HeroUiButton variant="secondary" size="sm">
            Details
          </HeroUiButton>
        </HeroUiCard.Footer>
      </HeroUiCard>
    </div>
  );
}
