import { memo } from "react";

/* Chapter 37's required diagram: overlap of keyword-only and vector-only result sets — the
   visual justification for hybrid search before the RRF math and live demo. */
export const HybridOverlapDiagram = memo(function HybridOverlapDiagram() {
  return (
    <div className="glass rounded-2xl p-6 my-8 not-prose" role="img"
      aria-label="Venn diagram of keyword search hits and vector search hits overlapping partially — some documents found by both, many found by only one method.">
      <svg viewBox="0 0 260 150" className="w-full max-w-sm mx-auto">
        <circle cx="105" cy="75" r="60" fill="#3b82f6" opacity="0.18" stroke="#3b82f6" strokeWidth="1.5" />
        <circle cx="165" cy="75" r="60" fill="#8b5cf6" opacity="0.18" stroke="#8b5cf6" strokeWidth="1.5" />
        <text x="65" y="45" fill="#93c5fd" fontSize="10" fontFamily="monospace">keyword hits</text>
        <text x="175" y="45" fill="#c4b5fd" fontSize="10" fontFamily="monospace">vector hits</text>
        <text x="118" y="80" fill="#e2e8f0" fontSize="9" fontFamily="monospace" textAnchor="middle">both</text>
      </svg>
      <p className="text-xs text-center text-slate-400 mono mt-2">Exact-term queries live in the blue-only region. Meaning-based queries with no shared vocabulary live in the violet-only region. Hybrid search covers both.</p>
    </div>
  );
});
