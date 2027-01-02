import SmoothAiBranch from './SmoothAiBranch';

const BRANCHES = [
  {
    id: 'b-1',
    isActive: true,
    userMessage: 'Summarize how Moon Cat handles focus rings.',
    aiResponse:
      'Every interactive control renders a 2px --component-accent outline on :focus-visible with zero transition delay.',
  },
  {
    id: 'b-2',
    isActive: false,
    userMessage: 'Show the library color tokens in one sentence.',
    aiResponse:
      'Flawik pairs a pure R=G=B neutral ramp (--bg, --surface, --sunken, --border) with a single blue accent (--component-accent).',
  },
];

export default function SmoothAiBranchShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <SmoothAiBranch branches={BRANCHES} className="max-w-md" />
    </div>
  );
}
