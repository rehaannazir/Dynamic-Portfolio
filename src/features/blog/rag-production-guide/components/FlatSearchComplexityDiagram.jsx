import { memo } from "react";

/* Chapter 21's required diagram: flat search's linear cost, with a preview row for what the
   rest of Part IV is about to change. Full head-to-head comparison across all algorithms in
   this Part arrives as this Part's capstone diagram in Chapter 28. */
export const FlatSearchComplexityDiagram = memo(function FlatSearchComplexityDiagram() {
  return (
    <div className="glass rounded-2xl p-5 my-8 not-prose" role="img"
      aria-label="Flat search checks every vector in the index for every query — cost grows linearly with index size. The rest of Part IV is about algorithms that avoid this.">
      <div className="grid sm:grid-cols-2 gap-3">
        <div className="rounded-xl p-4" style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)" }}>
          <div className="text-white font-semibold text-sm mb-1">Flat search</div>
          <div className="mono text-xs text-blue-300">O(n) — checks every vector, every query</div>
          <div className="text-xs text-slate-400 mt-2">1,000 vectors → 1,000 checks. 10,000,000 vectors → 10,000,000 checks.</div>
        </div>
        <div className="rounded-xl p-4" style={{ background: "rgba(139,92,246,0.06)", border: "1px dashed rgba(139,92,246,0.3)" }}>
          <div className="text-white font-semibold text-sm mb-1">The rest of Part IV</div>
          <div className="mono text-xs text-violet-300">sub-linear — IVF, PQ, HNSW, Annoy, ScaNN</div>
          <div className="text-xs text-slate-400 mt-2">Each one is a different, structurally clever way of checking far less than everything.</div>
        </div>
      </div>
    </div>
  );
});
