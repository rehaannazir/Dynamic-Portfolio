import { memo } from "react";

/* Chapter 53's required diagram: the context window as a fixed budget divided among competing
   sources — retrieved chunks, conversation history, tool outputs, and instructions — as
   proportioned regions of one bar, making "context engineering" a budgeting exercise you can see. */
const REGIONS = [
  { label: "System instructions", pct: 10, col: "#3b82f6" },
  { label: "Retrieved context", pct: 45, col: "#8b5cf6" },
  { label: "Conversation history", pct: 25, col: "#f472b6" },
  { label: "Tool outputs", pct: 15, col: "#10b981" },
  { label: "User question", pct: 5, col: "#f59e0b" },
];

export const ContextBudgetDiagram = memo(function ContextBudgetDiagram() {
  return (
    <div className="glass rounded-2xl p-6 my-8 not-prose" role="img"
      aria-label="A context window budget divided into proportioned regions: system instructions 10%, retrieved context 45%, conversation history 25%, tool outputs 15%, user question 5%.">
      <div className="flex h-10 rounded-lg overflow-hidden">
        {REGIONS.map((r) => (
          <div key={r.label} style={{ width: `${r.pct}%`, background: r.col }} title={`${r.label} — ${r.pct}%`} />
        ))}
      </div>
      <div className="grid sm:grid-cols-2 gap-x-4 gap-y-1.5 mt-4">
        {REGIONS.map((r) => (
          <div key={r.label} className="flex items-center gap-2 mono text-[11px]">
            <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: r.col }} />
            <span className="text-slate-300">{r.label}</span>
            <span className="text-slate-500 ml-auto">{r.pct}%</span>
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-500 mt-4">A fixed window, deliberately divided — not filled first-come-first-served by whatever technique happened to produce output.</p>
    </div>
  );
});
