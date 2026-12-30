import React from 'react';
import NowPlaying from './NowPlaying';

export default function NowPlayingShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <NowPlaying className="max-w-[330px]" />
    </div>
  );
}
