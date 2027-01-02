import SmoothAuroraCurtain from './SmoothAuroraCurtain';

export default function SmoothAuroraCurtainShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <SmoothAuroraCurtain
        className="flex h-56 w-full max-w-md items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--neutral-950)] p-6 text-center"
        noise={0.35}
      >
        <div>
          <p className="text-base font-semibold text-white">Aurora Curtain</p>
          <p className="mt-1 text-xs text-white/75">
            Layered monochrome &amp; blue ribbons with optional film grain.
          </p>
        </div>
      </SmoothAuroraCurtain>
    </div>
  );
}
