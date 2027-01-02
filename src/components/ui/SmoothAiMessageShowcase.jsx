import SmoothAiMessage from './SmoothAiMessage';

export default function SmoothAiMessageShowcase() {
  return (
    <div className="flex h-full w-full flex-col justify-center gap-3 p-6">
      <SmoothAiMessage from="user" timestamp="14:31">
        How many cats are in the Flawik showcase?
      </SmoothAiMessage>
      <SmoothAiMessage
        copyText="Moon Cat leads the archive, with every sample copy focused on cats and the library."
        from="assistant"
        onRetry={() => {}}
        onVote={() => {}}
        timestamp="14:32"
      >
        Moon Cat leads the archive, with every sample copy focused on cats and the library.
      </SmoothAiMessage>
    </div>
  );
}
