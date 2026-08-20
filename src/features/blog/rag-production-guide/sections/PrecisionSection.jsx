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

/* ── CHAPTER 68 — PRECISION ─────────────────────────────────
   Part IX · Evaluation · Advanced · 7 min · opens Part IX, depends on Ch.17, Ch.20
   First of a shared toy dataset running through Ch.68-71 (71 not yet built). */
export function PrecisionSection({ go }) {
  return (
    <>
      <ChapterHeader num="68" part="Part IX — Evaluation" difficulty="Advanced" time="7 min"
        depends={[{ id: "retrieval", label: "Retrieval" }, { id: "grounding", label: "Grounding" }]} go={go} color="#10b981" />
      <h2 id="precision">Precision</h2>

      <LearningGoalCard goals={[
        "Define precision@k and compute it by hand on a small worked example",
        "Understand what precision does and doesn't tell you about a retriever",
        "Use the metric calculator to see precision change as retrieved results change",
      ]} />

      <p>
        Every technique from Part VI onward was justified by intuition and worked examples: "this should retrieve better." Part IX makes that judgment rigorous, starting with the simplest and most intuitive retrieval metric — precision — measured on one running example this chapter, and the next two, will keep reusing.
      </p>

      <h3>Of what you retrieved, how much was useful?</h3>
      <p>
        <strong>Precision@k</strong> asks a narrow, concrete question: of the k documents retrieved, what fraction were actually relevant? For a query on "cancellation policy," if the system retrieves 5 documents and 2 of them are genuinely about cancellation policy, precision@5 is 2/5 = 0.40. The formula is just that ratio: precision = relevant retrieved ÷ total retrieved.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <RetrievalOverlapDiagram emphasize="precision" />
      </Reveal>

      <p>
        Try it yourself below — toggle which of the 5 retrieved results are actually relevant and watch precision recompute live. This exact toy dataset (5 retrieved, 2 relevant by default) is what the next two chapters build on, so getting comfortable with it here pays off directly.
      </p>

      <MetricCalculator metrics={["precision"]} />

      <CodeBlock
        execution="runnable"
        filename="precision.py"
        code={`def precision_at_k(retrieved_ids, relevant_ids, k):
    retrieved_k = retrieved_ids[:k]
    hits = sum(1 for doc_id in retrieved_k if doc_id in relevant_ids)
    return hits / k

retrieved = ["D2", "D5", "D4", "D9", "D1"]
relevant = {"D2", "D4", "D7"}   # ground truth for this query

print(precision_at_k(retrieved, relevant, k=5))   # -> 0.4`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: optimizing purely for precision without watching what happens to recall. A retriever that returns exactly one, extremely safe result can post perfect precision while missing most of what's actually relevant — precision alone never tells you what got left out, which is exactly recall's job, next.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"What does high precision but low recall tell you about a retriever's behavior?"</strong> It's being conservative — the results it does return are mostly relevant, but it's likely missing a substantial share of the relevant documents that exist in the corpus. That pattern is common with retrievers tuned to return very few results, or with a similarity threshold set too strictly.
      </p>

      <Quiz
        question="Precision@k measures what proportion of what?"
        options={["Relevant items that were successfully retrieved", "Retrieved items that are actually relevant", "The total size of the document corpus"]}
        correct={1}
        explain="Precision looks only at what was retrieved and asks how much of it was actually useful — relevant retrieved divided by total retrieved. It says nothing about relevant documents that weren't retrieved at all, which is what recall measures instead."
      />

      <SummaryCard points={[
        "Precision@k = relevant retrieved ÷ total retrieved — of what came back, how much was actually useful.",
        "High precision alone can hide a retriever that's too conservative, missing relevant documents it never returned.",
        "The toy dataset introduced here (5 retrieved, 3 total relevant) carries forward into the next two chapters for direct comparison.",
      ]} />

      <p>
        Precision says nothing about what you missed. That's exactly what recall measures — the next chapter, using the same dataset.
      </p>

      <ChapterPrevNext
        prev={{ id: "multi-tenant-systems", title: "Multi-Tenant Systems" }}
        next={{ id: "recall", title: "Recall" }}
        go={go}
      />
    </>
  );
}
