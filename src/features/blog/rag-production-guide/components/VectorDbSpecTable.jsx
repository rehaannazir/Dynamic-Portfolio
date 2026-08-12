import { memo } from "react";

/* Shared diagram for every Part V chapter (Ch.29-36) — each product's deployment architecture
   at a glance, per the Part's fixed template. Consistent rows across all 8 chapters make them
   scannable and comparable, building toward Chapter 36's full master comparison table. */
export const VectorDbSpecTable = memo(function VectorDbSpecTable({ name, col, rows }) {
  return (
    <div className="glass rounded-2xl p-5 my-8 not-prose" role="img" aria-label={`${name} at a glance: deployment model, underlying index, filtering support, scaling ceiling, and pricing posture.`}>
      <div className="rounded-lg px-3 py-2 mb-3" style={{ background: `${col}14`, border: `1px solid ${col}38` }}>
        <span className="text-white font-semibold text-sm">{name}</span> <span className="mono text-[11px]" style={{ color: col }}>at a glance</span>
      </div>
      <div className="grid gap-2">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-start justify-between gap-4 py-1.5" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
            <span className="mono text-[11px] text-slate-400 shrink-0">{label}</span>
            <span className="text-xs text-slate-200 text-right">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
});
