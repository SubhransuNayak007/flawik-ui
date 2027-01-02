import React from "react";
"use client";
import BloodField from "./smooth/blood-field";
import SmoothButton from "./smooth/smooth-button";
import { useState } from "react";
const fullCanvas = true;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function BloodFieldDemo() {
  const [error, setError] = useState();
  const [sent, setSent] = useState(false);
  const submit = (event) => {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") ?? "");
    const valid = EMAIL.test(email);
    setSent(valid);
    setError(valid ? void 0 : "Enter a full email address");
  };
  return <div className="grid h-dvh in-[#poster-root]:h-[26rem] w-full place-items-center overflow-hidden px-6">
      <form
    className="flex w-full max-w-sm flex-col gap-4"
    noValidate
    onSubmit={submit}
  >
        <BloodField
    autoComplete="email"
    defaultValue="ada@"
    error={error}
    label="Email"
    name="email"
    onChange={() => {
      setError(void 0);
      setSent(false);
    }}
    required
    type="email"
  />
        <SmoothButton type="submit">Subscribe</SmoothButton>
        <p className="sr-only" role="status">
          {sent ? "Subscribed" : ""}
        </p>
      </form>
    </div>;
}
export {
  BloodFieldDemo as default,
  fullCanvas
};
