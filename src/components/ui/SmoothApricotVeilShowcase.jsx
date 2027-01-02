import SmoothApricotVeil from './SmoothApricotVeil';

export default function SmoothApricotVeilShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <SmoothApricotVeil className="flex h-56 w-full max-w-md flex-col items-center justify-center p-6 text-center">
        <p className="text-base font-semibold text-[var(--neutral-950)]">
          Moon Cat Veil
        </p>
        <p className="mt-1 text-xs text-[var(--neutral-700)]">
          WebGL2 shader curtain in pure neutral greys and blue accent.
        </p>
      </SmoothApricotVeil>
    </div>
  );
}
