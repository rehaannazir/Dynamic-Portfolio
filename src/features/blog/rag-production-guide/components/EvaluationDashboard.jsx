import { useState } from "react";
import { LazyMount } from "./LazyMount";
import { Gauge, RotateCcw } from "lucide-react";

/* Chapter 76's interactive: toggle a "problem" and watch precision/recall/faithfulness/NDCG
   move independently — teaching that no single metric tells the whole story, since different
   problems hit different metrics. Illustrative scores per problem, hand-authored to be
   pedagogically clean (bad chunking hurts faithfulness most; no reranking hurts precision most;
   sparse corpus hurts recall most), not derived from a live model. */
const PROBLEMS = {
  none: { label: "Healthy system", precision: 0.82, recall: 0.79, faithfulness: 0.91, ndcg: 0.85 },
  chunking: { label: "Bad chunking (chunks mid-sentence)", precision: 0.74, recall: 0.71, faithfulness: 0.52, ndcg: 0.68 },
  noRerank: { label: "No reranking", precision: 0.48, recall: 0.77, faithfulness: 0.80, ndcg: 0.61 },
  sparseCorpus: { label: "Sparse corpus (missing docs)", precision: 0.80, recall: 0.41, faithfulness: 0.88, ndcg: 0.63 },
};

function EvaluationDashboardInner() {
  const [problem, setProblem] = useState("none");
  const current = PROBLEMS[problem];
  const metrics = [
    { key: "precision", label: "precision", col: "#3b82f6" },
    { key: "recall", label: "recall", col: "#8b5cf6" },
    { key: "faithfulness", label: "faithfulness", col: "#f472b6" },
    { key: "ndcg", label: "ndcg", col: "#10b981" },
  ];

  return (
    <div className="glass rounded-2xl p-5 my-8 not-prose">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Gauge className="w-4 h-4 text-indigo-300" />
          <span className="mono text-xs text-slate-300">Evaluation dashboard</span>
        </div>
        <button onClick={() => setProblem("none")} className="flex items-center gap-1.5 mono text-xs text-slate-400 hover:text-white transition-colors">
          <RotateCcw className="w-3.5 h-3.5" /> reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-5">
        {Object.entries(PROBLEMS).map(([key, p]) => (
          <button key={key} onClick={() => setProblem(key)}
            className="mono text-[11px] px-3 py-1.5 rounded-lg transition-all"
            style={{
              background: problem === key ? "rgba(99,102,241,0.16)" : "transparent",
              border: `1px solid ${problem === key ? "rgba(99,102,241,0.4)" : "rgba(255,255,255,0.1)"}`,
              color: problem === key ? "#a5b4fc" : "#94a3b8",
            }}>
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-4 gap-3">
        {metrics.map((m) => (
          <div key={m.key} className="rounded-xl p-3" style={{ background: `${m.col}10`, border: `1px solid ${m.col}30` }}>
            <div className="mono text-[11px]" style={{ color: m.col }}>{m.label}</div>
            <div className="text-xl font-bold text-white mt-0.5">{current[m.key].toFixed(2)}</div>
            <div className="h-1.5 rounded-full mt-2 overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
              <div className="h-full rounded-full" style={{ width: `${current[m.key] * 100}%`, background: m.col }} />
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-500 mt-4">Each problem hits a different metric hardest — bad chunking tanks faithfulness, skipping reranking tanks precision, a sparse corpus tanks recall. No single number would have told you which.</p>
    </div>
  );
}

/* Deferred until near-viewport — see LazyMount.jsx. This widget's mount cost (hooks, event
   handlers, its own rendered DOM) doesn't need to be paid until a reader actually scrolls
   near it; on an 87-chapter page with ~15 of these, mounting them all eagerly measurably
   added to the page's initial DOM size and main-thread work. */
export function EvaluationDashboard(props) {
  return (
    <LazyMount minHeight={380}>
      <EvaluationDashboardInner {...props} />
    </LazyMount>
  );
}
