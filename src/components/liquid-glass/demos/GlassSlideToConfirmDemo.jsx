import React from 'react';
import { GlassSlideToConfirm } from '../index';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export function GlassSlideToConfirmDemo() {
  return (
    <GlassSlideToConfirm
      className="max-w-64"
      size="xl"
      pendingLabel="Sending"
      successLabel="Sent"
      resetAfter={2600}
      onConfirm={() => wait(1400)}
    >
      Send
    </GlassSlideToConfirm>
  );
}
