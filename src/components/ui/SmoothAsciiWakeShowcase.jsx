import SmoothAsciiWake from './SmoothAsciiWake';

export default function SmoothAsciiWakeShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <SmoothAsciiWake
        className="flex h-48 w-full max-w-md items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center"
        pattern="wire"
      >
        <div>
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            ASCII Wake Field
          </p>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Sweep your pointer across the card to leave a decaying glyph trail.
          </p>
        </div>
      </SmoothAsciiWake>
    </div>
  );
}
