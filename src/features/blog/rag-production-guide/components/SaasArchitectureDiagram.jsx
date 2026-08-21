import { memo } from "react";

/* Chapter 82's capstone diagram — the complete production topology, composing components from
   across Parts III, V, VI/VII, VIII, and IX into one system. Deliberately the most complex
   diagram in the book, since it's the payoff of having built every piece separately first. */
const LAYERS = [
  { tag: "Ingestion", col: "#3b82f6", items: ["multi-source connectors", "chunk + embed + index"] },
  { tag: "Serving", col: "#8b5cf6", items: ["FastAPI, async", "auth + tenant routing"] },
  { tag: "Retrieval", col: "#f472b6", items: ["hybrid search + rerank", "agentic when justified"] },
  { tag: "Ops", col: "#10b981", items: ["tracing + logging", "eval gate in CI"] },
];

export const SaasArchitectureDiagram = memo(function SaasArchitectureDiagram() {
  return (
    <div className="glass rounded-2xl p-6 my-8 relative overflow-hidden not-prose"
      role="img" aria-label="Complete production SaaS topology across four layers: ingestion (multi-source connectors, chunk/embed/index), serving (async FastAPI with tenant routing), retrieval (hybrid search, reranking, agentic when justified), and ops (tracing, logging, CI eval gate) — all sharing a multi-tenant, permission-aware vector store.">
      <div className="absolute inset-0 grid-bg opacity-10" />
      <div className="relative grid sm:grid-cols-2 gap-3">
        {LAYERS.map((l) => (
          <div key={l.tag} className="rounded-xl p-4" style={{ background: `${l.col}12`, border: `1px solid ${l.col}30` }}>
            <div className="mono text-xs font-semibold mb-2" style={{ color: l.col }}>{l.tag}</div>
            <ul className="space-y-1">
              {l.items.map((it) => <li key={it} className="text-xs text-slate-400">· {it}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="relative flex justify-center mt-4">
        <div className="rounded-xl px-4 py-2 mono text-[11px]" style={{ background: "rgba(245,158,11,0.14)", border: "1px solid rgba(245,158,11,0.3)", color: "#fbbf24" }}>
          shared: multi-tenant, permission-filtered vector store (Ch.67)
        </div>
      </div>
    </div>
  );
});
