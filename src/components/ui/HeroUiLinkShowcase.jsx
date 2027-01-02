import React from "react";
import HeroUiLink from "./HeroUiLink";

export default function HeroUiLinkShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex w-full max-w-sm flex-col items-start gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <HeroUiLink href="#cat-guides" onClick={(e) => e.preventDefault()}>
          Browse Flawik component docs
        </HeroUiLink>

        <HeroUiLink
          href="https://example.com"
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.preventDefault()}
        >
          Read the tabby care guide
          <HeroUiLink.Icon />
        </HeroUiLink>

        <HeroUiLink href="#archived" isDisabled>
          Archived kitten checklist
        </HeroUiLink>
      </div>
    </div>
  );
}
