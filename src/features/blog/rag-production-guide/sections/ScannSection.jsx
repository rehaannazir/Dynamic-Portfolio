import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { PartIvComparisonMatrix } from "../components/PartIvComparisonMatrix";

/* ── CHAPTER 28 — SCANN ─────────────────────────────────────
   Part IV · Indexing Algorithms · Advanced · 8 min · depends on Ch.27
   Closes Part IV with the full comparison matrix. */
export function ScannSection({ go }) {
  return (
    <>
      <ChapterHeader num="28" part="Part IV — Indexing Algorithms" difficulty="Advanced" time="8 min"
        depends={[{ id: "annoy", label: "Annoy" }]} go={go} color="#f59e0b" />
      <h2 id="scann">ScaNN</h2>

      <LearningGoalCard goals={[
        "Understand ScaNN's anisotropic quantization and how it differs from standard PQ",
        "Recognize the score-aware idea underneath it: not all quantization error matters equally",
        "Place every algorithm in this Part on one comparison, and reason about the trade-offs directly",
      ]} />

      <p>
        This closing chapter of Part IV is both a specific algorithm and a demonstration that the field is still actively refining these fundamentals. ScaNN (Scalable Nearest Neighbors), from Google, was built around one specific insight: not all quantization error is equally harmful, and PQ's standard approach (Chapter 24) doesn't know the difference.
      </p>

      <h3>Anisotropic quantization — error that knows what it's for</h3>
      <p>
        Standard PQ minimizes <em>reconstruction</em> error — how far each compressed vector drifts from its original, treated as equally bad in every direction. ScaNN's anisotropic quantization instead weights error by how much it would actually distort the final ranking score. Intuitively: some quantization error barely changes a vector's rank relative to a query; other error, even if numerically small, can flip which of two close candidates ranks higher. ScaNN's codebooks are learned to minimize the second kind specifically, since that's the error that actually causes a wrong search result — not just a numerically imprecise stored vector.
      </p>

      <CodeBlock
        execution="illustrative"
        filename="scann_benchmark.py"
        note="conceptual — a real benchmark needs a real dataset and ground-truth neighbors"
        code={`import scann

searcher = (
    scann.scann_ops_pybind.builder(vectors, 10, "dot_product")
    .tree(num_leaves=2000, num_leaves_to_search=100)   # IVF-style clustering, Ch.23
    .score_ah(2, anisotropic_quantization_threshold=0.2)  # anisotropic PQ, this chapter
    .reorder(100)                                          # rerank top candidates exactly
    .build()
)
neighbors, distances = searcher.search_batched(queries)
# ScaNN typically combines several Part IV ideas: clustering, quantization, and exact reordering`}
      />

      <Reveal variant="blur" duration={0.7}>
        <PartIvComparisonMatrix />
      </Reveal>

      <Callout icon={X} color="#f59e0b">
        Common mistake: picking an indexing algorithm by reputation or popularity rather than by which specific axis — speed, memory, recall tunability, or update frequency — actually constrains your use case. Every algorithm in this Part is a different, defensible bet; none of them is universally "best."
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"How does ScaNN's quantization approach differ from standard PQ, and why does that matter for inner-product ranking specifically?"</strong> ScaNN weights quantization error by its effect on the actual ranking score rather than treating all reconstruction error equally, which matters because a search system cares about getting the <em>order</em> of results right — error that flips a close ranking is far more costly than error that doesn't change which result comes out on top, even if both are numerically similar in magnitude.
      </p>

      <Quiz
        question="Match the core idea to the algorithm: which one specifically optimizes quantization error for its effect on ranking, not just reconstruction accuracy?"
        options={["IVF", "Annoy", "ScaNN"]}
        correct={2}
        explain="ScaNN's anisotropic quantization is exactly this: it weights error by how much it would distort the final ranking, not just by raw reconstruction distance — a refinement on top of the quantization ideas Chapters 24-25 introduced."
      />

      <SummaryCard points={[
        "ScaNN's anisotropic quantization minimizes ranking-relevant error specifically, not just raw reconstruction error — a refinement on PQ's idea.",
        "Real ScaNN usage typically combines several of this Part's ideas together: clustering, quantization, and exact reordering of top candidates.",
        "Every algorithm in Part IV solves Chapter 11/12's dimensionality-and-scale problem with a different structural bet — the right choice is always constraint-dependent, never universal.",
      ]} />

      <p>
        That closes Part IV. You understand what's actually happening inside every vector database's search call. Part V is the buyer's guide to the products built around these algorithms — starting with the simplest one to get running locally.
      </p>

      <ChapterPrevNext
        prev={{ id: "annoy", title: "Annoy" }}
        next={{ id: "chroma", title: "Chroma" }}
        go={go}
      />
    </>
  );
}
