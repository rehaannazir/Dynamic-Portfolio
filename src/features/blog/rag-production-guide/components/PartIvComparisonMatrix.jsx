import { memo } from "react";

/* Chapter 28's capstone diagram — the full Part IV comparison, every algorithm scored on the
   axes that actually drive a real choice. Closes out the Part the same way the equivalent
   capstone tables do at the end of Part V and Part IX later in this book. */
const ROWS = [
  { name: "Flat", ch: "21", speed: "slowest", memory: "highest", recall: "exact", updates: "trivial" },
  { name: "IVF", ch: "23", speed: "fast", memory: "high", recall: "tunable (nprobe)", updates: "moderate" },
  { name: "PQ", ch: "24", speed: "fast", memory: "very low", recall: "approximate", updates: "moderate" },
  { name: "OPQ", ch: "25", speed: "fast", memory: "very low", recall: "better than PQ", updates: "moderate" },
  { name: "HNSW", ch: "26", speed: "very fast", memory: "moderate", recall: "tunable (ef_search)", updates: "easy" },
  { name: "Annoy", ch: "27", speed: "very fast", memory: "low", recall: "tunable (n_trees)", updates: "rebuild required" },
  { name: "ScaNN", ch: "28", speed: "very fast", memory: "low", recall: "tunable, inner-product-optimized", updates: "moderate" },
];

export const PartIvComparisonMatrix = memo(function PartIvComparisonMatrix() {
  return (
    <div className="glass rounded-2xl p-5 my-8 overflow-x-auto not-prose"
      role="img" aria-label="Full comparison of every indexing algorithm covered in Part IV, across query speed, memory footprint, recall behavior, and update flexibility.">
      <table className="w-full text-sm min-w-[600px]">
        <thead>
          <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
            <th className="text-left text-slate-400 mono text-xs font-normal pb-2">Algorithm</th>
            <th className="text-left text-slate-400 mono text-xs font-normal pb-2">Query speed</th>
            <th className="text-left text-slate-400 mono text-xs font-normal pb-2">Memory</th>
            <th className="text-left text-slate-400 mono text-xs font-normal pb-2">Recall</th>
            <th className="text-left text-slate-400 mono text-xs font-normal pb-2">Updates</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.name} style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
              <td className="py-2.5 text-white text-sm">{r.name} <span className="mono text-[10px] text-slate-500">Ch.{r.ch}</span></td>
              <td className="py-2.5 text-xs text-slate-300">{r.speed}</td>
              <td className="py-2.5 text-xs text-slate-300">{r.memory}</td>
              <td className="py-2.5 text-xs text-slate-300">{r.recall}</td>
              <td className="py-2.5 text-xs text-slate-300">{r.updates}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-slate-500 mt-3">No universal winner — the right choice is always constraint-dependent: corpus size, update frequency, memory budget, latency target.</p>
    </div>
  );
});
