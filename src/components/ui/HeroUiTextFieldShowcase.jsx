import React, { useState } from "react";
import HeroUiTextField from "./HeroUiTextField";

export default function HeroUiTextFieldShowcase() {
  const [name, setName] = useState("Mittens");
  const isInvalid = name.trim().length < 2;

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-xs space-y-4">
        <HeroUiTextField fullWidth isRequired isInvalid={isInvalid}>
          <HeroUiTextField.Label>Cat name</HeroUiTextField.Label>
          <HeroUiTextField.Input
            value={name}
            onChange={setName}
            placeholder="Enter a cat name"
          />
          <HeroUiTextField.Description>
            Shown on the Flawik reading room collar tag.
          </HeroUiTextField.Description>
          <HeroUiTextField.Error>Use at least 2 characters.</HeroUiTextField.Error>
        </HeroUiTextField>
      </div>
    </div>
  );
}
