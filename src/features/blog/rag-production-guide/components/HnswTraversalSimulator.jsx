import { useState } from "react";
import { LazyMount } from "./LazyMount";
import { Play, RotateCcw } from "lucide-react";

/* Chapter 26's flagship interactive — the required animation, diagram, and "full depth" ANN
   simulator combined into one asset. Three layers, sparsest at top (the entry point) to
   densest at bottom (every point) — the real HNSW property. Clicking "run search" reveals the
   greedy path node by node: hop toward whichever neighbor is closer at the current layer, drop
   a layer when nothing closer is found, repeat until layer 0 lands on the answer. */
const LAYERS = [
  { y: 40, nodes: [{ x: 130, id: "L2-a" }, { x: 200, id: "L2-b" }] },
  { y: 110, nodes: [{ x: 60, id: "L1-a" }, { x: 130, id: "L1-b" }, { x: 190, id: "L1-c" }, { x: 240, id: "L1-d" }] },
  { y: 180, nodes: [
    { x: 30, id: "L0-a" }, { x: 65, id: "L0-b" }, { x: 100, id: "L0-c" }, { x: 130, id: "L0-d" },
    { x: 160, id: "L0-e" }, { x: 190, id: "L0-f" }, { x: 220, id: "L0-g" }, { x: 250, id: "L0-h" },
  ]},
];
const TOTAL_NODES = LAYERS.reduce((n, l) => n + l.nodes.length, 0);
// the hand-authored greedy path: enter at L2-b, hop toward the query, drop layers, land on L0-f
const PATH = ["L2-b", "L2-a", "L1-b", "L1-c", "L0-e", "L0-f"];
const QUERY = { x: 215, y: 165 };

function HnswTraversalSimulatorInner() {
  const [step, setStep] = useState(0); // 0 = not run, 1..PATH.length = revealed so far

  const visited = new Set(PATH.slice(0, step));
  const current = step > 0 ? PATH[step - 1] : null;
  const done = step >= PATH.length;

  return (
    <div className="glass rounded-2xl p-5 my-8 not-prose">
      <div className="flex items-center justify-between mb-3">
        <span className="mono text-xs text-slate-300">HNSW layer traversal</span>
        <div className="flex items-center gap-2">
          <button onClick={() => setStep(0)} className="flex items-center gap-1.5 mono text-xs text-slate-400 hover:text-white transition-colors">
            <RotateCcw className="w-3.5 h-3.5" /> reset
          </button>
          <button onClick={() => setStep((s) => Math.min(PATH.length, s + 1))}
            disabled={done}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white btn-glow disabled:opacity-40"
            style={{ background: "linear-gradient(135deg,#3b82f6,#8b5cf6)" }}>
            <Play className="w-3.5 h-3.5" /> {step === 0 ? "start search" : "next hop"}
          </button>
        </div>
      </div>

      <svg viewBox="0 0 280 210" className="w-full max-w-md mx-auto">
        {LAYERS.map((l, li) => (
          <text key={li} x="4" y={l.y + 4} fill="#64748b" fontSize="9" fontFamily="monospace">L{2 - li}</text>
        ))}
        {/* edges between consecutive PATH nodes, revealed as visited */}
        {PATH.slice(0, Math.max(0, step - 1)).map((id, i) => {
          const next = PATH[i + 1];
          const a = LAYERS.flatMap((l) => l.nodes.map((n) => ({ ...n, y: l.y }))).find((n) => n.id === id);
          const b = LAYERS.flatMap((l) => l.nodes.map((n) => ({ ...n, y: l.y }))).find((n) => n.id === next);
          if (!a || !b) return null;
          return <line key={id} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#818cf8" strokeWidth="2" />;
        })}
        {/* query point */}
        <circle cx={QUERY.x} cy={QUERY.y} r="5" fill="#f472b6" />
        <text x={QUERY.x + 8} y={QUERY.y + 3} fill="#f9a8d4" fontSize="9" fontFamily="monospace">query</text>
        {LAYERS.map((l) => l.nodes.map((n) => {
          const isVisited = visited.has(n.id);
          const isCurrent = n.id === current;
          const isFinal = done && n.id === PATH[PATH.length - 1];
          return (
            <circle key={n.id} cx={n.x} cy={l.y} r={isCurrent || isFinal ? 6 : 4}
              fill={isFinal ? "#34d399" : isVisited ? "#818cf8" : "#334155"}
              style={{ transition: "fill 0.3s, r 0.3s" }} />
          );
        }))}
      </svg>

      <p className="mono text-xs text-slate-400 mt-3">
        {step === 0 && "not started — click \"start search\""}
        {step > 0 && !done && `visited ${step} of ${TOTAL_NODES} nodes so far…`}
        {done && `found the nearest neighbor after visiting only ${PATH.length} of ${TOTAL_NODES} nodes.`}
      </p>
      <p className="text-xs text-slate-500 mt-2">Enter at the top layer's sparse entry point, greedily hop toward whichever neighbor is closer to the query, drop a layer when nothing closer is found — repeat until layer 0 (which holds every point) confirms the answer.</p>
    </div>
  );
}

/* Deferred until near-viewport — see LazyMount.jsx. This widget's mount cost (hooks, event
   handlers, its own rendered DOM) doesn't need to be paid until a reader actually scrolls
   near it; on an 87-chapter page with ~15 of these, mounting them all eagerly measurably
   added to the page's initial DOM size and main-thread work. */
export function HnswTraversalSimulator(props) {
  return (
    <LazyMount minHeight={380}>
      <HnswTraversalSimulatorInner {...props} />
    </LazyMount>
  );
}
