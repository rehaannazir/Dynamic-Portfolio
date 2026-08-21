import { useState } from "react";
import { LazyMount } from "./LazyMount";
import { ArrowUpDown } from "lucide-react";

/* Chapter 44's interactive: toggle a reranker on/off over a fixed candidate set and watch the
   order change, with both the first-pass (embedding similarity) and second-pass (cross-encoder,
   Ch.45) scores shown side by side — the two-stage architecture made tangible. */
const CANDIDATES = [
  { text: "General FAQ: shipping times vary by region", firstPass: 0.71, rerank: 0.22 },
  { text: "Pro plan cancellation takes effect immediately, no refund for current period", firstPass: 0.68, rerank: 0.94 },
  { text: "Terms of Service, section 4: billing and payment methods", firstPass: 0.65, rerank: 0.31 },
  { text: "How to downgrade from Pro to the Free plan", firstPass: 0.60, rerank: 0.58 },
  { text: "Cancelling any subscription requires visiting Account Settings first", firstPass: 0.55, rerank: 0.77 },
];

function RerankingSandboxInner() {
  const [reranked, setReranked] = useState(false);
  const sorted = [...CANDIDATES].sort((a, b) => reranked ? b.rerank - a.rerank : b.firstPass - a.firstPass);

  return (
    <div className="glass rounded-2xl p-5 my-8 not-prose">
      <div className="flex items-center justify-between mb-4">
        <span className="mono text-xs text-slate-300">Reranking sandbox — query: "cancel my subscription"</span>
        <button onClick={() => setReranked((r) => !r)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full mono text-xs transition-all"
          style={{
            background: reranked ? "rgba(139,92,246,0.16)" : "rgba(255,255,255,0.06)",
            border: `1px solid ${reranked ? "rgba(139,92,246,0.4)" : "rgba(255,255,255,0.12)"}`,
            color: reranked ? "#c4b5fd" : "#94a3b8",
          }}>
          <ArrowUpDown className="w-3.5 h-3.5" /> reranker: {reranked ? "ON" : "OFF"}
        </button>
      </div>

      <div className="flex flex-col gap-2">
        {sorted.map((c, i) => (
          <div key={c.text} className="rounded-lg px-3 py-2.5 flex items-center gap-3" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <span className="mono text-xs text-slate-500 w-4 shrink-0">{i + 1}</span>
            <span className="text-sm text-slate-300 flex-1">{c.text}</span>
            <span className="mono text-[11px] shrink-0" style={{ color: reranked ? "#c4b5fd" : "#93c5fd" }}>
              {(reranked ? c.rerank : c.firstPass).toFixed(2)}
            </span>
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-500 mt-4">
        {reranked
          ? "Reranked by cross-encoder score: the genuinely relevant cancellation policy now sits at #1, and the loosely-related 'downgrade' result drops down."
          : "First-pass embedding similarity alone: a generic FAQ and the Terms of Service outrank the actual cancellation policy, purely on surface word overlap with \"subscription.\""}
      </p>
    </div>
  );
}

/* Deferred until near-viewport — see LazyMount.jsx. This widget's mount cost (hooks, event
   handlers, its own rendered DOM) doesn't need to be paid until a reader actually scrolls
   near it; on an 87-chapter page with ~15 of these, mounting them all eagerly measurably
   added to the page's initial DOM size and main-thread work. */
export function RerankingSandbox(props) {
  return (
    <LazyMount minHeight={380}>
      <RerankingSandboxInner {...props} />
    </LazyMount>
  );
}
