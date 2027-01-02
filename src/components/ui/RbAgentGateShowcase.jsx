import React from 'react';
import RbAgentGate from './RbAgentGate';

export default function RbAgentGateShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <RbAgentGate title="Read cat notes?" description="Miso wants to browse your library notes." />
    </div>
  );
}
