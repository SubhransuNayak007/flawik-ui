import React from 'react';
import { ArrowUpRight } from 'lucide-react';

/**
 * BentoGrid — responsive asymmetric bento layout cards with subtle hover
 * lift and crisp monochrome hierarchy. Adapted from magicuidesign/magicui (MIT).
 */
export default function BentoGrid({ items = [], className = '' }) {
  return (
    <div className={`grid w-full max-w-[540px] grid-cols-2 gap-3 sm:grid-cols-3 ${className}`}>
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.title}
            className={`group flex flex-col justify-between rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--border-strong)] ${
              item.wide ? 'col-span-2' : ''
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              {Icon && (
                <span className="grid h-9 w-9 place-items-center rounded-xl border border-[var(--border)] bg-[var(--elevated)] text-[var(--text-primary)]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
              )}
              <ArrowUpRight className="h-4 w-4 text-[var(--text-subtle)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--component-accent,#007aff)]" />
            </div>
            <div className="mt-5">
              <h3 className="text-[14.5px] font-semibold text-[var(--text-primary)]">{item.title}</h3>
              <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">{item.body}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
