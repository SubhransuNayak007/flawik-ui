import React, { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import OtpPinInput from './OtpPinInput';

export default function OtpPinInputShowcase() {
  const [code, setCode] = useState('');
  const [resetKey, setResetKey] = useState(0);

  return (
    <div className="flex w-full max-w-[460px] flex-col items-center gap-5 px-4">
      <div className="flex w-full flex-col items-center gap-4 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8 shadow-[0_12px_32px_-20px_rgba(0,0,0,0.2)]">
        <p className="text-[14px] font-semibold text-[var(--text-primary)]">
          Verify catnip locker code
        </p>
        <OtpPinInput key={resetKey} length={6} onComplete={setCode} />
        <div className="flex min-h-[24px] items-center gap-2 text-[12.5px] text-[var(--text-secondary)]">
          {code ? (
            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--component-accent,#007aff)]">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              Entered code <code className="font-mono">{code}</code>
            </span>
          ) : (
            <span>Type or paste any 6 digits</span>
          )}
        </div>
      </div>

      {code && (
        <button
          type="button"
          onClick={() => {
            setCode('');
            setResetKey((k) => k + 1);
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[12px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Clear code</span>
        </button>
      )}
    </div>
  );
}
