import { BookOpen, Cat, Copy, Sparkles } from 'lucide-react';
import { useState } from 'react';
import SmoothActionLift from './SmoothActionLift';

const ACTIONS = [
  { value: 'cat-nap', label: 'Log cat nap', icon: <Cat /> },
  { value: 'bookmark', label: 'Save to library', icon: <BookOpen /> },
  { value: 'copy', label: 'Copy snippet', icon: <Copy /> },
  { value: 'spark', label: 'Remix card', icon: <Sparkles /> },
];

export default function SmoothActionLiftShowcase() {
  const [lastAction, setLastAction] = useState('None yet');

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <SmoothActionLift
        actions={ACTIONS}
        className="w-full max-w-md"
        label="Library actions"
        onAction={(value) => setLastAction(value)}
      >
        <div className="flex h-72 flex-col items-center justify-center gap-2 px-6 pt-12 text-center">
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            Moon Cat Field Notes
          </p>
          <p className="max-w-xs text-xs text-[var(--text-secondary)]">
            Press the top button to lift the quick-action tray over this card.
          </p>
          <span className="mt-2 rounded-full border border-[var(--border)] bg-[var(--sunken)] px-3 py-1 text-xs text-[var(--text-secondary)]">
            Last action: <strong className="font-semibold text-[var(--text-primary)]">{lastAction}</strong>
          </span>
        </div>
      </SmoothActionLift>
    </div>
  );
}
