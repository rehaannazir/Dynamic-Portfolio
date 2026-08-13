import { Lightbulb } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { TwoStageFunnelDiagram } from "../components/TwoStageFunnelDiagram";
import { RerankingSandbox } from "../components/RerankingSandbox";

/* ── CHAPTER 44 — RE-RANKING ────────────────────────────────
   Part VI · Advanced Retrieval · Advanced · 10 min · depends on Ch.8, Ch.17 */
export function RerankingSection({ go }) {
  return (
    <>
      <ChapterHeader num="44" part="Part VI — Advanced Retrieval" difficulty="Advanced" time="10 min"
        depends={[{ id: "cosine-similarity", label: "Cosine Similarity" }, { id: "retrieval", label: "Retrieval" }]} go={go} color="#10b981" />
      <h2 id="reranking">Re-ranking</h2>

      <LearningGoalCard goals={[
        "Explain the two-stage retrieval architecture: cheap-and-wide, then expensive-and-narrow",
        "Understand why a system would use a slow model at all if a fast one already ranked the results",
        "Watch reranking change a real ranking, live",
      ]} />

      <p>
        Chapter 17's retrieval is fast precisely because it's approximate and cheap — Chapter 12's ANN trade-off applied to every query. That speed has a cost: embedding similarity alone frequently ranks a document that merely shares vocabulary with the query above one that actually answers it. Re-ranking accepts that the first pass is imprecise on purpose, then spends real compute fixing the ordering on a much smaller set.
      </p>

      <h3>Two stages, two different jobs</h3>
      <p>
        Stage one — everything covered through Chapter 17 — retrieves a wide net of candidates (say, the top 25) as cheaply as possible, optimizing for <strong>recall</strong>: don't miss the right answer. Stage two runs a slower, more accurate model — typically a cross-encoder, covered in full next chapter — over just those 25 candidates, optimizing for <strong>precision</strong>: put the right answer first. Running that expensive model over the entire index would be far too slow; running it over 25 already-plausible candidates is fast enough for a live request.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <TwoStageFunnelDiagram />
      </Reveal>

      <h3>See it change a real ranking</h3>
      <p>
        Below is a fixed set of candidates for the query "cancel my subscription." Toggle the reranker and watch the order actually change — first-pass similarity favors surface word overlap; reranking favors what the query is actually asking.
      </p>

      <RerankingSandbox />

      <CodeBlock
        execution="illustrative"
        filename="rerank.py"
        code={`def retrieve_and_rerank(query, wide_k=25, final_k=5):
    candidates = vector_store.query(embed(query), top_k=wide_k)      # Ch.17 — cheap, wide
    scored = [
        (c, cross_encoder.score(query, c.text))                       # Ch.45 — expensive, precise
        for c in candidates
    ]
    scored.sort(key=lambda pair: pair[1], reverse=True)
    return [c for c, score in scored[:final_k]]`}
      />

      <Callout icon={Lightbulb} color="#8b5cf6">
        Expert tip: reranking is one of the single highest-return additions to a mediocre RAG pipeline. It doesn't require touching your index, your chunking, or your embedding model — it's a stage you can bolt on and measure independently, which makes it one of the first things worth trying when retrieval quality plateaus.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"Why use a cheap retriever followed by an expensive reranker instead of just using the expensive model for everything?"</strong> Running the expensive, high-precision model over an entire multi-million-vector index is computationally infeasible at query time. The cheap first pass narrows the field to a small, plausible candidate set fast; the expensive second pass then only has to do its precise work on that much smaller set, which is affordable.
      </p>

      <Quiz
        question="In the two-stage retrieval architecture, which stage optimizes for recall and which for precision?"
        options={[
          "First stage optimizes precision; second stage optimizes recall",
          "First stage optimizes recall; second stage optimizes precision",
          "Both stages optimize for the same thing",
        ]}
        correct={1}
        explain="Stage one (retrieval) casts a wide, cheap net to avoid missing the right answer — recall. Stage two (reranking) then spends more compute getting the order right within that already-narrowed set — precision."
      />

      <SummaryCard points={[
        "Reranking is a second stage: a slow, precise model reorders a small candidate set the fast first-pass retriever already narrowed down.",
        "The two stages optimize for different things — recall first, precision second — which is why neither replaces the other.",
        "It's a bolt-on improvement that doesn't require touching chunking, embeddings, or the index, making it high-value to test early.",
      ]} />

      <p>
        The model that actually does the reranking deserves its own chapter — what makes it slower, and precisely why that's the trade-off worth making.
      </p>

      <ChapterPrevNext
        prev={{ id: "context-compression", title: "Context Compression" }}
        next={{ id: "cross-encoders", title: "Cross-Encoders" }}
        go={go}
      />
    </>
  );
}
