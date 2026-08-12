import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { OpqErrorDiagram } from "../components/OpqErrorDiagram";

/* ── CHAPTER 25 — OPQ ───────────────────────────────────────
   Part IV · Indexing Algorithms · Advanced · 8 min · depends on Ch.24
   No code required per spec — conceptual refinement of PQ. */
export function OpqSection({ go }) {
  return (
    <>
      <ChapterHeader num="25" part="Part IV — Indexing Algorithms" difficulty="Advanced" time="8 min"
        depends={[{ id: "pq", label: "PQ" }]} go={go} color="#f59e0b" />
      <h2 id="opq">OPQ</h2>

      <LearningGoalCard goals={[
        "Understand what optimized product quantization adds on top of plain PQ",
        "Explain why rotating the space before splitting it reduces reconstruction error",
        "Recognize the field's iterative-refinement pattern this chapter is an example of",
      ]} />

      <p>
        Chapter 24 split a vector into subspaces and quantized each one independently. That split was arbitrary — the first 128 dimensions, the next 128, and so on, with no regard for whether that particular cut aligns well with how the data is actually distributed. <strong>Optimized product quantization</strong> (OPQ) asks a simple follow-up question: what if the space were rotated first, so the cuts land somewhere better?
      </p>

      <h3>Rotate, then split</h3>
      <p>
        OPQ learns a rotation of the vector space — applied before PQ's subspace split — chosen specifically to minimize the total reconstruction error across all subspaces once quantized. Intuitively: PQ's arbitrary cuts can leave one subspace carrying most of the data's real variation while another carries almost none, wasting that subspace's limited codebook on distinguishing very little. A good rotation spreads the variation more evenly across subspaces first, so each one's codebook has a genuinely useful job to do.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <OpqErrorDiagram />
      </Reveal>

      <p>
        This costs more at index-build time — learning the rotation is extra work PQ doesn't do — and it's a pattern worth noticing on its own: a lot of progress in this field looks exactly like this, a well-understood technique gaining one deliberate, well-motivated refinement rather than being replaced outright. You'll see the same shape again later in this book.
      </p>

      <Callout icon={X} color="#f59e0b">
        Common mistake: reaching for OPQ by default instead of first confirming plain PQ's reconstruction error is actually hurting retrieval quality on your specific data. The rotation step adds real index-build cost — worth paying when it measurably helps, not as an automatic upgrade.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"What does OPQ add on top of standard PQ, and when is that improvement worth the extra build cost?"</strong> OPQ learns a rotation of the vector space, applied before the subspace split, chosen to minimize total quantization error. It's worth the extra build-time cost when PQ's reconstruction error is measurably hurting retrieval quality — for a corpus where plain PQ already performs well, the added complexity may not pay for itself.
      </p>

      <Quiz
        question="OPQ improves on PQ by doing what before quantization?"
        options={["Deleting outlier vectors", "Rotating the vector space to reduce reconstruction error", "Increasing the number of clusters"]}
        correct={1}
        explain="OPQ's one addition to plain PQ is a learned rotation applied before the subspace split — chosen specifically to spread the data's variation more evenly across subspaces, which lowers the total reconstruction error after quantization."
      />

      <SummaryCard points={[
        "OPQ adds exactly one step to PQ: a learned rotation applied before splitting the space into subspaces.",
        "That rotation spreads the data's real variation more evenly across subspaces, reducing total reconstruction error.",
        "It's a textbook example of this field's common pattern — a well-understood technique refined with one targeted improvement, not replaced.",
      ]} />

      <p>
        IVF and PQ both work by changing how the <em>data</em> is organized or represented. The next algorithm takes a structurally different approach entirely — building a navigable graph over the vectors themselves, and it's the one most modern vector databases actually default to.
      </p>

      <ChapterPrevNext
        prev={{ id: "pq", title: "PQ" }}
        next={{ id: "hnsw", title: "HNSW" }}
        go={go}
      />
    </>
  );
}
