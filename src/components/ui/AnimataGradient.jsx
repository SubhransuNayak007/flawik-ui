import React from 'react';
import { ArrowRight, BarChart, BookPlus, GitBranch, HeartPulse, LineChart, Sun, Type } from 'lucide-react';
import AnimataMovingGradient from './AnimataMovingGradient';

const cn = (...classes) => classes.filter(Boolean).join(' ');

function BentoCard({ title, icon, description, children, className }) {
  return (
    <AnimataMovingGradient
      animated={false}
      className={cn('rounded-xl border border-[var(--border)] bg-[var(--surface)]', className)}
    >
      <section className="flex h-full flex-col gap-2 p-4">
        <header>
          <div className="mb-1 flex items-center gap-2 text-[var(--text-primary)]">
            {icon}
            <p className="line-clamp-1 text-sm font-semibold">{title}</p>
          </div>
        </header>
        <div className="flex-1 text-xs text-[var(--text-secondary)]">{description}</div>
        {children}
      </section>
    </AnimataMovingGradient>
  );
}

/**
 * AnimataGradient — 4-card monochrome + accent bento grid with interactive micro-animations.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataGradient({ className }) {
  return (
    <div className={cn('w-full max-w-2xl rounded-2xl border border-[var(--border)] bg-[var(--sunken)] p-4', className)}>
      <div className="grid w-full min-w-0 grid-cols-1 gap-4 sm:grid-cols-3">
        <BentoCard
          title="Surface"
          icon={<BarChart className="h-5 w-5" aria-hidden="true" />}
          description="Smooth monochrome depth across stacked reading panels."
          className="sm:col-span-1 sm:row-span-2"
        >
          <div className="group/grid relative flex cursor-pointer flex-col justify-end rounded-lg bg-[var(--text-primary)] p-3 text-xl tracking-tight text-[var(--text-inverse)] md:text-2xl">
            <div className="font-normal">Get</div>
            <div className="-mt-1 font-semibold">Tokens</div>
            <div className="mt-2 flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] transition-transform duration-500 group-hover/grid:rotate-180">
              <ArrowRight className="h-4 w-4 text-[var(--component-accent)]" aria-hidden="true" />
            </div>
            <div className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-[var(--surface)] opacity-50 transition-opacity duration-500 group-hover/grid:opacity-25" />
          </div>
        </BentoCard>

        <BentoCard
          title="Linear Wash"
          icon={<GitBranch className="h-5 w-5" aria-hidden="true" />}
          description="Subtle tonal transition along a straight axis."
          className="group/grid sm:col-span-1"
        >
          <div className="space-y-1.5">
            <div className="h-3.5 w-full rounded-sm bg-[var(--sunken)] transition-opacity group-hover/grid:opacity-60" />
            <div className="h-3.5 w-1/2 rounded-sm bg-[var(--sunken)] transition-opacity group-hover/grid:opacity-60" />
          </div>
        </BentoCard>

        <BentoCard
          title="Radial Wash"
          icon={<LineChart className="h-5 w-5" aria-hidden="true" />}
          description="Circular focus highlight around key actions."
          className="group/grid sm:col-span-1"
        >
          <div className="flex w-full flex-row justify-end gap-2 rounded-md border border-[var(--border)] bg-[var(--elevated)] p-2 text-[var(--text-primary)]">
            <HeartPulse className="h-4 w-4 transition-transform duration-200 group-hover/grid:-translate-x-0.5" aria-hidden="true" />
            <Sun className="h-4 w-4 transition-transform duration-200 group-hover/grid:-translate-x-0.5" aria-hidden="true" />
            <BookPlus className="h-4 w-4 transition-transform duration-200 group-hover/grid:-translate-x-0.5" aria-hidden="true" />
          </div>
        </BentoCard>

        <BentoCard
          title="Conic Sweep"
          icon={<Type className="h-5 w-5" aria-hidden="true" />}
          description="Rotational sweep for spotlighting active library sections."
          className="sm:col-span-2"
        />
      </div>
    </div>
  );
}
