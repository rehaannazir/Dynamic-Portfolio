import { memo } from "react";

/* Chapter 74's required diagram: hallucination taxonomy — distinguishing sub-types that need
   different fixes, rather than treating "hallucination" as one undifferentiated failure. */
const TYPES = [
  { label: "Fabricated fact", col: "#ef4444", desc: "a claim with no basis anywhere in the context — invented outright" },
  { label: "Unsupported inference", col: "#f59e0b", desc: "a plausible-sounding conclusion the context doesn't actually establish" },
  { label: "Misattributed citation", col: "#8b5cf6", desc: "a real fact, attached to the wrong source or chunk" },
];

export const HallucinationTaxonomyDiagram = memo(function HallucinationTaxonomyDiagram() {
  return (
    <div className="glass rounded-2xl p-5 my-8 not-prose" role="img"
      aria-label="Three hallucination sub-types: fabricated facts with no basis in context, unsupported inferences the context doesn't establish, and misattributed citations where a real fact is linked to the wrong source.">
      <div className="grid sm:grid-cols-3 gap-3">
        {TYPES.map((t) => (
          <div key={t.label} className="rounded-xl p-4" style={{ background: `${t.col}12`, border: `1px solid ${t.col}30` }}>
            <div className="mono text-xs font-semibold mb-1.5" style={{ color: t.col }}>{t.label}</div>
            <p className="text-[11px] text-slate-400">{t.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
});
