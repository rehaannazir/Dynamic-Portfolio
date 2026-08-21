import { useState } from "react";
import { LazyMount } from "./LazyMount";
import { Calculator, RotateCcw } from "lucide-react";

/* Chapters 68-71's shared interactive, unlocking one more metric per chapter via `metrics`.
   One running toy dataset for continuity: 5 retrieved documents (toggleable relevant/not) and
   an editable "total relevant in corpus" count — every number below is genuinely recomputed
   from that state, not canned. Default state matches the worked example in Ch.68's prose. */
const DEFAULT_RETRIEVED = [
  { id: "D2", relevant: true },
  { id: "D5", relevant: false },
  { id: "D4", relevant: true },
  { id: "D9", relevant: false },
  { id: "D1", relevant: false },
];

function MetricCalculatorInner({ metrics = ["precision"] }) {
  const [retrieved, setRetrieved] = useState(DEFAULT_RETRIEVED);
  const [totalRelevant, setTotalRelevant] = useState(3);

  const toggle = (id) => setRetrieved((r) => r.map((d) => d.id === id ? { ...d, relevant: !d.relevant } : d));
  const reset = () => { setRetrieved(DEFAULT_RETRIEVED); setTotalRelevant(3); };

  const relevantRetrieved = retrieved.filter((d) => d.relevant).length;
  const precision = relevantRetrieved / retrieved.length;
  const recall = totalRelevant > 0 ? Math.min(1, relevantRetrieved / totalRelevant) : 0;
  const firstRelevantRank = retrieved.findIndex((d) => d.relevant) + 1;
  const rr = firstRelevantRank > 0 ? 1 / firstRelevantRank : 0;

  // DCG@5 with binary relevance; IDCG@5 places the same count of relevant hits at the top —
  // i.e. graded only against what was actually retrieved, the standard practical simplification.
  const dcg = retrieved.reduce((sum, d, i) => sum + (d.relevant ? 1 : 0) / Math.log2(i + 2), 0);
  const idcg = Array.from({ length: relevantRetrieved }).reduce((sum, _, i) => sum + 1 / Math.log2(i + 2), 0);
  const ndcg = idcg > 0 ? dcg / idcg : 0;

  const show = (m) => metrics.includes(m);

  return (
    <div className="glass rounded-2xl p-5 my-8 not-prose">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calculator className="w-4 h-4 text-indigo-300" />
          <span className="mono text-xs text-slate-300">Metric calculator — query: "cancellation policy"</span>
        </div>
        <button onClick={reset} className="flex items-center gap-1.5 mono text-xs text-slate-400 hover:text-white transition-colors">
          <RotateCcw className="w-3.5 h-3.5" /> reset
        </button>
      </div>

      <div className="mono text-[11px] text-slate-400 mb-2">top-5 retrieved (click to toggle relevant)</div>
      <div className="flex flex-wrap gap-2 mb-4">
        {retrieved.map((d, i) => (
          <button key={d.id} onClick={() => toggle(d.id)}
            className="mono text-xs px-3 py-1.5 rounded-lg transition-all"
            style={{
              background: d.relevant ? "rgba(16,185,129,0.16)" : "rgba(239,68,68,0.1)",
              border: `1px solid ${d.relevant ? "rgba(16,185,129,0.4)" : "rgba(239,68,68,0.3)"}`,
              color: d.relevant ? "#6ee7b7" : "#fca5a5",
            }}>
            #{i + 1} {d.id} {d.relevant ? "✓ relevant" : "✕ not relevant"}
          </button>
        ))}
      </div>

      {show("recall") && (
        <div className="flex items-center gap-2 mb-4">
          <span className="mono text-[11px] text-slate-400">total relevant docs in corpus:</span>
          <input type="number" min={relevantRetrieved} max={20} value={totalRelevant}
            onChange={(e) => setTotalRelevant(Math.max(relevantRetrieved, Number(e.target.value)))}
            className="w-16 rounded px-2 py-1 text-xs bg-black/40 text-slate-200 mono" style={{ border: "1px solid rgba(255,255,255,0.1)" }} />
        </div>
      )}

      <div className="grid sm:grid-cols-4 gap-3">
        {show("precision") && (
          <div className="rounded-xl p-3" style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)" }}>
            <div className="mono text-[11px] text-blue-300/80">precision@5</div>
            <div className="text-xl font-bold text-white mt-0.5">{precision.toFixed(2)}</div>
            <div className="text-[10px] text-slate-500 mt-1">{relevantRetrieved} relevant / 5 retrieved</div>
          </div>
        )}
        {show("recall") && (
          <div className="rounded-xl p-3" style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.3)" }}>
            <div className="mono text-[11px] text-violet-300/80">recall@5</div>
            <div className="text-xl font-bold text-white mt-0.5">{recall.toFixed(2)}</div>
            <div className="text-[10px] text-slate-500 mt-1">{relevantRetrieved} relevant / {totalRelevant} total relevant</div>
          </div>
        )}
        {show("mrr") && (
          <div className="rounded-xl p-3" style={{ background: "rgba(244,114,182,0.1)", border: "1px solid rgba(244,114,182,0.3)" }}>
            <div className="mono text-[11px] text-pink-300/80">reciprocal rank</div>
            <div className="text-xl font-bold text-white mt-0.5">{rr.toFixed(2)}</div>
            <div className="text-[10px] text-slate-500 mt-1">{firstRelevantRank > 0 ? `first relevant at rank ${firstRelevantRank}` : "no relevant doc retrieved"}</div>
          </div>
        )}
        {show("ndcg") && (
          <div className="rounded-xl p-3" style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)" }}>
            <div className="mono text-[11px] text-emerald-300/80">ndcg@5</div>
            <div className="text-xl font-bold text-white mt-0.5">{ndcg.toFixed(2)}</div>
            <div className="text-[10px] text-slate-500 mt-1">DCG {dcg.toFixed(2)} / IDCG {idcg.toFixed(2)}</div>
          </div>
        )}
      </div>
      <p className="text-xs text-slate-500 mt-4">Toggle results or edit the corpus total — every number above recomputes live from your own toy dataset, not a canned example.</p>
    </div>
  );
}

/* Deferred until near-viewport — see LazyMount.jsx. This widget's mount cost (hooks, event
   handlers, its own rendered DOM) doesn't need to be paid until a reader actually scrolls
   near it; on an 87-chapter page with ~15 of these, mounting them all eagerly measurably
   added to the page's initial DOM size and main-thread work. */
export function MetricCalculator(props) {
  return (
    <LazyMount minHeight={380}>
      <MetricCalculatorInner {...props} />
    </LazyMount>
  );
}
