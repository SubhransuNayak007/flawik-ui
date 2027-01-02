import SmoothAnatomyDeck from './SmoothAnatomyDeck';

const PARTS = [
  {
    id: 'base',
    label: 'Surface',
    content: <div className="text-xs text-[var(--text-secondary)]">Base layer</div>,
  },
  {
    id: 'grid',
    label: 'Tokens',
    content: <div className="text-xs font-mono text-[var(--text-secondary)]">--surface</div>,
  },
  {
    id: 'accent',
    label: 'Focus',
    content: <div className="h-2 w-12 rounded-full bg-[var(--component-accent)]" />,
  },
  {
    id: 'top',
    label: 'Label',
    content: <div className="text-xs font-semibold">Moon Cat</div>,
  },
];

export default function SmoothAnatomyDeckShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-4">
      <SmoothAnatomyDeck parts={PARTS} />
    </div>
  );
}
