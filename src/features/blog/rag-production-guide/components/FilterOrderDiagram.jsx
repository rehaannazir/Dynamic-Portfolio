import { memo } from "react";

/* Chapter 38's required diagram: pre-filter vs post-filter architecture, showing exactly where
   the risky data loss happens in the post-filter path. */
export const FilterOrderDiagram = memo(function FilterOrderDiagram() {
  return (
    <div className="glass rounded-2xl p-5 my-8 not-prose" role="img"
      aria-label="Pre-filtering narrows the eligible set before vector search runs. Post-filtering searches everything first and discards non-matching results afterward, risking loss of relevant results outside the initial top-k.">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="rounded-xl p-4" style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.25)" }}>
          <div className="mono text-[11px] text-emerald-300 mb-2">pre-filter</div>
          <div className="text-xs text-slate-300 space-y-1.5">
            <div>1. apply metadata filter → eligible subset</div>
            <div>2. vector search only within that subset</div>
            <div>3. return top-k — all guaranteed to match the filter</div>
          </div>
        </div>
        <div className="rounded-xl p-4" style={{ background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.22)" }}>
          <div className="mono text-[11px] text-red-300 mb-2">post-filter</div>
          <div className="text-xs text-slate-300 space-y-1.5">
            <div>1. vector search the entire index → top-k</div>
            <div>2. discard results that fail the filter</div>
            <div>3. risk: fewer than k results left, or none</div>
          </div>
        </div>
      </div>
    </div>
  );
});
