import React from 'react';
import { Skeleton } from './LwSkeleton';
export default function LwSkeletonShowcase() {
  return <div className="w-full max-w-[240px] space-y-2 p-4"><Skeleton className="h-4 w-3/4" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-1/2" /></div>;
}
