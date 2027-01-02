import React, { useState } from "react";
import HeroUiAlert from "./HeroUiAlert";

const STATUSES = ["default", "accent", "success", "warning", "danger"];

const MESSAGES = {
  default: {
    title: "Library note",
    description: "Mittens is asleep near the shelf labeled Typography.",
  },
  accent: {
    title: "Update ready",
    description: "Three new Flawik component recipes are ready to browse.",
  },
  success: {
    title: "Saved",
    description: "Your cat care checklist has been updated locally.",
  },
  warning: {
    title: "Low kibble",
    description: "Refill the corner bowl before the afternoon nap ends.",
  },
  danger: {
    title: "Door left ajar",
    description: "Close the courtyard latch so Whiskers stays inside.",
  },
};

export default function HeroUiAlertShowcase() {
  const [status, setStatus] = useState("accent");
  const msg = MESSAGES[status];

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-md space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {STATUSES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatus(s)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                status === s
                  ? "border-[var(--component-accent-fill,#0071EB)] bg-[var(--component-accent-fill,#0071EB)] text-[var(--text-inverse)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <HeroUiAlert status={status}>
          <HeroUiAlert.Indicator />
          <HeroUiAlert.Content>
            <HeroUiAlert.Title>{msg.title}</HeroUiAlert.Title>
            <HeroUiAlert.Description>{msg.description}</HeroUiAlert.Description>
          </HeroUiAlert.Content>
        </HeroUiAlert>
      </div>
    </div>
  );
}
