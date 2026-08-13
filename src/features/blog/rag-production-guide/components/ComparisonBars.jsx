import { memo } from "react";

/* Generic reusable horizontal-bar comparison — grows bars in on reveal (transform: scaleX,
   compositor-safe). Used for cost/latency/accuracy-style comparisons (Long-Context vs RAG,
   Part IV/V matrices already use a table instead since those have >2 dimensions; this is for
   simple two-or-three-way numeric comparisons on one axis at a time). */
export const ComparisonBars = memo(function ComparisonBars({ title, rows, unit, ariaLabel }) {
  const max = Math.max(...rows.map((r) => r.value));
  return (
    <div className="glass rounded-2xl p-5 my-6 not-prose"
      role="img" aria-label={ariaLabel || `${title}: ${rows.map((r) => `${r.label} ${r.value}${unit || ""}`).join(", ")}`}>
      {title && <div className="mono text-[11px] text-slate-400 mb-3">{title}</div>}
      <div className="flex flex-col gap-3">
        {rows.map((r) => (
          <div key={r.label}>
            <div className="flex justify-between mono text-xs mb-1">
              <span className="text-slate-300">{r.label}</span>
              <span style={{ color: r.col }}>{r.value}{unit}</span>
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
              {/* width itself is the visual encoding here (not a decorative animation), so it's set directly
                  to its final value — the card's entrance is handled by the wrapping <Reveal> at the call site */}
              <div className="h-full rounded-full" style={{ width: `${(r.value / max) * 100}%`, background: r.col }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});
