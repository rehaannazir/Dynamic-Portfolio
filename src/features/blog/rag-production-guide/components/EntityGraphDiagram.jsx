import { memo } from "react";

/* Chapter 46's required diagram: a small entity-relationship graph with two community clusters
   overlaid — distinguishing graph traversal from vector similarity search visually. */
const NODES = [
  { id: "acme", label: "Acme Corp", x: 50, y: 50, col: "#3b82f6", cluster: "a" },
  { id: "pro", label: "Pro Plan", x: 145, y: 25, col: "#3b82f6", cluster: "a" },
  { id: "cancel", label: "Cancellation", x: 185, y: 85, col: "#8b5cf6", cluster: "a" },
  { id: "vendor", label: "Vendor", x: 75, y: 145, col: "#f472b6", cluster: "b" },
  { id: "refund", label: "Refund", x: 185, y: 170, col: "#f472b6", cluster: "b" },
];
const EDGES = [["acme", "pro"], ["pro", "cancel"], ["cancel", "refund"], ["vendor", "refund"], ["acme", "vendor"]];

export const EntityGraphDiagram = memo(function EntityGraphDiagram() {
  const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));
  return (
    <div className="glass rounded-2xl p-6 my-8 not-prose" role="img"
      aria-label="A small knowledge graph: Acme Corp connects to Pro Plan, which connects to Cancellation policy, which connects to Refund process, which connects to Vendor — two overlapping communities, a product cluster and a billing cluster.">
      <svg viewBox="0 0 280 195" className="w-full max-w-sm mx-auto">
        {EDGES.map(([a, b], i) => {
          const na = byId[a], nb = byId[b];
          return <line key={i} x1={na.x} y1={na.y} x2={nb.x} y2={nb.y} stroke="#475569" strokeWidth="1.5" />;
        })}
        {NODES.map((n) => (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r="6" fill={n.col} />
            <text x={n.x + 9} y={n.y + 3} fill="#cbd5e1" fontSize="9" fontFamily="monospace">{n.label}</text>
          </g>
        ))}
      </svg>
      <div className="flex justify-center gap-5 mt-2">
        <span className="mono text-[11px] flex items-center gap-1.5" style={{ color: "#93c5fd" }}><span className="w-2 h-2 rounded-full inline-block" style={{ background: "#3b82f6" }} /> product community</span>
        <span className="mono text-[11px] flex items-center gap-1.5" style={{ color: "#f9a8d4" }}><span className="w-2 h-2 rounded-full inline-block" style={{ background: "#f472b6" }} /> billing community</span>
      </div>
    </div>
  );
});
