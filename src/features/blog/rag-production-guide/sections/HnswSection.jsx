import { Lightbulb, X } from "lucide-react";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { HnswTraversalSimulator } from "../components/HnswTraversalSimulator";

/* ── CHAPTER 26 — HNSW ──────────────────────────────────────
   Part IV · Indexing Algorithms · Advanced · 11 min · depends on Ch.25
   Flagship chapter — the algorithm most modern vector databases default to. */
export function HnswSection({ go }) {
  return (
    <>
      <ChapterHeader num="26" part="Part IV — Indexing Algorithms" difficulty="Advanced" time="11 min"
        depends={[{ id: "opq", label: "OPQ" }]} go={go} color="#f59e0b" />
      <h2 id="hnsw">HNSW</h2>

      <LearningGoalCard goals={[
        "Explain how HNSW's layered graph structure lets a search avoid checking most of the index",
        "Distinguish the ef_construction and ef_search parameters and what each one tunes",
        "Recognize why this specific algorithm underlies most modern vector databases",
      ]} />

      <p>
        IVF clusters. PQ compresses. HNSW (Hierarchical Navigable Small World) takes a structurally different approach: instead of partitioning or shrinking the data, it builds a graph over the vectors and searches by walking it. This is, today, the closest thing to a default — most of the named vector databases covered later in this book use HNSW or a close variant as their primary index.
      </p>

      <h3>Layers, sparse at the top</h3>
      <p>
        HNSW builds several layers of a graph over the same set of vectors. The bottom layer, layer 0, contains every point, densely connected to its nearest neighbors. Each layer above it contains a shrinking subset — layer 1 has far fewer points than layer 0, layer 2 fewer still — with the very top layer holding just a handful of points, one of which serves as the fixed entry point for every search.
      </p>
      <p>
        A search starts at that single entry point, at the top. At each layer, it greedily hops to whichever connected neighbor is closer to the query than the current node — a small, local, cheap comparison, not a global one. When no neighbor at the current layer improves on the current position, the search drops down one layer and repeats, using the same node as its starting point. By the time it reaches layer 0, it's already extremely close to the true answer, and only a small local search on the densest layer is needed to confirm it.
      </p>

      <HnswTraversalSimulator />

      <h3>Two parameters, two very different jobs</h3>
      <p>
        <code>ef_construction</code> controls how thoroughly the graph's connections are built at index time — higher values produce a better-connected, higher-quality graph, at the cost of slower index building. <code>ef_search</code> controls how wide the search explores at query time — higher values check more candidates per hop, trading query speed for recall. They are frequently confused because they sound similar; conflating them means tuning the wrong one when a query's recall isn't where you want it.
      </p>

      <CodeBlock
        execution="runnable"
        filename="hnsw_index.py"
        code={`import faiss
import numpy as np

d = 768
M = 32  # connections per node — build-time graph density

index = faiss.IndexHNSWFlat(d, M)
index.hnsw.efConstruction = 200   # build-time search width — higher = better graph, slower build
index.hnsw.efSearch = 64          # query-time search width — higher = better recall, slower query

vectors = np.random.rand(100_000, d).astype("float32")
index.add(vectors)

D, I = index.search(np.random.rand(1, d).astype("float32"), k=5)
# raise efSearch first if recall is low — it's the cheaper knob to retune without rebuilding`}
      />

      <Callout icon={Lightbulb} color="#8b5cf6">
        Expert tip: <code>ef_search</code> is the single highest-leverage, lowest-cost tuning knob most engineers under-use. Unlike <code>ef_construction</code>, changing it doesn't require rebuilding the index — it's adjustable per query, making it the first thing worth testing when recall is disappointing.
      </Callout>

      <Callout icon={X} color="#f59e0b">
        Common mistake: confusing <code>ef_construction</code> (a one-time, build-time setting) with <code>ef_search</code> (a per-query, runtime setting), and tuning the wrong one when trying to fix a live recall problem — <code>ef_construction</code> requires rebuilding the entire index to change; <code>ef_search</code> doesn't.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"Explain how HNSW's layered structure lets it avoid checking most of the index."</strong> Search starts at a single entry point on the sparsest top layer and greedily walks toward the query, dropping down a layer whenever no closer neighbor remains at the current one. Each hop is a small, local comparison against a handful of connected neighbors, not a global scan — by the time the search reaches the densest bottom layer, it's already near the answer, so only a small local search is needed there too.
      </p>

      <Quiz
        question="Which HNSW parameter controls query-time search quality and speed?"
        options={["ef_construction", "ef_search", "M (connections per node)"]}
        correct={1}
        explain="ef_search controls how widely a query explores candidates at search time, tunable per query without rebuilding the index. ef_construction and M both affect the graph's structure at build time instead."
      />

      <SummaryCard points={[
        "HNSW builds a multi-layer graph, sparse at the top, dense at the bottom (layer 0 holds every point).",
        "Search walks greedily from a fixed top-layer entry point, dropping a layer whenever no closer neighbor remains — roughly logarithmic in cost.",
        "ef_construction (build-time) and ef_search (query-time, cheaply adjustable) are different knobs — confusing them wastes tuning effort.",
      ]} />

      <p>
        HNSW is graph-based. The next two algorithms take yet another structural approach, starting with a tree-based method built specifically for simplicity and a small memory footprint.
      </p>

      <ChapterPrevNext
        prev={{ id: "opq", title: "OPQ" }}
        next={{ id: "annoy", title: "Annoy" }}
        go={go}
      />
    </>
  );
}
