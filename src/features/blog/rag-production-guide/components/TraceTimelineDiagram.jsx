import { memo } from "react";

/* Chapter 62's required animation/diagram: a horizontal trace timeline, one span per pipeline
   stage, bar width proportional to duration — the "where did the time go" visual a raw
   aggregate latency number can't give you. */
const SPANS = [
  { label: "embed query", ms: 40, col: "#3b82f6" },
  { label: "vector search", ms: 80, col: "#8b5cf6" },
  { label: "rerank", ms: 220, col: "#f472b6" },
  { label: "generate", ms: 1200, col: "#10b981" },
];
const TOTAL = SPANS.reduce((s, x) => s + x.ms, 0);

export const TraceTimelineDiagram = memo(function TraceTimelineDiagram() {
  return (
    <div className="glass rounded-2xl p-5 my-8 not-prose" role="img"
      aria-label="A trace timeline for one request, showing four spans in sequence: embed query 40ms, vector search 80ms, rerank 220ms, generate 1200ms — generation dominates the total.">
      <div className="mono text-[11px] text-slate-400 mb-3">one request · {TOTAL}ms total</div>
      <div className="relative h-8 rounded-lg overflow-hidden flex" style={{ background: "rgba(255,255,255,0.04)" }}>
        {SPANS.map((s) => (
          <div key={s.label} style={{ width: `${(s.ms / TOTAL) * 100}%`, background: s.col }} title={`${s.label} — ${s.ms}ms`} className="h-full" />
        ))}
      </div>
      <div className="grid sm:grid-cols-4 gap-2 mt-3">
        {SPANS.map((s) => (
          <div key={s.label} className="flex items-center gap-1.5 mono text-[11px]">
            <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: s.col }} />
            <span className="text-slate-300">{s.label}</span>
            <span className="text-slate-500 ml-auto">{s.ms}ms</span>
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-500 mt-4">Generation is 88% of this request's time — a number no aggregate "total latency: 1.54s" metric would surface on its own.</p>
    </div>
  );
});
