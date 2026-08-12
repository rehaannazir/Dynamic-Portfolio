import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { RandomProjectionTreeDiagram } from "../components/RandomProjectionTreeDiagram";

/* ── CHAPTER 27 — ANNOY ─────────────────────────────────────
   Part IV · Indexing Algorithms · Intermediate · 7 min · depends on Ch.26 */
export function AnnoySection({ go }) {
  return (
    <>
      <ChapterHeader num="27" part="Part IV — Indexing Algorithms" difficulty="Intermediate" time="7 min"
        depends={[{ id: "hnsw", label: "HNSW" }]} go={go} color="#f59e0b" />
      <h2 id="annoy">Annoy</h2>

      <LearningGoalCard goals={[
        "Understand Annoy's random-projection tree forest as a structurally different approach from HNSW",
        "Recognize when Annoy's simplicity is genuinely the better engineering call",
        "Know the specific limitation — static indexes — that makes Annoy a poor fit for frequently-updated data",
      ]} />

      <p>
        Not every production system needs HNSW's sophistication. Annoy (Approximate Nearest Neighbors Oh Yeah, originally built at Spotify for music recommendation) takes a much simpler structural approach — and demonstrates a theme worth internalizing: "simpler" is sometimes the right engineering call, not a compromise.
      </p>

      <h3>A forest of random-projection trees</h3>
      <p>
        Annoy builds several binary trees over the same vectors. Each tree is built by repeatedly splitting the point set with a randomly chosen hyperplane — points on one side go left, points on the other go right — until each remaining group is small enough to be a leaf. A query walks down each tree from the root, following whichever side of each split it falls on, landing in a small candidate group per tree. Results across all the trees in the forest are combined, which compensates for any single tree's random split happening to separate two genuinely close points.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <RandomProjectionTreeDiagram />
      </Reveal>

      <CodeBlock
        execution="illustrative"
        filename="annoy_index.py"
        code={`from annoy import AnnoyIndex

d = 768
index = AnnoyIndex(d, "angular")   # angular ≈ cosine distance

for i, vector in enumerate(vectors):
    index.add_item(i, vector)

index.build(n_trees=10)   # more trees = better recall, larger index, slower build
index.save("index.ann")

nearest = index.get_nns_by_vector(query_vector, n=5)
# fast to query, memory-mapped — but the index above is now read-only`}
      />

      <p>
        The trade Annoy makes is explicit: its index is built once and treated as effectively read-only afterward — genuinely static, memory-mapped, and very cheap to load. In exchange for giving up HNSW's ability to insert and delete vectors on the fly, Annoy gets simplicity and a small memory footprint. For a corpus that's rebuilt periodically in batch rather than updated continuously, that's a completely reasonable trade, not a limitation you're stuck fighting.
      </p>

      <Callout icon={X} color="#f59e0b">
        Common mistake: choosing Annoy for a corpus that's updated frequently, where its static-index design becomes a real operational burden — every update means rebuilding the whole index, not inserting one vector.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"What's the key architectural trade-off Annoy makes compared to HNSW?"</strong> Annoy trades HNSW's ability to update the index in place — insert or delete individual vectors — for simplicity and a smaller memory footprint, via a static, memory-mapped forest of random-projection trees. It's the right choice specifically when the index is built once (or rebuilt periodically in batch) and read often, not continuously updated.
      </p>

      <Quiz
        question="Annoy indexes are best suited for data that is updated how often?"
        options={["Continuously, multiple times per second", "Rarely — built once or rebuilt periodically in batch", "It doesn't matter, update frequency is irrelevant"]}
        correct={1}
        explain="Annoy's static, memory-mapped index design means updates require a full rebuild rather than an in-place insert — fine for a corpus refreshed in batch, a real operational cost for one that changes constantly."
      />

      <SummaryCard points={[
        "Annoy builds a forest of random-projection trees — simple to reason about, cheap to load, memory-mapped.",
        "It gives up in-place updates for that simplicity: the index is effectively static once built.",
        "The right choice specifically for read-heavy, rarely-updated corpora — not a lesser HNSW, a different trade entirely.",
      ]} />

      <p>
        The last algorithm in this Part comes from a different lineage — Google's approach, built specifically to optimize the accuracy of the score that matters most for ranking: the inner product itself.
      </p>

      <ChapterPrevNext
        prev={{ id: "hnsw", title: "HNSW" }}
        next={{ id: "scann", title: "ScaNN" }}
        go={go}
      />
    </>
  );
}
