"use client";

import { useId, useState } from "react";
import { curve, MAX, MIN, outcome } from "@/lib/decision";

const H = 280;
const across = (cutoff: number) => (cutoff - MIN) / (MAX - MIN);

type Props = {
  title: string;
  intro: string;
  heading: "h2" | "h3";
  start: number;
  /** Adds the cost of a default as a second control. */
  withCost?: boolean;
};

export function Cutoff({ title, intro, heading: Heading, start, withCost = false }: Props) {
  const id = useId();
  const [cutoff, setCutoff] = useState(start);
  const [cost, setCost] = useState(5);

  const { points, best } = curve(cost);
  const now = outcome(cutoff, cost);
  // The lab keeps one scale so that changing the cost visibly moves the curve. Steep losses run off the foot.
  const profits = points.map((p) => p.profit);
  const [low, high] = withCost ? [-60, 80] : [Math.min(...profits), Math.max(...profits)];
  const y = (value: number) => H - 24 - (H - 48) * ((value - low) / (high - low));
  const line = points
    .map((p, i) => `${i ? "L" : "M"}${(across(p.cutoff) * 1000).toFixed(1)} ${y(p.profit).toFixed(1)}`)
    .join(" ");
  const left = `${across(cutoff) * 100}%`;

  const profit = Math.round(now.profit);
  const reading =
    cutoff === best.cutoff
      ? `${cutoff} is the best cutoff when a default costs ${cost} times what a repaid loan earns.`
      : cutoff < best.cutoff
        ? "Too lenient: the extra defaults cost more than the extra good customers earn."
        : "Too strict: good customers are being turned away.";

  const stats = [
    { label: "Approved", value: `${Math.round(now.approved)}%` },
    { label: "Default rate", value: `${(now.defaultRate * 100).toFixed(1)}%` },
    { label: "Profit per 100", value: `${profit < 0 ? "\u2212" : ""}${Math.abs(profit)}`, strong: true },
  ];

  return (
    <div className="border-y border-line bg-surface">
      <div className="shell flex flex-wrap items-end gap-x-16 gap-y-6 pt-8">
        <div className="min-w-0 flex-[999_1_380px]">
          <Heading className="title-sm">{title}</Heading>
          <p className="mt-1.5 max-w-[64ch] text-quiet">{intro}</p>
        </div>
        <dl className="grid flex-[1_1_360px] grid-cols-3 gap-4 tabular-nums">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="text-sm text-quiet">{s.label}</dt>
              <dd className={`text-2xl font-medium md:text-4xl ${s.strong ? "text-cyan" : ""}`}>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Inset by half the slider's 24px thumb, so the marker sits above it. */}
      <div className="mt-6 px-3">
        <div className="relative" style={{ height: H }}>
          <svg
            role="img"
            aria-label={`Profit by approval cutoff. It peaks at a cutoff of ${best.cutoff}.`}
            viewBox={`0 0 1000 ${H}`}
            preserveAspectRatio="none"
            className="absolute inset-0 size-full"
          >
            <path d={`${line} L1000 ${H} L0 ${H} Z`} className="fill-area" />
            <path d={line} fill="none" strokeWidth={3} vectorEffect="non-scaling-stroke" className="stroke-electric" />
          </svg>
          <div aria-hidden className="absolute inset-y-0 w-px bg-cyan" style={{ left }} />
          <div
            aria-hidden
            className="absolute -mt-2 -ml-2 size-4 rounded-full bg-cyan ring-6 ring-surface"
            style={{ left, top: Math.min(H, y(now.profit)) }}
          />
        </div>
      </div>
      <input
        id={`${id}-cutoff`}
        type="range"
        min={MIN}
        max={MAX}
        value={cutoff}
        onChange={(e) => setCutoff(Number(e.target.value))}
        className="range"
      />

      <div className="shell flex flex-wrap items-center gap-x-8 gap-y-4 pt-1 pb-8">
        <label htmlFor={`${id}-cutoff`} className="tabular-nums">
          Approval cutoff: {cutoff}
        </label>
        {withCost && (
          <div className="flex flex-[1_1_300px] items-center gap-4">
            <label htmlFor={`${id}-cost`} className="shrink-0 tabular-nums">
              Cost of a default: {cost}
            </label>
            <input
              id={`${id}-cost`}
              type="range"
              min={1}
              max={12}
              value={cost}
              onChange={(e) => setCost(Number(e.target.value))}
              className="range min-w-0 flex-1"
            />
          </div>
        )}
        <button type="button" onClick={() => setCutoff(best.cutoff)} className="button ml-auto">
          Go to best cutoff
        </button>
        <p aria-live="polite" className="w-full text-quiet">{reading}</p>
      </div>
    </div>
  );
}
