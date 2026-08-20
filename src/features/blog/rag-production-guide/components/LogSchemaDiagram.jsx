import { memo } from "react";

/* Chapter 61's required diagram: the fields worth capturing per RAG request, grouped by which
   pipeline stage produced them — the causal chain a debugger needs intact. */
const FIELDS = [
  { group: "Request", col: "#3b82f6", items: ["query text", "user/tenant id", "timestamp"] },
  { group: "Retrieval", col: "#8b5cf6", items: ["retrieved chunk ids", "similarity scores", "top_k used"] },
  { group: "Prompt", col: "#f472b6", items: ["assembled prompt (or a hash of it)", "template version"] },
  { group: "Generation", col: "#10b981", items: ["final answer", "model + params used", "token counts"] },
];

export const LogSchemaDiagram = memo(function LogSchemaDiagram() {
  return (
    <div className="glass rounded-2xl p-5 my-8 not-prose" role="img"
      aria-label="Log schema grouped by pipeline stage: request fields (query, user id, timestamp), retrieval fields (chunk ids, scores, top_k), prompt fields (assembled prompt, template version), and generation fields (answer, model, token counts).">
      <div className="grid sm:grid-cols-2 gap-3">
        {FIELDS.map((f) => (
          <div key={f.group} className="rounded-xl p-4" style={{ background: `${f.col}12`, border: `1px solid ${f.col}30` }}>
            <div className="mono text-xs font-semibold mb-2" style={{ color: f.col }}>{f.group}</div>
            <ul className="space-y-1">
              {f.items.map((it) => <li key={it} className="text-xs text-slate-400">· {it}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-500 mt-4">Every field here exists to answer one question later: given a bad answer, which stage caused it?</p>
    </div>
  );
});
