import SmoothBokehFlight from './SmoothBokehFlight';

const IMAGES = [
  '/images/cats/moon-cat.jpg',
  '/images/arch/vase.jpg',
  '/images/cats/moon-cat.jpg',
  '/images/arch/vase.jpg',
];

export default function SmoothBokehFlightShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <SmoothBokehFlight
        className="flex h-56 w-full max-w-md items-center justify-center p-6 text-center"
        images={IMAGES}
      >
        <div className="rounded-xl bg-black/50 px-4 py-2 backdrop-blur-sm">
          <p className="text-sm font-semibold text-white">Bokeh Flight</p>
          <p className="text-xs text-white/75">
            Depth-of-field gallery drift
          </p>
        </div>
      </SmoothBokehFlight>
    </div>
  );
}
