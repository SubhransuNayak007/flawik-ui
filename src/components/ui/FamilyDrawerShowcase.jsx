import React from 'react';
import FamilyDrawer from './FamilyDrawer';

export default function FamilyDrawerShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <FamilyDrawer className="max-w-[300px]" />
    </div>
  );
}
