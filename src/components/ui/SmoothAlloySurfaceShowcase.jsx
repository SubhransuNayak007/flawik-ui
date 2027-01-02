import SmoothAlloySurface from './SmoothAlloySurface';

export default function SmoothAlloySurfaceShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <SmoothAlloySurface className="w-full max-w-sm p-6" finish="titanium">
        <p className="text-sm font-semibold text-[var(--text-primary)]">
          Moon Cat Tag Plate
        </p>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Move pointer across the surface to shift the brushed reflection.
        </p>
      </SmoothAlloySurface>
    </div>
  );
}
