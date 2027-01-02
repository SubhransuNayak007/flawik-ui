import { useState } from 'react';
import SmoothAiPromptInput from './SmoothAiPromptInput';

export default function SmoothAiPromptInputShowcase() {
  const [attachments, setAttachments] = useState([
    { id: '1', name: 'moon-cat-notes.md', size: 2480 },
  ]);
  const [state, setState] = useState('idle');

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6">
      <SmoothAiPromptInput
        attachments={attachments}
        className="max-w-md"
        maxLength={120}
        onAttach={() =>
          setAttachments((prev) => [
            ...prev,
            { id: String(Date.now()), name: 'shelf-index.json', size: 1024 },
          ])
        }
        onRemoveAttachment={(id) =>
          setAttachments((prev) => prev.filter((item) => item.id !== id))
        }
        onStop={() => setState('idle')}
        onSubmit={() => setState('streaming')}
        state={state}
      />
    </div>
  );
}
