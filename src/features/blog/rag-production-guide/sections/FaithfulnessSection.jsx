import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { FaithfulnessFlowDiagram } from "../components/FaithfulnessFlowDiagram";

/* ── CHAPTER 72 — FAITHFULNESS ──────────────────────────────
   Part IX · Evaluation · Advanced · 9 min · depends on Ch.20, Ch.71
   Generation-side counterpart to Ch.68-71's retrieval metrics. */
export function FaithfulnessSection({ go }) {
  return (
    <>
      <ChapterHeader num="72" part="Part IX — Evaluation" difficulty="Advanced" time="9 min"
        depends={[{ id: "grounding", label: "Grounding" }, { id: "ndcg", label: "NDCG" }]} go={go} color="#10b981" />
      <h2 id="faithfulness">Faithfulness</h2>

      <LearningGoalCard goals={[
        "Understand faithfulness as a generation-side metric, distinct from every retrieval metric so far",
        "Break a generated answer into claims and check each against retrieved context",
        "Recognize that perfect retrieval scores don't guarantee a faithful answer",
      ]} />

      <p>
        Every metric in Chapters 68 through 71 evaluates retrieval — whether the right documents came back, and in what order. None of them look at what the model actually <em>did</em> with those documents. A system can retrieve the perfect passage and still generate an answer that drifts from it, embellishes it, or contradicts it outright. Faithfulness is the metric that catches that failure specifically.
      </p>

      <h3>Claim by claim, not answer by answer</h3>
      <p>
        Faithfulness works by decomposing a generated answer into individual factual claims, then checking each claim against the retrieved context independently — not judging the answer as one lump statement. A three-claim answer where two claims are directly supported by the context and one isn't scores 2/3 ≈ 0.67, precisely localizing which part of the answer is the problem, not just flagging the answer as generally suspect.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <FaithfulnessFlowDiagram />
      </Reveal>

      <CodeBlock
        execution="illustrative"
        filename="faithfulness.py"
        code={`def faithfulness_score(answer, context):
    claims = llm.extract_claims(answer)   # split the answer into discrete factual statements

    supported = 0
    for claim in claims:
        verdict = llm.generate(
            f"Is this claim directly supported by the context below? "
            f"Answer SUPPORTED or UNSUPPORTED.\\n\\n"
            f"Claim: {claim}\\n\\nContext: {context}"
        )
        if "SUPPORTED" in verdict:
            supported += 1

    return supported / len(claims) if claims else 0.0`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: assuming high retrieval metrics from Chapters 68-71 guarantee a faithful answer. Retrieval and generation are separate failure surfaces that can fail independently — a system can retrieve exactly the right passage and still generate an unfaithful answer if the model embellishes or misreads it during generation.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"Can a RAG system have perfect retrieval metrics but a low faithfulness score? How?"</strong> Yes — retrieval metrics only measure whether the right documents came back; faithfulness measures what the model did with them afterward. A system can retrieve exactly the right passage every time and still generate answers that embellish, misread, or contradict it, which retrieval metrics have no way to detect.
      </p>

      <Quiz
        question="Faithfulness measures the relationship between which two things?"
        options={[
          "The query and the retrieved documents",
          "The generated answer and the retrieved context it was supposed to be grounded in",
          "The chunk size and the embedding dimensionality",
        ]}
        correct={1}
        explain="Faithfulness checks whether the generated answer's claims are actually supported by the retrieved context — a generation-side check, distinct from every retrieval-side metric covered in Chapters 68-71."
      />

      <SummaryCard points={[
        "Faithfulness decomposes an answer into individual claims and checks each against retrieved context separately.",
        "It's the first metric in this Part to evaluate generation, not retrieval — a genuinely different failure surface.",
        "Perfect retrieval scores don't guarantee a faithful answer; the two can fail completely independently of each other.",
      ]} />

      <p>
        Faithfulness checks the answer against what was retrieved. The next chapter checks something upstream of that — whether the right information was even in the retrieved set to begin with.
      </p>

      <ChapterPrevNext
        prev={{ id: "ndcg", title: "NDCG" }}
        next={{ id: "context-recall", title: "Context Recall" }}
        go={go}
      />
    </>
  );
}
