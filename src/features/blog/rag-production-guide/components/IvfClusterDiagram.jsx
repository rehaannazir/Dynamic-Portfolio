import { memo } from "react";

/* Chapter 23's required diagram + animation, combined: vector space partitioned into clusters
   (Voronoi cells), with a query only searching the nearest cluster(s) — nprobe made visible.
   No interactivity per spec (unlike the ANN simulator in Ch.12) — a clean, auto-revealing
   illustration of the same idea, one level more specific. */
const CLUSTERS = [
  { cx: 60, cy: 55, col: "#475569", pts: [[50,45],[68,60],[45,65],[72,42]] },
  { cx: 190, cy: 45, col: "#475569", pts: [[178,35],[200,55],[205,32]] },
  { cx: 60, cy: 175, col: "#475569", pts: [[48,165],[72,182],[55,190]] },
  { cx: 195, cy: 165, col: "#3b82f6", pts: [[185,150],[205,175],[190,180],[210,155]] }, // searched
  { cx: 130, cy: 110, col: "#8b5cf6", pts: [[118,100],[140,118],[122,120],[138,98]] },  // searched
];
const QUERY = { x: 165, y: 130 };

export const IvfClusterDiagram = memo(function IvfClusterDiagram() {
  return (
    <div className="glass rounded-2xl p-6 my-8 not-prose" role="img"
      aria-label="Vector space partitioned into five clusters. A query point only searches the two nearest clusters (nprobe=2, highlighted), leaving the other three unchecked.">
      <svg viewBox="0 0 260 220" className="w-full max-w-sm mx-auto">
        {CLUSTERS.map((c, ci) => (
          <g key={ci} style={{ opacity: 0, animation: `slideIn 0.5s ease ${ci * 0.12}s forwards` }}>
            <circle cx={c.cx} cy={c.cy} r="34" fill={c.col} opacity="0.08" stroke={c.col} strokeWidth="1" strokeDasharray="3 3" />
            {c.pts.map(([x, y], pi) => <circle key={pi} cx={x} cy={y} r="3" fill={c.col} />)}
          </g>
        ))}
        <circle cx={QUERY.x} cy={QUERY.y} r="5" fill="#f472b6" style={{ opacity: 0, animation: "slideIn 0.5s ease 0.7s forwards" }} />
        <text x={QUERY.x + 8} y={QUERY.y + 3} fill="#f9a8d4" fontSize="10" fontFamily="monospace" style={{ opacity: 0, animation: "slideIn 0.5s ease 0.8s forwards" }}>query</text>
      </svg>
      <p className="text-xs text-center text-slate-400 mono mt-2">Grey clusters: never touched. Colored clusters: the only ones searched — this is <code>nprobe = 2</code>.</p>
    </div>
  );
});
