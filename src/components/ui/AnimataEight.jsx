import React, { useEffect, useState } from 'react';
import { Bot } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

const cn = (...classes) => classes.filter(Boolean).join(' ');

function BoldCopy({ text = 'FLAWIK', className, textClassName, backgroundTextClassName }) {
  if (!text?.length) return null;
  return (
    <div
      className={cn(
        'group/bento relative flex items-center justify-center bg-[var(--surface)] px-2 py-2 md:px-6 md:py-4',
        className,
      )}
    >
      <div
        className={cn(
          'text-4xl font-black uppercase text-[var(--text-primary)]/15 transition-opacity group-hover/bento:opacity-50 md:text-7xl',
          backgroundTextClassName,
        )}
      >
        {text}
      </div>
      <div
        className={cn(
          'absolute text-2xl font-black uppercase text-[var(--text-primary)] transition-transform group-hover/bento:scale-110 md:text-4xl',
          textClassName,
        )}
      >
        {text}
      </div>
    </div>
  );
}

function BentoCard({ children, className }) {
  return (
    <div
      className={cn(
        'relative h-full w-full overflow-hidden rounded-2xl border border-[var(--border)] p-4',
        className,
      )}
    >
      {children}
    </div>
  );
}

function MiniBarChart({ items }) {
  return (
    <div className="flex h-24 items-end justify-between gap-1.5 px-1">
      {items.map((item, i) => (
        <div key={`${item.label}-${i}`} className="flex flex-1 flex-col items-center gap-1">
          <div className="relative h-16 w-full overflow-hidden rounded-md bg-[var(--sunken)]">
            <div
              className="absolute bottom-0 left-0 w-full rounded-md bg-[var(--component-accent)]"
              style={{ height: `${item.progress}%` }}
            />
          </div>
          <span className="text-[10px] font-medium text-[var(--text-subtle)]">{item.label}</span>
        </div>
      ))}
    </div>
  );
}

function FeatureOne() {
  return (
    <BentoCard className="flex flex-col bg-[var(--elevated)]">
      <div className="font-semibold text-[var(--text-primary)]">Highly rated</div>
      <div className="mt-auto flex items-start justify-end gap-1">
        <div className="text-4xl font-black tabular-nums text-[var(--text-primary)] md:text-6xl">
          4.9
        </div>
        <sup className="text-xl text-[var(--component-accent)]">*</sup>
      </div>
    </BentoCard>
  );
}

function FeatureTwo() {
  const prefersReduced = useReducedMotion();
  const [count, setCount] = useState(prefersReduced ? 179 : 120);

  useEffect(() => {
    if (prefersReduced) return undefined;
    const timer = setInterval(() => {
      setCount((c) => (c < 179 ? c + 3 : 179));
    }, 35);
    return () => clearInterval(timer);
  }, [prefersReduced]);

  const readers = ['Miso', 'Soba', 'Nori', 'Yuzu'];
  return (
    <BentoCard className="relative flex flex-col bg-[var(--component-accent-fill)] text-[var(--text-inverse)] sm:col-span-2">
      <strong className="text-2xl font-semibold tabular-nums">{count}k+ readers</strong>
      <div className="mt-auto flex -space-x-2 pt-4">
        {readers.map((name) => (
          <div
            key={name}
            className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--component-accent-fill)] bg-[var(--surface)] text-xs font-semibold text-[var(--text-primary)]"
          >
            {name[0]}
          </div>
        ))}
      </div>
    </BentoCard>
  );
}

function FeatureThree() {
  return (
    <BentoCard className="flex flex-col bg-[var(--sunken)] text-[var(--text-primary)]">
      <Bot className="h-7 w-7 text-[var(--component-accent)]" aria-hidden="true" />
      <strong className="mt-1 inline-block text-sm font-semibold">Library index</strong>
      <div className="mt-auto pt-3">
        <div className="text-xs text-[var(--text-secondary)]">Where is the cat atlas?</div>
        <div className="text-sm font-semibold">Shelf B, Row 4</div>
      </div>
    </BentoCard>
  );
}

