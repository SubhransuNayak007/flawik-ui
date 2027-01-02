import React from 'react';
import AnimataCardComment from './AnimataCardComment';

export default function AnimataCardCommentShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AnimataCardComment commenter="Miso" replier="Soba" />
    </div>
  );
}
