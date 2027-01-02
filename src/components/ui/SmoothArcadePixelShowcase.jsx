import SmoothArcadePixel from './SmoothArcadePixel';

export default function SmoothArcadePixelShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--neutral-950)] p-5">
        <SmoothArcadePixel
          animate="marquee"
          columns={36}
          glow={0.45}
          loop
          pixelSize={5}
          scanlines
          text="MOON CAT ARCHIVE"
        />
      </div>
    </div>
  );
}
