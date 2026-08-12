import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { HybridOverlapDiagram } from "../components/HybridOverlapDiagram";
import { HybridSearchDemo } from "../components/HybridSearchDemo";

/* ── CHAPTER 37 — HYBRID SEARCH ─────────────────────────────
   Part VI · Advanced Retrieval · Advanced · 9 min · opens Part VI, depends on Ch.36 */
export function HybridSearchSection({ go }) {
  return (
    <>
      <ChapterHeader num="37" part="Part VI — Advanced Retrieval" difficulty="Advanced" time="9 min"
        depends={[{ id: "elasticsearch", label: "Elasticsearch" }]} go={go} color="#10b981" />
      <h2 id="hybrid-search">Hybrid Search</h2>

      <LearningGoalCard goals={[
        "Explain concretely why lexical and semantic search fail on different query types",
        "Compute reciprocal rank fusion by hand on two small ranked lists",
        "Know when hybrid search clearly outperforms either method alone",
      ]} />

      <p>
        Parts IV and V spent sixteen chapters making vector search fast and choosing where to run it. This chapter asks a more basic question those chapters quietly assumed away: is vector search alone even the right tool for every query? Chapter 1's answer, from the very first chapter of this book, was no — and it's time to make that concrete.
      </p>

      <h3>Two failure modes, two methods</h3>
      <p>
        Semantic (vector) search fails on queries where the literal string matters — a product SKU, an exact name, an error code. Embeddings are trained to capture meaning, which can actively work against you here: a SKU like "SKU-88420-B" has no "meaning" for an embedding model to latch onto, and it can retrieve semantically-related-but-wrong products instead. Lexical (BM25) search fails the opposite way — on queries phrased differently from how the answer is written, sharing little vocabulary with it. Neither method's failure is a bug to fix; it's an inherent property of what each one is optimized to measure.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <HybridOverlapDiagram />
      </Reveal>

      <h3>Reciprocal rank fusion</h3>
      <p>
        <strong>Reciprocal rank fusion</strong> (RRF) merges two ranked lists into one, without needing their raw scores to be on comparable scales — a real problem, since BM25 scores and cosine similarities aren't directly comparable numbers. Each document gets a score of <code>1 / (k + rank)</code> in each list it appears in (rank starting at 1, <code>k</code> a constant, commonly 60), and its scores from both lists are summed. Worked example: a document ranked 1st by keyword search and 3rd by vector search, with <code>k=60</code>, scores <code>1/61 + 1/63 ≈ 0.0323</code>. A document that only appears in one list still gets credit from that list alone, so genuinely single-method-only findings aren't discarded.
      </p>

      <CodeBlock
        execution="runnable"
        filename="rrf.py"
        code={`def reciprocal_rank_fusion(keyword_results, vector_results, k=60):
    scores = {}
    for rank, doc in enumerate(keyword_results):
        scores[doc] = scores.get(doc, 0) + 1 / (k + rank + 1)
    for rank, doc in enumerate(vector_results):
        scores[doc] = scores.get(doc, 0) + 1 / (k + rank + 1)
    return sorted(scores, key=scores.get, reverse=True)

keyword = ["SKU-88420-B Manual", "Warranty Terms", "Return Policy"]
vector  = ["Product Care Guide", "Warranty Terms", "SKU-88420-B Manual"]
print(reciprocal_rank_fusion(keyword, vector))
# -> merged ranking, no shared score scale required between the two input lists`}
      />

      <p>Try it live below — the hybrid column is computed with the exact formula above, not a canned example.</p>

      <HybridSearchDemo />

      <Callout icon={X} color="#f59e0b">
        Common mistake: assuming vector search alone always beats keyword search because it's "smarter." It doesn't, on a large and predictable category of queries — anything where the exact string is the point, not the meaning behind it.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"Give a concrete query type where BM25 outperforms vector search."</strong> Exact-match lookups — product SKUs, order numbers, error codes, proper names. These have little semantic content for an embedding to latch onto, but BM25 finds them precisely because it matches the literal string, not an approximation of its meaning.
      </p>

      <Quiz
        question="What does RRF (reciprocal rank fusion) stand for and what problem does it solve?"
        options={[
          "Random Result Filtering — removes duplicate results",
          "Reciprocal Rank Fusion — merges two differently-scored ranked lists into one",
          "Retrieval Ranking Framework — a general search architecture pattern",
        ]}
        correct={1}
        explain="RRF merges ranked lists from different retrieval methods using only each document's rank position, not its raw score — which sidesteps the problem that BM25 scores and cosine similarities aren't on comparable scales to begin with."
      />

      <SummaryCard points={[
        "Lexical and semantic search fail on different, predictable query types — neither failure is a bug, it's what each method is built to measure.",
        "Reciprocal rank fusion merges two ranked lists using rank position alone, sidestepping the incomparable-score-scales problem.",
        "Hybrid search isn't a compromise between the two methods — it's genuinely stronger than either alone across a realistic query mix.",
      ]} />

      <p>
        Hybrid search chooses which documents are worth returning at all. The next chapter narrows that further — restricting eligibility before search even runs, using metadata rather than content.
      </p>

      <ChapterPrevNext
        prev={{ id: "elasticsearch", title: "Elasticsearch" }}
        next={{ id: "metadata-filtering", title: "Metadata Filtering" }}
        go={go}
      />
    </>
  );
}
