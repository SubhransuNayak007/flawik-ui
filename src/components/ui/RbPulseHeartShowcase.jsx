'use client';
import RbPulseHeart from './RbPulseHeart';

export default function RbPulseHeartShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <RbPulseHeart count={42} label="Purrs" />
    </div>
  );
}