function FeatureFour() {
  return (
    <BentoCard className="flex items-center justify-between gap-4 bg-[var(--surface)] sm:col-span-2 md:flex-row-reverse">
      <div className="text-xl font-semibold text-[var(--text-primary)]">
        Generate reading report
      </div>
      <div className="w-36 shrink-0 space-y-2 rounded-lg border border-[var(--border)] bg-[var(--elevated)] p-2.5">
        <div className="h-2.5 w-3/4 rounded bg-[var(--border-strong)]" />
        <div className="h-2 w-full rounded bg-[var(--sunken)]" />
        <div className="h-2 w-5/6 rounded bg-[var(--sunken)]" />
      </div>
    </BentoCard>
  );
}

function FeatureFive() {
  return (
    <BentoCard className="flex flex-col items-center justify-center bg-[var(--sunken)] sm:col-span-2">
      <BoldCopy text="FLAWIK" className="bg-transparent" />
    </BentoCard>
  );
}

function FeatureSix() {
  return (
    <BentoCard className="flex flex-col justify-center bg-[var(--surface)] text-[var(--text-primary)]">
      <MiniBarChart
        items={[
          { progress: 30, label: 'M' },
          { progress: 70, label: 'T' },
          { progress: 60, label: 'W' },
          { progress: 90, label: 'T' },
          { progress: 45, label: 'F' },
          { progress: 80, label: 'S' },
        ]}
      />
      <div className="mt-2 text-center text-sm font-semibold">Weekly review</div>
    </BentoCard>
  );
}

function FeatureSeven() {
  return (
    <BentoCard className="flex flex-col justify-center gap-2 bg-[var(--elevated)]">
      <div className="w-full -rotate-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] py-1.5 text-center text-xs font-semibold text-[var(--text-primary)] md:-rotate-2">
        Tabby Notes
      </div>
      <div className="w-full rotate-1 rounded-full border border-[var(--border-strong)] bg-[var(--component-accent-fill)] py-1.5 text-center text-xs font-semibold text-[var(--text-inverse)] md:rotate-2">
        Archive UI
      </div>
      <div className="w-full rounded-full border border-[var(--border-strong)] bg-[var(--surface)] py-1.5 text-center text-xs font-semibold text-[var(--text-primary)]">
        Reading Club
      </div>
    </BentoCard>
  );
}

function FeatureEight() {
  return (
    <BentoCard className="relative flex flex-col justify-between bg-[var(--surface)] text-[var(--text-primary)] sm:col-span-2">
      <div className="flex items-center gap-3 rounded-lg border border-[var(--border)] bg-[var(--elevated)] p-3">
        <div className="h-8 w-8 shrink-0 rounded-full bg-[var(--component-accent)]/20" />
        <div className="flex-1 space-y-1.5">
          <div className="h-2.5 w-1/2 rounded bg-[var(--border-strong)]" />
          <div className="h-2 w-3/4 rounded bg-[var(--sunken)]" />
        </div>
      </div>
      <div className="mt-3">
        <div className="text-base font-semibold">Daily reminders</div>
        <p className="text-xs text-[var(--text-secondary)]">
          Keep track of quiet reading hours and library returns.
        </p>
      </div>
    </BentoCard>
  );
}

/**
 * AnimataEight — 8-tile feature bento grid with stats, mini chart, and stacked tags.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataEight({ className }) {
  return (
    <div className={cn('w-full max-w-4xl min-w-0', className)}>
      <div className="grid w-full min-w-0 grid-cols-1 gap-3 sm:grid-cols-4 sm:grid-rows-3">
        <FeatureOne />
        <FeatureTwo />
        <FeatureThree />
        <FeatureFour />
        <FeatureFive />
        <FeatureSix />
        <FeatureSeven />
        <FeatureEight />
      </div>
    </div>
  );
}
