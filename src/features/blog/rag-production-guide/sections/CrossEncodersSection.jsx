import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { EncoderComparisonDiagram } from "../components/EncoderComparisonDiagram";

/* ── CHAPTER 45 — CROSS-ENCODERS ────────────────────────────
   Part VI · Advanced Retrieval · Advanced · 9 min · depends on Ch.6, Ch.44
   Closes Part VI. Math: complexity comparison, no formal derivation. */
export function CrossEncodersSection({ go }) {
  return (
    <>
      <ChapterHeader num="45" part="Part VI — Advanced Retrieval" difficulty="Advanced" time="9 min"
        depends={[{ id: "embeddings", label: "Embeddings" }, { id: "reranking", label: "Re-ranking" }]} go={go} color="#10b981" />
      <h2 id="cross-encoders">Cross-Encoders</h2>

      <LearningGoalCard goals={[
        "Explain the architectural difference between bi-encoders and cross-encoders",
        "Understand why a cross-encoder can't be used for first-pass retrieval over a full index",
        "See why this specific trade-off is exactly what makes the two-stage architecture from Chapter 44 necessary",
      ]} />

      <p>
        Chapter 44 said reranking uses a slower, more accurate model. This chapter is about that model specifically — a <strong>cross-encoder</strong> — and precisely why its accuracy and its unscalability are the same architectural fact, not two separate properties.
      </p>

      <h3>Together, not separately</h3>
      <p>
        Every embedding model since Chapter 6 has been what's formally called a <strong>bi-encoder</strong>: it encodes a query and a document completely independently, each into its own vector, with no knowledge of the other while doing so. That independence is exactly what makes retrieval fast — document vectors get computed once, at index time, and reused unchanged for every future query. A <strong>cross-encoder</strong> throws that independence away on purpose: it feeds the query and a candidate document into one model <em>together</em>, letting it attend across both simultaneously, and outputs a single relevance score. That joint attention is why cross-encoders score relevance more accurately — and why nothing about their output can be precomputed. There's no "document vector" to cache, because the model never sees the document alone.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <EncoderComparisonDiagram />
      </Reveal>

      <p>
        The complexity difference follows directly. A bi-encoder costs one encoding pass per document, done once, ever — querying is then just comparing precomputed vectors. A cross-encoder costs one full model pass per query-document <em>pair</em>, every single time, with nothing reusable across queries. Run it over a million-document index per query and the cost is unaffordable; run it over the 25 candidates a bi-encoder already narrowed things down to, and it's exactly the shape of workload Chapter 44 described.
      </p>

      <CodeBlock
        execution="illustrative"
        filename="cross_encoder.py"
        code={`from sentence_transformers import CrossEncoder

reranker = CrossEncoder("cross-encoder/ms-marco-MiniLM-L-6-v2")

pairs = [(query, c.text) for c in candidates]   # every candidate paired WITH the query
scores = reranker.predict(pairs)                 # one joint forward pass per pair

# compare: a bi-encoder would have encoded each candidate ONCE, at index time,
# with no knowledge of this specific query at all`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: reaching for a cross-encoder as a drop-in replacement for first-pass retrieval over a full index, then being surprised by the latency. The joint-attention mechanism that makes it accurate is the exact same mechanism that makes it impossible to precompute — there's no version of a cross-encoder that scales to millions of documents per query.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"Why can't a cross-encoder be used for first-pass retrieval over a full index?"</strong> Because it scores a query and a document jointly, in one forward pass, with no independent document representation to precompute — every query would require re-running the model against every document in the index, from scratch, which is computationally infeasible at any real scale. Bi-encoders avoid this by encoding documents once, ahead of time.
      </p>

      <Quiz
        question="Which encoder type computes document representations once, in advance, and reuses them for every future query?"
        options={["Cross-encoder", "Bi-encoder", "Neither — both recompute every time"]}
        correct={1}
        explain="A bi-encoder encodes queries and documents completely independently, so a document's vector can be computed once at index time and reused unchanged for every future query. A cross-encoder has no independent document representation to precompute at all."
      />

      <SummaryCard points={[
        "Bi-encoders (Ch.6-17) encode query and document independently — document vectors are precomputed once and reused forever.",
        "Cross-encoders (Ch.44's reranker) encode query and document jointly, which is more accurate and completely unprecomputable.",
        "That trade-off is exactly why reranking is a second stage over a small candidate set, never a replacement for first-pass retrieval.",
      ]} />

      <p>
        That closes Part VI. You now have a full toolkit for making a single retrieval pass sharper: hybrid search, filtering, query rewriting, HyDE, parent and multi-vector indexing, compression, and reranking. Part VII changes the shape of retrieval itself — beyond one pass, sometimes looping, reasoning, and retrieving more than once per query.
      </p>

      <ChapterPrevNext
        prev={{ id: "reranking", title: "Re-ranking" }}
        next={{ id: "graphrag", title: "GraphRAG" }}
        go={go}
      />
    </>
  );
}
