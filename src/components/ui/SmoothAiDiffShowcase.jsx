import SmoothAiDiff from './SmoothAiDiff';

const LINES = [
  { number: 12, kind: 'context', content: 'const cat = {' },
  { number: 13, kind: 'removed', content: '  status: "sleeping",' },
  { number: 14, kind: 'added', content: '  status: "purring",' },
  { number: 15, kind: 'context', content: '};' },
];

export default function SmoothAiDiffShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <SmoothAiDiff
        className="max-w-md"
        lines={LINES}
        onAccept={() => {}}
        onReject={() => {}}
        title="src/moonCat.js"
      />
    </div>
  );
}
