import { memo } from "react";

/* Chapter 44's required diagram: a wide candidate set narrowing into a small reranked set —
   the two-stage retrieval architecture in one shape. */
export const TwoStageFunnelDiagram = memo(function TwoStageFunnelDiagram() {
  const wide = Array.from({ length: 10 });
  const narrow = Array.from({ length: 3 });
  return (
    <div className="glass rounded-2xl p-6 my-8 not-prose" role="img"
      aria-label="A wide set of 10 cheaply-retrieved candidates narrows through a reranking stage into 3 precisely-ordered results.">
      <div className="flex flex-col items-center gap-1">
        <div className="mono text-[11px] text-slate-400 mb-1">stage 1 — cheap, wide (Ch.17 retrieval, top 10)</div>
        <div className="flex gap-1.5 flex-wrap justify-center">
          {wide.map((_, i) => <span key={i} className="w-6 h-6 rounded" style={{ background: "rgba(59,130,246,0.18)", border: "1px solid rgba(59,130,246,0.32)" }} />)}
        </div>
        <svg width="24" height="30" viewBox="0 0 24 30" className="my-1" aria-hidden="true">
          <path d="M2,0 L22,0 L16,26 L8,26 Z" fill="rgba(139,92,246,0.12)" stroke="rgba(139,92,246,0.4)" strokeWidth="1" />
        </svg>
        <div className="mono text-[11px] text-slate-400 mb-1">stage 2 — expensive, narrow (cross-encoder rerank, top 3)</div>
        <div className="flex gap-1.5">
          {narrow.map((_, i) => <span key={i} className="w-8 h-8 rounded" style={{ background: "rgba(16,185,129,0.2)", border: "1px solid rgba(16,185,129,0.4)" }} />)}
        </div>
      </div>
      <p className="text-xs text-center text-slate-400 mono mt-4">Stage 1 optimizes recall over the whole index. Stage 2 optimizes precision over a small, already-narrowed set.</p>
    </div>
  );
});
