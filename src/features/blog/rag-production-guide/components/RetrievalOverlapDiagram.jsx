import { memo } from "react";

/* Shared by Chapters 68 and 69: retrieved-set vs relevant-set as overlapping circles, using
   the same 5-retrieved/3-relevant/2-overlap numbers as MetricCalculator's default state, so
   the diagram and the interactive tool tell the same story. `emphasize` shades which set the
   current chapter's metric is actually about. */
export const RetrievalOverlapDiagram = memo(function RetrievalOverlapDiagram({ emphasize }) {
  return (
    <div className="glass rounded-2xl p-6 my-8 not-prose" role="img"
      aria-label={`Two overlapping sets: 5 retrieved documents and 3 relevant documents, with 2 in the overlap. ${emphasize === "precision" ? "Precision asks what fraction of retrieved is relevant." : "Recall asks what fraction of relevant was retrieved."}`}>
      <svg viewBox="0 0 260 160" className="w-full max-w-sm mx-auto">
        <circle cx="105" cy="80" r="70" fill={emphasize === "precision" ? "rgba(59,130,246,0.22)" : "rgba(59,130,246,0.1)"} stroke="#3b82f6" strokeWidth="1.5" />
        <circle cx="165" cy="80" r="50" fill={emphasize === "recall" ? "rgba(16,185,129,0.22)" : "rgba(16,185,129,0.1)"} stroke="#10b981" strokeWidth="1.5" />
        <text x="55" y="45" fill="#93c5fd" fontSize="11" fontFamily="monospace">retrieved (5)</text>
        <text x="185" y="45" fill="#6ee7b7" fontSize="11" fontFamily="monospace">relevant (3)</text>
        <text x="138" y="84" fill="#fef3c7" fontSize="13" fontFamily="monospace" textAnchor="middle">2</text>
      </svg>
      <p className="text-xs text-center text-slate-400 mono mt-2">
        {emphasize === "precision" ? "Precision: 2 relevant ÷ 5 retrieved = 0.40" : "Recall: 2 relevant retrieved ÷ 3 total relevant = 0.67"}
      </p>
    </div>
  );
});
