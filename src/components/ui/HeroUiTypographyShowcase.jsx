import React from "react";
import HeroUiTypography from "./HeroUiTypography";

export default function HeroUiTypographyShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-md space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <HeroUiTypography.Heading level={2}>
          Flawik reading room
        </HeroUiTypography.Heading>
        <HeroUiTypography.Paragraph color="muted">
          Every component uses pure grey tokens and one blue accent. Whiskers oversees the
          catalog index while Mittens sleeps beside{" "}
          <HeroUiTypography.Code>SF Pro</HeroUiTypography.Code>.
        </HeroUiTypography.Paragraph>
        <HeroUiTypography.Paragraph size="sm" color="subtle">
          Updated from the local cat care notes.
        </HeroUiTypography.Paragraph>
      </div>
    </div>
  );
}
