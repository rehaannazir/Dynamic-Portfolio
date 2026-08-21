import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { ContextRecallContrastDiagram } from "../components/ContextRecallContrastDiagram";

/* ── CHAPTER 73 — CONTEXT RECALL ────────────────────────────
   Part IX · Evaluation · Advanced · 8 min · depends on Ch.69, Ch.72
   Deliberately placed right after Faithfulness to prevent conflation with Ch.69's recall. */
export function ContextRecallSection({ go }) {
  return (
    <>
      <ChapterHeader num="73" part="Part IX — Evaluation" difficulty="Advanced" time="8 min"
        depends={[{ id: "recall", label: "Recall" }, { id: "faithfulness", label: "Faithfulness" }]} go={go} color="#10b981" />
      <h2 id="context-recall">Context Recall</h2>

      <LearningGoalCard goals={[
        "Distinguish context recall from Chapter 69's document-level recall precisely",
        "Understand context recall as predicting whether a faithful answer is even possible",
        "Compute context recall against a ground-truth answer, not a labeled relevant-document set",
      ]} />

      <p>
        The name is almost identical to Chapter 69's, and that's exactly the trap. Recall asks whether the relevant <em>documents</em> got retrieved. Context recall asks a related but genuinely different question: does the retrieved context, taken as a whole, actually contain every piece of information needed to construct the correct answer?
      </p>

      <Reveal variant="blur" duration={0.7}>
        <ContextRecallContrastDiagram />
      </Reveal>

      <h3>Why the distinction matters</h3>
      <p>
        A retrieval could technically hit every document labeled "relevant" and still miss context recall, if the ground-truth answer needs a specific fact that happens to live in a document nobody labeled as relevant for this query, or that got split across a chunk boundary Chapter 14 warned about. Context recall is computed differently, too — not against a labeled relevant-document set, but by checking whether a ground-truth answer's individual facts can each be traced back to something in the retrieved context.
      </p>

      <CodeBlock
        execution="illustrative"
        filename="context_recall.py"
        code={`def context_recall(ground_truth_answer, retrieved_context):
    facts = llm.extract_facts(ground_truth_answer)   # decompose the KNOWN correct answer

    found = sum(
        1 for fact in facts
        if llm.generate(f"Is this fact present in the context?\\n\\nFact: {fact}\\n\\nContext: {retrieved_context}") == "YES"
    )
    return found / len(facts) if facts else 0.0

# unlike Ch.69's recall, this needs a ground-truth ANSWER, not a labeled relevant-document set`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: conflating Chapter 69's document-level recall with context recall because the names are so similar. They're computed differently and answer different questions — a system can score well on one and poorly on the other, and mixing them up in a report misleads whoever reads it about what's actually broken.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"How is context recall different from the recall@k metric covered in Chapter 69?"</strong> Recall@k is document-level — it checks against a labeled set of relevant documents. Context recall is information-level — it checks whether a ground-truth answer's individual facts can be traced back to the retrieved context, regardless of which documents that context came from. A system can ace one and fail the other.
      </p>

      <Quiz
        question="Context recall asks whether the retrieved context contains what?"
        options={[
          "Every document in the corpus",
          "All the information necessary to construct the ground-truth answer",
          "The exact wording of the user's query",
        ]}
        correct={1}
        explain="Context recall is computed against a known-correct answer, checking whether every fact that answer relies on can be traced back to something in the retrieved context — a genuinely different check than whether the 'right' documents, by label, were retrieved."
      />

      <SummaryCard points={[
        "Context recall checks whether retrieved context contains everything needed to construct a ground-truth answer — an information-level check.",
        "It's computed differently from Chapter 69's document-level recall, against facts extracted from a known-correct answer, not a labeled document set.",
        "A system can score well on one and poorly on the other — the two names are similar on purpose to invite confusion, not because they're the same thing.",
      ]} />

      <p>
        Context recall predicts whether a faithful answer is even possible. Even when it's high, a model can still hallucinate details not present anywhere in that context — worth its own dedicated detection chapter, next.
      </p>

      <ChapterPrevNext
        prev={{ id: "faithfulness", title: "Faithfulness" }}
        next={{ id: "hallucination-detection", title: "Hallucination Detection" }}
        go={go}
      />
    </>
  );
}
