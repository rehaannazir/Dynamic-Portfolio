import { memo } from "react";
import { TriangleAlert } from "lucide-react";

/* Chapter 66's required diagram: the attack surface map — untrusted document content flowing
   through retrieval into the prompt, with the injection risk point marked explicitly. */
export const ThreatModelDiagram = memo(function ThreatModelDiagram() {
  return (
    <div className="glass rounded-2xl p-6 my-8 not-prose" role="img"
      aria-label="Threat model: an untrusted document flows through retrieval into the prompt, where a hidden instruction embedded in the document text can be interpreted by the model as a real instruction — the indirect prompt injection risk point.">
      <div className="flex flex-col sm:flex-row items-center gap-2 flex-wrap justify-center">
        <div className="rounded-xl px-4 py-3 text-center" style={{ background: "rgba(148,163,184,0.1)", border: "1px solid rgba(148,163,184,0.3)" }}>
          <div className="text-white font-semibold text-sm">Untrusted document</div>
          <div className="mono text-[11px] text-slate-400 mt-0.5">indexed corpus, possibly attacker-influenced</div>
        </div>
        <span className="text-slate-600" aria-hidden="true">→</span>
        <div className="rounded-xl px-4 py-3 text-center" style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)" }}>
          <div className="text-white font-semibold text-sm">Retrieval</div>
          <div className="mono text-[11px] text-blue-300/80 mt-0.5">Ch.17, content passes through unmodified</div>
        </div>
        <span className="text-slate-600" aria-hidden="true">→</span>
        <div className="rounded-xl px-4 py-3 text-center relative" style={{ background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.5)" }}>
          <div className="flex items-center justify-center gap-1.5">
            <TriangleAlert className="w-3.5 h-3.5 text-red-400" />
            <div className="text-white font-semibold text-sm">Prompt</div>
          </div>
          <div className="mono text-[11px] text-red-300 mt-0.5">risk point — a hidden instruction here can be read as a real one</div>
        </div>
        <span className="text-slate-600" aria-hidden="true">→</span>
        <div className="rounded-xl px-4 py-3 text-center" style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.3)" }}>
          <div className="text-white font-semibold text-sm">Model</div>
          <div className="mono text-[11px] text-violet-300/80 mt-0.5">may act on the injected instruction</div>
        </div>
      </div>
    </div>
  );
});
