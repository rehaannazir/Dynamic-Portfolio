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

/* ── CHAPTER 70 — MRR ───────────────────────────────────────
   Part IX · Evaluation · Advanced · 7 min · depends on Ch.68, Ch.69, same running toy dataset */
export function MrrSection({ go }) {
  return (
    <>
      <ChapterHeader num="70" part="Part IX — Evaluation" difficulty="Advanced" time="7 min"
        depends={[{ id: "precision", label: "Precision" }, { id: "recall", label: "Recall" }]} go={go} color="#10b981" />
      <h2 id="mrr">MRR</h2>

      <LearningGoalCard goals={[
        "Define Mean Reciprocal Rank as the first rank-aware metric in this Part",
        "Compute reciprocal rank on the same running toy dataset used for precision and recall",
        "Know exactly when MRR is the right metric, and when it quietly discards information",
      ]} />

      <p>
        Precision and recall both treat a hit at rank 1 and a hit at rank 5 identically — either it's in the retrieved set or it isn't, position never enters the calculation. <strong>Mean Reciprocal Rank</strong> is the first metric in this book that cares about order, and it does so with a deliberately simple idea: how far down the list did the user have to look before finding something relevant?
      </p>

      <h3>Reciprocal rank, then averaged</h3>
      <p>
        For one query, reciprocal rank is 1 ÷ (the rank of the first relevant result). In this book's running example, the first relevant document (D2) sits at rank 1, so reciprocal rank is 1/1 = 1.0 — as good as it gets. If the first relevant hit had been at rank 3 instead, reciprocal rank would be 1/3 ≈ 0.33 — a steep, deliberate penalty for making the user look further. <strong>Mean</strong> Reciprocal Rank is exactly what it sounds like: average that reciprocal rank across many queries, not just one.
      </p>

      <p>
        Below, drag the top result out of relevance (uncheck D2) and watch reciprocal rank drop sharply once the first hit moves to rank 3 — a much bigger swing than precision or recall show for the same edit.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <MetricCalculator metrics={["precision", "recall", "mrr"]} />
      </Reveal>

      <CodeBlock
        execution="runnable"
        filename="mrr.py"
        code={`def reciprocal_rank(retrieved_ids, relevant_ids):
    for i, doc_id in enumerate(retrieved_ids, start=1):
        if doc_id in relevant_ids:
            return 1 / i
    return 0.0   # no relevant result found at all

def mean_reciprocal_rank(all_retrieved, all_relevant):
    scores = [reciprocal_rank(r, rel) for r, rel in zip(all_retrieved, all_relevant)]
    return sum(scores) / len(scores)

# for the single running example: reciprocal_rank(["D2","D5","D4","D9","D1"], {"D2","D4","D7"}) -> 1.0`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: using MRR when a query can have several relevant documents worth surfacing. MRR only ever rewards the position of the <em>first</em> relevant hit — a system that buries every other relevant document at the bottom of the list scores identically to one that ranks them all near the top, as long as the first hit's position matches. That blind spot is exactly what NDCG, later in this Part, is built to fix.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"What does MRR capture that precision and recall don't?"</strong> Rank sensitivity — precision and recall only ask whether a relevant document was retrieved at all, treating rank 1 and rank 5 identically. MRR specifically rewards finding a relevant result quickly, which matters directly for user experience: a relevant document buried on page three of results is nearly as useless as one never retrieved.
      </p>

      <Quiz
        question="MRR only rewards the position of which relevant result in the ranked list?"
        options={["The last relevant result", "The first relevant result", "The average position of all relevant results"]}
        correct={1}
        explain="Reciprocal rank is computed from the position of the first relevant hit only. Any relevant documents ranked after it don't affect the score at all — which is exactly the limitation that motivates a graded, whole-list metric like NDCG."
      />

      <SummaryCard points={[
        "MRR is the first rank-aware metric in this Part — it rewards finding a relevant result quickly, not just finding one at all.",
        "Reciprocal rank = 1 ÷ (rank of the first relevant hit); MRR is that value averaged across many queries.",
        "MRR is the right metric when there's essentially one correct answer to find fast — and the wrong one once multiple relevant documents genuinely matter.",
      ]} />

      <p>
        Three metrics in, and each has told you something genuinely different about the exact same retrieved list — proof that no single number captures retrieval quality on its own. This book returns to that toy dataset one more time, later in this Part, to complete the picture with a metric that accounts for graded relevance across the whole ranked list at once.
      </p>

      <ChapterPrevNext
        prev={{ id: "recall", title: "Recall" }}
        next={{ title: "NDCG", comingSoon: true }}
        go={go}
      />
    </>
  );
}
