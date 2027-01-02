import { Cat } from 'lucide-react';
import SmoothBook from './SmoothBook';

export default function SmoothBookShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center gap-6 p-6">
      <SmoothBook
        logo={<Cat className="size-4 text-[var(--text-secondary)]" />}
        title="Moon Cat: Shelf & Sunbeam"
        variant="stripe"
        width={150}
      />
      <SmoothBook
        color="var(--neutral-900)"
        logo={<Cat className="size-4 text-white/75" />}
        title="Flawik Design Tokens"
        variant="simple"
        width={150}
      />
    </div>
  );
}
