import { useState } from 'react';
import SmoothAttachmentFill from './SmoothAttachmentFill';

const INITIAL = [
  {
    id: '1',
    name: 'moon-cat.jpg',
    progress: 0.68,
    status: 'uploading',
    thumbnail: <img alt="Moon cat" src="/images/cats/moon-cat.jpg" />,
  },
  {
    id: '2',
    name: 'vase-study.jpg',
    progress: 1,
    status: 'ready',
    thumbnail: <img alt="Vase" src="/images/arch/vase.jpg" />,
  },
  {
    id: '3',
    name: 'tokens.md',
    progress: 0.45,
    status: 'uploading',
  },
];

export default function SmoothAttachmentFillShowcase() {
  const [items, setItems] = useState(INITIAL);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <SmoothAttachmentFill
        attachments={items}
        onRemove={(item) =>
          setItems((prev) => prev.filter((x) => x.id !== item.id))
        }
      />
    </div>
  );
}
