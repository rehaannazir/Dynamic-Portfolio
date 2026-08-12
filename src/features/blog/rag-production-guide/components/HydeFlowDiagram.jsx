import { memo } from "react";

/* Chapter 40's required diagram + animation, combined: standard retrieval vs HyDE side by
   side — the query transforming into a hypothetical answer before embedding is the whole idea,
   made visible as a single extra step inserted into the familiar flow. */
export const HydeFlowDiagram = memo(function HydeFlowDiagram() {
  return (
    <div className="glass rounded-2xl p-6 my-8 not-prose" role="img"
      aria-label="Standard retrieval embeds the query directly and searches. HyDE first generates a hypothetical answer to the query with an LLM, then embeds and searches with that hypothetical answer instead.">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <div className="mono text-[11px] text-slate-400 mb-2">standard retrieval</div>
          <div className="flex flex-col gap-1.5">
            {["query", "embed", "search"].map((s, i) => (
              <div key={s} className="rounded-lg px-3 py-2" style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.28)", opacity: 0, animation: `slideIn 0.4s ease ${i * 0.1}s forwards` }}>
                <span className="mono text-xs text-blue-300">{s}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="mono text-[11px] text-slate-400 mb-2">HyDE</div>
          <div className="flex flex-col gap-1.5">
            {["query", "LLM → hypothetical answer", "embed", "search"].map((s, i) => (
              <div key={s} className="rounded-lg px-3 py-2" style={{
                background: i === 1 ? "rgba(244,114,182,0.14)" : "rgba(139,92,246,0.1)",
                border: `1px solid ${i === 1 ? "rgba(244,114,182,0.4)" : "rgba(139,92,246,0.28)"}`,
                opacity: 0, animation: `slideIn 0.4s ease ${0.4 + i * 0.12}s forwards`,
              }}>
                <span className="mono text-xs" style={{ color: i === 1 ? "#f9a8d4" : "#c4b5fd" }}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="text-xs text-center text-slate-400 mono mt-4">One extra step, highlighted — search with a fake answer instead of the real question.</p>
    </div>
  );
});
