import { memo } from "react";

/* Chapter 73's required diagram: side-by-side contrast with Ch.69's recall — deliberately
   placed to prevent the exact conflation this chapter exists to correct. */
export const ContextRecallContrastDiagram = memo(function ContextRecallContrastDiagram() {
  return (
    <div className="glass rounded-2xl p-5 my-8 not-prose" role="img"
      aria-label="Recall (Chapter 69) asks what fraction of relevant documents were retrieved. Context recall asks whether the retrieved context, taken together, contains all the information needed to construct the ground-truth answer.">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="rounded-xl p-4" style={{ background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.25)" }}>
          <div className="mono text-xs font-semibold text-violet-300 mb-2">Recall (Ch.69)</div>
          <p className="text-xs text-slate-400">Document-level: what fraction of the <em>relevant documents</em> that exist did retrieval find?</p>
        </div>
        <div className="rounded-xl p-4" style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.25)" }}>
          <div className="mono text-xs font-semibold text-emerald-300 mb-2">Context recall (this chapter)</div>
          <p className="text-xs text-slate-400">Information-level: does the retrieved context, as a whole, contain everything needed to construct the ground-truth <em>answer</em>?</p>
        </div>
      </div>
    </div>
  );
});
