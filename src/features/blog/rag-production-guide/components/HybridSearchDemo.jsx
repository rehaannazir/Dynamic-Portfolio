import { useMemo, useState } from "react";
import { LazyMount } from "./LazyMount";

/* Chapter 37's interactive: real reciprocal rank fusion computed client-side over three preset
   queries, chosen specifically so keyword-only, vector-only, and hybrid results visibly
   diverge — not a generic demo, three cases picked to make the point. */
const CASES = [
  {
    q: "SKU-88420-B",
    keyword: ["SKU-88420-B Manual", "Warranty Terms", "Return Policy", "Shipping FAQ"],
    vector: ["Product Care Guide", "Warranty Terms", "Return Policy", "SKU-88420-B Manual"],
  },
  {
    q: "how do I get my money back",
    keyword: ["Money Market Account FAQ", "Cashback Program", "Refund Policy", "Payment Methods"],
    vector: ["Refund Policy", "Return Policy", "Payment Methods", "Cashback Program"],
  },
  {
    q: "cancellation policy",
    keyword: ["Cancellation Policy", "Cancellation Fees", "Refund Policy", "Subscription Terms"],
    vector: ["Cancellation Policy", "Subscription Terms", "Refund Policy", "Cancellation Fees"],
  },
];

function rrf(keyword, vector, k = 60) {
  const scores = new Map();
  keyword.forEach((doc, i) => scores.set(doc, (scores.get(doc) || 0) + 1 / (k + i + 1)));
  vector.forEach((doc, i) => scores.set(doc, (scores.get(doc) || 0) + 1 / (k + i + 1)));
  return [...scores.entries()].sort((a, b) => b[1] - a[1]).map(([doc]) => doc);
}

function HybridSearchDemoInner() {
  const [ci, setCi] = useState(0);
  const c = CASES[ci];
  const hybrid = useMemo(() => rrf(c.keyword, c.vector), [c]);

  return (
    <div className="glass rounded-2xl p-5 my-8 not-prose">
      <div className="mono text-xs text-slate-300 mb-3">Hybrid search comparator</div>
      <div className="flex flex-wrap gap-2 mb-4">
        {CASES.map((item, i) => (
          <button key={i} onClick={() => setCi(i)}
            className="mono text-[11px] px-2.5 py-1.5 rounded-lg"
            style={{ background: ci === i ? "rgba(99,102,241,0.16)" : "transparent", border: `1px solid ${ci === i ? "rgba(99,102,241,0.4)" : "rgba(255,255,255,0.1)"}`, color: ci === i ? "#a5b4fc" : "#94a3b8" }}>
            &ldquo;{item.q}&rdquo;
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-3 gap-3">
        <div className="rounded-lg p-3" style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.22)" }}>
          <div className="mono text-[11px] text-blue-300 mb-2">keyword only (BM25)</div>
          <ol className="text-xs text-slate-300 space-y-1">{c.keyword.map((d, i) => <li key={d}>{i + 1}. {d}</li>)}</ol>
        </div>
        <div className="rounded-lg p-3" style={{ background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.22)" }}>
          <div className="mono text-[11px] text-violet-300 mb-2">vector only (cosine)</div>
          <ol className="text-xs text-slate-300 space-y-1">{c.vector.map((d, i) => <li key={d}>{i + 1}. {d}</li>)}</ol>
        </div>
        <div className="rounded-lg p-3" style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.22)" }}>
          <div className="mono text-[11px] text-emerald-300 mb-2">hybrid (RRF, computed live)</div>
          <ol className="text-xs text-slate-300 space-y-1">{hybrid.map((d, i) => <li key={d}>{i + 1}. {d}</li>)}</ol>
        </div>
      </div>
      <p className="text-xs text-slate-500 mt-3">The hybrid column is real reciprocal rank fusion computed from the two lists on the left, not a canned answer — swap queries and watch which method finds the right document first.</p>
    </div>
  );
}

/* Deferred until near-viewport — see LazyMount.jsx. This widget's mount cost (hooks, event
   handlers, its own rendered DOM) doesn't need to be paid until a reader actually scrolls
   near it; on an 87-chapter page with ~15 of these, mounting them all eagerly measurably
   added to the page's initial DOM size and main-thread work. */
export function HybridSearchDemo(props) {
  return (
    <LazyMount minHeight={380}>
      <HybridSearchDemoInner {...props} />
    </LazyMount>
  );
}
