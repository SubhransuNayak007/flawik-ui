import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowLeftRight, ArrowUpRight, Check } from 'lucide-react';
import BrandSpecimenSandbox from './BrandSpecimenSandbox';
import { buildContrastPairs, isLightColor } from './designTokens';

function BrandColumnPreview({ brand, onOpenBrand, copiedHex, onCopyHex }) {
  const [failed, setFailed] = useState(false);
  const p = brand?.preview || {};
  const swatches = (brand?.swatches || []).slice(0, 6);

  return (
    <div className="flex min-w-0 flex-col gap-4 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate font-mono text-[11.5px] text-[var(--text-subtle)]">{brand.host}</p>
          <h2 className="mt-0.5 truncate text-[22px] font-semibold tracking-[-0.025em] text-[var(--text-primary)]">
            {brand.name}
          </h2>
          <p className="mt-0.5 truncate text-[12.5px] text-[var(--text-secondary)]">
            {brand.category}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenBrand(brand.host)}
          className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--elevated)] px-3 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          Open
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Screenshot preview */}
      <div
        className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] border border-[var(--border)]"
        style={{ backgroundColor: p.bg }}
      >
        {brand.screenshot && !failed ? (
          <img
            key={brand.host}
            src={brand.screenshot}
            alt={`${brand.name} (${brand.host}) preview`}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between p-4" style={{ backgroundColor: p.bg, color: p.text }}>
            <span className="font-mono text-[11px]" style={{ color: p.muted }}>{brand.host}</span>
            <p className="truncate text-[22px] font-semibold tracking-[-0.025em]">{brand.name}</p>
            <span
              className="inline-flex h-7 w-fit items-center px-3 text-[11px] font-semibold"
              style={{ backgroundColor: p.accent, color: p.onAccent, borderRadius: p.radius }}
            >
              Specimen
            </span>
          </div>
        )}
      </div>

      {/* Proportional palette bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11.5px] text-[var(--text-subtle)]">
          <span>Measured palette</span>
          <span className="font-mono tabular-nums">{brand.colorCount || Object.keys(brand.colors || {}).length} colors</span>
        </div>
        <div className="flex h-9 w-full overflow-hidden rounded-xl border border-[var(--border)]">
          {swatches.map((hex, i) => {
            const light = isLightColor(hex);
            const active = copiedHex === `${brand.host}-${hex}`;
            return (
              <button
                key={`${hex}-${i}`}
                type="button"
                onClick={() => onCopyHex(brand.host, hex)}
                title={`Copy ${hex}`}
                aria-label={`Copy ${brand.name} color ${hex}`}
                className="flex flex-1 cursor-pointer items-center justify-center transition-opacity hover:opacity-90 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent,#007aff)]"
                style={{ backgroundColor: hex }}
              >
                {active && (
                  <Check
                    className={`h-3.5 w-3.5 ${light ? 'text-black' : 'text-white'}`}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick measured facts */}
      <dl className="grid grid-cols-3 gap-2 border-t border-[var(--border)] pt-3 text-[12px]">
        <div className="min-w-0">
          <dt className="text-[var(--text-subtle)]">Theme</dt>
          <dd className="mt-0.5 truncate font-semibold capitalize text-[var(--text-primary)]">{brand.theme}</dd>
        </div>
        <div className="min-w-0">
          <dt className="text-[var(--text-subtle)]">Primary font</dt>
          <dd className="mt-0.5 truncate font-semibold text-[var(--text-primary)]">{brand.fonts?.[0] || 'System UI'}</dd>
        </div>
        <div className="min-w-0">
          <dt className="text-[var(--text-subtle)]">Base radius</dt>
          <dd className="mt-0.5 truncate font-mono font-semibold text-[var(--text-primary)]">{brand.rounded?.md || p.radius || '—'}</dd>
        </div>
      </dl>
    </div>
  );
}

/**
 * StyleCompareView — side-by-side comparison of any two measured DESIGN.md brands:
 * screenshots, proportional palettes, WCAG 2.1 contrast ratios, radii, spacing,
 * and live interactive BrandSpecimenSandbox panels.
 */
