import SmoothAiToolCall from './SmoothAiToolCall';

export default function SmoothAiToolCallShowcase() {
  return (
    <div className="flex h-full w-full flex-col justify-center gap-2.5 p-6">
      <SmoothAiToolCall
        args='{ "query": "moon cat" }'
        defaultOpen
        name="search_library"
        result="Found 4 cat records"
        status="success"
        summary="0.4s"
      />
      <SmoothAiToolCall name="index_shelf" status="running" summary="working" />
    </div>
  );
}
