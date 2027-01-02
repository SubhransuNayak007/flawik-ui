import React, { useState } from "react";
import HeroUiTimeField from "./HeroUiTimeField";

export default function HeroUiTimeFieldShowcase() {
  const [time, setTime] = useState("15:00");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-xs space-y-3">
        <HeroUiTimeField
          label="Afternoon treat time"
          value={time}
          onChange={setTime}
          description={`Next bowl refill scheduled for ${time || "unset"}.`}
          fullWidth
          isRequired
        />
      </div>
    </div>
  );
}
