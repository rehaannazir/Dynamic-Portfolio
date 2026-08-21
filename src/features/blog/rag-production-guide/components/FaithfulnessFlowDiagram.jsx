import { memo } from "react";

/* Chapter 72's required diagram: the faithfulness-check flow — generated answer decomposed
   into claims, each checked against the retrieved context independently. */
export const FaithfulnessFlowDiagram = memo(function FaithfulnessFlowDiagram() {
  return (
    <div className="glass rounded-2xl p-6 my-8 not-prose" role="img"
      aria-label="Faithfulness check flow: a generated answer is split into individual claims, each claim is checked against the retrieved context, and each is marked supported or unsupported.">
      <div className="flex flex-col items-center gap-3">
        <div className="rounded-xl px-4 py-2.5 mono text-xs" style={{ background: "rgba(59,130,246,0.14)", border: "1px solid rgba(59,130,246,0.3)", color: "#93c5fd" }}>generated answer</div>
        <span className="text-slate-600" aria-hidden="true">↓ extract claims</span>
        <div className="grid grid-cols-3 gap-2 w-full max-w-sm">
          {["claim 1", "claim 2", "claim 3"].map((c) => (
            <div key={c} className="rounded-lg px-2 py-1.5 mono text-[11px] text-center" style={{ background: "rgba(139,92,246,0.14)", border: "1px solid rgba(139,92,246,0.3)", color: "#c4b5fd" }}>{c}</div>
          ))}
        </div>
        <span className="text-slate-600" aria-hidden="true">↓ check each against context</span>
        <div className="grid grid-cols-3 gap-2 w-full max-w-sm">
          <div className="rounded-lg px-2 py-1.5 mono text-[11px] text-center" style={{ background: "rgba(16,185,129,0.14)", border: "1px solid rgba(16,185,129,0.3)", color: "#6ee7b7" }}>supported</div>
          <div className="rounded-lg px-2 py-1.5 mono text-[11px] text-center" style={{ background: "rgba(16,185,129,0.14)", border: "1px solid rgba(16,185,129,0.3)", color: "#6ee7b7" }}>supported</div>
          <div className="rounded-lg px-2 py-1.5 mono text-[11px] text-center" style={{ background: "rgba(239,68,68,0.14)", border: "1px solid rgba(239,68,68,0.3)", color: "#fca5a5" }}>unsupported</div>
        </div>
      </div>
      <p className="text-xs text-center text-slate-400 mono mt-4">Faithfulness score: 2 of 3 claims supported ≈ 0.67 — one unfaithful claim, not caught by retrieval metrics at all.</p>
    </div>
  );
});
