import { memo } from "react";

/* Chapter 25's required diagram: PQ vs OPQ quantization error, side by side — a rotation
   applied before splitting reduces how much error each subspace's codebook has to absorb. */
export const OpqErrorDiagram = memo(function OpqErrorDiagram() {
  return (
    <div className="glass rounded-2xl p-5 my-8 not-prose" role="img"
      aria-label="Comparison of PQ and OPQ quantization error: PQ splits the vector space as-is before quantizing, while OPQ rotates the space first to better align subspace boundaries with the data's natural structure, reducing reconstruction error.">
      <div className="grid sm:grid-cols-2 gap-3">
        <div className="rounded-xl p-4" style={{ background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.25)" }}>
          <div className="mono text-[11px] text-violet-300/80 mb-2">PQ — split as-is</div>
          <div className="flex gap-1 mb-2">
            {[0.7, 0.4, 0.85, 0.3, 0.6, 0.5].map((h, i) => (
              <div key={i} className="flex-1 rounded-sm" style={{ height: 36, background: "rgba(139,92,246,0.5)", transform: `scaleY(${h})`, transformOrigin: "bottom" }} />
            ))}
          </div>
          <p className="text-xs text-slate-500">Subspace boundaries are arbitrary cuts — some subspaces absorb more error than others.</p>
        </div>
        <div className="rounded-xl p-4" style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.25)" }}>
          <div className="mono text-[11px] text-blue-300/80 mb-2">OPQ — rotate, then split</div>
          <div className="flex gap-1 mb-2">
            {[0.5, 0.45, 0.55, 0.48, 0.52, 0.47].map((h, i) => (
              <div key={i} className="flex-1 rounded-sm" style={{ height: 36, background: "rgba(59,130,246,0.5)", transform: `scaleY(${h})`, transformOrigin: "bottom" }} />
            ))}
          </div>
          <p className="text-xs text-slate-500">A rotation first spreads error more evenly across subspaces, lowering total reconstruction error.</p>
        </div>
      </div>
      <p className="text-xs text-center text-slate-400 mono mt-4">Bar height = reconstruction error per subspace, same data, two approaches.</p>
    </div>
  );
});
