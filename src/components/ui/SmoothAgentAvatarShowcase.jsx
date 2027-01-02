import SmoothAgentAvatar from './SmoothAgentAvatar';

const SEEDS = ['moon-cat', 'tabby-index', 'calico-docs', 'siamese-shelf'];

export default function SmoothAgentAvatarShowcase() {
  return (
    <div className="flex h-full w-full flex-wrap items-center justify-center gap-6 p-6">
      {SEEDS.map((seed) => (
        <div className="flex flex-col items-center gap-2" key={seed}>
          <SmoothAgentAvatar seed={seed} size={56} />
          <span className="font-mono text-xs text-[var(--text-secondary)]">
            {seed}
          </span>
        </div>
      ))}
    </div>
  );
}
