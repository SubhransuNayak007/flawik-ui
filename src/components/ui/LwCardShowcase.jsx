import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './LwCard';
export default function LwCardShowcase() {
  return (
    <Card className="w-full max-w-[280px]">
      <CardHeader><CardTitle>Miso</CardTitle></CardHeader>
      <CardContent><p className="text-[12px] text-[var(--text-secondary)]">East windowsill, morning sun.</p></CardContent>
    </Card>
  );
}
