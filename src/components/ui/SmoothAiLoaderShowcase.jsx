import SmoothAiLoader from './SmoothAiLoader';

export default function SmoothAiLoaderShowcase() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5 p-6">
      <SmoothAiLoader label="Indexing cats" showElapsed variant="dots" />
      <SmoothAiLoader label="Streaming" variant="bar" />
      <SmoothAiLoader label="Thinking" showElapsed variant="grid" />
    </div>
  );
}
