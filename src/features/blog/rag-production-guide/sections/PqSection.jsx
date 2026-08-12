import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { PqCompressionDiagram } from "../components/PqCompressionDiagram";

/* ── CHAPTER 24 — PQ (PRODUCT QUANTIZATION) ────────────────
   Part IV · Indexing Algorithms · Advanced · 9 min · depends on Ch.23 */
export function PqSection({ go }) {
  return (
    <>
      <ChapterHeader num="24" part="Part IV — Indexing Algorithms" difficulty="Advanced" time="9 min"
        depends={[{ id: "ivf", label: "IVF" }]} go={go} color="#f59e0b" />
      <h2 id="pq">PQ</h2>

      <LearningGoalCard goals={[
        "Explain how product quantization compresses a vector into a compact set of codebook indices",
        "Understand what PQ trades away, and why that trade is acceptable at scale",
        "Recognize why PQ is what makes billion-vector indexes fit in memory at all",
      ]} />

      <p>
        IVF (Chapter 23) reduces how many vectors get compared per query. It does nothing about how much memory each vector takes up — every vector inside a searched cluster is still stored and compared at full precision. <strong>Product quantization</strong> (PQ) attacks that other cost directly: it shrinks the vectors themselves.
      </p>

      <h3>Split, then compress each piece</h3>
      <p>
        PQ splits each vector into several smaller subspaces — a 768-dimensional vector might split into 6 chunks of 128 dimensions each. For each subspace, a small codebook of representative values is learned in advance (via clustering, similar in spirit to IVF's cluster centers). Instead of storing the original 128 floats for each chunk, PQ stores just the index of the nearest codebook entry — a single small integer. Do this for every subspace, and a vector that took 3,072 bytes in full precision can shrink to a handful of bytes.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <PqCompressionDiagram />
      </Reveal>

      <CodeBlock
        execution="illustrative"
        filename="pq_compression.py"
        code={`import faiss
import numpy as np

d = 768
m = 6          # number of subspaces
bits = 8       # bits per subspace code (256 codebook entries)

pq_index = faiss.IndexPQ(d, m, bits)
vectors = np.random.rand(100_000, d).astype("float32")
pq_index.train(vectors)
pq_index.add(vectors)

# memory footprint, roughly:
full_precision_mb = vectors.nbytes / 1e6
compressed_mb = (100_000 * m * bits / 8) / 1e6
print(f"full: {full_precision_mb:.0f}MB  compressed: {compressed_mb:.1f}MB")
# a dramatic reduction — at the cost of some reconstruction error`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: assuming PQ compression is lossless. It isn't — replacing each subspace's real values with the nearest codebook entry introduces reconstruction error by design. That error is the actual trade being made: PQ is a controlled, usually small accuracy loss in exchange for a large, often necessary, memory reduction.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"What does product quantization trade away, and why is that an acceptable trade at scale?"</strong> It trades exact vector precision for memory — each subspace is replaced by the nearest of a small set of codebook values, introducing reconstruction error. At billion-vector scale, storing full-precision vectors can be physically infeasible in memory; a small, controllable accuracy loss that makes the index fit at all is usually the better trade than not being able to run the index in the first place.
      </p>

      <Quiz
        question="Product quantization primarily optimizes for which resource?"
        options={["Memory", "Network bandwidth", "Disk I/O only"]}
        correct={0}
        explain="PQ's whole purpose is shrinking how much memory each vector occupies, by replacing full-precision subspace values with compact codebook indices — with a secondary speed benefit from comparing small codes instead of full vectors."
      />

      <SummaryCard points={[
        "PQ splits each vector into subspaces and replaces each one with the index of its nearest codebook entry — a compact, lossy compression.",
        "The trade is explicit: reconstruction error in exchange for a dramatic memory reduction, often 100x or more.",
        "This is what makes billion-vector indexes fit in memory at all — without it, full-precision storage at that scale is often not physically feasible.",
      ]} />

      <p>
        PQ's compression can be tuned further by changing <em>how</em> the space gets split before quantizing it — which is exactly what its optimized successor does.
      </p>

      <ChapterPrevNext
        prev={{ id: "ivf", title: "IVF" }}
        next={{ id: "opq", title: "OPQ" }}
        go={go}
      />
    </>
  );
}
