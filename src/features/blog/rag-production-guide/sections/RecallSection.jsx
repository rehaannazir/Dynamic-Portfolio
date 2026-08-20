import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { RetrievalOverlapDiagram } from "../components/RetrievalOverlapDiagram";
import { MetricCalculator } from "../components/MetricCalculator";

/* ── CHAPTER 69 — RECALL ────────────────────────────────────
   Part IX · Evaluation · Advanced · 7 min · depends on Ch.68, same running toy dataset */
export function RecallSection({ go }) {
  return (
    <>
      <ChapterHeader num="69" part="Part IX — Evaluation" difficulty="Advanced" time="7 min"
        depends={[{ id: "precision", label: "Precision" }]} go={go} color="#10b981" />
      <h2 id="recall">Recall</h2>

      <LearningGoalCard goals={[
        "Define recall@k and compute it on the same toy dataset used for precision",
        "See precision and recall disagree on identical data",
        "Understand why increasing k trivially inflates recall, and what that costs",
      ]} />

      <p>
        Chapter 68's precision only looked at what was retrieved. Recall asks the question precision structurally can't answer: of everything relevant that actually exists, how much did the system find? Same toy dataset, same 5 retrieved results — a genuinely different number.
      </p>

      <h3>Of what actually matters, how much did you find?</h3>
      <p>
        <strong>Recall@k</strong> is relevant retrieved ÷ total relevant that exist, anywhere, for that query. In this book's running example — 5 retrieved, 2 of them relevant, 3 relevant documents total in the corpus — recall@5 is 2/3 ≈ 0.67. Notice this needs information precision didn't: the total count of relevant documents, which in a real system comes from a labeled evaluation set, not from the retrieval call itself.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <RetrievalOverlapDiagram emphasize="recall" />
      </Reveal>

      <p>
        The calculator below is the same one from Chapter 68, now showing recall alongside precision — toggle the same results and watch both numbers move, sometimes in opposite directions.
      </p>

      <MetricCalculator metrics={["precision", "recall"]} />

      <CodeBlock
        execution="runnable"
        filename="recall.py"
        code={`def recall_at_k(retrieved_ids, relevant_ids, k):
    retrieved_k = retrieved_ids[:k]
    hits = sum(1 for doc_id in retrieved_k if doc_id in relevant_ids)
    return hits / len(relevant_ids)

retrieved = ["D2", "D5", "D4", "D9", "D1"]
relevant = {"D2", "D4", "D7"}   # same ground truth as Ch.68

print(recall_at_k(retrieved, relevant, k=5))   # -> 0.667`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: chasing higher recall by simply increasing k. Retrieving more documents mechanically raises the odds of including every relevant one — recall@1000 on a corpus of 1000 documents is trivially 1.0 — but that's not a win. It dumps far more (and far less precise) context on the reranking and generation stages, which is exactly the trade-off Chapter 44's reranker exists to manage.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"Why does increasing k trivially improve recall, and why isn't that free?"</strong> Recall only counts how much of what's relevant got retrieved — retrieving more documents mechanically increases that count regardless of ranking quality. The cost is precision: a larger, noisier candidate set dilutes what reaches the prompt, which is why reranking (Chapter 44) exists to recover precision after a wide, recall-favoring first pass.
      </p>

      <Quiz
        question="Recall@k measures what proportion of what?"
        options={["Retrieved items that are actually relevant", "Relevant items that were successfully retrieved", "The average length of retrieved documents"]}
        correct={1}
        explain="Recall answers 'of everything relevant that exists, how much did I find' — relevant retrieved divided by total relevant. It's the complement of precision, which only looks at what was retrieved, not what was missed."
      />

      <SummaryCard points={[
        "Recall@k = relevant retrieved ÷ total relevant that exist — requires a labeled ground-truth count precision doesn't need.",
        "Precision and recall can move in opposite directions on identical retrieved results, which is why neither alone is trustworthy.",
        "Increasing k trivially inflates recall at a real precision cost — not a free win, and exactly why two-stage retrieval (Ch.44) exists.",
      ]} />

      <p>
        Neither precision nor recall cares about order — a relevant document buried at position 50 counts the same as one at position 1. A rank-aware metric fixes that, next.
      </p>

      <ChapterPrevNext
        prev={{ id: "precision", title: "Precision" }}
        next={{ id: "mrr", title: "MRR" }}
        go={go}
      />
    </>
  );
}
