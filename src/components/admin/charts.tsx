"use client";

import { useId, useState } from "react";
import { formatNumber } from "@/lib/format";

/*
 * Yönetim paneli için sade grafikler. Tek seri → gösterge (legend) yok; renk
 * yalnızca işarette (çubukta), bütün metinler metin renginde. Her çubuk klavye ile
 * odaklanabilir ve üzerine gelindiğinde değeri gösterir; aynı veriler tablo olarak da açılabilir.
 */

interface Datum {
  label: string;
  value: number;
  detail?: string;
}

function niceMax(max: number) {
  if (max <= 4) return 4;
  const pow = 10 ** Math.floor(Math.log10(max));
  const steps = [1, 2, 2.5, 5, 10];
  for (const s of steps) if (s * pow >= max) return s * pow;
  return 10 * pow;
}

function TableView({ caption, data, unit }: { caption: string; data: Datum[]; unit: string }) {
  return (
    <details className="mt-3 text-xs text-ink-3">
      <summary className="cursor-pointer select-none hover:text-ink">Tablo olarak göster</summary>
      <table className="mt-2 w-full text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-rule text-xs text-ink-3">
            <th className="py-1.5 font-semibold">Dönem / öğe</th>
            <th className="py-1.5 text-right font-semibold">{unit}</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d.label} className="border-b border-rule/60 text-ink-2">
              <td className="py-1.5">{d.label}</td>
              <td className="py-1.5 text-right tabular-nums">{formatNumber(d.value)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}

/** Zaman serisi sütun grafiği (ör. son 30 günde kayıtlar). */
export function ColumnChart({ data, caption, unit }: { data: Datum[]; caption: string; unit: string }) {
  const [active, setActive] = useState<number | null>(null);
  const id = useId();
  const W = 640;
  const H = 180;
  const pad = { top: 16, right: 8, bottom: 26, left: 32 };
  const innerW = W - pad.left - pad.right;
  const innerH = H - pad.top - pad.bottom;
  const max = niceMax(Math.max(1, ...data.map((d) => d.value)));
  const slot = innerW / Math.max(1, data.length);
  const bw = Math.max(2, Math.min(24, slot - 2));
  const ticks = [0, max / 2, max];
  const peak = data.reduce((best, d, i) => (d.value > (data[best]?.value ?? -1) ? i : best), 0);

  const bar = (d: Datum, i: number) => {
    const h = (d.value / max) * innerH;
    const x = pad.left + i * slot + (slot - bw) / 2;
    const y = pad.top + innerH - h;
    const r = Math.min(4, bw / 2, h);
    const base = pad.top + innerH;
    const path =
      h <= 0
        ? ""
        : `M${x},${base} L${x},${y + r} Q${x},${y} ${x + r},${y} L${x + bw - r},${y} Q${x + bw},${y} ${x + bw},${y + r} L${x + bw},${base} Z`;
    return { x, y, h, path };
  };

  const activeDatum = active !== null ? data[active] : null;
  const activeBar = active !== null ? bar(data[active], active) : null;

  return (
    <figure className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-labelledby={`${id}-cap`}>
        <title id={`${id}-cap`}>{caption}</title>
        {ticks.map((t) => {
          const y = pad.top + innerH - (t / max) * innerH;
          return (
            <g key={t}>
              <line x1={pad.left} x2={W - pad.right} y1={y} y2={y} stroke="var(--rule)" strokeWidth={1} />
              <text x={pad.left - 8} y={y + 4} textAnchor="end" fontSize={11} fill="var(--ink-3)" className="tabular-nums">
                {formatNumber(t)}
              </text>
            </g>
          );
        })}
        {data.map((d, i) => {
          const b = bar(d, i);
          return (
            <g key={d.label}>
              {b.path && <path d={b.path} fill={active === i ? "var(--chart-hover)" : "var(--chart)"} />}
              <rect
                x={pad.left + i * slot}
                y={pad.top}
                width={slot}
                height={innerH}
                fill="transparent"
                tabIndex={0}
                role="graphics-symbol"
                aria-label={`${d.label}: ${formatNumber(d.value)} ${unit}`}
                onPointerEnter={() => setActive(i)}
                onPointerLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className="outline-none"
              />
            </g>
          );
        })}
        {data.length > 0 && data[peak].value > 0 && (
          <text
            x={bar(data[peak], peak).x + bw / 2}
            y={bar(data[peak], peak).y - 5}
            textAnchor="middle"
            fontSize={11}
            fontWeight={600}
            fill="var(--ink-2)"
          >
            {formatNumber(data[peak].value)}
          </text>
        )}
        {[0, Math.floor((data.length - 1) / 2), data.length - 1]
          .filter((v, i, arr) => data[v] && arr.indexOf(v) === i)
          .map((i) => (
            <text key={i} x={pad.left + i * slot + slot / 2} y={H - 6} textAnchor="middle" fontSize={11} fill="var(--ink-3)">
              {data[i].label}
            </text>
          ))}
      </svg>
      {activeDatum && activeBar && (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full border border-ink bg-paper px-2.5 py-1.5 text-xs shadow-[0_8px_20px_-10px_rgb(0_0_0/0.4)]"
          style={{
            left: `${((activeBar.x + bw / 2) / W) * 100}%`,
            top: `${(Math.max(pad.top, activeBar.y) / H) * 100}%`,
          }}
          role="status"
        >
          <span className="block text-sm font-semibold tabular-nums">
            {formatNumber(activeDatum.value)} {unit}
          </span>
          <span className="block text-ink-3">{activeDatum.label}</span>
        </div>
      )}
      <TableView caption={caption} data={data} unit={unit} />
    </figure>
  );
}

/** Kategori karşılaştırması için yatay çubuklar; değer çubuğun ucunda. */
export function BarList({ data, caption, unit }: { data: Datum[]; caption: string; unit: string }) {
  const [active, setActive] = useState<number | null>(null);
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <figure>
      <figcaption className="sr-only">{caption}</figcaption>
      <ul className="space-y-2.5">
        {data.map((d, i) => (
          <li
            key={d.label}
            tabIndex={0}
            className="group relative grid grid-cols-[7.5rem_1fr] items-center gap-3 sm:grid-cols-[9rem_1fr]"
            onPointerEnter={() => setActive(i)}
            onPointerLeave={() => setActive(null)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            aria-label={`${d.label}: ${formatNumber(d.value)} ${unit}${d.detail ? `, ${d.detail}` : ""}`}
          >
            <span className="truncate text-sm text-ink-2">{d.label}</span>
            <span className="flex items-center gap-2">
              <span
                className="block h-4 rounded-r-[4px] transition-colors"
                style={{
                  width: d.value > 0 ? `max(2px, calc((100% - 4rem) * ${d.value / max}))` : 0,
                  background: active === i ? "var(--chart-hover)" : "var(--chart)",
                }}
              />
              <span className="text-xs font-semibold tabular-nums text-ink-2">{formatNumber(d.value)}</span>
            </span>
            {active === i && d.detail && (
              <span className="pointer-events-none absolute right-0 top-full z-10 mt-1 border border-ink bg-paper px-2.5 py-1.5 text-xs shadow-[0_8px_20px_-10px_rgb(0_0_0/0.4)]">
                <span className="block font-semibold tabular-nums">
                  {formatNumber(d.value)} {unit}
                </span>
                <span className="block text-ink-3">
                  {d.label} · {d.detail}
                </span>
              </span>
            )}
          </li>
        ))}
      </ul>
      <TableView caption={caption} data={data} unit={unit} />
    </figure>
  );
}
