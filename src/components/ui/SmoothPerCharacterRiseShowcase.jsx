import React from "react";
"use client";
import PerCharacterRise from "./smooth/per-character-rise";
function PerCharacterRiseDemo() {
  return <div className="grid min-h-56 w-full place-items-center px-4 text-center">
      <PerCharacterRise className="font-allo-display font-semibold text-5xl tracking-tight">
        Type in flight.
      </PerCharacterRise>
    </div>;
}
export {
  PerCharacterRiseDemo as default
};
