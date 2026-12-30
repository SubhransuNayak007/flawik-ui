import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw, Trash2 } from 'lucide-react';
import { GlassButton } from '../index';
import { Checkbox } from '../controls/Checkbox';
import {
  createConfirm,
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogIcon,
  GlassDialogTitle,
} from '../glass-dialog';
import { LiquidGlassGridBackdrop } from '../../ui/LiquidGlassGridBackdrop';

export function GlassDialogAlertDemo() {
  const [ask] = useState(() => createConfirm());
  const [emptied, setEmptied] = useState(false);
  const [suppress, setSuppress] = useState(false);
  const suppressed = useRef(false);
  useEffect(() => {
    suppressed.current = suppress;
  }, [suppress]);
  const [asking, setAsking] = useState(true);

  const empty = async () => {
    if (!asking) return setEmptied(true);
    if (!(await ask())) return;
    setEmptied(true);
    if (suppressed.current) setAsking(false);
  };

  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center">
      <LiquidGlassGridBackdrop />
      {emptied ? (
        <GlassButton size="lg" icon={<RotateCcw className="size-4" aria-hidden="true" />} iconPosition="start" onClick={() => setEmptied(false)}>
          Put them back
        </GlassButton>
      ) : (
        <GlassButton size="lg" icon={<Trash2 className="size-4" aria-hidden="true" />} iconPosition="start" onClick={() => void empty()}>
          Empty Trash
        </GlassButton>
      )}
      <GlassDialog alert controller={ask.controller}>
        <GlassDialogContent>
          <GlassDialogIcon>
            <Trash2 className="size-6" aria-hidden="true" />
          </GlassDialogIcon>
          <GlassDialogTitle>Empty the trash?</GlassDialogTitle>
          <GlassDialogDescription>Three boards will be deleted for good. You can’t undo this.</GlassDialogDescription>
          <div className="flex [&>div]:gap-2 [&_[role=checkbox]]:translate-y-0.5">
            <Checkbox label="Don’t ask again" size="sm" checked={suppress} onChange={setSuppress} />
          </div>
          <GlassDialogFooter>
            <GlassDialogClose>Cancel</GlassDialogClose>
            <GlassDialogClose variant="solid" value="confirm">
              Empty Trash
            </GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  );
}
