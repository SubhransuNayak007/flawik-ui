import React, { useState } from "react";
import HeroUiRadio from "./HeroUiRadio";
import HeroUiRadioGroup from "./HeroUiRadioGroup";

export default function HeroUiRadioShowcase() {
  const [spot, setSpot] = useState("desk");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-xs space-y-3">
        <HeroUiRadioGroup
          name="nap-spot"
          value={spot}
          onChange={setSpot}
          aria-label="Favorite nap spot"
        >
          <HeroUiRadio value="desk">
            <HeroUiRadio.Content>
              <HeroUiRadio.Control>
                <HeroUiRadio.Indicator />
              </HeroUiRadio.Control>
              <span className="font-semibold">Beside the keyboard</span>
            </HeroUiRadio.Content>
          </HeroUiRadio>
          <HeroUiRadio value="shelf">
            <HeroUiRadio.Content>
              <HeroUiRadio.Control>
                <HeroUiRadio.Indicator />
              </HeroUiRadio.Control>
              <span className="font-semibold">Top library shelf</span>
            </HeroUiRadio.Content>
          </HeroUiRadio>
        </HeroUiRadioGroup>
      </div>
    </div>
  );
}