export default function StyleCompareView({ brandA, brandB, onBack, onSwap, onOpenBrand }) {
  const [copiedHex, setCopiedHex] = useState('');

  const pairsA = useMemo(() => buildContrastPairs(brandA), [brandA]);
  const pairsB = useMemo(() => buildContrastPairs(brandB), [brandB]);

  const roleRows = useMemo(() => {
    const roles = new Map();
    for (const row of pairsA) roles.set(row.role, { role: row.role, a: row, b: null });
    for (const row of pairsB) {
      const existing = roles.get(row.role) || { role: row.role, a: null, b: null };
      existing.b = row;
      roles.set(row.role, existing);
    }
    return Array.from(roles.values());
  }, [pairsA, pairsB]);

  const handleCopyHex = (host, hex) => {
    navigator.clipboard?.writeText(hex).then(() => {
      const key = `${host}-${hex}`;
      setCopiedHex(key);
      setTimeout(() => setCopiedHex((prev) => (prev === key ? '' : prev)), 1200);
    }).catch(() => {});
  };

  if (!brandA || !brandB) return null;

  const radiiKeys = Array.from(
    new Set([...Object.keys(brandA.rounded || {}), ...Object.keys(brandB.rounded || {})]),
  );
  const spacingKeys = Array.from(
    new Set([...Object.keys(brandA.spacing || {}), ...Object.keys(brandB.spacing || {})]),
  );

  return (
    <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-6 pb-16">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--elevated)] px-4 py-1.5 text-[13px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to styles
        </button>

        <button
          type="button"
          onClick={onSwap}
          className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--elevated)] px-4 py-1.5 text-[13px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
          Swap sides
        </button>
      </div>

      <header>
        <p className="text-[12px] font-medium text-[var(--text-subtle)]">Side-by-side comparison</p>
        <h1 className="mt-1 text-[28px] sm:text-[34px] font-semibold leading-[1.12] tracking-[-0.03em] text-[var(--text-primary)] [overflow-wrap:break-word]">
          {brandA.name} vs {brandB.name}
        </h1>
      </header>

      {/* Visual previews + proportional palettes */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <BrandColumnPreview
          brand={brandA}
          onOpenBrand={onOpenBrand}
          copiedHex={copiedHex}
          onCopyHex={handleCopyHex}
        />
        <BrandColumnPreview
          brand={brandB}
          onOpenBrand={onOpenBrand}
          copiedHex={copiedHex}
          onCopyHex={handleCopyHex}
        />
      </div>

      {/* Live interactive sandboxes */}
      <section className="space-y-3">
        <h2 className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
          Interactive token sandboxes
        </h2>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <BrandSpecimenSandbox brand={brandA} />
          <BrandSpecimenSandbox brand={brandB} />
        </div>
      </section>

      {/* WCAG 2.1 Contrast comparison */}
      <section className="overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)]">
        <div className="border-b border-[var(--border)] px-5 py-4">
          <h2 className="text-[15px] font-semibold text-[var(--text-primary)]">WCAG 2.1 contrast comparison</h2>
          <p className="mt-0.5 text-[12.5px] text-[var(--text-subtle)]">
            Measured foreground-to-background luminance ratios for each semantic role.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-[12.5px]">
            <thead className="border-b border-[var(--border)] text-[var(--text-subtle)]">
              <tr>
                <th className="px-5 py-3 font-semibold">Role</th>
                <th className="px-5 py-3 font-semibold">{brandA.name}</th>
                <th className="px-5 py-3 font-semibold">{brandB.name}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {roleRows.map((row) => (
                <tr key={row.role}>
                  <td className="px-5 py-3 font-medium text-[var(--text-primary)]">{row.role}</td>
                  {[row.a, row.b].map((cell, idx) => (
                    <td key={idx} className="px-5 py-3">
                      {cell ? (
                        <div className="flex items-center gap-2.5">
                          <span
                            className="inline-flex h-7 w-12 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] text-[11.5px] font-semibold"
                            style={{ backgroundColor: cell.bg, color: cell.fg }}
                          >
                            Aa
                          </span>
                          <span className="font-mono tabular-nums text-[var(--text-primary)]">
                            {cell.ratio ? `${cell.ratio.toFixed(2)}:1` : '—'}
                          </span>
                          <span
                            className={`rounded-md border px-1.5 py-0.5 font-mono text-[10.5px] font-semibold ${
                              cell.grade.pass
                                ? 'border-[var(--border-strong)] text-[var(--text-primary)]'
                                : 'border-[var(--border)] text-[var(--text-subtle)]'
                            }`}
                          >
                            {cell.grade.label}
                          </span>
                        </div>
                      ) : (
                        <span className="text-[var(--text-subtle)]">—</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Radii & Spacing side-by-side */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className="overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)]">
          <div className="border-b border-[var(--border)] px-5 py-3.5">
            <h2 className="text-[15px] font-semibold text-[var(--text-primary)]">Corner radii</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12.5px]">
              <thead className="border-b border-[var(--border)] text-[var(--text-subtle)]">
                <tr>
                  <th className="px-5 py-2.5 font-semibold">Step</th>
                  <th className="px-5 py-2.5 font-semibold">{brandA.name}</th>
                  <th className="px-5 py-2.5 font-semibold">{brandB.name}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)] font-mono">
                {radiiKeys.length ? (
                  radiiKeys.map((k) => (
                    <tr key={k}>
                      <td className="px-5 py-2.5 text-[var(--text-secondary)]">{k}</td>
                      <td className="px-5 py-2.5 text-[var(--text-primary)]">{brandA.rounded?.[k] || '—'}</td>
                      <td className="px-5 py-2.5 text-[var(--text-primary)]">{brandB.rounded?.[k] || '—'}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="px-5 py-4 font-sans text-[var(--text-subtle)]">No radius tokens recorded.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)]">
          <div className="border-b border-[var(--border)] px-5 py-3.5">
            <h2 className="text-[15px] font-semibold text-[var(--text-primary)]">Spacing scale</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12.5px]">
              <thead className="border-b border-[var(--border)] text-[var(--text-subtle)]">
                <tr>
                  <th className="px-5 py-2.5 font-semibold">Step</th>
                  <th className="px-5 py-2.5 font-semibold">{brandA.name}</th>
                  <th className="px-5 py-2.5 font-semibold">{brandB.name}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)] font-mono">
                {spacingKeys.length ? (
                  spacingKeys.map((k) => (
                    <tr key={k}>
                      <td className="px-5 py-2.5 text-[var(--text-secondary)]">{k}</td>
                      <td className="px-5 py-2.5 text-[var(--text-primary)]">{brandA.spacing?.[k] || '—'}</td>
                      <td className="px-5 py-2.5 text-[var(--text-primary)]">{brandB.spacing?.[k] || '—'}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="px-5 py-4 font-sans text-[var(--text-subtle)]">No spacing tokens recorded.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
