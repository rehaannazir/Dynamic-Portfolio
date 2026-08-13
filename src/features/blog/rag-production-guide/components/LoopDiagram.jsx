import { memo } from "react";

/* Generic reusable loop-flow diagram — steps arranged in a ring with a loop-back connector,
   for the iterate-until-satisfied shape shared by agentic RAG, corrective RAG, self-RAG, and
   multi-hop retrieval. `loopLabel` names the condition that sends flow back to the start. */
export const LoopDiagram = memo(function LoopDiagram({ steps, loopLabel, exitLabel, ariaLabel }) {
  return (
    <div className="glass rounded-2xl p-6 my-8 not-prose"
      role="img" aria-label={ariaLabel || `${steps.map((s) => s.label).join(" then ")}, looping back when ${loopLabel}`}>
      <div className="flex flex-col sm:flex-row items-center gap-2 flex-wrap justify-center">
        {steps.map((s, i) => (
          <div key={s.label} className="flex items-center gap-2">
            <div className="rounded-xl px-4 py-3 text-center" style={{ background: `linear-gradient(135deg,${s.col}20,${s.col}08)`, border: `1px solid ${s.col}38` }}>
              <div className="text-white font-semibold text-sm">{s.label}</div>
              {s.sub && <div className="mono text-[11px] mt-0.5" style={{ color: s.col + "cc" }}>{s.sub}</div>}
            </div>
            {i < steps.length - 1 && <span className="text-slate-600" aria-hidden="true">→</span>}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-center gap-2 mt-4" aria-hidden="true">
        <svg width="140" height="18" viewBox="0 0 140 18">
          <defs><marker id="loopArrow" markerWidth="5" markerHeight="5" refX="2.5" refY="2.5" orient="auto"><path d="M0,0 L5,2.5 L0,5 Z" fill="#818cf8" /></marker></defs>
          <path d="M8,9 Q70,2 132,9" fill="none" stroke="#818cf8" strokeWidth="1" strokeDasharray="3 4" markerEnd="url(#loopArrow)" style={{ animation: "vdash 1.6s linear infinite" }} />
        </svg>
        <span className="mono text-[11px] text-indigo-400">↻ {loopLabel}</span>
      </div>
      {exitLabel && <p className="text-xs text-center text-slate-400 mono mt-3">exits the loop when: {exitLabel}</p>}
    </div>
  );
});
