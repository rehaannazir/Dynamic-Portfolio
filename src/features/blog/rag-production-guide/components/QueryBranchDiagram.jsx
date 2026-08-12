import { memo } from "react";

/* Chapter 39's required diagram: one query branching into several rewritten variants, each
   retrieved separately, then merged — query expansion's shape at a glance. */
export const QueryBranchDiagram = memo(function QueryBranchDiagram() {
  const variants = ["original query", "rewritten variant A", "rewritten variant B", "decomposed sub-question"];
  return (
    <div className="glass rounded-2xl p-5 my-8 not-prose" role="img"
      aria-label="One user query branches into an original plus several rewritten or decomposed variants, each retrieved separately, then merged into one result set.">
      <div className="flex flex-col items-center gap-3">
        <div className="rounded-lg px-3 py-2" style={{ background: "rgba(16,185,129,0.14)", border: "1px solid rgba(16,185,129,0.35)" }}>
          <span className="mono text-xs text-emerald-300">user query</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full">
          {variants.map((v, i) => (
            <div key={v} className="rounded-lg px-2 py-2 text-center" style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)", opacity: 0, animation: `slideIn 0.4s ease ${i * 0.1}s forwards` }}>
              <div className="mono text-[10px] text-blue-300">{v}</div>
            </div>
          ))}
        </div>
        <div className="rounded-lg px-3 py-2" style={{ background: "rgba(139,92,246,0.14)", border: "1px solid rgba(139,92,246,0.35)" }}>
          <span className="mono text-xs text-violet-300">merged retrieval results</span>
        </div>
      </div>
    </div>
  );
});
