import React, { useRef, useState } from 'react';
import AnimatedList from './AnimatedList';
import GlassButton from './GlassButton';

const EVENTS = [
  { title: 'Miso stretched', meta: 'East windowsill' },
  { title: 'Bowl refilled', meta: 'Salmon crunch' },
  { title: 'Box claimed', meta: 'Parcel arrived' },
  { title: 'Sunbeam shifted', meta: 'Reading rug' },
];

export default function AnimatedListShowcase() {
  const idRef = useRef(2);
  const [items, setItems] = useState([
    { id: 1, ...EVENTS[1], time: '14:02' },
    { id: 0, ...EVENTS[0], time: '13:58' },
  ]);

  const add = () => {
    const nextId = idRef.current++;
    const ev = EVENTS[nextId % EVENTS.length];
    setItems((prev) => [{ id: nextId, ...ev, time: 'now' }, ...prev].slice(0, 4));
  };

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-4">
      <AnimatedList items={items} />
      <GlassButton variant="glass" size="sm" onClick={add}>
        Add event
      </GlassButton>
    </div>
  );
}
