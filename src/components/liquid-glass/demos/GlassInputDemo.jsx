import React, { useLayoutEffect, useRef, useState } from 'react';
import { Field, FieldLabel } from '@ui-sdk/react/field';
import { Mail } from 'lucide-react';
import { GlassButton } from '../glass-button';
import { GlassInput, GlassInputError } from '../glass-input';
import { followGlass } from '../glass-layer';
import { LiquidGlassGridBackdrop } from '../../ui/LiquidGlassGridBackdrop';

export function GlassInputDemo() {
  const [subscribed, setSubscribed] = useState('');
  const [missing, setMissing] = useState(false);
  const [mismatch, setMismatch] = useState(false);
  const room = missing || mismatch;
  const slot = useRef(null);

  useLayoutEffect(() => {
    if (slot.current) followGlass(slot.current);
  }, [room]);

  return (
    <div className="@container relative isolate flex h-[24rem] w-full max-w-xl items-center justify-center px-4">
      <form
        className="flex w-full max-w-md flex-col gap-2 @md:flex-row @md:items-center"
        onSubmit={(event) => {
          event.preventDefault();
          setSubscribed(String(new FormData(event.currentTarget).get('email')));
        }}
      >
        <div className="relative min-w-0 @md:flex-1">
          <LiquidGlassGridBackdrop />
          <Field name="email" className="relative">
            <FieldLabel className="absolute bottom-full mb-2 px-4 text-sm font-medium text-neutral-900 dark:text-white">
              Email
            </FieldLabel>
            <GlassInput
              size="lg"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              clearable={false}
              start={<Mail className="size-4" aria-hidden="true" />}
              onValueChange={() => setSubscribed('')}
              className="w-full"
            />
            <div className="absolute inset-x-0 top-full mt-2">
              <GlassInputError match="valueMissing" onShownChange={setMissing}>
                Enter your email address.
              </GlassInputError>
              <GlassInputError match="typeMismatch" onShownChange={setMismatch}>
                Enter a valid email address.
              </GlassInputError>
            </div>
          </Field>
        </div>
        <div
          ref={slot}
          className={`@max-md:self-center transition-transform duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${room ? '@max-md:translate-y-11' : ''}`}
        >
          <GlassButton type="submit" size="lg" material="tinted" className="bg-[#007AFF] text-white dark:bg-[#0A84FF]">
            {subscribed ? 'Subscribed' : 'Subscribe'}
          </GlassButton>
        </div>
      </form>
    </div>
  );
}
