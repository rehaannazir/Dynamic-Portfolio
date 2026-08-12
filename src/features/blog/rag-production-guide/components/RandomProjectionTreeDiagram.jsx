import { memo } from "react";

/* Chapter 27's required diagram + animation: a single random-projection tree splitting space
   with random hyperplanes — simplified relative to HNSW's traversal simulator, matching the
   spec's lighter treatment for this chapter (Annoy's whole pitch is being the simple option). */
export const RandomProjectionTreeDiagram = memo(function RandomProjectionTreeDiagram() {
  return (
    <div className="glass rounded-2xl p-6 my-8 not-prose" role="img"
      aria-label="A random projection tree: each level splits the point set with a random hyperplane, halving the candidate set, until a small leaf group remains. Annoy builds a forest of several such trees.">
      <svg viewBox="0 0 260 150" className="w-full max-w-sm mx-auto">
        {/* level 1 split */}
        <line x1="20" y1="20" x2="240" y2="20" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="4 3" style={{ opacity: 0, animation: "slideIn 0.4s ease 0.1s forwards" }} />
        {/* level 2 splits */}
        <line x1="20" y1="70" x2="120" y2="70" stroke="#8b5cf6" strokeWidth="1.5" strokeDasharray="4 3" style={{ opacity: 0, animation: "slideIn 0.4s ease 0.35s forwards" }} />
        <line x1="140" y1="70" x2="240" y2="70" stroke="#8b5cf6" strokeWidth="1.5" strokeDasharray="4 3" style={{ opacity: 0, animation: "slideIn 0.4s ease 0.35s forwards" }} />
        {/* leaf groups */}
        {[[35,110],[95,110],[155,110],[215,110]].map(([x,y], gi) => (
          <g key={gi} style={{ opacity: 0, animation: `slideIn 0.4s ease ${0.6 + gi * 0.08}s forwards` }}>
            {[0,1,2].map((i) => <circle key={i} cx={x + i * 8 - 8} cy={y + (i % 2) * 8} r="3" fill="#f472b6" />)}
          </g>
        ))}
        <text x="130" y="12" fill="#93c5fd" fontSize="9" fontFamily="monospace" textAnchor="middle">random split 1</text>
        <text x="130" y="62" fill="#c4b5fd" fontSize="9" fontFamily="monospace" textAnchor="middle">random split 2</text>
        <text x="130" y="140" fill="#f9a8d4" fontSize="9" fontFamily="monospace" textAnchor="middle">leaf groups — a query only checks its own group</text>
      </svg>
      <p className="text-xs text-center text-slate-400 mono mt-2">One tree. Annoy builds several with different random splits and combines their results — a forest, not a single tree.</p>
    </div>
  );
});
