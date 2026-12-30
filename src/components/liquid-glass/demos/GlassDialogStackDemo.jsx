import React, { useState } from 'react';
import { FileEdit, X } from 'lucide-react';
import { GlassButton } from '../index';
import {
  createAlertDialogController,
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
} from '../glass-dialog';
import { LiquidGlassGridBackdrop } from '../../ui/LiquidGlassGridBackdrop';

const SAID = { save: 'Saved and closed', discard: 'Closed without saving' };

export function GlassDialogStackDemo() {
  const [close] = useState(() => createAlertDialogController());
  const [said, setSaid] = useState(null);
  const ask = async () => {
    const { returnValue } = await close.open();
    if (returnValue === 'save' || returnValue === 'discard') setSaid(returnValue);
  };
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center">
      <LiquidGlassGridBackdrop />
      {said ? (
        <GlassButton size="lg" icon={<FileEdit className="size-4" aria-hidden="true" />} iconPosition="start" onClick={() => setSaid(null)}>
          {SAID[said]}
        </GlassButton>
      ) : (
        <GlassButton size="lg" icon={<X className="size-4" aria-hidden="true" />} iconPosition="start" onClick={() => void ask()}>
          Close Draft
        </GlassButton>
      )}
      <GlassDialog alert controller={close}>
        <GlassDialogContent>
          <GlassDialogTitle>Save the changes to “Spring launch”?</GlassDialogTitle>
          <GlassDialogDescription>If you don’t, they will be lost.</GlassDialogDescription>
          <GlassDialogFooter>
            <GlassDialogClose>Cancel</GlassDialogClose>
            <GlassDialogClose variant="destructive" value="discard">
              Don’t Save
            </GlassDialogClose>
            <GlassDialogClose variant="solid" value="save">
              Save
            </GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  );
}
