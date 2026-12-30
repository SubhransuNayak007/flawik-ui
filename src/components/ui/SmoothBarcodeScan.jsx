import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, ScanLine } from 'lucide-react';

const BARS = [2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 3, 2, 1, 2, 1, 3, 1, 2];
const SKU = 'FLW-0457-CAT';
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * SmoothBarcodeScan — interactive specimen barcode card with animated laser
 * sweep, scan verification trigger, and copyable ID badge.
 * Inspired by educlopez/smoothui (MIT).
 */
export default function SmoothBarcodeScan({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [scanning, setScanning] = useState(false);
  const [verified, setVerified] = useState(false);
  const [copied, setCopied] = useState(false);

  const runScan = () => {
    setVerified(false);
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setVerified(true);
    }, reduceMotion ? 100 : 1200);
  };

  const copyId = () => {
    if (navigator.clipboard) navigator.clipboard.writeText(SKU).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className={`w-full max-w-[360px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl ${className}`}>
      <div className="flex items-center justify-between pb-3">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Specimen Pass</p>
          <p className="text-[11px] text-[var(--text-secondary)]">
            {scanning ? 'Scanning barcode...' : verified ? 'Verified MIT entry' : 'Ready to verify'}
          </p>
        </div>
        {verified && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--component-accent)]/12 px-2 py-0.5 text-[11px] font-semibold text-[var(--component-accent)]">
            <Check className="h-3 w-3" />
            Valid
          </span>
        )}
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-white px-5 py-6">
        <div className="flex h-16 items-stretch justify-between gap-[3px]">
          {BARS.map((w, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="rounded-[1px] bg-[#0A0A0A]"
              style={{ flex: w }}
            />
          ))}
        </div>

        {scanning && !reduceMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ y: -32 }}
            animate={{ y: 36 }}
            transition={{ duration: 0.6, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-x-3 top-1/2 h-0.5 bg-[#007AFF] shadow-[0_0_12px_#007AFF]"
          />
        )}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={copyId}
          className={`flex items-center gap-1.5 rounded-xl bg-[var(--sunken)] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[var(--text-primary)] ${FOCUS}`}
        >
          {copied ? <Check className="h-3 w-3 text-[var(--component-accent)]" /> : <Copy className="h-3 w-3 text-[var(--text-subtle)]" />}
          {SKU}
        </button>
        <button
          type="button"
          disabled={scanning}
          onClick={runScan}
          className={`flex items-center gap-1.5 rounded-xl bg-[var(--component-accent-fill)] px-3.5 py-1.5 text-[12px] font-semibold text-white disabled:opacity-60 ${FOCUS}`}
        >
          <ScanLine className="h-3.5 w-3.5" />
          {scanning ? 'Scanning' : 'Scan'}
        </button>
      </div>
    </div>
  );
}
