"use client";

import { useState } from "react";
import { computeRoi } from "@/lib/roi";
import { BrowserFrame } from "@/components/ui/BrowserFrame";

const fmt = (n: number) => n.toLocaleString("en-US");

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex items-center justify-between">
        <span className="text-sm text-body">{label}</span>
        <span className="font-mono text-sm text-white">{fmt(value)}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full accent-[color:var(--color-accent)]"
        aria-label={label}
      />
    </label>
  );
}

export function RoiCalculator() {
  const [staff, setStaff] = useState(3);
  const [monthlyPatients, setMonthlyPatients] = useState(800);
  const [adminHoursPerWeek, setAdminHoursPerWeek] = useState(20);

  const r = computeRoi({ staff, monthlyPatients, adminHoursPerWeek });

  return (
    <BrowserFrame title="al-fursan · roi-estimator">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-6">
          <Slider label="Admin / front-desk staff" value={staff} min={1} max={30} step={1} onChange={setStaff} />
          <Slider label="Patients per month" value={monthlyPatients} min={100} max={8000} step={100} onChange={setMonthlyPatients} />
          <Slider label="Admin hours / staff / week" value={adminHoursPerWeek} min={5} max={40} step={1} onChange={setAdminHoursPerWeek} />
          <p className="font-mono text-xs text-muted">
            Estimate only. Assumes ~55% of routine admin is automatable and ~40% of no-shows
            recovered. Adjust the sliders to your practice.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 self-start">
          <Stat value={`${fmt(r.hoursSavedPerWeek)}`} unit="hrs / week returned" />
          <Stat value={`${fmt(r.recoveredVisitsPerMonth)}`} unit="visits recovered / mo" />
          <Stat value={`$${fmt(r.laborSavedPerMonth)}`} unit="admin cost saved / mo" />
          <Stat value={`$${fmt(r.revenueRecoveredPerMonth)}`} unit="revenue recovered / mo" />
          <div className="col-span-2 rounded-xl border border-[color:var(--color-border-hover)] bg-[#0d0d0d] p-4">
            <p className="font-display text-3xl font-bold text-accent">${fmt(r.totalMonthlyValue)}</p>
            <p className="mt-1 font-mono text-xs text-muted">estimated total value / month</p>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

function Stat({ value, unit }: { value: string; unit: string }) {
  return (
    <div className="rounded-xl border border-[color:var(--color-border)] bg-[#0d0d0d] p-4">
      <p className="font-display text-2xl font-bold text-white">{value}</p>
      <p className="mt-1 font-mono text-[11px] text-muted">{unit}</p>
    </div>
  );
}
