import React from 'react';
import { Home, Layers, Sparkles, Search } from 'lucide-react';
import Dock from './LwDock';
export default function LwDockShowcase() {
  const items = [{ icon: <Home className="h-4 w-4" />, label: 'Home', onClick: () => {} }, { icon: <Layers className="h-4 w-4" />, label: 'Catalog', onClick: () => {} }, { icon: <Sparkles className="h-4 w-4" />, label: 'Effects', onClick: () => {} }, { icon: <Search className="h-4 w-4" />, label: 'Search', onClick: () => {} }];
  return <div className="flex h-[120px] items-end justify-center"><Dock items={items} /></div>;
}
