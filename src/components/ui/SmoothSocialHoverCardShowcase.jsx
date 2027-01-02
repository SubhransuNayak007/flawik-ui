import React from "react";
"use client";
import SocialHoverCard from "./smooth/social-hover-card";
import { getAvatarUrl } from "./smooth-data";
import { somePeople } from "./smooth-data/people";
import { useState } from "react";
import { DemoOptionButton, DemoOptionsPanel } from "./smooth-examples/demo-options";
const [person] = somePeople(1, 47);
const PROFILE = {
  avatar: getAvatarUrl(person.avatar),
  bio: "Building playful, accessible interfaces. Currently obsessed with spring physics and tiny delightful details.",
  handle: person.handle.replace("@", ""),
  id: person.id,
  name: person.name,
  stats: [
    { label: "Following", value: 312 },
    { label: "Followers", value: 8420 },
    { label: "Posts", value: 96 }
  ],
  url: `https://example.com/${person.handle.replace("@", "")}`,
  verified: true
};
function SocialHoverCardDemo() {
  const [loading, setLoading] = useState(false);
  return <div className="flex w-full justify-center px-4">
      <SocialHoverCard loading={loading} profile={PROFILE} />
      <DemoOptionsPanel>
        <DemoOptionButton
    aria-pressed={loading}
    onClick={() => setLoading((value) => !value)}
  >
          Loading skeleton
        </DemoOptionButton>
      </DemoOptionsPanel>
    </div>;
}
export {
  SocialHoverCardDemo as default
};
