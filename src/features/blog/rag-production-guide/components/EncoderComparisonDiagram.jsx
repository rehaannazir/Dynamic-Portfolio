import { memo } from "react";

/* Chapter 45's required diagram: bi-encoder vs cross-encoder architecture side by side — this
   Part's capstone comparison, explaining why one scales to an index and the other doesn't. */
export const EncoderComparisonDiagram = memo(function EncoderComparisonDiagram() {
  return (
    <div className="glass rounded-2xl p-5 my-8 not-prose" role="img"
      aria-label="Bi-encoder: query and document encoded separately, compared by cosine similarity, documents precomputed once. Cross-encoder: query and document fed jointly into one model, no precomputation possible, more accurate but only usable on a small candidate set.">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="rounded-xl p-4" style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.25)" }}>
          <div className="mono text-xs font-semibold text-blue-300 mb-2">Bi-encoder (Ch.17 retrieval)</div>
          <div className="flex flex-col gap-1.5 mono text-[11px] text-slate-300">
            <div className="rounded px-2 py-1" style={{ background: "rgba(59,130,246,0.14)" }}>query → vector (encoded alone)</div>
            <div className="rounded px-2 py-1" style={{ background: "rgba(59,130,246,0.14)" }}>doc → vector (encoded alone, precomputed)</div>
            <div className="text-blue-300 mt-1">cosine(query_vec, doc_vec)</div>
          </div>
          <p className="text-[11px] text-slate-500 mt-3">Document vectors computed once, reused for every query — that's what makes indexing a million documents feasible.</p>
        </div>
        <div className="rounded-xl p-4" style={{ background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.25)" }}>
          <div className="mono text-xs font-semibold text-violet-300 mb-2">Cross-encoder (Ch.44 rerank)</div>
          <div className="flex flex-col gap-1.5 mono text-[11px] text-slate-300">
            <div className="rounded px-2 py-1" style={{ background: "rgba(139,92,246,0.14)" }}>[query, doc] → one model, jointly</div>
            <div className="rounded px-2 py-1" style={{ background: "rgba(139,92,246,0.14)" }}>no precomputation possible</div>
            <div className="text-violet-300 mt-1">relevance_score(query, doc)</div>
          </div>
          <p className="text-[11px] text-slate-500 mt-3">Must re-run for every query-document pair — accurate, but only affordable on a small candidate set.</p>
        </div>
      </div>
    </div>
  );
});
