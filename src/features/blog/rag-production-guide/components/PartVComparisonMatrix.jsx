import { memo } from "react";

/* Chapter 36's capstone diagram — the master comparison across all 8 products this Part
   covered, referenced throughout the approved content blueprint as Appendix B's source. */
const ROWS = [
  { name: "Chroma", col: "#3b82f6", deploy: "Embedded", index: "HNSW", scale: "Small–medium" },
  { name: "Pinecone", col: "#10b981", deploy: "Managed only", index: "Proprietary", scale: "Large" },
  { name: "Milvus", col: "#8b5cf6", deploy: "Self-hosted / managed", index: "IVF, HNSW, others", scale: "Billion-scale" },
  { name: "Weaviate", col: "#f472b6", deploy: "Self-hosted / managed", index: "HNSW", scale: "Medium–large" },
  { name: "Qdrant", col: "#38bdf8", deploy: "Self-hosted / managed", index: "HNSW", scale: "Medium–large" },
  { name: "pgvector", col: "#818cf8", deploy: "Postgres extension", index: "IVFFlat, HNSW", scale: "Small–medium" },
  { name: "LanceDB", col: "#fb923c", deploy: "Embedded", index: "IVF-PQ", scale: "Small–large" },
  { name: "Elasticsearch", col: "#facc15", deploy: "Self-hosted / managed", index: "HNSW (via Lucene)", scale: "Large" },
];

export const PartVComparisonMatrix = memo(function PartVComparisonMatrix() {
  return (
    <div className="glass rounded-2xl p-5 my-8 overflow-x-auto not-prose"
      role="img" aria-label="Master comparison of all eight vector database products covered in Part V, across deployment model, underlying index, and scaling ceiling.">
      <table className="w-full text-sm min-w-[560px]">
        <thead>
          <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
            <th className="text-left text-slate-400 mono text-xs font-normal pb-2">Product</th>
            <th className="text-left text-slate-400 mono text-xs font-normal pb-2">Deployment</th>
            <th className="text-left text-slate-400 mono text-xs font-normal pb-2">Index</th>
            <th className="text-left text-slate-400 mono text-xs font-normal pb-2">Scale</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.name} style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
              <td className="py-2.5 text-sm" style={{ color: r.col }}>{r.name}</td>
              <td className="py-2.5 text-xs text-slate-300">{r.deploy}</td>
              <td className="py-2.5 text-xs text-slate-300">{r.index}</td>
              <td className="py-2.5 text-xs text-slate-300">{r.scale}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-slate-500 mt-3">Eight products, eight different bets on deployment model and scale — pick by constraint, not by popularity.</p>
    </div>
  );
});
