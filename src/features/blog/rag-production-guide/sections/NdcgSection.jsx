import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { MetricCalculator } from "../components/MetricCalculator";

/* ── CHAPTER 71 — NDCG ──────────────────────────────────────
   Part IX · Evaluation · Advanced · 8 min · depends on Ch.70, closes the Ch.68-71 toy-dataset
   arc with all four metrics shown together — this Part's capstone comparison. */
export function NdcgSection({ go }) {
  return (
    <>
      <ChapterHeader num="71" part="Part IX — Evaluation" difficulty="Advanced" time="8 min"
        depends={[{ id: "mrr", label: "MRR" }]} go={go} color="#10b981" />
      <h2 id="ndcg">NDCG</h2>

      <LearningGoalCard goals={[
        "Define Normalized Discounted Cumulative Gain, the most complete metric in this Part",
        "Compute DCG and IDCG on the same running toy dataset used since Chapter 68",
        "See all four retrieval metrics disagree on the exact same ranked list",
      ]} />

      <p>
        Three chapters, three metrics, three different numbers on the exact same five retrieved documents. MRR closed one gap — rewarding early hits — but it only ever looks at the <em>first</em> relevant result. <strong>Normalized Discounted Cumulative Gain</strong> closes the last one: it accounts for every relevant document in the ranked list at once, discounted by how far down it sits.
      </p>

      <h3>Gain, discounted, then normalized</h3>
      <p>
        <strong>DCG</strong> (Discounted Cumulative Gain) sums up a relevance score for every retrieved document, dividing each one by a discount that grows with rank position — a relevant document at rank 1 contributes more than an identical one at rank 5. With binary relevance, that's <code>DCG = Σ relᵢ / log₂(i + 1)</code>. <strong>IDCG</strong> (Ideal DCG) is the best-case DCG you'd get if every relevant document were placed at the very top — the ceiling DCG is measured against. <strong>NDCG</strong> is simply DCG ÷ IDCG, landing between 0 and 1 by construction.
      </p>

      <p>
        The calculator below now shows all four metrics side by side on the same toggleable dataset — watch DCG (and therefore NDCG) respond to <em>where</em> a relevant result sits, not just whether it's present, the way precision and recall don't.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <MetricCalculator metrics={["precision", "recall", "mrr", "ndcg"]} />
      </Reveal>

      <CodeBlock
        execution="runnable"
        filename="ndcg.py"
        code={`import math

def dcg_at_k(relevances, k):
    return sum(rel / math.log2(i + 2) for i, rel in enumerate(relevances[:k]))

def ndcg_at_k(relevances, k):
    dcg = dcg_at_k(relevances, k)
    ideal = sorted(relevances, reverse=True)   # best-case ordering
    idcg = dcg_at_k(ideal, k)
    return dcg / idcg if idcg > 0 else 0.0

relevances = [1, 0, 1, 0, 0]   # binary relevance, same order as D2, D5, D4, D9, D1
print(ndcg_at_k(relevances, k=5))   # -> ~0.92`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: reaching for NDCG by default on every evaluation, even when a simpler metric would communicate the result more clearly to a non-technical stakeholder. NDCG is the most complete of the four — it's also the hardest to explain in one sentence. Match the metric to the audience, not just to technical completeness.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"Why is NDCG considered more complete than precision, recall, or MRR individually?"</strong> It's the only one of the four that accounts for both <em>whether</em> a document is relevant and <em>where</em> it sits in the ranking, across the entire list — not just presence (precision/recall) or the position of a single first hit (MRR). It's the metric that best matches what "a good ranking" actually means intuitively.
      </p>

      <Quiz
        question="On the shared toy dataset used in Chapters 68-71, do all four metrics agree on how good the ranking is?"
        options={[
          "Yes, they always produce the same score for the same data",
          "No — they measure genuinely different things and can disagree even on identical data",
          "Only precision and recall ever agree"
        ]}
        correct={1}
        explain="That disagreement is the entire point of covering four metrics instead of one — precision, recall, MRR, and NDCG each answer a different question about the same ranked list, and no single one of them tells the complete story on its own."
      />

      <SummaryCard points={[
        "NDCG = DCG ÷ IDCG, accounting for both the presence and rank position of every relevant document in the list, not just the first one.",
        "It's the most complete of the four metrics in this Part, and correspondingly the hardest to explain to a non-technical audience.",
        "Across Chapters 68-71, the same five retrieved documents produced four genuinely different numbers — proof no single metric captures retrieval quality alone.",
      ]} />

      <p>
        All four metrics so far evaluate <em>retrieval</em>. None of them say anything about whether the <em>generated answer</em> actually reflects what was retrieved — a system can score perfectly on every metric in this chapter and still generate an unfaithful answer. That's faithfulness, next.
      </p>

      <ChapterPrevNext
        prev={{ id: "mrr", title: "MRR" }}
        next={{ id: "faithfulness", title: "Faithfulness" }}
        go={go}
      />
    </>
  );
}
