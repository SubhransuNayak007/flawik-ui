import React from 'react';
import { DynamicNavigation } from './LwDynamicNavigation';
export default function LwDynamicNavigationShowcase() {
  return <DynamicNavigation links={[{ id: '1', label: 'Home', href: '#lw' }, { id: '2', label: 'Catalog', href: '#lw' }, { id: '3', label: 'Icons', href: '#lw' }]} />;
}
