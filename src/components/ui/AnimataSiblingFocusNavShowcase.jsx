import React from 'react';
import AnimataSiblingFocusNav from './AnimataSiblingFocusNav';

export default function AnimataSiblingFocusNavShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AnimataSiblingFocusNav mode="opacity" aria-label="Library navigation">
        <AnimataSiblingFocusNav.Link href="#specimens">Specimens</AnimataSiblingFocusNav.Link>
        <AnimataSiblingFocusNav.Link href="#reading-room">Reading Room</AnimataSiblingFocusNav.Link>
        <AnimataSiblingFocusNav.Link href="#archive">Archive</AnimataSiblingFocusNav.Link>
        <AnimataSiblingFocusNav.Link href="#notes">Field Notes</AnimataSiblingFocusNav.Link>
      </AnimataSiblingFocusNav>
    </div>
  );
}
