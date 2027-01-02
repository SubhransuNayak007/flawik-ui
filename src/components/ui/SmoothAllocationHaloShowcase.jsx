import SmoothAllocationHalo from './SmoothAllocationHalo';

const SEGMENTS = [
  { label: 'Cat Naps', value: 48, ink: 'var(--component-accent)' },
  { label: 'Sunbeams', value: 26, ink: 'var(--neutral-700)' },
  { label: 'Window Watch', value: 16, ink: 'var(--neutral-500)' },
  { label: 'Treats', value: 10, ink: 'var(--neutral-400)' },
];

export default function SmoothAllocationHaloShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <SmoothAllocationHalo segments={SEGMENTS} />
    </div>
  );
}
