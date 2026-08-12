import { memo } from "react";

/* Chapter 22's required diagram: FAISS as an umbrella library over several index types,
   previewing the rest of Part IV as branches rather than separate unrelated products. */
const BRANCHES = [
  { label: "Flat", ch: "21", col: "#94a3b8", note: "exact, exhaustive" },
  { label: "IVF", ch: "23", col: "#3b82f6", note: "cluster, then search" },
  { label: "PQ / OPQ", ch: "24–25", col: "#8b5cf6", note: "compress the vectors" },
  { label: "HNSW", ch: "26", col: "#f472b6", note: "graph traversal" },
];

export const FaissTaxonomyDiagram = memo(function FaissTaxonomyDiagram() {
  return (
    <div className="glass rounded-2xl p-5 my-8 not-prose" role="img"
      aria-label="FAISS as an umbrella library containing several index types as branches: Flat, IVF, PQ/OPQ, and HNSW — each covered in its own chapter in this Part.">
      <div className="rounded-lg px-4 py-2.5 text-center mx-auto max-w-xs mb-4" style={{ background: "rgba(59,130,246,0.14)", border: "1px solid rgba(59,130,246,0.35)" }}>
        <div className="text-white font-semibold text-sm">FAISS</div>
        <div className="mono text-[11px] text-blue-300">the library — a toolbox, not one algorithm</div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {BRANCHES.map((b) => (
          <div key={b.label} className="rounded-lg p-3 text-center" style={{ background: `${b.col}14`, border: `1px solid ${b.col}38` }}>
            <div className="mono text-xs font-semibold" style={{ color: b.col }}>{b.label}</div>
            <div className="text-[10px] text-slate-500 mt-1">{b.note}</div>
            <div className="mono text-[10px] mt-1" style={{ color: b.col + "99" }}>Ch. {b.ch}</div>
          </div>
        ))}
      </div>
    </div>
  );
});
