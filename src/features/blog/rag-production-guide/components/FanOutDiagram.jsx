import { memo } from "react";

/* Generic reusable fan-out diagram — one source node branching into several, for the
   one-thing-becomes-several-representations shape (multi-vector retrieval, query expansion,
   GraphRAG entity extraction, adaptive routing). */
export const FanOutDiagram = memo(function FanOutDiagram({ source, branches, ariaLabel }) {
  return (
    <div className="glass rounded-2xl p-6 my-8 not-prose"
      role="img" aria-label={ariaLabel || `${source.label} branching into ${branches.map((b) => b.label).join(", ")}`}>
      <div className="flex flex-col items-center">
        <div className="rounded-xl px-4 py-3 text-center mb-4" style={{ background: `linear-gradient(135deg,${source.col}22,${source.col}0c)`, border: `1px solid ${source.col}44` }}>
          <div className="text-white font-semibold text-sm">{source.label}</div>
          {source.sub && <div className="mono text-[11px] mt-0.5" style={{ color: source.col + "cc" }}>{source.sub}</div>}
        </div>
        <div className="grid sm:grid-cols-3 gap-3 w-full">
          {branches.map((b) => (
            <div key={b.label} className="rounded-lg px-3 py-2.5" style={{ background: `${b.col}14`, border: `1px solid ${b.col}38` }}>
              <div className="mono text-xs font-semibold" style={{ color: b.col }}>{b.label}</div>
              {b.sub && <div className="text-[11px] text-slate-400 mt-0.5">{b.sub}</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});
