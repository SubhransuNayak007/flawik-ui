import React from 'react';
import { Bell, BookOpen, Cat, Code2, Heart, Search, Sparkles } from 'lucide-react';
import OrbitingCircles from './OrbitingCircles';

export default function OrbitingCirclesShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <OrbitingCircles
        center={<Cat className="h-6 w-6" aria-hidden="true" />}
        inner={[
          <Heart key="h" className="h-4 w-4" aria-hidden="true" />,
          <Bell key="b" className="h-4 w-4" aria-hidden="true" />,
        ]}
        outer={[
          <Code2 key="c" className="h-4 w-4" aria-hidden="true" />,
          <BookOpen key="bo" className="h-4 w-4" aria-hidden="true" />,
          <Search key="s" className="h-4 w-4" aria-hidden="true" />,
          <Sparkles key="sp" className="h-4 w-4" aria-hidden="true" />,
        ]}
      />
    </div>
  );
}
