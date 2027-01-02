import SmoothButtonCopy from './SmoothButtonCopy';

export default function SmoothButtonCopyShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center gap-3 p-6">
      <code className="rounded-lg border border-[var(--border)] bg-[var(--sunken)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)]">
        --component-accent
      </code>
      <SmoothButtonCopy text="--component-accent" />
    </div>
  );
}
