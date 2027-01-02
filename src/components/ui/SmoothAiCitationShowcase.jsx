import SmoothAiCitation from './SmoothAiCitation';

export default function SmoothAiCitationShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-8">
      <p className="max-w-sm text-sm leading-relaxed text-[var(--text-primary)]">
        Cats spend up to two-thirds of their day asleep while still tracking nearby sounds{' '}
        <SmoothAiCitation
          description="Observational notes from the Flawik library archive on feline rest cycles."
          label={1}
          title="Moon Cat Rest & Alertness"
          url="https://flawik.ui/docs/moon-cat"
        />{' '}
        and waking in milliseconds.
      </p>
    </div>
  );
}
