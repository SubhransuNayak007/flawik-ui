import React, { useState } from 'react';
import SmoothEmojiReaction from './SmoothEmojiReaction';

const INITIAL_REACTIONS = [
  { id: 'cat', emoji: '🐱', label: 'Purr', count: 14, reacted: true },
  { id: 'book', emoji: '📚', label: 'Cataloged', count: 8, reacted: false },
  { id: 'spark', emoji: '✨', label: 'Crisp', count: 5, reacted: false },
];

export function SmoothEmojiReactionShowcase() {
  const [reactions, setReactions] = useState(INITIAL_REACTIONS);

  const handleReact = (id, nextReacted) => {
    setReactions((prev) => {
      const exists = prev.some((r) => r.id === id);
      if (!exists) {
        return [...prev, { id, emoji: id, label: id, count: 1, reacted: true }];
      }
      return prev.map((r) =>
        r.id === id
          ? { ...r, reacted: nextReacted, count: Math.max(0, (r.count ?? 0) + (nextReacted ? 1 : -1)) }
          : r,
      );
    });
  };

  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <SmoothEmojiReaction allowMultiple reactions={reactions} showPicker onReact={handleReact} />
    </div>
  );
}

export default SmoothEmojiReactionShowcase;
