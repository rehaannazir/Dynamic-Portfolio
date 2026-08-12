import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { FaissTaxonomyDiagram } from "../components/FaissTaxonomyDiagram";

/* ── CHAPTER 22 — FAISS ─────────────────────────────────────
   Part IV · Indexing Algorithms · Intermediate · 9 min · depends on Ch.21 */
export function FaissSection({ go }) {
  return (
    <>
      <ChapterHeader num="22" part="Part IV — Indexing Algorithms" difficulty="Intermediate" time="9 min"
        depends={[{ id: "flat-search", label: "Flat Search" }]} go={go} color="#f59e0b" />
      <h2 id="faiss">FAISS</h2>

      <LearningGoalCard goals={[
        "Understand FAISS as a library containing several index types, not one algorithm",
        "Know what distinguishes its index types at a glance, before studying each in depth",
        "Recognize where FAISS fits relative to the named vector database products covered later",
      ]} />

      <p>
        Before going chapter by chapter through specific indexing algorithms, it's worth orienting on the toolkit most of them were popularized through. FAISS (Facebook AI Similarity Search) isn't itself an algorithm — it's a library that implements several, and understanding that distinction now prevents a common confusion later in this Part.
      </p>

      <h3>A toolbox, not a single algorithm</h3>
      <p>
        FAISS exposes flat (exact) search, IVF-based clustering, PQ/OPQ compression, and HNSW graph-based search — each as a distinct index type you choose between, often combined (IVF+PQ is an extremely common production pairing: cluster first, compress what's stored in each cluster). Every chapter through the rest of this Part covers one of these index types in depth; FAISS is the library many of them were first popularized through, and it supports GPU acceleration for the index types that benefit from it.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <FaissTaxonomyDiagram />
      </Reveal>

      <CodeBlock
        execution="illustrative"
        filename="faiss_index_types.py"
        note="conceptual — illustrates the taxonomy, not a full working benchmark"
        code={`import faiss

d = 768  # embedding dimensionality

flat_index = faiss.IndexFlatL2(d)                      # Ch.21 — exact
ivf_index  = faiss.IndexIVFFlat(flat_index, d, 100)     # Ch.23 — 100 clusters
pq_index   = faiss.IndexPQ(d, 8, 8)                     # Ch.24 — compressed
hnsw_index = faiss.IndexHNSWFlat(d, 32)                 # Ch.26 — graph-based

# The same underlying vectors, four different structural bets on
# how to avoid checking every one of them at query time.`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: treating "FAISS" as itself an algorithm choice — saying "we use FAISS" doesn't specify how search actually happens. The real decision is which index type inside FAISS you're using, and that decision has the same trade-offs whether you access it through FAISS directly or through a managed vector database that uses FAISS (or something similar) internally.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"Is FAISS an algorithm or a library? What's the practical difference for someone choosing an index?"</strong> It's a library containing multiple index algorithms. The practical difference: "should we use FAISS" is the wrong question — the real decision is which index type (flat, IVF, PQ, HNSW, or a combination) fits your corpus size, latency budget, and memory constraints, each covered individually in the chapters ahead.
      </p>

      <Quiz
        question="FAISS supports which of the following?"
        options={["CPU-only execution", "GPU acceleration for supported index types", "Neither — it's a cloud-only managed service"]}
        correct={1}
        explain="FAISS runs on CPU and also supports GPU acceleration for index types that benefit from it — a real factor in production throughput at large index sizes, and one more reason it isn't accurately described as a single algorithm."
      />

      <SummaryCard points={[
        "FAISS is a library containing several distinct index types — flat, IVF, PQ/OPQ, HNSW — not a single algorithm.",
        "Real production systems often combine index types (IVF+PQ is common) rather than picking exactly one in isolation.",
        "\"We use FAISS\" doesn't specify a search strategy — the index type chosen inside it is the actual decision that matters.",
      ]} />

      <p>
        With the taxonomy in view, it's time to go through each branch properly, starting with the first genuinely approximate algorithm in this book: partitioning the vector space into clusters so a query only has to search the ones most likely to contain the answer.
      </p>

      <ChapterPrevNext
        prev={{ id: "flat-search", title: "Flat Search" }}
        next={{ id: "ivf", title: "IVF" }}
        go={go}
      />
    </>
  );
}
