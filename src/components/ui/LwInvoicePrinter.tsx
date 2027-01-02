// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useState } from 'react';
import { motion } from 'framer-motion';
export function InvoicePrinter() {
  const [printed, setPrinted] = useState(true);
  return (
    <div className="flex w-full max-w-[280px] flex-col items-center">
      <div className="z-10 flex w-full items-center justify-between rounded-2xl border border-[var(--border-strong)] bg-neutral-900 px-4 py-3 text-white shadow-lg">
        <span className="font-mono text-[11px] text-neutral-300">FLW-POS</span>
        <button type="button" onClick={() => setPrinted(p => !p)} className="rounded-full bg-[var(--component-accent-fill)] px-3 py-1 text-[11px] font-semibold text-white">{printed ? 'Retract' : 'Print'}</button>
      </div>
      <div className="w-[86%] overflow-hidden">
        <motion.div animate={{ y: printed ? 0 : -140 }} transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          className="rounded-b-xl border-x border-b border-[var(--border)] bg-[var(--surface)] p-4 font-mono text-[11px] text-[var(--text-primary)] shadow-md">
          <div className="flex justify-between border-b border-dashed border-[var(--border-strong)] pb-2"><span>RECEIPT</span><span>No. 0042</span></div>
          <div className="mt-2 space-y-1 text-[var(--text-secondary)]">
            <div className="flex justify-between"><span>Flawik Core</span><span>MIT</span></div>
            <div className="flex justify-between"><span>Icons Pack</span><span>55k</span></div>
          </div>
          <div className="mt-2 flex justify-between border-t border-dashed border-[var(--border-strong)] pt-2 font-semibold"><span>Total</span><span>Free</span></div>
        </motion.div>
      </div>
    </div>
  );
}
export default InvoicePrinter;