import SmoothAiArtifact from './SmoothAiArtifact';

const SAMPLE_CODE = `export function CatBadge({ name = "Moon Cat" }) {
  return <span className="pill">{name}</span>;
}`;

export default function SmoothAiArtifactShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <SmoothAiArtifact
        className="max-w-md"
        code={SAMPLE_CODE}
        copyText={SAMPLE_CODE}
        preview={
          <div className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--sunken)] p-3">
            <div>
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                Moon Cat
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                Catalogued in Flawik library
              </p>
            </div>
            <span className="rounded-full bg-[var(--component-accent-fill)] px-2.5 py-0.5 text-xs font-semibold text-white">
              Active
            </span>
          </div>
        }
        title="CatBadge.jsx"
      />
    </div>
  );
}
