import SmoothBreakpointIndicator from './SmoothBreakpointIndicator';

export default function SmoothBreakpointIndicatorShowcase() {
  return (
    <div className="relative flex h-48 w-full items-center justify-center p-6">
      <p className="text-xs text-[var(--text-secondary)]">
        Live viewport breakpoint pill (bottom-left of this frame)
      </p>
      <SmoothBreakpointIndicator enabled fixed={false} showRuler />
    </div>
  );
}
