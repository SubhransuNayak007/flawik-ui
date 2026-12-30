import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, ChevronDown } from 'lucide-react';

const PLANS = [
  { id: 'hobby', name: 'Hobby', base: 0, note: 'Solo scratchpads and quiet cat notes', perks: ['120 live components', 'Local copy recipes', 'Light and dark ramp'] },
  { id: 'studio', name: 'Studio', base: 18, note: 'Small shops shipping tactile React UI', perks: ['Full React catalog', 'Interactive token kits', 'Priority shader updates'] },
  { id: 'team', name: 'Team', base: 42, note: 'Shared design systems across squads', perks: ['Shared style packs', 'Review checklists', 'Unlimited seats'] },
];

const MATRIX = [
  { label: 'React component recipes', hobby: true, studio: true, team: true },
  { label: 'Animated SVG icon sets', hobby: true, studio: true, team: true },
  { label: 'Canvas and shader playgrounds', hobby: false, studio: true, team: true },
  { label: 'Token export workbench', hobby: false, studio: false, team: true },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * MorphingPricingMatrix — interactive billing calculator with spring-animated
 * Monthly/Yearly toggle, seat-count slider, selectable plan cards, and feature matrix.
 */
export default function MorphingPricingMatrix({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [yearly, setYearly] = useState(true);
  const [seats, setSeats] = useState(3);
  const [selected, setSelected] = useState('studio');
  const [showMatrix, setShowMatrix] = useState(false);

  const calcPrice = (base) => {
    if (base === 0) return 0;
    const perSeat = base * (yearly ? 0.8 : 1);
    return Math.round(perSeat * (selected === 'team' ? seats : Math.max(1, Math.ceil(seats / 2))));
  };

  return (
    <div className={`w-full max-w-[500px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Pricing calculator</p>
          <p className="text-[11px] text-[var(--text-secondary)]">Adjust billing cycle and team size</p>
        </div>
        <div className="relative flex rounded-xl bg-[var(--sunken)] p-0.5" role="group" aria-label="Billing interval">
          {[
            { id: 'monthly', label: 'Monthly', val: false },
            { id: 'yearly', label: 'Yearly', val: true },
          ].map((item) => {
            const active = yearly === item.val;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setYearly(item.val)}
                className={`relative z-10 rounded-lg px-3 py-1 text-[11px] font-semibold transition-colors ${
                  active ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
                } ${FOCUS}`}
              >
                {active && (
                  <motion.span
                    layoutId="pricingCyclePill"
                    transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg bg-[var(--surface)] shadow-xs"
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <label htmlFor="pricing-seats" className="mt-3.5 flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--elevated)] px-3.5 py-2.5">
        <span className="text-[12px] font-semibold text-[var(--text-primary)]">Active seats</span>
        <input
          id="pricing-seats"
          type="range"
          min={1}
          max={12}
          step={1}
          value={seats}
          onChange={(e) => setSeats(Number(e.target.value))}
          className={`h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-[var(--border-strong)] accent-[var(--component-accent)] ${FOCUS}`}
        />
        <span className="w-16 whitespace-nowrap text-right font-mono text-[12px] font-semibold tabular-nums text-[var(--component-accent)]">
          {seats} {seats === 1 ? 'seat' : 'seats'}
        </span>
      </label>

      <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {PLANS.map((plan) => {
          const isSelected = selected === plan.id;
          const total = plan.base === 0 ? 0 : Math.round(plan.base * (yearly ? 0.8 : 1) * (plan.id === 'team' ? seats : Math.max(1, Math.ceil(seats / 2))));
          return (
            <button
              key={plan.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelected(plan.id)}
              className={`flex flex-col rounded-2xl border p-3 text-left transition-colors ${
                isSelected
                  ? 'border-[var(--component-accent)] bg-[var(--component-accent)]/6'
                  : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]'
              } ${FOCUS}`}
            >
              <span className="text-[12px] font-semibold text-[var(--text-primary)]">{plan.name}</span>
              <span className="mt-1.5 text-[24px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-[var(--text-primary)]">
                ${total}
                <span className="ml-0.5 text-[11px] font-normal text-[var(--text-subtle)]">/mo</span>
              </span>
              <span className="mt-1.5 text-[11px] leading-snug text-[var(--text-secondary)]">{plan.note}</span>
              <ul className="mt-2.5 space-y-1">
                {plan.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-1.5 text-[10px] text-[var(--text-secondary)]">
                    <Check className="mt-0.5 h-3 w-3 shrink-0 text-[var(--component-accent)]" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[var(--border)] pt-3">
        <button
          type="button"
          aria-expanded={showMatrix}
          onClick={() => setShowMatrix((v) => !v)}
          className={`inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] ${FOCUS}`}
        >
          Compare features
          <ChevronDown className={`h-3.5 w-3.5 transition-transform ${showMatrix ? 'rotate-180' : ''}`} />
        </button>
        <span className="text-[12px] font-semibold tabular-nums text-[var(--text-primary)]">
          Selected: {PLANS.find((p) => p.id === selected)?.name}, ${calcPrice(PLANS.find((p) => p.id === selected)?.base || 0)}/mo
        </span>
      </div>

      {showMatrix && (
        <div className="mt-2.5 overflow-hidden rounded-xl border border-[var(--border)]">
          <table className="w-full text-[11px]">
            <thead className="bg-[var(--sunken)] text-[var(--text-secondary)]">
              <tr>
                <th className="px-2.5 py-1.5 text-left font-semibold">Feature</th>
                <th className="px-2 py-1.5 text-center font-semibold">Hobby</th>
                <th className="px-2 py-1.5 text-center font-semibold">Studio</th>
                <th className="px-2 py-1.5 text-center font-semibold">Team</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {MATRIX.map((row) => (
                <tr key={row.label}>
                  <td className="px-2.5 py-1.5 text-[var(--text-primary)]">{row.label}</td>
                  {['hobby', 'studio', 'team'].map((k) => (
                    <td key={k} className="px-2 py-1.5 text-center">
                      {row[k] ? (
                        <Check className="mx-auto h-3.5 w-3.5 text-[var(--component-accent)]" />
                      ) : (
                        <span className="text-[var(--text-subtle)]">-</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
