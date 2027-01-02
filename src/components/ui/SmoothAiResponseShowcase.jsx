import SmoothAiResponse from './SmoothAiResponse';

const CITATIONS = [
  { id: '1', index: 1, title: 'Moon Cat Notes', url: 'https://flawik.ui' },
];

export default function SmoothAiResponseShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <SmoothAiResponse
        citations={CITATIONS}
        className="max-w-md"
        isStreaming
        text="Moon Cat prefers warm sunbeams near the library shelf [1] and never misses a spring detent."
      />
    </div>
  );
}
